import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BookOpenCheck,
  CalendarDays,
  Check,
  ClipboardList,
  Share2,
  ShieldAlert,
  TriangleAlert,
} from "@/components/icons";
import { CopySummary } from "@/components/copy-summary";
import { GithubIcon as Github } from "@/components/github-icon";
import { ShareCard } from "@/components/share-card";
import { StatusBadge } from "@/components/status-badge";
import {
  CHALLENGES,
  formatDateRange,
  getAdjacentChallenges,
  getChallengeBySlug,
  getChallengeStatus,
} from "@/lib/challenges";
import { GITHUB_URL, SITE_URL } from "@/lib/site";

export function generateStaticParams() {
  return CHALLENGES.map((challenge) => ({ slug: challenge.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const challenge = getChallengeBySlug(slug);
  if (!challenge) return { title: "Challenge not found" };

  const title = `Week ${challenge.weekNumber}: ${challenge.title}`;
  const description = challenge.brief;
  return {
    title,
    description,
    alternates: { canonical: `/challenges/${challenge.slug}` },
    openGraph: {
      type: "article",
      title: `${title} — Unnamed Codes Weekly Build Challenge 2027`,
      description,
      url: `${SITE_URL}/challenges/${challenge.slug}`,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

function SectionHeading({
  icon: Icon,
  title,
  id,
}: {
  icon: typeof Check;
  title: string;
  id: string;
}) {
  return (
    <h2 id={id} className="flex items-center gap-2 font-serif text-2xl font-semibold">
      <Icon className="h-6 w-6 text-accent" aria-hidden />
      {title}
    </h2>
  );
}

export default async function ChallengePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const challenge = getChallengeBySlug(slug);
  if (!challenge) notFound();

  const { previous, next } = getAdjacentChallenges(challenge.weekNumber);
  const status = getChallengeStatus(challenge);

  const summaryText = [
    `Week ${challenge.weekNumber} — ${challenge.title}`,
    `${challenge.quarter} · ${challenge.platform} · ${formatDateRange(challenge.startDate, challenge.endDate)} (Africa/Lagos)`,
    "",
    challenge.brief,
    "",
    "Must-haves:",
    ...challenge.mustHave.map((item) => `- ${item}`),
    "",
    `Case study: ${challenge.caseStudy}`,
    "",
    `Full brief: ${SITE_URL}/challenges/${challenge.slug}`,
  ].join("\n");

  return (
    <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <Link
        href="/challenges"
        className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-accent"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden />
        All challenges
      </Link>

      <header className="mt-6 border-b-2 border-border pb-8">
        <div className="flex flex-wrap items-center gap-3">
          <StatusBadge
            startDate={challenge.startDate}
            endDate={challenge.endDate}
            initialStatus={status}
          />
          <p className="font-mono text-xs tracking-widest text-muted uppercase">
            Week {challenge.weekNumber} · {challenge.quarter} · {challenge.platform}
          </p>
        </div>
        <p aria-hidden className="mt-4 font-serif text-7xl leading-none font-semibold text-accent">
          {String(challenge.weekNumber).padStart(2, "0")}
        </p>
        <h1 className="mt-3 font-serif text-4xl leading-tight font-semibold sm:text-5xl">
          {challenge.title}
        </h1>
        <p className="mt-3 inline-flex flex-wrap items-center gap-1.5 text-sm text-muted">
          <CalendarDays className="h-4 w-4" aria-hidden />
          {formatDateRange(challenge.startDate, challenge.endDate)} · Brief Monday 09:00,
          showcase Saturday 10:00 (Africa/Lagos)
        </p>
        <p className="mt-5 text-lg leading-relaxed">{challenge.brief}</p>
      </header>

      <div className="space-y-12 py-10">
        <section aria-labelledby="case-study-heading">
          <SectionHeading icon={BookOpenCheck} title="Study this first" id="case-study-heading" />
          <div className="mt-4 border-2 border-border bg-surface rounded-2xl shadow-[5px_5px_0_var(--hard-shadow)] p-5 sm:p-6">
            <p className="leading-relaxed">{challenge.caseStudy}</p>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Spend the first hours of Monday inside the reference product:
              note the exact state machines, edge cases, and constraints worth
              copying — and the scope you are deliberately leaving out. Your
              Saturday retrospective should name what the reference taught you.
            </p>
          </div>
        </section>

        <section aria-labelledby="must-have-heading">
          <SectionHeading icon={ClipboardList} title="Must-have requirements" id="must-have-heading" />
          <ul className="mt-4 divide-y-2 divide-border overflow-hidden rounded-2xl border-2 border-border bg-surface shadow-[5px_5px_0_var(--hard-shadow)]">
            {challenge.mustHave.map((item, index) => (
              <li key={index} className="flex gap-3 px-5 py-3.5">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden />
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <div className="grid gap-6 md:grid-cols-2">
          <section aria-labelledby="dos-heading">
            <SectionHeading icon={Check} title="Do" id="dos-heading" />
            <ul className="mt-4 space-y-3">
              {challenge.dos.map((item, index) => (
                <li
                  key={index}
                  className="flex gap-3 border-2 border-border bg-surface rounded-2xl shadow-[5px_5px_0_var(--hard-shadow)] p-4 text-sm leading-relaxed"
                >
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="donts-heading">
            <SectionHeading icon={TriangleAlert} title="Don't" id="donts-heading" />
            <ul className="mt-4 space-y-3">
              {challenge.donts.map((item, index) => (
                <li
                  key={index}
                  className="flex gap-3 border-2 border-border bg-surface rounded-2xl shadow-[5px_5px_0_var(--hard-shadow)] p-4 text-sm leading-relaxed"
                >
                  <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section aria-labelledby="acceptance-heading">
          <SectionHeading icon={ClipboardList} title="How you'll be judged" id="acceptance-heading" />
          <div className="mt-4 border-2 border-border bg-surface rounded-2xl shadow-[5px_5px_0_var(--hard-shadow)] p-5 sm:p-6">
            <p className="leading-relaxed text-muted">
              This week&apos;s must-haves above are the contract. Around them,
              every submission is also evaluated against the shared{" "}
              <Link href="/standards" className="font-semibold text-accent underline underline-offset-2">
                engineering standards
              </Link>
              : a working core journey, responsive and accessible UI,
              loading/empty/error/success states, server-side validation and
              authorization, secure secret handling, automated tests on
              critical logic, an honest README with screenshots, and a working
              deployed demo where the stack supports it.
            </p>
            <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
              {[
                "Security — no exposed secrets; validate and authorize on the server.",
                "Accessibility — labels, focus states, keyboard paths, AA contrast.",
                "Performance — no unbounded queries; sensible loading states.",
                "Reliability — idempotency and constraints where money or state moves.",
                "Testing — automated coverage for the critical business rules.",
                "Documentation — setup, architecture decisions, trade-offs, screenshots.",
              ].map((item) => (
                <li key={item} className="flex gap-2 leading-relaxed">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="share-heading">
          <SectionHeading icon={ClipboardList} title="Share with your team" id="share-heading" />
          <div className="mt-4">
            <CopySummary text={summaryText} />
          </div>
        </section>

        <section aria-labelledby="share-heading">
          <SectionHeading icon={Share2} title="Share this week" id="share-heading" />
          <p className="mt-3 max-w-2xl leading-relaxed text-muted">
            Post the brief where your teammates (and future judges) actually
            are. Download the PNG, copy it straight to your clipboard, or
            share this page — link previews serve the 1200×630 card
            automatically.
          </p>
          <div className="mt-4">
            <ShareCard
              slug={challenge.slug}
              weekNumber={challenge.weekNumber}
              title={challenge.title}
            />
          </div>
        </section>

        <section className="border-2 border-border bg-surface-muted rounded-2xl shadow-[5px_5px_0_var(--hard-shadow)] p-5 sm:p-6" aria-labelledby="submit-heading">
          <h2 id="submit-heading" className="font-serif text-2xl font-semibold">
            Ready to ship Saturday?
          </h2>
          <p className="mt-2 leading-relaxed text-muted">
            Follow the contribution guide, then submit your deployed project
            through the showcase workflow. You&apos;ll need your project URL and
            repository URL — no separate account required.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link
              href="/showcase"
              className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-accent rounded-xl shadow-[3px_3px_0_var(--hard-shadow)] px-4 text-sm font-semibold text-accent-contrast"
            >
              Showcase submission checklist
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <a
              href={`${GITHUB_URL}/blob/main/CONTRIBUTING.md`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-xl border-2 border-border bg-background px-4 text-sm font-semibold hover:border-accent"
            >
              <Github className="h-4 w-4" aria-hidden />
              Contribution guide
            </a>
          </div>
        </section>
      </div>

      <nav aria-label="Adjacent challenges" className="grid gap-4 border-t-2 border-border pt-8 sm:grid-cols-2">
        {previous ? (
          <Link
            href={`/challenges/${previous.slug}`}
            className="border-2 border-border bg-surface rounded-2xl shadow-[5px_5px_0_var(--hard-shadow)] p-5 hover:border-accent"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-xs tracking-widest text-muted uppercase">
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden /> Week {previous.weekNumber}
            </span>
            <span className="mt-1.5 block font-serif text-lg font-semibold">{previous.title}</span>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link
            href={`/challenges/${next.slug}`}
            className="border-2 border-border bg-surface rounded-2xl shadow-[5px_5px_0_var(--hard-shadow)] p-5 text-right hover:border-accent"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-xs tracking-widest text-muted uppercase">
              Week {next.weekNumber} <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </span>
            <span className="mt-1.5 block font-serif text-lg font-semibold">{next.title}</span>
          </Link>
        ) : (
          <span className="border-2 border-border bg-surface rounded-2xl shadow-[5px_5px_0_var(--hard-shadow)] p-5 text-right">
            <span className="font-mono text-xs tracking-widest text-muted uppercase">
              Final week of 2027
            </span>
            <span className="mt-1.5 block font-serif text-lg font-semibold">
              Capstone showcase — Jan 1, 2028
            </span>
          </span>
        )}
      </nav>
    </article>
  );
}
