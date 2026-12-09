import "server-only";
import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import type { ActionResult } from "@/lib/action-result";

const MAX_RESUMES = 10;

/** Not a server action: callers must pass the signed-in user's id. */
export async function saveResume(
  ownerId: string,
  name: string,
  text: string,
): Promise<ActionResult<{ id: string; name: string }>> {
  const count = await db.resume.count({ where: { ownerId } });
  if (count >= MAX_RESUMES) {
    return {
      ok: false,
      error: `You can keep ${MAX_RESUMES} CVs. Delete one first.`,
    };
  }
  const resume = await db.resume.create({
    data: { ownerId, name: name.slice(0, 60), text },
    select: { id: true, name: true },
  });
  revalidatePath("/", "layout");
  return { ok: true, data: resume };
}
