import Link from "next/link";
import { ArrowRight, CalendarDays, MonitorSmartphone } from "@/components/icons";
import {
  formatDateRange,
  type ChallengeStatus,
  type ChallengeWithSlug,
} from "@/lib/challenges";
import { StatusBadge } from "./status-badge";

export function ChallengeCard({
  challenge,
  status,
}: {
  challenge: ChallengeWithSlug;
  status: ChallengeStatus;
}) {
  return (
    <article className="group flex h-full flex-col border-2 border-border bg-surface rounded-2xl shadow-[5px_5px_0_var(--hard-shadow)] p-5 transition-colors hover:border-accent">
      <div className="flex items-start justify-between gap-3">
        <span aria-hidden className="font-serif text-4xl leading-none font-semibold text-accent">
          {String(challenge.weekNumber).padStart(2, "0")}
        </span>
        <StatusBadge
          startDate={challenge.startDate}
          endDate={challenge.endDate}
          initialStatus={status}
        />
      </div>

      <p className="mt-4 font-mono text-[11px] tracking-widest text-muted uppercase">
        Week {challenge.weekNumber} · {challenge.quarter} · {challenge.platform}
      </p>
      <h3 className="mt-1.5 font-serif text-xl leading-snug font-semibold">
        <Link href={`/challenges/${challenge.slug}`} className="hover:text-accent">
          {challenge.title}
        </Link>
      </h3>
      <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-muted">
        {challenge.brief}
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 border-t-2 border-border pt-3 text-xs text-muted">
        <span className="inline-flex items-center gap-1.5">
          <CalendarDays className="h-3.5 w-3.5" aria-hidden />
          {formatDateRange(challenge.startDate, challenge.endDate)}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <MonitorSmartphone className="h-3.5 w-3.5" aria-hidden />
          {challenge.platform}
        </span>
      </div>

      <Link
        href={`/challenges/${challenge.slug}`}
        className="mt-3 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-accent"
      >
        Read the brief
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
      </Link>
    </article>
  );
}
