import { describe, expect, it } from "vitest";
import {
  applyEdits,
  baseScore,
  currentScore,
  editGains,
  findInResume,
  inventedNumbers,
  shownRequirements,
  vetEdits,
} from "@/features/ai/guard";
import { demoAnalysis, guessHeading } from "@/features/ai/demo";
import { diffWords } from "@/lib/diff";

const CV = `Jordan Reyes
Frontend engineer with 6 years of experience building web apps.

Halden Systems, 2022 to 2026
- Rebuilt the checkout flow in React, improving load time from 4.1s to 1.9s.
- Led the shared component library,   used by 4 teams.
- Was responsible for the release checklist.`;

describe("findInResume", () => {
  it("matches across whitespace and case and returns the CV's own text", () => {
    expect(
      findInResume(CV, "led the shared component library, used by 4 teams."),
    ).toBe("Led the shared component library,   used by 4 teams.");
  });
  it("returns null for text that isn't in the CV", () => {
    expect(findInResume(CV, "Managed a team of 12 engineers")).toBeNull();
  });
});

describe("vetEdits", () => {
  const edit = (before: string, after: string) => ({
    tag: "Performance",
    before,
    after,
  });
  it("keeps an honest rewrite", () => {
    const kept = vetEdits(CV, [
      edit(
        "Rebuilt the checkout flow in React, improving load time from 4.1s to 1.9s.",
        "Rebuilt the checkout flow in React, cutting load time from 4.1s to 1.9s.",
      ),
    ]);
    expect(kept).toHaveLength(1);
  });
  it("drops an edit whose 'before' is not in the CV", () => {
    expect(
      vetEdits(CV, [
        edit(
          "Shipped a GraphQL gateway for partners.",
          "Built a GraphQL gateway.",
        ),
      ]),
    ).toEqual([]);
  });
  it("drops an edit that invents a number", () => {
    expect(inventedNumbers(CV, "used by 4 teams and 40,000 users")).toEqual([
      "40000",
    ]);
    expect(
      vetEdits(CV, [
        edit(
          "Led the shared component library, used by 4 teams.",
          "Led the component library used by 12 teams.",
        ),
      ]),
    ).toEqual([]);
  });
  it("drops unchanged and duplicate edits", () => {
    const before = "Was responsible for the release checklist.";
    expect(
      vetEdits(CV, [
        edit(before, before),
        edit(before, "Owned the release checklist."),
        edit(before, "Ran the release checklist."),
      ]),
    ).toHaveLength(1);
  });
});

describe("scoring", () => {
  const reqs = [
    { label: "React", level: "strong" as const },
    { label: "Performance", level: "weak" as const },
    { label: "Mentoring", level: "weak" as const },
    { label: "GraphQL", level: "missing" as const },
  ];
  it("scores the share of requirements with evidence", () => {
    expect(baseScore(reqs)).toBe(50);
    expect(baseScore([])).toBe(0);
  });
  it("lifts a weak requirement once, then gives small gains", () => {
    expect(
      editGains(reqs, [
        { tag: "Performance" },
        { tag: "performance" },
        { tag: "Role fit" },
      ]),
    ).toEqual([13, 2, 2]);
  });
  it("adds accepted gains and caps at 100", () => {
    expect(
      currentScore(50, [
        { gain: 13, status: "ACCEPTED" },
        { gain: 13, status: "PENDING" },
      ]),
    ).toBe(63);
    expect(currentScore(95, [{ gain: 13, status: "ACCEPTED" }])).toBe(100);
  });
  it("shows a weak requirement as strong after its edit is accepted", () => {
    const shown = shownRequirements(reqs, [
      { tag: "Performance", status: "ACCEPTED" },
    ]);
    expect(shown[1]).toMatchObject({ level: "strong", improved: true });
    expect(shown[2]).toMatchObject({ level: "weak", improved: false });
  });
});

describe("applyEdits", () => {
  it("replaces accepted lines in the CV", () => {
    const out = applyEdits(CV, [
      {
        before: "Was responsible for the release checklist.",
        after: "Owned the release checklist.",
      },
    ]);
    expect(out).toContain("- Owned the release checklist.");
    expect(out).not.toContain("Was responsible");
  });
});

describe("demo mode", () => {
  it("reads role, company and location from the first line", () => {
    expect(
      guessHeading(
        "Senior Frontend Engineer, Northwind Labs (Remote, EU)\nWe are hiring",
      ),
    ).toEqual({
      role: "Senior Frontend Engineer",
      company: "Northwind Labs",
      location: "Remote, EU",
    });
  });
  it("grades requirements by how often the CV mentions them", () => {
    const a = demoAnalysis(
      "We need React, React and more React, plus GraphQL and mentoring.",
      CV,
    );
    expect(a.requirements.find((r) => r.label === "React")?.level).toBe("weak");
    expect(a.missing).toContain("GraphQL");
    expect(vetEdits(CV, a.edits)[0]?.after).toBe(
      "Owned the release checklist.",
    );
  });
});

describe("diffWords", () => {
  it("marks removed and added words", () => {
    const parts = diffWords("used by 4 teams", "adopted by 4 teams");
    expect(parts[0]).toEqual({ text: "used", kind: "del" });
    expect(parts[1]).toEqual({ text: "adopted", kind: "add" });
    expect(parts.at(-1)?.kind).toBe("same");
  });
});
