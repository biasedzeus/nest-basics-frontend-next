import { z } from "zod";

export const STAGES = [
  "SAVED",
  "APPLIED",
  "INTERVIEW",
  "OFFER",
  "CLOSED",
] as const;
export type StageName = (typeof STAGES)[number];

export const STAGE_LABEL: Record<StageName, string> = {
  SAVED: "Saved",
  APPLIED: "Applied",
  INTERVIEW: "Interview",
  OFFER: "Offer",
  CLOSED: "Closed",
};

/** Columns on the board. Closed applications leave the board. */
export const BOARD_STAGES = ["SAVED", "APPLIED", "INTERVIEW", "OFFER"] as const;

export const newApplicationSchema = z
  .object({
    source: z.enum(["text", "link"]),
    postingText: z.string().trim().max(30_000),
    postingUrl: z.string().trim().max(2000),
    resumeId: z.string().min(1, "Choose a CV"),
  })
  .superRefine((v, ctx) => {
    if (v.source === "text" && v.postingText.length < 120) {
      ctx.addIssue({
        code: "custom",
        path: ["postingText"],
        message: "Paste the full posting (at least a few sentences).",
      });
    }
    if (v.source === "link" && !/^https?:\/\/\S+\.\S+/.test(v.postingUrl)) {
      ctx.addIssue({
        code: "custom",
        path: ["postingUrl"],
        message: "Paste the full link, starting with https://",
      });
    }
  });
export type NewApplicationInput = z.infer<typeof newApplicationSchema>;

export const detailsSchema = z.object({
  role: z.string().trim().min(2, "Enter the job title").max(120),
  company: z.string().trim().min(1, "Enter the company").max(120),
  location: z.string().trim().max(80),
  nextStep: z.string().trim().max(80),
});
export type DetailsInput = z.infer<typeof detailsSchema>;

/** Days after applying before the board suggests a follow-up. */
export const FOLLOW_UP_DAYS = 7;

export function needsFollowUp(app: { stage: string; appliedAt: Date | null }) {
  if (app.stage !== "APPLIED" || !app.appliedAt) return false;
  return Date.now() - app.appliedAt.getTime() > FOLLOW_UP_DAYS * 86_400_000;
}
