/**
 * The "never invents experience" rule, enforced in code instead of trusted to
 * the model. Every suggested edit must rewrite a line that exists word for
 * word in the CV, and may not introduce a number the CV doesn't contain.
 */
import type { Requirement, SuggestedEdit } from "./types";

const escapeRegExp = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/**
 * Finds `needle` in the CV ignoring differences in whitespace and case, and
 * returns the CV's own spelling of it, or null when it isn't there.
 */
export function findInResume(resume: string, needle: string): string | null {
  const words = needle.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return null;
  const pattern = words.map(escapeRegExp).join("\\s+");
  const match =
    new RegExp(pattern).exec(resume) ?? new RegExp(pattern, "i").exec(resume);
  return match ? match[0] : null;
}

const numbersIn = (s: string) =>
  (s.match(/\d+(?:[.,]\d+)*/g) ?? []).map((n) => n.replace(/,/g, ""));

/** Numbers in `after` that appear nowhere in the CV: invented metrics. */
export function inventedNumbers(resume: string, after: string): string[] {
  const known = new Set(numbersIn(resume));
  return [...new Set(numbersIn(after))].filter((n) => !known.has(n));
}

export const MAX_EDITS = 6;

/**
 * Keeps only edits that are safe to show: anchored to a real CV line, changed,
 * free of invented numbers and not bloated. `before` becomes the CV's exact
 * text so it can be replaced later.
 */
export function vetEdits(
  resume: string,
  edits: SuggestedEdit[],
): SuggestedEdit[] {
  const seen = new Set<string>();
  const kept: SuggestedEdit[] = [];
  for (const edit of edits) {
    const before = findInResume(resume, edit.before);
    const after = edit.after.trim().replace(/\s+/g, " ");
    if (!before || before.length < 12) continue;
    if (!after || after.toLowerCase() === before.toLowerCase()) continue;
    if (after.length > before.length * 2.2 + 40) continue;
    if (inventedNumbers(resume, after).length > 0) continue;
    if (seen.has(before)) continue;
    seen.add(before);
    kept.push({
      tag: edit.tag.trim().slice(0, 40) || "Role fit",
      before,
      after,
    });
    if (kept.length === MAX_EDITS) break;
  }
  return kept;
}

/** The CV with the accepted edits applied. */
export function applyEdits(
  resume: string,
  accepted: { before: string; after: string }[],
): string {
  let text = resume;
  for (const edit of accepted) {
    const at = text.indexOf(edit.before);
    if (at === -1) continue;
    text = text.slice(0, at) + edit.after + text.slice(at + edit.before.length);
  }
  return text;
}

const WEIGHT = { strong: 1, weak: 0.5, missing: 0 } as const;

/** Match score, 0-100: the share of requirements the CV shows evidence for. */
export function baseScore(requirements: Requirement[]): number {
  if (requirements.length === 0) return 0;
  const total = requirements.reduce((sum, r) => sum + WEIGHT[r.level], 0);
  return Math.round((100 * total) / requirements.length);
}

const same = (a: string, b: string) =>
  a.trim().toLowerCase() === b.trim().toLowerCase();

/**
 * Points each edit adds when accepted. The first edit aimed at a weak
 * requirement lifts it to strong (half a requirement); anything else is a
 * small wording gain.
 */
export function editGains(
  requirements: Requirement[],
  edits: { tag: string }[],
): number[] {
  const lift = Math.round(50 / Math.max(requirements.length, 1));
  const used = new Set<string>();
  return edits.map((edit) => {
    const target = requirements.find(
      (r) => r.level === "weak" && same(r.label, edit.tag),
    );
    if (!target || used.has(target.label)) return 2;
    used.add(target.label);
    return lift;
  });
}

/** Current score: the base plus accepted gains, never above 100. */
export function currentScore(
  base: number,
  edits: { gain: number; status: string }[],
): number {
  const gained = edits
    .filter((e) => e.status === "ACCEPTED")
    .reduce((sum, e) => sum + e.gain, 0);
  return Math.min(100, base + gained);
}

/** Requirements as shown: a weak one with an accepted edit reads as strong. */
export function shownRequirements(
  requirements: Requirement[],
  edits: { tag: string; status: string }[],
): (Requirement & { improved: boolean })[] {
  return requirements.map((r) => {
    const improved =
      r.level === "weak" &&
      edits.some((e) => e.status === "ACCEPTED" && same(e.tag, r.label));
    return { ...r, level: improved ? "strong" : r.level, improved };
  });
}
