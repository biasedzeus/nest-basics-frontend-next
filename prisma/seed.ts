/**
 * Rebuilds the demo account: one CV and nine applications across the board.
 *   pnpm db:seed   → sign in as demo@gethired.dev / demo1234
 * Names, companies and postings are invented.
 */
import "dotenv/config";
import bcrypt from "bcryptjs";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient, type Stage } from "../src/generated/prisma/client";
import { baseScore, editGains } from "../src/features/ai/guard";
import type { Level } from "../src/features/ai/types";

const db = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL! }),
});

const daysAgo = (d: number) => new Date(Date.now() - d * 86_400_000);

const CV = `Jordan Reyes
Frontend engineer · Lisbon, Portugal · jordan.reyes@example.com

Summary
Frontend engineer with 6 years of experience building web apps.

Experience
Halden Systems, Senior Frontend Engineer, 2022 to 2026
- Rebuilt the checkout flow in React, improving load time from 4.1s to 1.9s for 40k monthly users.
- Led the shared component library, used by 4 teams, and helped 3 junior engineers ship their first releases.
- Was responsible for the accessibility audit of the customer dashboard, fixing 60 issues.
- Worked on a typed REST client in TypeScript that replaced hand-written fetch calls.

Brightwell Studio, Frontend Engineer, 2020 to 2022
- Built marketing sites and a booking app in React and Next.js for 12 clients.
- Wrote unit and end-to-end tests that cut release regressions by half.

Skills
React, TypeScript, Next.js, Tailwind CSS, Testing Library, Playwright, Figma, Git

Education
BSc Computer Science, University of Porto, 2019`;

const posting = (role: string, company: string, place: string, asks: string) =>
  `${role}, ${company} (${place})

${company} is hiring a ${role}. ${asks}

What you will do
- Own features from idea to release with a small product team.
- Keep the product fast, accessible and well tested.
- Share what you know and review other engineers' work.

What we are looking for
- Several years of professional experience with React and TypeScript.
- Evidence that you care about performance and accessibility.
- Clear written communication in English.`;

type Req = [string, Level];
type Seed = {
  role: string;
  company: string;
  place: string;
  asks: string;
  stage: Stage;
  created: number;
  applied?: number;
  nextStep?: string;
  reqs: Req[];
  missing: string[];
  edits: { tag: string; before: string; after: string; accepted?: boolean }[];
  letter?: boolean;
};

const E = {
  perf: {
    tag: "Performance",
    before:
      "Rebuilt the checkout flow in React, improving load time from 4.1s to 1.9s for 40k monthly users.",
    after:
      "Rebuilt the checkout flow in React, cutting load time from 4.1s to 1.9s for 40k monthly users.",
  },
  mentor: {
    tag: "Mentoring",
    before:
      "Led the shared component library, used by 4 teams, and helped 3 junior engineers ship their first releases.",
    after:
      "Led the shared component library adopted by 4 teams, and mentored 3 junior engineers through their first releases.",
  },
  a11y: {
    tag: "Accessibility",
    before:
      "Was responsible for the accessibility audit of the customer dashboard, fixing 60 issues.",
    after:
      "Owned the accessibility audit of the customer dashboard, fixing 60 issues.",
  },
  api: {
    tag: "Role fit",
    before:
      "Worked on a typed REST client in TypeScript that replaced hand-written fetch calls.",
    after:
      "Built a typed REST client in TypeScript that replaced hand-written fetch calls.",
  },
};

