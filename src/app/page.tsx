import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CalendarRange, GitBranch, Presentation, Rocket } from "@/components/icons";
import { ChallengeCard } from "@/components/challenge-card";
import { CurrentChallengePanel } from "@/components/current-challenge-panel";
import {
  CHALLENGES,
  getChallengeStatus,
  getCurrentOrNextChallenge,
  platformCounts,
  QUARTERS,
  quarterCounts,
} from "@/lib/challenges";
import { SITE_DESCRIPTION, SITE_TAGLINE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Weekly Build Challenge 2027 — One real app. Six days. Ship by Saturday.",
  description: SITE_DESCRIPTION,
  alternates: { canonical: "/" },
};

const WEEK_RHYTHM = [
  {
    day: "Monday",
    title: "Brief & reconnaissance",
    text: "The week's brief drops. Research the domain, study the real-world reference product, and write down what you'll learn from it.",
  },
  {
    day: "Tue – Thu",
    title: "Build the core",
    text: "Implementation, data modeling, and the hardest engineering problem first. Get a working core user journey end to end.",
  },
  {
    day: "Friday",
    title: "Harden & deploy",
    text: "Integration, accessibility, tests, seed data, and deployment prep. No broken primary flows by Friday night.",
  },
  {
    day: "Saturday",
    title: "Showcase & retrospective",
    text: "Final polish, a live demo of the real deployed app, and an honest engineering retrospective with your peers.",
  },
] as const;

const QUARTER_THEMES: Record<string, string> = {
  Q1: "Core full-stack products: booking, scheduling, marketplaces, billing.",
  Q2: "Depth: financial integrity, realtime systems, offline-first mobile.",
  Q3: "Platform engineering: developer tools, monitoring, media, workflows.",
  Q4: "Advanced systems: AI infrastructure, automation, and the capstone PaaS.",
};

