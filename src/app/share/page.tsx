import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Download } from "@/components/icons";
import { CHALLENGES, formatDateRange } from "@/lib/challenges";
import { SHARE_FORMATS } from "@/lib/share-formats";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Share Cards — Week & Year Images for Socials",
  description:
    "Downloadable, branded share images for every Weekly Build Challenge 2027 week (plus a full-year summary card) in link-preview, square, and story sizes.",
  alternates: { canonical: "/share" },
  openGraph: {
    type: "website",
    title: "Share the Weekly Build Challenge 2027",
    description:
      "Branded PNG share cards for all 52 weeks — link preview, square post, and story sizes.",
    images: [`${SITE_URL}/api/share/2027?format=landscape`],
  },
};

export default function SharePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <p className="font-mono text-xs font-bold tracking-widest text-accent uppercase">
        Share the challenge
      </p>
      <h1 className="mt-2 font-serif text-5xl font-semibold">
        Week cards for socials
      </h1>
      <p className="mt-4 max-w-2xl leading-relaxed text-muted">
        Every week has a branded PNG summary card — built from the live brief,
        so dates and must-haves are always right. Post the square on your
        feed, the story on your story, or just share the challenge link and
        let the 1200×630 preview do the work.
      </p>

      {/* Full-year summary card */}
      <section aria-labelledby="year-card-heading" className="mt-10">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 id="year-card-heading" className="font-serif text-3xl font-semibold">
            The full year, one image
          </h2>
          <div className="flex flex-wrap gap-2">
            {SHARE_FORMATS.map((format) => (
              <a
                key={format.id}
                href={`/api/share/2027?format=${format.id}`}
                download={`weekly-build-challenge-2027-year-${format.id}.png`}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border-2 border-border bg-accent px-3 text-sm font-bold text-accent-contrast shadow-[3px_3px_0_var(--hard-shadow)]"
              >
                <Download className="h-4 w-4" aria-hidden />
                {format.size}
              </a>
            ))}
          </div>
        </div>
        <div className="mt-4 overflow-hidden rounded-2xl border-2 border-border shadow-[5px_5px_0_var(--hard-shadow)]">
          {/* eslint-disable-next-line @next/next/no-img-element -- generated PNG from /api/share */}
          <img
            src="/api/share/2027?format=landscape"
            alt="Weekly Build Challenge 2027 full-year summary card: Q1 Foundations, Q2 Depth and integrity, Q3 Platform engineering, Q4 Advanced systems; 39 Web and 13 Mobile challenges"
            width={1200}
            height={630}
            className="h-auto w-full"
          />
        </div>
        <p className="mt-2 text-sm text-muted">
          Direct URL for schedulers:{" "}
          <code className="font-mono text-xs break-all">
            {`${SITE_URL}/api/share/2027?format=square`}
          </code>
        </p>
      </section>

      {/* Per-week cards */}
      <section aria-labelledby="weeks-heading" className="mt-14">
        <h2 id="weeks-heading" className="font-serif text-3xl font-semibold">
          All 52 week cards
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
          Square previews below. Each week also has landscape and story
          versions on its challenge page — open the brief and use the
          “Share this week” panel.
        </p>

        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CHALLENGES.map((challenge) => (
            <li
              key={challenge.slug}
              className="overflow-hidden rounded-2xl border-2 border-border bg-surface shadow-[5px_5px_0_var(--hard-shadow)]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- generated PNG from /api/share */}
              <img
                src={`/api/share/${challenge.slug}?format=square`}
                alt={`Week ${challenge.weekNumber} share card: ${challenge.title}`}
                width={1080}
                height={1080}
                loading="lazy"
                className="aspect-square h-auto w-full border-b-2 border-border object-cover"
              />
              <div className="p-4">
                <p className="font-mono text-[11px] font-bold tracking-widest text-muted uppercase">
                  Week {challenge.weekNumber} · {challenge.quarter} · {challenge.platform}
                </p>
                <h3 className="mt-1 font-serif text-lg leading-snug font-bold">
                  {challenge.title}
                </h3>
                <p className="mt-1 text-xs text-muted">
                  {formatDateRange(challenge.startDate, challenge.endDate)}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <a
                    href={`/api/share/${challenge.slug}?format=square`}
                    download={`week-${String(challenge.weekNumber).padStart(2, "0")}-square.png`}
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-lg border-2 border-border bg-accent px-3 text-sm font-bold text-accent-contrast"
                  >
                    <Download className="h-4 w-4" aria-hidden />
                    Square PNG
                  </a>
                  <Link
                    href={`/challenges/${challenge.slug}#share-heading`}
                    className="inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-accent"
                  >
                    All sizes
                    <ArrowRight className="h-4 w-4" aria-hidden />
                  </Link>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
