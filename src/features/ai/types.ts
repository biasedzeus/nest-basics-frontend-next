export type Level = "strong" | "weak" | "missing";

export type Requirement = { label: string; level: Level };

export type SuggestedEdit = { tag: string; before: string; after: string };

export type Analysis = {
  role: string;
  company: string;
  location: string;
  requirements: Requirement[];
  /** Posting keywords the CV never mentions. */
  missing: string[];
  edits: SuggestedEdit[];
  analysedBy: "groq" | "demo";
};

/** A phrase in the cover letter and the CV line that backs it. */
export type Proof = { claim: string; source: string; backed: boolean };

export type Letter = { text: string; proof: Proof[] };

export const TONES = ["direct", "warm", "formal"] as const;
export const LENGTHS = ["short", "standard", "long"] as const;
export type Tone = (typeof TONES)[number];
export type Length = (typeof LENGTHS)[number];
