# GitHub labels & issue conventions

Apply labels consistently so showcases and fixes are easy to triage.

## Labels

| Label | Color intent | Use for |
|---|---|---|
| `showcase-submission` | lime | Issue-form submissions awaiting review/curation |
| `showcase-approved` | blue | Reviewed and curated onto /showcase |
| `showcase-changes-requested` | orange | Demo/README needs fixes before curation |
| `week-NN` (placeholder text `week-01` … `week-52`) | grey | Ties an issue/PR to a specific challenge week |
| `data-integrity` | pink | Schedule/record problems (counts, dates, slugs) |
| `bug` | red | Broken pages, filters, links, or incorrect status |
| `enhancement` | blue | New pages, filters, or site features |
| `documentation` | grey | README/docs/runbook improvements |
| `dependencies` | grey | Dependabot bumps |
| `good first issue` | green | Small, well-scoped starter site tasks |

## Conventions

- One showcase submission per issue; include the week in the title, e.g. `Showcase — Week 07: Flash-Sale E-Commerce`.
- Data fixes: reference the affected week number and cite `docs/DATA_INTEGRITY.md` when a count/date invariant is involved.
- PRs that change challenge data must link the organizing decision (issue) that authorized the change.