export default function HomePage() {
  const counts = platformCounts();
  const quarters = quarterCounts();
  const current = getCurrentOrNextChallenge();
  const upcoming = CHALLENGES.filter((c) => getChallengeStatus(c) === "upcoming").slice(0, 3);
  const featured = upcoming.length > 0 ? upcoming : CHALLENGES.slice(0, 3);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b-2 border-border">
        {/* eslint-disable-next-line @next/next/no-img-element -- mascot hero sticker */}
        <img
          src="/mascot.png"
          alt=""
          aria-hidden
          width={214}
          height={573}
          className="pointer-events-none absolute top-14 right-8 hidden h-[470px] w-auto rotate-2 select-none lg:block [filter:drop-shadow(8px_8px_0_var(--hard-shadow))]"
        />
        <div className="relative z-10 mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
          <p className="font-mono text-xs font-semibold tracking-widest text-accent uppercase">
            Unnamed Codes · 52 weeks · 2027
          </p>
          <h1 className="mt-4 max-w-3xl font-serif text-5xl leading-[1.05] font-semibold sm:text-6xl">
            One real app. Six days. Ship by Saturday.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
            {SITE_TAGLINE} Every Monday you get a production-minded challenge
            brief grounded in a real product. You research it, build it, test
            it, deploy it — and demo it live on Saturday.
          </p>
          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Challenge format">
            <li className="rounded-full border-2 border-foreground bg-candy-lime px-3 py-1 font-mono text-xs font-bold tracking-wide text-black uppercase">
              52 weeks
            </li>
            <li className="rounded-full border-2 border-foreground bg-candy-blue px-3 py-1 font-mono text-xs font-bold tracking-wide text-white uppercase">
              Mon brief → Sat showcase
            </li>
            <li className="rounded-full border-2 border-foreground bg-candy-pink px-3 py-1 font-mono text-xs font-bold tracking-wide text-black uppercase">
              Web + Mobile
            </li>
          </ul>
          {/* eslint-disable-next-line @next/next/no-img-element -- mascot hero sticker (mobile) */}
          <img
            src="/mascot.png"
            alt=""
            aria-hidden
            width={214}
            height={573}
            loading="lazy"
            className="mx-auto mt-8 h-72 w-auto rotate-2 lg:hidden [filter:drop-shadow(6px_6px_0_var(--hard-shadow))]"
          />
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={`/challenges/${current.slug}`}
              className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-accent rounded-xl shadow-[3px_3px_0_var(--hard-shadow)] px-5 text-sm font-semibold text-accent-contrast"
            >
              Explore the current challenge
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <Link
              href="/schedule"
              className="inline-flex min-h-11 items-center rounded-xl border-2 border-border bg-surface px-5 text-sm font-semibold hover:border-accent"
            >
              Browse the full schedule
            </Link>
          </div>

          <dl className="mt-12 grid grid-cols-2 gap-px border-2 border-border bg-border sm:grid-cols-4">
            {[
              { label: "Weeks of building", value: "52" },
              { label: "Web challenges", value: String(counts.Web) },
              { label: "Mobile challenges", value: String(counts.Mobile) },
              { label: "Showcase Saturdays", value: "52" },
            ].map((stat) => (
              <div key={stat.label} className="bg-surface px-5 py-4">
                <dd className="font-serif text-3xl font-semibold">{stat.value}</dd>
                <dt className="mt-1 font-mono text-[11px] tracking-widest text-muted uppercase">
                  {stat.label}
                </dt>
              </div>
            ))}
          </dl>
          <p className="mt-2 text-xs text-muted">
            Platform counts are calculated from the 52 challenge records
            (39 Web · 13 Mobile). See the schedule notes for the source summary
            discrepancy.
          </p>
        </div>
      </section>

      {/* Current / next challenge */}
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <CurrentChallengePanel fallback={current} />
      </section>

      {/* Weekly rhythm */}
      <section aria-labelledby="rhythm-heading" className="border-y border-border bg-surface-muted">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <p className="font-mono text-xs font-semibold tracking-widest text-accent uppercase">
            The weekly cycle
          </p>
          <h2 id="rhythm-heading" className="mt-2 font-serif text-4xl font-semibold">
            Monday to Saturday, every week
          </h2>
          <ol className="mt-8 grid gap-px border-2 border-border bg-border md:grid-cols-4">
            {WEEK_RHYTHM.map((step, index) => (
              <li key={step.day} className="bg-background p-6">
                <p className="font-mono text-xs tracking-widest text-muted uppercase">
                  {String(index + 1).padStart(2, "0")} · {step.day}
                </p>
                <h3 className="mt-2 font-serif text-xl font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{step.text}</p>
              </li>
            ))}
          </ol>
          <Link
            href="/how-it-works"
            className="mt-5 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-accent"
          >
            Read the full participation guide
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </section>

      {/* Quarters */}
      <section aria-labelledby="quarters-heading" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <p className="font-mono text-xs font-semibold tracking-widest text-accent uppercase">
          The year at a glance
        </p>
        <h2 id="quarters-heading" className="mt-2 font-serif text-4xl font-semibold">
          Four quarters, rising difficulty
        </h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {QUARTERS.map((quarter) => (
            <Link
              key={quarter}
              href={`/challenges?quarter=${quarter}`}
              className="border-2 border-border bg-surface rounded-2xl shadow-[5px_5px_0_var(--hard-shadow)] p-5 hover:border-accent"
            >
              <p className="font-serif text-3xl font-semibold text-accent">{quarter}</p>
              <p className="mt-1 font-mono text-xs text-muted">
                {quarters[quarter]} challenges
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {QUARTER_THEMES[quarter]}
              </p>
              <span className="mt-4 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-accent">
                View {quarter} weeks
                <ArrowRight className="h-4 w-4" aria-hidden />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured upcoming */}
      <section aria-labelledby="featured-heading" className="border-y border-border bg-surface-muted">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs font-semibold tracking-widest text-accent uppercase">
                Coming up
              </p>
              <h2 id="featured-heading" className="mt-2 font-serif text-4xl font-semibold">
                Next on the bench
              </h2>
            </div>
            <Link
              href="/challenges"
              className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-accent"
            >
              All 52 challenges
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {featured.map((challenge) => (
              <li key={challenge.slug}>
                <ChallengeCard challenge={challenge} status={getChallengeStatus(challenge)} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* How to participate */}
      <section aria-labelledby="participate-heading" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <p className="font-mono text-xs font-semibold tracking-widest text-accent uppercase">
          Take part
        </p>
        <h2 id="participate-heading" className="mt-2 font-serif text-4xl font-semibold">
          How developers join in
        </h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {[
            {
              icon: CalendarRange,
              title: "1. Pick a week",
              text: "Open the week's brief on Monday. Study the case-study product and write down the specific engineering problems you need to solve.",
            },
            {
              icon: GitBranch,
              title: "2. Build in public",
              text: "Ship a working core journey first. Write server-side validation, tests for critical logic, and a README that explains your decisions.",
            },
            {
              icon: Presentation,
              title: "3. Demo on Saturday",
              text: "Present the deployed app (not slides about an app), submit it through the showcase form, and walk through your trade-offs.",
            },
          ].map((item) => (
            <article key={item.title} className="border-2 border-border bg-surface rounded-2xl shadow-[5px_5px_0_var(--hard-shadow)] p-6">
              <item.icon className="h-6 w-6 text-accent" aria-hidden />
              <h3 className="mt-3 font-serif text-xl font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
            </article>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/standards"
            className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-accent rounded-xl shadow-[3px_3px_0_var(--hard-shadow)] px-5 text-sm font-semibold text-accent-contrast"
          >
            <Rocket className="h-4 w-4" aria-hidden />
            Read the engineering standards
          </Link>
          <Link
            href="/showcase"
            className="inline-flex min-h-11 items-center rounded-xl border-2 border-border bg-surface px-5 text-sm font-semibold hover:border-accent"
          >
            How Saturday showcase submissions work
          </Link>
        </div>
      </section>
    </div>
  );
}
