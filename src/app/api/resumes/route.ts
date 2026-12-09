import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getSession } from "@/lib/session";
import { extractResumeText } from "@/features/resumes/extract";
import { saveResume } from "@/features/resumes/store";

/**
 * POST /api/resumes (multipart, field "file"): reads a PDF, Word or text CV
 * into plain text and saves it. A route handler, not a server action, so the
 * 5 MB upload isn't cut off by the action body limit.
 */
export async function POST(request: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json(
      { ok: false, error: "Sign in first." },
      { status: 401 },
    );
  }
  const user = await db.user.findUnique({
    where: { id: session.userId },
    select: { id: true },
  });
  if (!user) {
    return NextResponse.json(
      { ok: false, error: "Sign in first." },
      { status: 401 },
    );
  }
  let file: FormDataEntryValue | null;
  try {
    file = (await request.formData()).get("file");
  } catch {
    file = null;
  }
  if (!(file instanceof File)) {
    return NextResponse.json(
      { ok: false, error: "Choose a file." },
      { status: 400 },
    );
  }
  let text: string;
  try {
    text = await extractResumeText(file);
  } catch (e) {
    return NextResponse.json(
      { ok: false, error: (e as Error).message },
      { status: 422 },
    );
  }
  const name = file.name.replace(/\.[a-z0-9]+$/i, "").replace(/[_-]+/g, " ");
  const result = await saveResume(user.id, name || "My CV", text);
  return NextResponse.json(result, { status: result.ok ? 201 : 409 });
}