const APPS: Seed[] = [
  {
    role: "Senior Frontend Engineer",
    company: "Northwind Labs",
    place: "Remote, EU",
    asks: "You will own our customer dashboard in React and TypeScript, care about performance and accessibility, mentor two junior engineers and work with our GraphQL API.",
    stage: "SAVED",
    created: 2,
    reqs: [
      ["React + TypeScript", "strong"],
      ["Design systems", "strong"],
      ["Performance", "weak"],
      ["Mentoring", "weak"],
      ["GraphQL", "missing"],
    ],
    missing: ["GraphQL", "Core Web Vitals"],
    edits: [{ ...E.perf, accepted: true }, E.mentor, E.api],
  },
  {
    role: "Staff UI Engineer",
    company: "Corvid Health",
    place: "Berlin",
    asks: "You will set frontend direction across three teams, lead architecture reviews and work closely with clinicians. Experience in healthcare and with Vue is a plus.",
    stage: "SAVED",
    created: 5,
    nextStep: "Closes in 4 days",
    reqs: [
      ["React + TypeScript", "strong"],
      ["Architecture", "weak"],
      ["Leadership", "weak"],
      ["Healthcare", "missing"],
      ["Vue", "missing"],
    ],
    missing: ["Vue", "Healthcare", "Architecture reviews"],
    edits: [E.mentor, E.api],
  },
  {
    role: "Frontend Engineer",
    company: "Tidewater",
    place: "Remote",
    asks: "You will build booking flows in React and Next.js, write tests and keep pages accessible.",
    stage: "SAVED",
    created: 1,
    reqs: [
      ["React + Next.js", "strong"],
      ["Testing", "strong"],
      ["Accessibility", "weak"],
      ["Performance", "strong"],
    ],
    missing: [],
    edits: [
      { ...E.a11y, accepted: true },
      { ...E.perf, accepted: true },
    ],
    letter: true,
  },
  {
    role: "Product Engineer",
    company: "Alder & Finch",
    place: "London",
    asks: "You will ship product features end to end, talk to customers and work across React and a Node.js backend.",
    stage: "APPLIED",
    created: 16,
    applied: 9,
    reqs: [
      ["React + TypeScript", "strong"],
      ["Testing", "strong"],
      ["Product sense", "weak"],
      ["Node.js", "missing"],
      ["Performance", "strong"],
    ],
    missing: ["Node.js"],
    edits: [
      { ...E.perf, accepted: true },
      { ...E.api, accepted: true },
    ],
    letter: true,
  },
  {
    role: "Senior React Engineer",
    company: "Pinecrest",
    place: "Remote, EU",
    asks: "You will modernise a large React codebase, improve performance and introduce a design system.",
    stage: "APPLIED",
    created: 8,
    applied: 3,
    reqs: [
      ["React + TypeScript", "strong"],
      ["Design systems", "strong"],
      ["Performance", "weak"],
      ["Legacy code", "missing"],
      ["Mentoring", "weak"],
    ],
    missing: ["Migration"],
    edits: [{ ...E.perf, accepted: true }, E.mentor],
  },
  {
    role: "Design Systems Engineer",
    company: "Lumenfield",
    place: "Amsterdam",
    asks: "You will run our component library, work with designers in Figma and make accessibility the default.",
    stage: "APPLIED",
    created: 20,
    applied: 12,
    reqs: [
      ["Design systems", "strong"],
      ["Accessibility", "weak"],
      ["Figma", "strong"],
      ["React + TypeScript", "strong"],
    ],
    missing: [],
    edits: [
      { ...E.a11y, accepted: true },
      { ...E.mentor, accepted: true },
    ],
    letter: true,
  },
  {
    role: "Frontend Lead",
    company: "Marlow Studio",
    place: "Lisbon",
    asks: "You will lead a team of five frontend engineers, mentor them and set quality standards for client projects.",
    stage: "INTERVIEW",
    created: 24,
    applied: 18,
    nextStep: "Technical round, Thu 3pm",
    reqs: [
      ["React + Next.js", "strong"],
      ["Mentoring", "weak"],
      ["Leadership", "weak"],
      ["Client work", "strong"],
      ["Testing", "strong"],
    ],
    missing: ["People management"],
    edits: [
      { ...E.mentor, accepted: true },
      { ...E.api, accepted: true },
    ],
    letter: true,
  },
  {
    role: "Full-stack Engineer",
    company: "Quillby",
    place: "Remote",
    asks: "You will work across React, Node.js and PostgreSQL on a writing tool used by publishers.",
    stage: "INTERVIEW",
    created: 30,
    applied: 22,
    reqs: [
      ["React + TypeScript", "strong"],
      ["Node.js", "missing"],
      ["PostgreSQL", "missing"],
      ["Testing", "strong"],
      ["Performance", "weak"],
    ],
    missing: ["Node.js", "PostgreSQL"],
    edits: [
      { ...E.perf, accepted: true },
      { ...E.api, accepted: true },
    ],
  },
  {
    role: "Senior Frontend Engineer",
    company: "Bramble Pay",
    place: "Remote, EU",
    asks: "You will own the checkout experience for a payments product, with a focus on performance and accessibility.",
    stage: "OFFER",
    created: 38,
    applied: 31,
    nextStep: "Reply by 18 Dec",
    reqs: [
      ["React + TypeScript", "strong"],
      ["Checkout flows", "strong"],
      ["Performance", "weak"],
      ["Accessibility", "weak"],
      ["Payments", "missing"],
    ],
    missing: ["PCI compliance"],
    edits: [
      { ...E.perf, accepted: true },
      { ...E.a11y, accepted: true },
      { ...E.api, accepted: true },
    ],
    letter: true,
  },
];

