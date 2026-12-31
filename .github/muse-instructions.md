# Copilot / agent instructions

Before writing any code in this repository, read and follow `AGENTS.md` at the repo root (binding rules for agents), plus `CONTRIBUTING.md`, `brand.md`, and `docs/DATA_INTEGRITY.md`.

Non‑negotiables:

- `main` is protected — work on a `feat/`/`fix/` branch and land changes via PR with both CI checks green. Never push directly to `main` or bypass checks.
- Run `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build` (and Playwright E2E for UI changes, verified in a real browser) before claiming work is done. Report only checks you actually ran.
- Challenge records in `docs/CHALLENGES_2027_SOURCE.ts` / `src/lib/challenges-data.ts` are canonical — never invent, retitle, redate, or re‑platform a challenge without an organizer decision linked in the PR.
- Never fabricate showcase entries, participants, testimonials, metrics, or demo links. Submissions go through the GitHub issue form and maintainer curation only.
- Logo is “UC” with the lowercase `unnamedcodes` lockup; the mascot is supporting illustration, never the logo. X handle: `@unnamedcodes`.
- No secrets, `.env` files, or build artifacts in commits.
