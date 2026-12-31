import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "@/components/icons";
import { StatusBadge } from "@/components/status-badge";
import {
  CHALLENGES,
  formatDate,
  getChallengeStatus,
  QUARTERS,
  type Quarter,
} from "@/lib/challenges";

export const metadata: Metadata = {
  title: "Full-Year Schedule",
  description:
    "All 52 Weekly Build Challenge 2027 weeks grouped by quarter, with Monday brief and Saturday showcase dates in Africa/Lagos.",
  alternates: { canonical: "/schedule" },
};

const QUARTER_META: Record<Quarter, { title: string; weeks: string }> = {
  Q1: { title: "Foundations", weeks: "Weeks 1–13 · Jan 4 – Apr 3" },
  Q2: { title: "Depth & integrity", weeks: "Weeks 14–26 · Apr 5 – Jul 3" },
  Q3: { title: "Platform engineering", weeks: "Weeks 27–39 · Jul 5 – Oct 2" },
  Q4: { title: "Advanced systems & capstone", weeks: "Weeks 40–52 · Oct 4 – Jan 1" },
};

export default function SchedulePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <p className="font-mono text-xs font-semibold tracking-widest text-accent uppercase">
        Schedule · Jan 4, 2027 – Jan 1, 2028
      </p>
      <h1 className="mt-2 font-serif text-5xl font-semibold">The full year</h1>
      <p className="mt-4 max-w-2xl leading-relaxed text-muted">
        Every week starts with a brief release on{" "}
        <strong className="text-foreground">Monday 09:00 WAT</strong> and ends
        with a live showcase on{" "}
        <strong className="text-foreground">Saturday 10:00 WAT</strong> (Africa/Lagos).
        Click any week for its full brief.
      </p>

      <nav aria-label="Jump to quarter" className="mt-6 flex flex-wrap gap-2">
        {QUARTERS.map((quarter) => (
          <a
            key={quarter}
            href={`#${quarter.toLowerCase()}`}
            className="inline-flex min-h-11 items-center rounded-xl border-2 border-border bg-surface px-3 text-sm font-semibold hover:border-accent"
          >
            {quarter} — {QUARTER_META[quarter].title}
          </a>
        ))}
      </nav>

      <div className="mt-10 space-y-14">
        {QUARTERS.map((quarter) => {
          const weeks = CHALLENGES.filter((c) => c.quarter === quarter);
          return (
            <section key={quarter} id={quarter.toLowerCase()} aria-labelledby={`${quarter}-heading`}>
              <div className="flex flex-wrap items-end justify-between gap-2 border-b-2 border-foreground pb-3">
                <h2 id={`${quarter}-heading`} className="font-serif text-3xl font-semibold">
                  <span className="text-accent">{quarter}</span> · {QUARTER_META[quarter].title}
                </h2>
                <p className="font-mono text-xs text-muted">{QUARTER_META[quarter].weeks}</p>
              </div>

              <ol className="divide-y-2 divide-border border-x-2 border-b-2 border-border bg-surface">
                {weeks.map((challenge) => (
                  <li key={challenge.slug}>
                    <Link
                      href={`/challenges/${challenge.slug}`}
                      className="grid items-center gap-2 px-4 py-3 transition-colors hover:bg-surface-muted sm:grid-cols-[56px_1fr_auto] sm:gap-4 sm:px-5"
                    >
                      <span aria-hidden className="font-serif text-2xl font-semibold text-accent">
                        {String(challenge.weekNumber).padStart(2, "0")}
                      </span>
                      <span>
                        <span className="block font-medium">{challenge.title}</span>
                        <span className="mt-0.5 block text-xs text-muted">
                          Mon {formatDate(challenge.startDate)} → Sat {formatDate(challenge.endDate)}
                        </span>
                      </span>
                      <span className="flex items-center gap-3">
                        <span className="font-mono text-xs text-muted">
                          {challenge.platform} · Wk {challenge.weekNumber}
                        </span>
                        <StatusBadge
                          startDate={challenge.startDate}
                          endDate={challenge.endDate}
                          initialStatus={getChallengeStatus(challenge)}
                        />
                        <ArrowRight className="hidden h-4 w-4 text-muted sm:block" aria-hidden />
                      </span>
                    </Link>
                  </li>
                ))}
              </ol>
            </section>
          );
        })}
      </div>

      <p className="mt-10 max-w-3xl text-sm leading-relaxed text-muted">
        The source brief summary describes 38 Web and 14 Mobile challenges, but
        the 52 supplied records contain 39 Web and 13 Mobile. We preserve the
        records exactly as supplied and document the discrepancy in the
        repository&apos;s data-integrity report rather than silently changing a
        week&apos;s platform.
      </p>
    </div>
  );
}
