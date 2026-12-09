"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { db } from "@/lib/db";
import { getUser } from "@/lib/dal";
import type { ActionResult } from "@/lib/action-result";
import { analyse, writeLetter } from "@/features/ai/analyse";
import { AiError } from "@/features/ai/groq";
import { baseScore, editGains, shownRequirements } from "@/features/ai/guard";
import { LENGTHS, TONES, type Requirement } from "@/features/ai/types";
import { fetchPosting } from "./posting";
import {
  STAGES,
  detailsSchema,
  newApplicationSchema,
  type DetailsInput,
  type NewApplicationInput,
} from "./schemas";

/** Protects the shared free AI quota: analyses and letters per person a day. */
const DAILY_AI_LIMIT = 15;

const dayStart = () => new Date(Date.now() - 86_400_000);

function fail(error: unknown, fallback: string): ActionResult<never> {
  if (error instanceof AiError) return { ok: false, error: error.message };
  console.error(error);
  return { ok: false, error: fallback };
}

export async function createApplication(
  input: NewApplicationInput,
): Promise<ActionResult> {
  const user = await getUser();
  const parsed = newApplicationSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      error: "Check the highlighted fields.",
      fieldErrors: z.flattenError(parsed.error).fieldErrors,
    };
  }
  const data = parsed.data;
  const resume = await db.resume.findFirst({
    where: { id: data.resumeId, ownerId: user.id },
  });
  if (!resume) {
    return {
      ok: false,
      error: "Choose a CV.",
      fieldErrors: { resumeId: ["Choose a CV"] },
    };
  }
  const today = await db.application.count({
    where: { ownerId: user.id, createdAt: { gt: dayStart() } },
  });
  if (today >= DAILY_AI_LIMIT) {
    return {
      ok: false,
      error: `You've analysed ${DAILY_AI_LIMIT} jobs in the last day. Try again tomorrow.`,
    };
  }

  let posting = data.postingText;
  if (data.source === "link") {
    try {
      posting = await fetchPosting(data.postingUrl);
    } catch (e) {
      const message = (e as Error).message;
      return {
        ok: false,
        error: message,
        fieldErrors: { postingUrl: [message] },
      };
    }
  }

  let id: string;
  try {
    const analysis = await analyse(posting, resume.text);
    const gains = editGains(analysis.requirements, analysis.edits);
    const app = await db.application.create({
      data: {
        ownerId: user.id,
        resumeId: resume.id,
        resumeText: resume.text,
        role: analysis.role,
        company: analysis.company,
        location: analysis.location,
        postingText: posting,
        postingUrl: data.source === "link" ? data.postingUrl : "",
        baseScore: baseScore(analysis.requirements),
        requirements: analysis.requirements,
        missing: analysis.missing,
        analysedBy: analysis.analysedBy,
        edits: {
          create: analysis.edits.map((edit, position) => ({
            ...edit,
            position,
            gain: gains[position],
          })),
        },
      },
    });
    id = app.id;
  } catch (e) {
    return fail(e, "The analysis failed. Try again.");
  }
  revalidatePath("/", "layout");
  redirect(`/applications/${id}`);
}

const editStatus = z.enum(["PENDING", "ACCEPTED", "SKIPPED"]);

export async function setEditStatus(
  editId: string,
  status: z.infer<typeof editStatus>,
): Promise<ActionResult> {
  const user = await getUser();
  const parsed = editStatus.safeParse(status);
  if (!parsed.success) return { ok: false, error: "Unknown status." };
  const edit = await db.edit.findFirst({
    where: { id: editId, application: { ownerId: user.id } },
    select: { applicationId: true },
  });
  if (!edit) return { ok: false, error: "That edit no longer exists." };
  await db.edit.update({
    where: { id: editId },
    data: { status: parsed.data },
  });
  revalidatePath("/", "layout");
  return { ok: true };
}

/** The person's own wording for an edit. Saved and accepted in one step. */
export async function rewriteEdit(
  editId: string,
  after: string,
): Promise<ActionResult> {
  const user = await getUser();
  const text = z
    .string()
    .trim()
    .min(5, "Write the new line")
    .max(900)
    .safeParse(after);
  if (!text.success) return { ok: false, error: "Write the new line first." };
  const edit = await db.edit.findFirst({
    where: { id: editId, application: { ownerId: user.id } },
    select: { id: true },
  });
  if (!edit) return { ok: false, error: "That edit no longer exists." };
  await db.edit.update({
    where: { id: editId },
    data: { after: text.data.replace(/\s+/g, " "), status: "ACCEPTED" },
  });
  revalidatePath("/", "layout");
  return { ok: true };
}

export async function setStage(
  id: string,
  stage: string,
): Promise<ActionResult> {
  const user = await getUser();
  const parsed = z.enum(STAGES).safeParse(stage);
  if (!parsed.success) return { ok: false, error: "Unknown stage." };
  const app = await db.application.findFirst({
    where: { id, ownerId: user.id },
    select: { appliedAt: true },
  });
  if (!app) return { ok: false, error: "That application no longer exists." };
  await db.application.update({
    where: { id },
    data: {
      stage: parsed.data,
      appliedAt: parsed.data === "SAVED" ? null : (app.appliedAt ?? new Date()),
    },
  });
  revalidatePath("/", "layout");
  return { ok: true };
}

export async function updateDetails(
  id: string,
  input: DetailsInput,
): Promise<ActionResult> {
  const user = await getUser();
  const parsed = detailsSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      error: "Check the highlighted fields.",
      fieldErrors: z.flattenError(parsed.error).fieldErrors,
    };
  }
  const { count } = await db.application.updateMany({
    where: { id, ownerId: user.id },
    data: parsed.data,
  });
  if (count === 0)
    return { ok: false, error: "That application no longer exists." };
  revalidatePath("/", "layout");
  return { ok: true, message: "Saved." };
}

export async function deleteApplication(id: string) {
  const user = await getUser();
  await db.application.deleteMany({ where: { id, ownerId: user.id } });
  revalidatePath("/", "layout");
  redirect("/applications");
}

export async function generateLetter(
  id: string,
  tone: string,
  length: string,
): Promise<ActionResult> {
  const user = await getUser();
  const options = z
    .object({ tone: z.enum(TONES), length: z.enum(LENGTHS) })
    .safeParse({ tone, length });
  if (!options.success)
    return { ok: false, error: "Pick a tone and a length." };
  const app = await db.application.findFirst({
    where: { id, ownerId: user.id },
    include: { edits: { orderBy: { position: "asc" } } },
  });
  if (!app) return { ok: false, error: "That application no longer exists." };
  const accepted = app.edits.filter((e) => e.status === "ACCEPTED");
  const requirements = shownRequirements(
    app.requirements as Requirement[],
    app.edits,
  );
  try {
    const letter = await writeLetter({
      name: user.name,
      role: app.role,
      company: app.company,
      posting: app.postingText,
      resume: app.resumeText,
      strong: requirements
        .filter((r) => r.level === "strong")
        .map((r) => r.label),
      missing: requirements
        .filter((r) => r.level === "missing")
        .map((r) => r.label),
      highlights: accepted.map((e) => e.before),
      ...options.data,
    });
    await db.application.update({
      where: { id },
      data: {
        letter: letter.text,
        letterProof: letter.proof,
        letterTone: options.data.tone,
        letterLength: options.data.length,
      },
    });
  } catch (e) {
    return fail(e, "The letter couldn't be written. Try again.");
  }
  revalidatePath(`/applications/${id}/letter`);
  return { ok: true };
}
