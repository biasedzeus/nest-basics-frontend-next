/**
 * Demo mode: what runs when no GROQ_API_KEY is set. A keyword matcher, not a
 * language model. It can score a CV against a posting and tighten weak
 * phrasing, and the interface says so.
 */
import type { Analysis, Letter, Level, SuggestedEdit } from "./types";

const SKILLS = [
  "React",
  "TypeScript",
  "JavaScript",
  "Next.js",
  "Node.js",
  "GraphQL",
  "REST",
  "SQL",
  "PostgreSQL",
  "MongoDB",
  "Python",
  "Java",
  "Go",
  "AWS",
  "Azure",
  "Docker",
  "Kubernetes",
  "CI/CD",
  "Testing",
  "Accessibility",
  "Performance",
  "Design systems",
  "Mentoring",
  "Leadership",
  "Agile",
  "Figma",
  "Tailwind",
  "Redux",
  "Vue",
  "Angular",
  "HTML",
  "CSS",
  "Git",
  "Security",
  "Analytics",
  "Machine learning",
  "Data analysis",
  "Excel",
  "Communication",
  "Stakeholder management",
  "Project management",
  "Product management",
  "Customer support",
  "Sales",
  "Marketing",
  "SEO",
  "Copywriting",
  "Research",
  "Budgeting",
  "Recruiting",
  "Negotiation",
  "Training",
  "Documentation",
];

const count = (text: string, term: string) => {
  const pattern = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return (text.match(new RegExp(`(?<![\\w])${pattern}(?![\\w])`, "gi")) ?? [])
    .length;
};

/** "Role, Company (Location)" or "Role at Company" from the first line. */
export function guessHeading(posting: string) {
  const first =
    posting
      .split("\n")
      .map((l) => l.trim())
      .find((l) => l.length > 3) ?? "";
  const line = first.split(/[.!?]\s/)[0].slice(0, 140);
  const location = /\(([^)]{2,40})\)/.exec(line)?.[1] ?? "";
  const bare = line.replace(/\([^)]*\)/g, "").trim();
  const split = /^(.+?)(?:\s+at\s+|\s+@\s+|,\s+|\s+[-–|]\s+)(.+)$/i.exec(bare);
  return {
    role: (split?.[1] ?? bare).slice(0, 80) || "Untitled role",
    company: (split?.[2] ?? "").slice(0, 80) || "Unknown company",
    location,
  };
}

const WEAK_PHRASES: [RegExp, string][] = [
  [/\bwas responsible for\b/i, "owned"],
  [/\bresponsible for\b/i, "owned"],
  [/\bworked on\b/i, "built"],
  [/\bhelped (?:to )?/i, "supported the team to "],
  [/\bassisted (?:with|in)\b/i, "contributed to"],
  [/\bduties included\b/i, "delivered"],
  [/\bwas involved in\b/i, "contributed to"],
  [/\btasked with\b/i, "led"],
];

export function demoAnalysis(posting: string, resume: string): Analysis {
  const wanted = SKILLS.map((label) => ({ label, hits: count(posting, label) }))
    .filter((s) => s.hits > 0)
    .sort((a, b) => b.hits - a.hits);
  const level = (label: string): Level => {
    const hits = count(resume, label);
    return hits >= 2 ? "strong" : hits === 1 ? "weak" : "missing";
  };
  const requirements = wanted
    .slice(0, 6)
    .map((s) => ({ label: s.label, level: level(s.label) }));
  const missing = wanted
    .filter((s) => level(s.label) === "missing")
    .map((s) => s.label)
    .slice(0, 6);

  const edits: SuggestedEdit[] = [];
  for (const raw of resume.split("\n")) {
    const line = raw.replace(/^[\s•\-*–]+/, "").trim();
    if (line.length < 25 || line.length > 260) continue;
    for (const [pattern, better] of WEAK_PHRASES) {
      if (!pattern.test(line)) continue;
      let after = line.replace(pattern, better);
      after = after.charAt(0).toUpperCase() + after.slice(1);
      edits.push({ tag: "Stronger wording", before: line, after });
      break;
    }
    if (edits.length === 4) break;
  }
  return {
    ...guessHeading(posting),
    requirements,
    missing,
    edits,
    analysedBy: "demo",
  };
}

export function demoLetter(input: {
  name: string;
  role: string;
  company: string;
  strong: string[];
  missing: string[];
  highlights: string[];
}): Letter {
  const proof = input.highlights.slice(0, 3).map((line) => ({
    claim: line,
    source: line,
    backed: true,
  }));
  const paragraphs = [
    `Dear ${input.company} team,`,
    `I am applying for the ${input.role} role.` +
      (input.strong.length
        ? ` My background covers ${input.strong.slice(0, 3).join(", ")}.`
        : ""),
    ...proof.map((p) => `[[${p.claim.replace(/\.$/, "")}]].`),
    input.missing.length
      ? `I have not worked with ${input.missing[0]} yet, and I would be glad to learn it.`
      : "",
    `Kind regards,\n${input.name}`,
  ].filter(Boolean);
  const gaps = input.missing.slice(0, 1).map((m) => ({
    claim: `${m} gap`,
    source: "Stated openly",
    backed: false,
  }));
  return { text: paragraphs.join("\n\n"), proof: [...proof, ...gaps] };
}
