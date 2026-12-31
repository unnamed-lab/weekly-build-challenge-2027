# Data integrity report — 2027 challenge schedule

## Source

`docs/CHALLENGES_2027_SOURCE.ts` is the complete 52-record specification supplied for this project (types `Platform`, `Quarter`, `WeeklyChallenge`; export `CHALLENGE_2027`). The application consumes it verbatim via `src/lib/challenges-data.ts` (an exact copy) and adds slugs/status/filters in `src/lib/challenges.ts`. No challenge was added, removed, retitled, or re-dated.

## Verified invariants (enforced by `src/lib/__tests__/challenges.test.ts` + `validateChallenges()`)

- Exactly **52 records**; week numbers **1–52 each appear once**.
- Every `startDate` is a **Monday** and every `endDate` is a **Saturday** (verified against UTC calendar math, not string assumptions).
- Each week spans exactly Mon→Sat (5-day difference); each week starts the Monday after the previous Saturday (2-day gap).
- First week starts **2027-01-04**; final week ends **2028-01-01** (capstone showcase Saturday).
- Quarter assignment: Q1 = weeks 1–13, Q2 = 14–26, Q3 = 27–39, Q4 = 40–52 (13 each).
- Every record has a title, brief, case study, platform, ≥1 must-have, ≥1 do, and ≥1 don't.
- **No duplicate slugs** (slug = `week-NN-<slugified-title>`).

All 26 unit tests pass against the supplied records.

## Platform count discrepancy (unresolved — intentionally preserved)

- The accompanying summary stated **38 Web / 14 Mobile**.
- Counting the records themselves yields **39 Web / 13 Mobile** (verified by grep over the source and by `platformCounts()` in tests).

**Resolution:** the records are the source of truth. Platform assignments are preserved exactly as supplied; the site displays the calculated 39/13 totals and links here. No week was flipped to force the summary numbers. If organizers intended a different assignment for one week, that is a one-line correction to the source record plus a re-run of `pnpm test` — please open an issue or PR describing the intended week rather than editing counts by hand.

## Scheduling semantics (Africa/Lagos)

- Briefs release **Monday 09:00 WAT**; showcases run **Saturday 10:00 WAT**. Africa/Lagos is fixed UTC+1 (no DST), so countdown targets are computed as 08:00Z / 09:00Z respectively.
- Status for a week: *upcoming* before its Monday, *in-progress* Mon–Fri, *showcase-day* on its Saturday, *completed* after Saturday — all evaluated on the Lagos calendar date (`lagosToday()`), tested at the UTC-boundary (e.g. Sunday 23:30Z = Monday 00:30 WAT).
