"use client";

import {
  STATUS_LABELS,
  getStatusForDateStrings,
  lagosToday,
  type ChallengeStatus,
} from "@/lib/challenges";
import { useNowMs } from "@/lib/use-now";
import { cn } from "@/lib/utils";

const STATUS_CLASSES: Record<ChallengeStatus, string> = {
  upcoming: "border-border bg-surface text-muted",
  "in-progress": "border-foreground bg-candy-blue text-white",
  "showcase-day": "border-foreground bg-candy-lime text-black",
  completed: "border-border bg-surface-muted text-muted",
};

/**
 * Live status badge. `initialStatus` comes from the server render so the
 * first paint (and no-JS view) is sensible; after mount it recomputes
 * against Africa/Lagos via the shared clock.
 */
export function StatusBadge({
  startDate,
  endDate,
  initialStatus,
  className,
}: {
  startDate: string;
  endDate: string;
  initialStatus: ChallengeStatus;
  className?: string;
}) {
  const nowMs = useNowMs();
  const status: ChallengeStatus = nowMs
    ? getStatusForDateStrings({ startDate, endDate }, lagosToday(new Date(nowMs)))
    : initialStatus;

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border-2 px-2.5 py-0.5 font-mono text-[11px] font-bold tracking-wide uppercase",
        STATUS_CLASSES[status],
        className,
      )}
    >
      {STATUS_LABELS[status]}
    </span>
  );
}
