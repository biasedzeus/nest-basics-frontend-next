# GetHired

A job application copilot. Paste a job posting and your CV; GetHired scores the match, suggests rewrites for your bullet points, drafts a cover letter and tracks every application on a board.

It never invents experience: every suggested edit must rewrite a line that is already in your CV and may not add a number your CV lacks. That rule is enforced in code (`src/features/ai/guard.ts`), not only in the prompt.

## Stack

Next.js 16 (App Router, server actions, route handlers), React 19, Tailwind 4, Prisma 7 on Postgres, Groq (`openai/gpt-oss-120b`, JSON mode) for the AI. No separate API server.

## Run it

```bash
pnpm install
cp .env.example .env   # set SESSION_SECRET; GROQ_API_KEY is optional
pnpm db:local          # local Postgres (PGlite) on :5441, keep it running
pnpm db:migrate
pnpm db:seed           # demo account: demo@gethired.dev / demo1234
pnpm dev               # http://localhost:3307
```

Without `GROQ_API_KEY` the app runs in demo mode: a keyword matcher stands in for the model, so every screen still works.

## How it works

- `src/features/ai/analyse.ts`: one model call reads the posting and CV and returns requirements, missing keywords and suggested edits as JSON, validated with zod.
- `src/features/ai/guard.ts`: drops any edit whose "before" is not in the CV or whose "after" adds new numbers; computes the match score deterministically.
- `src/features/applications/posting.ts`: fetches a posting from a link, refusing private network addresses.
- `src/features/resumes/extract.ts`: reads PDF, Word and text CVs.
- `pnpm check`: lint, types, formatting and unit tests.
