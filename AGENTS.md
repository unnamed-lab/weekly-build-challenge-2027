<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# Agent instructions — Weekly Build Challenge 2027 (unnamedcodes)

These instructions bind any AI agent (or human using one) working in this repo. They supplement `CONTRIBUTING.md`; when they conflict, the stricter rule wins. Read `README.md`, `CONTRIBUTING.md`, `brand.md`, and `docs/DATA_INTEGRITY.md` before changing anything.

## 1. Contribution process is mandatory — no direct pushes to `main`

`main` is protected: changes land **only via pull request** with both CI checks green (`Lint, typecheck, test, build` and `Playwright E2E`). Agents must:

1. Branch from `main`: `feat/<short-name>`, `fix/<short-name>`, or `docs/<short-name>`.
2. Make small, logical, vertically‑complete changes; commit in segments (scaffold → data → UI → docs/tests), never one giant dump.
3. Open a PR using `.github/pull_request_template.md`, linking the issue/week it serves, and listing the verification actually run.
4. Never force‑push, never bypass checks, never merge your own PR if a reviewer/maintainer is available. Admin bypass exists for emergencies only — do not use it for routine work.
5. Never commit `.env*`, tokens, keys, `.vercel/`, `.next/`, `node_modules/`, Playwright artifacts, or screenshots containing secrets/PII.

## 2. Verification gates (run all, report truthfully)

```bash
pnpm lint && pnpm typecheck && pnpm test && pnpm build
pnpm test:e2e   # against a running production server when a dev server shares .next
```

- UI changes must additionally be exercised in a real browser (Playwright MCP or the E2E suite): desktop + 390px mobile, dark mode, empty/error states, console clean. Screenshots are evidence — look at them.
- Never delete/weaken failing tests, suppress type errors, or mark an unrun check as passed. If a gate cannot run, say exactly which and why.
- Do not run `next build` while another `next dev/build` shares this `.next` directory; use a separate port/server for E2E (`PLAYWRIGHT_BASE_URL`).

## 3. Challenge data integrity

- Canonical records: `docs/CHALLENGES_2027_SOURCE.ts`, mirrored byte‑for‑byte to `src/lib/challenges-data.ts`. Edit the source, then copy — never hand‑edit only one.
- **Never invent, retitle, redate, or re‑platform a challenge.** Record changes require an organizer decision linked in the PR. The known discrepancy (summary 38 Web/14 Mobile vs records **39 Web/13 Mobile**) stays documented in `docs/DATA_INTEGRITY.md` until organizers resolve it — do not "fix" counts in code or copy.
- Calendar invariants are test‑enforced (52 weeks, Mon–Sat, 2027‑01‑04→2028‑01‑01, 13/quarter, unique slugs). Run `pnpm test` after any data touch. Follow `docs/MAINTAINING_CHALLENGES.md`.

## 4. Showcase submissions (participants & their agents)

- Submit **only your own finished project** via the GitHub issue form (`.github/ISSUE_TEMPLATE/showcase-submission.yml`): deployed URL must be live and the core journey must run on it — verify with a real browser fetch before submitting.
- Never fabricate participants, testimonials, stats, screenshots, demo links, or "approved" entries. `src/lib/showcase.ts` stays empty until a maintainer curates a reviewed submission via PR.
- Agents drafting submissions must use only facts from the project's repo/README; no invented metrics, users, or outcomes. If the demo is broken, fix it first, then submit.

## 5. Brand & UI rules

- Logo is **"UC"** (orange tile, black border) with the lowercase `unnamedcodes` lockup. The mascot is a supporting illustration (hero, 404, empty states, story share cards) — **never the logo**, never in the header/footer mark or favicon.
- Detected design system: graph‑paper field, 2px ink borders, hard offset shadows, candy orange/blue/lime/pink, Archivo/Inter/JetBrains Mono — tokens in `src/app/globals.css`, rationale in `brand.md`/`DESIGN.md`. No new fonts/colours outside tokens; no gradients/glass/glow; no emoji‑as‑icons.
- X handle is `@unnamedcodes` (`https://x.com/unnamedcodes`) — the only sanctioned social handle; do not invent others.
- `FigmaCursor` replaces the native cursor only on fine pointers without reduced‑motion, and never inside text fields. Keep it that way; respect `prefers-reduced-motion` everywhere.
- Server components by default; client components only for interaction (filters, countdown, theme, copy, cursor). Real `<button>`/`<a>`, visible focus, ≥44px targets, AA contrast in both themes.

## 6. Stack & code conventions

Next.js 16 App Router + React 19 + TypeScript strict + Tailwind v4 + Zod + Vitest + Playwright. pnpm version comes from `packageManager` in `package.json` — never pin pnpm again in CI. Read `node_modules/next/dist/docs/` before using unfamiliar Next APIs (the block at the top of this file). No `any` without justification, named exports preferred, comments explain *why* only.

## 7. Deployment

Production deploys via the connected Vercel project (`unnamedcodes-weekly-build-challenge-2027`); domain `challenge.unnamedcodes.space` attaches there. Never force‑reassign domains, never edit DNS/nameservers on a user's behalf, and never claim the custom domain is live until `vercel domains verify` passes and the URL was fetched successfully. Follow `docs/DEPLOYMENT.md`.

## 8. Honesty rules for agents (non‑negotiable)

Evidence before claims: run the command, read the output, then report. Distinguish *pushed* / *CI green* / *deployed* / *live on domain* — never collapse them. If blocked by auth, DNS, or tooling, finish everything else safely completable and report the precise blocker + exact command the human must run.
