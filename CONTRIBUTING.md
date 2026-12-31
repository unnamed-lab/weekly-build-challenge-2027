# Contributing

Welcome to the **Unnamed Codes Weekly Build Challenge 2027**. This guide covers two kinds of contribution: shipping your Saturday showcase project, and improving this website/repository itself.

## 1. Submit a showcase project

Showcase submissions use the public GitHub issue form — **no separate account, database, or form service**.

1. **Finish the week properly.** Working core journey on a deployed URL, tests on critical logic, honest README with screenshots and trade-offs. Re-read the [engineering standards](https://challenge.unnamedcodes.space/standards) before submitting.
2. **Open the Showcase submission issue form** (Issues → New issue → “Showcase submission”) and fill in every required field:
   - Developer/team name (how to credit you)
   - Challenge week and title
   - Project title
   - Deployed demo URL
   - Repository URL (public)
   - Screenshots or demo video link
   - Short explanation of key engineering decisions
3. **Maintainers review** the demo live. Approved entries are curated into `src/lib/showcase.ts` via a pull request and appear on https://challenge.unnamedcodes.space/showcase.

Never submit broken demo links, placeholder screenshots, or projects with exposed secrets. If reviewers can't run the core journey, the entry isn't curated yet — fix and comment on your issue.

## 2. Improve the site or data

```bash
pnpm install
pnpm dev      # local development
pnpm lint && pnpm typecheck && pnpm test && pnpm build && pnpm test:e2e
```

- All four quality gates plus E2E must pass. Don't weaken tests or suppress type errors to make CI green.
- **Challenge data** lives in `docs/CHALLENGES_2027_SOURCE.ts` (supplied source) mirrored to `src/lib/challenges-data.ts`. Follow [`docs/MAINTAINING_CHALLENGES.md`](./docs/MAINTAINING_CHALLENGES.md) — calendar invariants are enforced by tests.
- Keep the design system consistent: tokens in `src/app/globals.css`, real buttons/links, visible focus, AA contrast, light + dark themes, `prefers-reduced-motion` respected.
- UI changes must be exercised in a real browser (Playwright E2E covers the critical paths; add a spec when you add a flow).

## Working with AI agents

This repo welcomes agent‑assisted contributions under the same rules as human ones — see **[`AGENTS.md`](./AGENTS.md)** ("Agent instructions"), which is binding on any AI agent working here. In short: branch → PR → both CI checks green; run every quality gate yourself and report only what you actually ran; verify UI in a real browser; never invent challenge data, showcase entries, people, metrics, or demo links; never commit secrets. If you're driving an agent, paste it the AGENTS.md rules (or point it at the repo) and check its claimed verification against the actual CI run.

## 3. Pull requests

- One logical change per PR; describe what changed and how you verified it (commands + results, screenshots for UI).
- Use the PR template. Link the related issue/week where relevant.
- Never commit `.env` files, credentials, tokens, private keys, build artifacts (`.next/`, `node_modules/`), or `.vercel/` state.

## Code conventions

- TypeScript strict; PascalCase types/components, camelCase functions, SCREAMING_SNAKE constants, kebab-case file names.
- No `any` without a justification comment; prefer named exports; server components by default, client components only for interaction (filters, countdown, theme, copy).
- Comments explain *why*, not *what*; delete commented-out code.

## Conduct

Participation follows the [Contributor Covenant](./CODE_OF_CONDUCT.md). Be direct about engineering; be kind to people.
