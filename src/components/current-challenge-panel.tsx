"use client";

import { useMemo } from "react";
import Link from "next/link";
import { ArrowRight, CalendarDays } from "@/components/icons";
import {
  formatDateRange,
  getChallengeStatus,
  getCurrentOrNextChallenge,
  getNextCountdownTarget,
  STATUS_LABELS,
  type ChallengeWithSlug,
} from "@/lib/challenges";
import { useNowMs } from "@/lib/use-now";

function formatCountdown(ms: number): string {
  if (ms <= 0) return "00:00:00";
  const totalSeconds = Math.floor(ms / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const pad = (value: number) => String(value).padStart(2, "0");
  return days > 0
    ? `${days}d ${pad(hours)}:${pad(minutes)}:${pad(seconds)}`
    : `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
}

/**
 * Live "this week" panel. Renders the server-computed fallback first, then
 * recomputes against the visitor's clock (schedule anchored to Africa/Lagos)
 * and ticks the countdown every second.
 */
export function CurrentChallengePanel({
  fallback,
}: {
  fallback: ChallengeWithSlug;
}) {
  const nowMs = useNowMs();
  const now = useMemo(() => (nowMs ? new Date(nowMs) : null), [nowMs]);

  const live = useMemo(() => {
    if (!now) return null;
    const challenge = getCurrentOrNextChallenge(now);
    const target = getNextCountdownTarget(now);
    return { challenge, target, remaining: target.at.getTime() - now.getTime() };
  }, [now]);

  const challenge = live?.challenge ?? fallback;
  const status = now ? getChallengeStatus(challenge, now) : null;

  return (
    <section
      aria-labelledby="current-challenge-heading"
      className="rounded-2xl border-2 border-border bg-surface shadow-[5px_5px_0_var(--hard-shadow)]"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-border px-5 py-3 sm:px-7">
        <p className="font-mono text-xs font-semibold tracking-widest text-muted uppercase">
          {status
            ? status === "upcoming"
              ? "Next brief"
              : "This week"
            : "This week"}
        </p>
        {live ? (
          <p className="font-mono text-sm text-muted" role="timer" aria-label={`Countdown to ${live.target.label}`}>
            <span className="text-accent">{live.target.label}</span>
            {" · "}
            <span className="font-semibold text-foreground tabular-nums">
              {formatCountdown(live.remaining)}
            </span>
          </p>
        ) : (
          <p className="font-mono text-xs text-muted">
            Briefs Mon 09:00 · Showcase Sat 10:00 WAT
          </p>
        )}
      </div>

      <div className="grid gap-6 px-5 py-6 sm:px-7 md:grid-cols-[auto_1fr]">
        <p
          aria-hidden
          className="font-serif text-7xl leading-none font-semibold text-accent sm:text-8xl"
        >
          {String(challenge.weekNumber).padStart(2, "0")}
        </p>
        <div>
          <p className="font-mono text-xs tracking-widest text-muted uppercase">
            Week {challenge.weekNumber} · {challenge.quarter} · {challenge.platform}
            {status ? ` · ${STATUS_LABELS[status]}` : ""}
          </p>
          <h2
            id="current-challenge-heading"
            className="mt-2 font-serif text-3xl leading-tight font-semibold sm:text-4xl"
          >
            {challenge.title}
          </h2>
          <p className="mt-2 inline-flex items-center gap-1.5 text-sm text-muted">
            <CalendarDays className="h-4 w-4" aria-hidden />
            {formatDateRange(challenge.startDate, challenge.endDate)} (Africa/Lagos)
          </p>
          <p className="mt-3 max-w-2xl leading-relaxed text-muted">{challenge.brief}</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href={`/challenges/${challenge.slug}`}
              className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-accent rounded-xl shadow-[3px_3px_0_var(--hard-shadow)] px-4 text-sm font-semibold text-accent-contrast"
            >
              Read this week&apos;s brief
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <Link
              href="/challenges"
              className="inline-flex min-h-11 items-center rounded-xl border-2 border-border bg-background px-4 text-sm font-semibold hover:border-accent"
            >
              Browse all 52 weeks
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
