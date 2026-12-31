import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "@/components/icons";

export const metadata: Metadata = {
  title: "Engineering Standards",
  description:
    "The bar for every Weekly Build Challenge submission: working journeys, accessibility, security, testing, documentation — plus the judging rubric.",
  alternates: { canonical: "/standards" },
};

const STANDARDS = [
  {
    title: "Working core journeys",
    text: "The primary user journey must work end to end on the deployed demo. A beautiful landing page in front of a broken app does not count.",
  },
  {
    title: "Responsive, accessible UI",
    text: "Layouts hold up on mobile and desktop. Real buttons and links, visible labels and focus states, keyboard paths, AA contrast, and hit targets you can actually tap.",
  },
  {
    title: "Complete interface states",
    text: "Loading, empty, error, success, and validation states are designed, not accidents. Users always know what just happened and what to do next.",
  },
  {
    title: "Server-side validation & authorization",
    text: "Never trust the client. Validate inputs and enforce permissions on the server; keep tenant and user data isolated.",
  },
  {
    title: "Secrets handled like secrets",
    text: "No credentials, tokens, or private keys in the client, the repo, or screenshots. Signed, expiring URLs for private files. Secure upload validation.",
  },
  {
    title: "Data integrity under pressure",
    text: "Where state or money moves: database constraints, transactions, idempotency keys, integer currency math, and concurrency-safe updates. Offline-first apps sync deterministically.",
  },
  {
    title: "Automated tests",
    text: "Critical business logic gets automated tests — state machines, money math, scheduling, sync conflicts. Tests must run and pass; say exactly how to run them.",
  },
  {
    title: "An honest README",
    text: "Setup instructions that actually work, architecture decisions and trade-offs, screenshots of the real app, and known limitations. No claims about features that don't work.",
  },
  {
    title: "A deployed demo",
    text: "Where the technology supports it, submit a working deployed URL (plus a seed/demo account or one-click demo data so reviewers can get in immediately).",
  },
] as const;

const RUBRIC = [
  { dimension: "Product completeness", weight: "25%", note: "Core journey works; must-haves present; scope honestly handled." },
  { dimension: "Engineering correctness", weight: "25%", note: "State machines, constraints, idempotency, money/time math, sync." },
  { dimension: "UX & accessibility", weight: "20%", note: "Responsive, labeled, keyboard-friendly, AA contrast, real states." },
  { dimension: "Testing & reliability", weight: "15%", note: "Automated tests on critical logic; failures handled gracefully." },
  { dimension: "Documentation & observability", weight: "10%", note: "README quality, decisions/trade-offs, logs, verification IDs where relevant." },
  { dimension: "Demo presentation", weight: "5%", note: "Live demo runs, trade-offs explained, retrospective is honest." },
] as const;

export default function StandardsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <p className="font-mono text-xs font-semibold tracking-widest text-accent uppercase">
        Standards
      </p>
      <h1 className="mt-2 font-serif text-5xl font-semibold">Engineering standards</h1>
      <p className="mt-4 max-w-2xl leading-relaxed text-muted">
        These are the shared expectations for anything submitted to the weekly
        showcase. Each week&apos;s brief adds its own must-haves on top — when
        they conflict, the week&apos;s brief wins for that week.
      </p>

      <ol className="mt-10 space-y-4">
        {STANDARDS.map((standard, index) => (
          <li key={standard.title} className="flex gap-4 border-2 border-border bg-surface rounded-2xl shadow-[5px_5px_0_var(--hard-shadow)] p-5 sm:p-6">
            <span aria-hidden className="font-serif text-3xl leading-none font-semibold text-accent">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div>
              <h2 className="font-serif text-xl font-semibold">{standard.title}</h2>
              <p className="mt-1.5 leading-relaxed text-muted">{standard.text}</p>
            </div>
          </li>
        ))}
      </ol>

      <section aria-labelledby="rubric-heading" className="mt-14">
        <p className="font-mono text-xs font-semibold tracking-widest text-accent uppercase">
          Judging rubric
        </p>
        <h2 id="rubric-heading" className="mt-2 font-serif text-4xl font-semibold">
          How submissions are evaluated
        </h2>
        <p className="mt-3 max-w-2xl leading-relaxed text-muted">
          Suggested weights for evaluation guidelines — they support, and never
          replace, each week&apos;s specific must-have requirements. A submission
          missing a must-have cannot score full marks however polished it looks.
        </p>

        <div className="mt-6 overflow-x-auto rounded-2xl border-2 border-border bg-surface shadow-[5px_5px_0_var(--hard-shadow)]">
          <table className="w-full min-w-[560px] text-left text-sm">
            <caption className="sr-only">Judging rubric dimensions and suggested weights</caption>
            <thead>
              <tr className="border-b-2 border-border bg-surface-muted">
                <th scope="col" className="px-4 py-3 font-semibold">Dimension</th>
                <th scope="col" className="px-4 py-3 font-semibold">Weight</th>
                <th scope="col" className="px-4 py-3 font-semibold">What &ldquo;good&rdquo; looks like</th>
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-border">
              {RUBRIC.map((row) => (
                <tr key={row.dimension}>
                  <th scope="row" className="px-4 py-3 font-medium">{row.dimension}</th>
                  <td className="px-4 py-3 font-mono font-semibold text-accent">{row.weight}</td>
                  <td className="px-4 py-3 text-muted">{row.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-muted">
          Automatic disqualifiers for the showcase: exposed secrets, a broken
          primary flow on the demo link, or features claimed in the README that
          do not work. Fix those first, then polish.
        </p>

        <Link
          href="/challenges"
          className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-xl bg-accent rounded-xl shadow-[3px_3px_0_var(--hard-shadow)] px-5 text-sm font-semibold text-accent-contrast"
        >
          Pick this week&apos;s challenge
          <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </section>
    </div>
  );
}
