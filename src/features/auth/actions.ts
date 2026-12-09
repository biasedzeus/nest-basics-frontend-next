"use server";

import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { z } from "zod";
import { db } from "@/lib/db";
import { createSession, deleteSession } from "@/lib/session";
import type { ActionResult } from "@/lib/action-result";
import {
  loginSchema,
  signupSchema,
  type LoginInput,
  type SignupInput,
} from "./schemas";

const DEMO_EMAIL = "demo@gethired.dev";

/** Only allow same-site relative paths to avoid open redirects. */
function safeRedirectPath(from: string | undefined) {
  if (from && from.startsWith("/") && !from.startsWith("//")) return from;
  return "/home";
}

export async function login(
  input: LoginInput,
  from?: string,
): Promise<ActionResult> {
  const parsed = loginSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      error: "Check the highlighted fields.",
      fieldErrors: z.flattenError(parsed.error).fieldErrors,
    };
  }

  const user = await db.user.findUnique({
    where: { email: parsed.data.email },
  });
  const valid =
    user && (await bcrypt.compare(parsed.data.password, user.passwordHash));
  if (!user || !valid) {
    return { ok: false, error: "That email and password don't match." };
  }

  await createSession(user.id);
  redirect(safeRedirectPath(from));
}

export async function demoLogin() {
  const user = await db.user.findUnique({ where: { email: DEMO_EMAIL } });
  if (!user) {
    throw new Error("Demo data is missing. Run `pnpm db:seed`.");
  }
  await createSession(user.id);
  redirect("/home");
}

export async function signup(input: SignupInput): Promise<ActionResult> {
  const parsed = signupSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      error: "Check the highlighted fields.",
      fieldErrors: z.flattenError(parsed.error).fieldErrors,
    };
  }
  const data = parsed.data;
  const existing = await db.user.findUnique({
    where: { email: data.email },
    select: { id: true },
  });
  if (existing) {
    return {
      ok: false,
      error: "An account with this email already exists.",
      fieldErrors: { email: ["An account with this email already exists."] },
    };
  }
  const user = await db.user.create({
    data: {
      name: data.name,
      email: data.email,
      passwordHash: await bcrypt.hash(data.password, 10),
    },
  });
  await createSession(user.id);
  redirect("/applications/new");
}

export async function logout() {
  await deleteSession();
  redirect("/login");
}
