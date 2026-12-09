@AGENTS.md

# Project conventions

GetHired is a Next.js 16 job application copilot: it scores a CV against a job posting, suggests honest rewrites, drafts a cover letter and tracks applications on a board. The backend is Next.js only (route handlers and server actions); do not add a separate API server. Read `README.md` for the architecture.

## Commands

- `pnpm dev` (port 3307) · `pnpm check` (lint, types, format, unit tests; run before committing)
- `pnpm db:local`: local Postgres (PGlite) on :5441 when no Postgres is installed
- `pnpm db:seed`: rebuilds the demo; login `demo@gethired.dev` / `demo1234`

## Rules

- Every AI suggestion goes through `vetEdits` in `src/features/ai/guard.ts` before it is stored. An edit must rewrite a line that is in the CV and may not add a number the CV lacks. Keep `tests/guard.test.ts` passing.
- CV and posting text reach the model only through `fence()` in `src/features/ai/groq.ts`, which marks them as data.
- Never fetch a user-supplied URL directly; use `fetchPosting`, which checks the address with `assertSafeTarget`.
- Without `GROQ_API_KEY` the app runs in demo mode (`src/features/ai/demo.ts`). Keep that path working.