function letterFor(app: Seed) {
  const used = app.edits.filter((e) => e.accepted).slice(0, 2);
  const gap = app.reqs.find(([, level]) => level === "missing")?.[0];
  const text = [
    `Dear ${app.company} team,`,
    `The ${app.role} role is close to the work I have enjoyed most over the last four years at Halden Systems.`,
    ...used.map((e) => `[[${e.after.replace(/\.$/, "")}]].`),
    gap
      ? `I have not worked with ${gap} in production yet, and I would expect to pick it up quickly.`
      : "",
    "I would be glad to walk you through that work in more detail.",
    "Kind regards,\nJordan Reyes",
  ]
    .filter(Boolean)
    .join("\n\n");
  const proof = [
    ...used.map((e) => ({
      claim: e.after.replace(/\.$/, ""),
      source: e.before,
      backed: true,
    })),
    ...(gap
      ? [{ claim: `${gap} gap`, source: "Stated openly", backed: false }]
      : []),
  ];
  return { text, proof };
}

async function main() {
  await db.user.deleteMany({ where: { email: "demo@gethired.dev" } });
  const user = await db.user.create({
    data: {
      name: "Jordan Reyes",
      email: "demo@gethired.dev",
      passwordHash: await bcrypt.hash("demo1234", 10),
    },
  });
  const resume = await db.resume.create({
    data: {
      ownerId: user.id,
      name: "Frontend CV",
      text: CV,
      createdAt: daysAgo(40),
    },
  });

  for (const app of APPS) {
    const requirements = app.reqs.map(([label, level]) => ({ label, level }));
    const gains = editGains(requirements, app.edits);
    const letter = app.letter ? letterFor(app) : null;
    await db.application.create({
      data: {
        ownerId: user.id,
        resumeId: resume.id,
        resumeText: CV,
        role: app.role,
        company: app.company,
        location: app.place,
        postingText: posting(app.role, app.company, app.place, app.asks),
        stage: app.stage,
        baseScore: baseScore(requirements),
        requirements,
        missing: app.missing,
        analysedBy: "groq",
        nextStep: app.nextStep ?? "",
        appliedAt: app.applied === undefined ? null : daysAgo(app.applied),
        createdAt: daysAgo(app.created),
        letter: letter?.text ?? "",
        letterProof: letter?.proof ?? [],
        edits: {
          create: app.edits.map((edit, position) => ({
            tag: edit.tag,
            before: edit.before,
            after: edit.after,
            position,
            gain: gains[position],
            status: edit.accepted ? "ACCEPTED" : "PENDING",
          })),
        },
      },
    });
  }
  console.log(`Seeded demo@gethired.dev with ${APPS.length} applications.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => db.$disconnect());
