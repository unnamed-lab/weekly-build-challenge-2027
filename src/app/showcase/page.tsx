import type { Metadata } from "next";
import { Presentation, Rocket } from "@/components/icons";
import { GithubIcon as Github } from "@/components/github-icon";
import { SHOWCASE_ENTRIES } from "@/lib/showcase";
import { GITHUB_URL, SHOWCASE_ISSUE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Saturday Showcase",
  description:
    "Present your finished Weekly Build Challenge project every Saturday. Submission checklist and the GitHub showcase workflow — no separate account needed.",
  alternates: { canonical: "/showcase" },
};

const CHECKLIST = [
  "The deployed demo URL opens and the core user journey works (not a placeholder page).",
  "Repository URL is public and the README's setup instructions actually run.",
  "README includes screenshots, architecture decisions, trade-offs, and known limitations.",
  "No secrets, tokens, or personal data anywhere in the repo or screenshots.",
  "Critical business logic has automated tests, and the test command is documented.",
  "Demo/seed account or one-click demo data so reviewers can get in immediately.",
  "A 3–5 minute live demo path rehearsed: happy path first, then your hardest engineering decision.",
] as const;

const REQUIRED_FIELDS = [
  { field: "Developer / team name", detail: "How you want to be credited on the showcase page." },
  { field: "Challenge week", detail: "Week number (1–52) and, ideally, the challenge title." },
  { field: "Project title", detail: "The name of what you built." },
  { field: "Deployed URL", detail: "The live demo link reviewers will open." },
  { field: "Repository URL", detail: "Public source repository." },
  { field: "Screenshots or demo video", detail: "Real screenshots of the running app, or a short demo recording link." },
  { field: "Engineering decisions", detail: "A short explanation of the key decisions and trade-offs." },
] as const;

export default function ShowcasePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <p className="font-mono text-xs font-semibold tracking-widest text-accent uppercase">
        Showcase · Saturdays 10:00 WAT
      </p>
      <h1 className="mt-2 font-serif text-5xl font-semibold">Saturday showcase</h1>
      <p className="mt-4 max-w-2xl leading-relaxed text-muted">
        Every Saturday we demo what was built that week: the real deployed app,
        live, with the engineering decisions behind it. No slide decks about
        apps that don&apos;t run.
      </p>

      <section aria-labelledby="present-heading" className="mt-10 border-2 border-border bg-surface rounded-2xl shadow-[5px_5px_0_var(--hard-shadow)] p-5 sm:p-6">
        <h2 id="present-heading" className="flex items-center gap-2 font-serif text-2xl font-semibold">
          <Presentation className="h-6 w-6 text-accent" aria-hidden />
          How to present
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 leading-relaxed text-muted">
          <li>Open the deployed app and run the core journey first — before talking.</li>
          <li>Show the hardest edge case from the brief (race, offline sync, timezone, money math).</li>
          <li>Walk through one architecture decision and one trade-off you&apos;d revisit.</li>
          <li>Close with your retrospective: what broke, what the reference product taught you, next week&apos;s plan.</li>
        </ol>
      </section>

      <section aria-labelledby="submit-heading" className="mt-10">
        <h2 id="submit-heading" className="flex items-center gap-2 font-serif text-3xl font-semibold">
          <Rocket className="h-7 w-7 text-accent" aria-hidden />
          Submit your project
        </h2>
        <p className="mt-3 leading-relaxed text-muted">
          Submissions go through the public GitHub repository — no separate
          account or database. Open the showcase submission issue form (or a
          pull request adding your entry under review), and maintainers curate
          approved entries onto this page.
        </p>

        <div className="mt-5 grid gap-6 md:grid-cols-2">
          <div className="border-2 border-border bg-surface rounded-2xl shadow-[5px_5px_0_var(--hard-shadow)] p-5">
            <h3 className="font-serif text-xl font-semibold">Before you submit</h3>
            <ul className="mt-3 space-y-2.5">
              {CHECKLIST.map((item) => (
                <li key={item} className="flex gap-2 text-sm leading-relaxed text-muted">
                  <span aria-hidden className="mt-0.5 text-accent">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="border-2 border-border bg-surface rounded-2xl shadow-[5px_5px_0_var(--hard-shadow)] p-5">
            <h3 className="font-serif text-xl font-semibold">Include these fields</h3>
            <dl className="mt-3 space-y-2.5">
              {REQUIRED_FIELDS.map((item) => (
                <div key={item.field}>
                  <dt className="text-sm font-semibold">{item.field}</dt>
                  <dd className="text-sm leading-relaxed text-muted">{item.detail}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={SHOWCASE_ISSUE_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-accent rounded-xl shadow-[3px_3px_0_var(--hard-shadow)] px-5 text-sm font-semibold text-accent-contrast"
          >
            <Github className="h-4 w-4" aria-hidden />
            Submit via GitHub issue form
          </a>
          <a
            href={`${GITHUB_URL}/blob/main/CONTRIBUTING.md`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center rounded-xl border-2 border-border bg-surface px-5 text-sm font-semibold hover:border-accent"
          >
            Read the contribution guide
          </a>
        </div>
      </section>

      <section aria-labelledby="curated-heading" className="mt-14">
        <h2 id="curated-heading" className="font-serif text-3xl font-semibold">
          Curated showcases
        </h2>
        {SHOWCASE_ENTRIES.length > 0 ? (
          <ul className="mt-5 space-y-4">
            {SHOWCASE_ENTRIES.map((entry) => {
              return (
                <li key={`${entry.weekNumber}-${entry.projectTitle}`} className="border-2 border-border bg-surface rounded-2xl shadow-[5px_5px_0_var(--hard-shadow)] p-5">
                  <p className="font-mono text-xs text-muted">
                    Week {entry.weekNumber} · {entry.developerOrTeam}
                  </p>
                  <h3 className="mt-1 font-serif text-xl font-semibold">{entry.projectTitle}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{entry.summary}</p>
                  <div className="mt-3 flex flex-wrap gap-3 text-sm font-semibold text-accent">
                    <a href={entry.deployedUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center">
                      Live demo
                    </a>
                    <a href={entry.repositoryUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center">
                      Repository
                    </a>
                    {entry.demoUrl ? (
                      <a href={entry.demoUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center">
                        Demo recording
                      </a>
                    ) : null}
                  </div>
                </li>
              );
            })}
          </ul>
        ) : (
          <div className="mt-5 rounded-2xl border-2 border-dashed border-border bg-surface px-6 py-14 text-center shadow-[5px_5px_0_var(--hard-shadow)]">
            {/* eslint-disable-next-line @next/next/no-img-element -- mascot empty state */}
            <img
              src="/mascot-head.png"
              alt=""
              width={112}
              height={112}
              loading="lazy"
              className="mx-auto h-28 w-28 rounded-full border-2 border-border bg-accent object-cover"
            />
            <h3 className="mt-3 font-serif text-2xl font-semibold">No showcases yet</h3>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted">
              The first brief lands Monday, January 4, 2027 — the first
              showcase is Saturday, January 9. Approved submissions will appear
              here after review. Be the first entry on this page.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
