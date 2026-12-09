"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { db } from "@/lib/db";
import { getUser } from "@/lib/dal";
import type { ActionResult } from "@/lib/action-result";
import { saveResume } from "./store";

const pastedSchema = z.object({
  name: z.string().trim().min(2, "Give this CV a name").max(60),
  text: z
    .string()
    .trim()
    .min(200, "Paste the whole CV (this looks too short)")
    .max(40_000),
});

export async function addPastedResume(input: {
  name: string;
  text: string;
}): Promise<ActionResult<{ id: string; name: string }>> {
  const user = await getUser();
  const parsed = pastedSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      error: "Check the highlighted fields.",
      fieldErrors: z.flattenError(parsed.error).fieldErrors,
    };
  }
  return saveResume(user.id, parsed.data.name, parsed.data.text);
}

export async function deleteResume(id: string): Promise<ActionResult> {
  const user = await getUser();
  await db.resume.deleteMany({ where: { id, ownerId: user.id } });
  revalidatePath("/", "layout");
  return { ok: true };
}
