import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "@/components/icons";

export const metadata: Metadata = {
  title: "How It Works",
  description:
    "The weekly rhythm of the Unnamed Codes Weekly Build Challenge 2027: Monday brief and research, Tuesday–Thursday build, Friday hardening, Saturday showcase.",
  alternates: { canonical: "/how-it-works" },
};

const RHYTHM = [
  {
    day: "Monday",
    time: "Brief release · 09:00 WAT",
    title: "Research & planning",
    points: [
      "Read the brief and the must-haves twice. Write down what “done” looks like before writing code.",
      "Study the case-study product hands-on. Note its state machines, constraints, and edge cases worth copying.",
      "Sketch the data model, the core journey, and the single hardest technical risk. Prototype that risk first.",
      "Decide scope explicitly: must-haves in, everything else out — the brief's don'ts are guardrails, not suggestions.",
    ],
  },
  {
    day: "Tuesday – Thursday",
    time: "Core engineering",
    title: "Build the working core",
    points: [
      "Get the primary user journey working end to end, ugly is fine, broken is not.",
      "Put validation, authorization, and data constraints in place as you build each feature — not as a Friday patch.",
      "Write tests for the critical rules as they appear: money math, scheduling, sync, state transitions.",
      "Keep a running README: decisions, trade-offs, and setup steps while they are fresh.",
    ],
  },
  {
    day: "Friday",
    time: "Integration & hardening",
    title: "Make it demo-proof",
    points: [
      "Accessibility pass: labels, focus, keyboard, contrast. Responsive pass at phone width.",
      "Loading, empty, error, and success states for every screen that can hit them.",
      "Seed/demo data so a reviewer can start in one click. Deploy, then test the deployed URL — not just localhost.",
      "Rehearse the Saturday demo path. Your hardest edge case should be one click away.",
    ],
  },
  {
    day: "Saturday",
    time: "Showcase · 10:00 WAT",
    title: "Demo & retrospective",
    points: [
      "Present the live deployed app: happy path first, then the hardest engineering story.",
      "Submit through the showcase workflow with demo URL, repository URL, screenshots, and decisions.",
      "Retrospective: what the reference product taught you, what broke, and what you'd do differently.",
      "Read next week's brief early if you can — Monday comes fast.",
    ],
  },
] as const;

export default function HowItWorksPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <p className="font-mono text-xs font-semibold tracking-widest text-accent uppercase">
        Participation guide
      </p>
      <h1 className="mt-2 font-serif text-5xl font-semibold">How it works</h1>
      <p className="mt-4 max-w-2xl leading-relaxed text-muted">
        The rhythm below is a recommended workflow, proven shape for going from
        blank repo to live demo in six days. It is not a rulebook: research
        more on Wednesday if your domain demands it, or build on Sunday — what
        matters is that Saturday&apos;s demo is real, deployed, and explained
        honestly.
      </p>

      <ol className="mt-10 space-y-6">
        {RHYTHM.map((stage, index) => (
          <li key={stage.day} className="rounded-2xl border-2 border-border bg-surface shadow-[5px_5px_0_var(--hard-shadow)]">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b-2 border-border px-5 py-4 sm:px-6">
              <h2 className="font-serif text-2xl font-semibold">
                <span className="text-accent">{String(index + 1).padStart(2, "0")}</span>{" "}
                {stage.day} — {stage.title}
              </h2>
              <p className="font-mono text-xs text-muted">{stage.time}</p>
            </div>
            <ul className="space-y-2.5 px-5 py-4 sm:px-6">
              {stage.points.map((point) => (
                <li key={point} className="flex gap-2.5 leading-relaxed text-muted">
                  <span aria-hidden className="mt-0.5 shrink-0 text-accent">—</span>
                  {point}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>

      <div className="mt-10 flex flex-wrap gap-3">
        <Link
          href="/standards"
          className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-accent rounded-xl shadow-[3px_3px_0_var(--hard-shadow)] px-5 text-sm font-semibold text-accent-contrast"
        >
          Engineering standards &amp; rubric
          <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
        <Link
          href="/showcase"
          className="inline-flex min-h-11 items-center rounded-xl border-2 border-border bg-surface px-5 text-sm font-semibold hover:border-accent"
        >
          Saturday showcase checklist
        </Link>
      </div>
    </div>
  );
}
