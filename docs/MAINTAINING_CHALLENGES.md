# Maintaining challenge data

## Files

| File | Role |
|---|---|
| `docs/CHALLENGES_2027_SOURCE.ts` | Supplied canonical records. Edit here first. |
| `src/lib/challenges-data.ts` | Exact copy consumed by the app. Keep byte-identical content (types + `CHALLENGE_2027`). |
| `src/lib/challenges.ts` | Derived logic: slugs, status, countdown, filters, `validateChallenges()`. |

To sync a source edit into the app copy:

```powershell
Copy-Item docs\CHALLENGES_2027_SOURCE.ts src\lib\challenges-data.ts -Force
```

## Rules (tests enforce them)

1. Exactly 52 records, weeks 1–52 once each.
2. `startDate` Monday, `endDate` Saturday, `YYYY-MM-DD`; Mon→Sat span; next week starts the following Monday.
3. Boundary dates stay `2027-01-04` → `2028-01-01` unless organizers republish the whole calendar (then update the boundary expectations in `src/lib/challenges.ts` + tests deliberately).
4. Quarter = 13-week blocks (Q1 1–13, Q2 14–26, Q3 27–39, Q4 40–52).
5. Title/brief/caseStudy non-empty; ≥1 must-have, ≥1 do, ≥1 don't per week.
6. Slugs must stay unique — they are derived from titles, so retitling changes the URL. Avoid retitling published weeks.

## After any edit

```bash
pnpm test        # data invariants, slugs, status/countdown, filters
pnpm build       # regenerates all 52 static challenge pages + sitemap
```

If the platform-count discrepancy (39 Web / 13 Mobile in records vs 38/14 in the original summary — see `DATA_INTEGRITY.md`) is ever resolved by organizers, record the decision here and in `DATA_INTEGRITY.md`, change only the intended record(s), and let `platformCounts()` flowing into the UI follow automatically. Never hardcode counts in components.
