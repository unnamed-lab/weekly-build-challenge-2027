# Unnamed Codes — Weekly Build Challenge 2027

**One real app. Six days. Ship by Saturday.**

52 weekly, production-minded web and mobile app challenges for developers in 2027. Every Monday a new brief drops (09:00 Africa/Lagos); every Saturday participants demo their finished, deployed app live (10:00 WAT). The year runs from Monday, January 4, 2027 to the capstone showcase on Saturday, January 1, 2028.

Live site: **https://challenge.unnamedcodes.space**

## What's inside

| Route | Purpose |
|---|---|
| `/` | Home — current/next challenge, live countdown, the Mon→Sat rhythm, quarter overview, and platform counts calculated from the data (39 Web · 13 Mobile). |
| `/challenges` | All 52 challenges with working filters: quarter, platform, live status (Upcoming / In progress / Showcase day / Completed), and text search — plus a useful empty state and reset. |
| `/challenges/[slug]` | Shareable brief page per week: case study to study, must-have checklist, Do/Don'ts, acceptance expectations, copyable summary, prev/next navigation, and per-challenge Open Graph images. |
| `/schedule` | The full year grouped by quarter (Q1–Q4, 13 weeks each) with exact Monday/Saturday dates. |
| `/standards` | The shared engineering bar for submissions and the judging rubric (completeness 25%, correctness 25%, UX/accessibility 20%, testing 15%, docs/observability 10%, demo 5%). |
| `/showcase` | Saturday showcase hub: presentation instructions, submission checklist, and curated entries (empty until real projects are approved — nothing fabricated). |
| `/how-it-works` | The weekly participation workflow: Monday research → Tue–Thu build → Friday hardening → Saturday demo. |

## Stack

- **Next.js 16 (App Router) + React 19 + TypeScript (strict)**
- **Tailwind CSS v4** with a neo-brutalist token system (graph-paper field, thick ink borders, hard offset shadows, candy orange/blue/lime/pink) in `src/app/globals.css`
- **Archivo** display type + Inter body + JetBrains Mono labels via `next/font`
- **Lucide** icons (plus a small inline GitHub mark — lucide dropped brand icons)
- **Zod** schema validation for the challenge dataset
- **Vitest** unit tests (data invariants, slugs, Africa/Lagos status/countdown boundaries, filtering) and **Playwright** E2E (desktop + mobile projects)
- No database, auth, or API keys — the challenge library is static, typed, locally maintained content (`src/lib/challenges-data.ts`, sourced verbatim from `docs/CHALLENGES_2027_SOURCE.ts`).

## Run it locally

```bash
pnpm install
pnpm dev        # http://localhost:3000
```

Quality gates (all must pass before deploy):

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build
pnpm test:e2e   # builds + starts the app, runs Playwright (desktop & mobile)
```

## Project structure

```
src/
  app/            routes: /, /challenges, /challenges/[slug], /schedule,
                  /standards, /showcase, /how-it-works + sitemap/robots/OG
  components/     header/footer, challenge card, directory (filters),
                  current-week panel + countdown, status badge, copy summary
  lib/
    challenges-data.ts   the 52 records (verbatim copy of docs/CHALLENGES_2027_SOURCE.ts)
    challenges.ts        slugs, Africa/Lagos status + countdown, filters, Zod validation
    showcase.ts          typed curated showcase entries (empty until approved submissions)
    site.ts              names, URLs, GitHub links
    use-now.ts           shared hydration-safe clock hooks
docs/
  CHALLENGES_2027_SOURCE.ts  supplied source records (canonical input)
  DATA_INTEGRITY.md          calendar invariants + the 38/14 vs 39/13 count discrepancy
  MAINTAINING_CHALLENGES.md  how to edit data safely
  DEPLOYMENT.md              Vercel CLI + custom-domain runbook
e2e/              Playwright specs
```

## Submit a Saturday showcase project

No separate account needed — submissions go through GitHub:

1. Read [`CONTRIBUTING.md`](./CONTRIBUTING.md) and the [engineering standards](https://challenge.unnamedcodes.space/standards).
2. Open the repo's **“Showcase submission” issue form** with your deployed URL, repository URL, screenshots/demo link, and a short note on your engineering decisions.
3. Maintainers review and curate approved entries onto the showcase page (`src/lib/showcase.ts`).

## Data integrity note

The supplied summary described 38 Web / 14 Mobile challenges, but the 52 records themselves contain **39 Web / 13 Mobile**. We preserve the records exactly as supplied and document the discrepancy in [`docs/DATA_INTEGRITY.md`](./docs/DATA_INTEGRITY.md) instead of silently flipping a week's platform.

## Deployment

Deployed with the Vercel CLI as project `unnamedcodes-weekly-build-challenge-2027`, production domain `challenge.unnamedcodes.space`. See [`docs/DEPLOYMENT.md`](./docs/DEPLOYMENT.md) for the full runbook and domain-safety rules.

## License

Public source for the Unnamed Codes community. No license file is asserted yet — reuse rights beyond viewing are not granted until maintainers add one. Case-study product names (Airbnb, Stripe, Linear, …) belong to their owners and are referenced for study only.
