import "server-only";
import { cache } from "react";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { currentScore } from "@/features/ai/guard";
import type { Proof, Requirement } from "@/features/ai/types";

/** One application with its edits, or a 404 if it isn't this user's. */
export const getApplication = cache(async (id: string, ownerId: string) => {
  const app = await db.application.findFirst({
    where: { id, ownerId },
    include: { edits: { orderBy: { position: "asc" } } },
  });
  if (!app) notFound();
  return {
    ...app,
    requirements: app.requirements as Requirement[],
    missing: app.missing as string[],
    letterProof: app.letterProof as Proof[],
    score: currentScore(app.baseScore, app.edits),
  };
});

export type ApplicationDetail = Awaited<ReturnType<typeof getApplication>>;

export async function listApplications(ownerId: string) {
  const apps = await db.application.findMany({
    where: { ownerId },
    orderBy: { updatedAt: "desc" },
    select: {
      id: true,
      role: true,
      company: true,
      location: true,
      stage: true,
      baseScore: true,
      nextStep: true,
      appliedAt: true,
      createdAt: true,
      updatedAt: true,
      edits: { select: { gain: true, status: true } },
    },
  });
  return apps.map(({ edits, ...app }) => ({
    ...app,
    score: currentScore(app.baseScore, edits),
    pendingEdits: edits.filter((e) => e.status === "PENDING").length,
  }));
}

export type ApplicationSummary = Awaited<
  ReturnType<typeof listApplications>
>[number];
