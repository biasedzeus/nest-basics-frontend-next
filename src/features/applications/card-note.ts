import { needsFollowUp } from "./schemas";
import type { ApplicationSummary } from "./queries";

const daysAgo = (date: Date) => {
  const days = Math.floor((Date.now() - date.getTime()) / 86_400_000);
  return days <= 0 ? "Today" : days === 1 ? "Yesterday" : `${days} days ago`;
};

/** The one-line status under a card: the next thing worth knowing. */
export function cardNote(app: ApplicationSummary): {
  note: string;
  noteTone: "plain" | "warn" | "good";
} {
  if (app.nextStep) return { note: app.nextStep, noteTone: "warn" };
  if (needsFollowUp(app)) return { note: "Follow up", noteTone: "warn" };
  if (app.stage === "SAVED") {
    return app.pendingEdits > 0
      ? {
          note: `${app.pendingEdits} ${app.pendingEdits === 1 ? "edit" : "edits"} to review`,
          noteTone: "plain",
        }
      : { note: "Ready to apply", noteTone: "good" };
  }
  if (app.stage === "APPLIED" && app.appliedAt) {
    return {
      note: `Applied ${daysAgo(app.appliedAt).toLowerCase()}`,
      noteTone: "plain",
    };
  }
  return { note: "", noteTone: "plain" };
}
