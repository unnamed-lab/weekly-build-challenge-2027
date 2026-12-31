# Deployment runbook (Vercel CLI + custom domain)

Production target:

- **Vercel project:** `unnamedcodes-weekly-build-challenge-2027`
- **Production domain:** `challenge.unnamedcodes.space` (subdomain only — never attach the apex `unnamedcodes.space` to this project)
- **Scheduling timezone:** `Africa/Lagos`

## Pre-deploy checks (must all pass)

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build
pnpm test:e2e   # optional locally; CI runs it
```

## Deploy

```bash
vercel --version
vercel whoami
vercel link --project unnamedcodes-weekly-build-challenge-2027   # creates/links if needed
vercel build --prod
vercel deploy --prebuilt --prod
```

Capture the exact deployment URL printed by the CLI. Then inspect:

```bash
vercel inspect <deployment-url>
vercel logs <deployment-url>
```

Smoke-test the deployed site (homepage, `/challenges`, one `/challenges/[slug]`, `/schedule`, and a 404 route), checking for console errors and broken internal links:

```bash
curl -I https://<deployment-url>/
curl -I https://<deployment-url>/challenges/week-01-hotel-and-accommodation-booking-engine
curl -I https://<deployment-url>/no-such-page   # expect 404
```

## Custom domain: challenge.unnamedcodes.space

```bash
vercel domains list
vercel project ls                                  # confirm the subdomain isn't already attached elsewhere
vercel domains add challenge.unnamedcodes.space unnamedcodes-weekly-build-challenge-2027
vercel domains inspect challenge.unnamedcodes.space
```

Domain-safety rules:

- **Never force-reassign** a domain that already serves another project. If `domains inspect` shows it attached elsewhere, stop and escalate to the domain owner.
- Do **not** change nameservers or edit existing DNS records blindly. If DNS is external (e.g. Cloudflare/registrar), `domains inspect` prints the exact CNAME/A records Vercel expects for `challenge` — create only those, leave unrelated records untouched.
- The domain is “live” only after verification succeeds **and** `https://challenge.unnamedcodes.space/` responds with the deployed app. Report the exact remaining DNS step if registrar access is needed.

## Rollback

Vercel keeps immutable deployments: promote a previous deployment (`vercel promote <url>`) or redeploy the last known-good commit. The site is fully static (no database), so rollback never touches data.
