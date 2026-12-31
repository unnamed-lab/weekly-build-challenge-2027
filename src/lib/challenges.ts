import { z } from "zod";
import {
  CHALLENGE_2027,
  type Platform,
  type Quarter,
  type WeeklyChallenge,
} from "./challenges-data";
import { SCHEDULING_TIMEZONE } from "./site";

export type { Platform, Quarter, WeeklyChallenge };

export type ChallengeStatus =
  | "upcoming"
  | "in-progress"
  | "showcase-day"
  | "completed";

export const STATUS_LABELS: Record<ChallengeStatus, string> = {
  upcoming: "Upcoming",
  "in-progress": "In progress",
  "showcase-day": "Showcase day",
  completed: "Completed",
};

export const QUARTERS: Quarter[] = ["Q1", "Q2", "Q3", "Q4"];
export const PLATFORMS: Platform[] = ["Web", "Mobile"];
export const STATUSES: ChallengeStatus[] = [
  "upcoming",
  "in-progress",
  "showcase-day",
  "completed",
];

const weeklyChallengeSchema = z.object({
  weekNumber: z.number().int().min(1).max(52),
  startDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  endDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  quarter: z.enum(["Q1", "Q2", "Q3", "Q4"]),
  title: z.string().min(1),
  platform: z.enum(["Web", "Mobile"]),
  brief: z.string().min(1),
  caseStudy: z.string().min(1),
  mustHave: z.array(z.string().min(1)).min(1),
  dos: z.array(z.string().min(1)).min(1),
  donts: z.array(z.string().min(1)).min(1),
});

/** Parse an ISO date-only string (YYYY-MM-DD) as a UTC midnight Date. */
export function parseDateOnly(value: string): Date {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day));
}

export function isMonday(value: string): boolean {
  return parseDateOnly(value).getUTCDay() === 1;
}

export function isSaturday(value: string): boolean {
  return parseDateOnly(value).getUTCDay() === 6;
}

export function slugifyTitle(title: string): string {
  return title
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .replace(/-{2,}/g, "-");
}

export function challengeSlug(challenge: WeeklyChallenge): string {
  return `week-${String(challenge.weekNumber).padStart(2, "0")}-${slugifyTitle(challenge.title)}`;
}

export interface ChallengeWithSlug extends WeeklyChallenge {
  slug: string;
}

export const CHALLENGES: ChallengeWithSlug[] = CHALLENGE_2027.map(
  (challenge) => ({ ...challenge, slug: challengeSlug(challenge) }),
).sort((a, b) => a.weekNumber - b.weekNumber);

export function getChallengeBySlug(slug: string): ChallengeWithSlug | undefined {
  return CHALLENGES.find((challenge) => challenge.slug === slug);
}

export function getAdjacentChallenges(
  weekNumber: number,
): { previous?: ChallengeWithSlug; next?: ChallengeWithSlug } {
  return {
    previous: CHALLENGES.find((c) => c.weekNumber === weekNumber - 1),
    next: CHALLENGES.find((c) => c.weekNumber === weekNumber + 1),
  };
}

export function platformCounts(): Record<Platform, number> {
  return {
    Web: CHALLENGES.filter((c) => c.platform === "Web").length,
    Mobile: CHALLENGES.filter((c) => c.platform === "Mobile").length,
  };
}

export function quarterCounts(): Record<Quarter, number> {
  return QUARTERS.reduce<Record<Quarter, number>>(
    (acc, quarter) => ({
      ...acc,
      [quarter]: CHALLENGES.filter((c) => c.quarter === quarter).length,
    }),
    { Q1: 0, Q2: 0, Q3: 0, Q4: 0 },
  );
}

/** Today's calendar date (YYYY-MM-DD) in Africa/Lagos for a given instant. */
export function lagosToday(now: Date = new Date()): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: SCHEDULING_TIMEZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);
  const byType = Object.fromEntries(parts.map((p) => [p.type, p.value]));
  return `${byType.year}-${byType.month}-${byType.day}`;
}

/**
 * Weekly status in Africa/Lagos:
 * - before the Monday start date: upcoming
 * - Monday..Friday: in-progress
 * - the Saturday end date: showcase-day
 * - after Saturday: completed
 */
export function getStatusForDateStrings(
  challenge: Pick<WeeklyChallenge, "startDate" | "endDate">,
  today: string,
): ChallengeStatus {
  if (today < challenge.startDate) return "upcoming";
  if (today > challenge.endDate) return "completed";
  if (today === challenge.endDate) return "showcase-day";
  return "in-progress";
}

export function getChallengeStatus(
  challenge: Pick<WeeklyChallenge, "startDate" | "endDate">,
  now: Date = new Date(),
): ChallengeStatus {
  return getStatusForDateStrings(challenge, lagosToday(now));
}

/** The challenge in progress today, else the next upcoming one, else the capstone. */
export function getCurrentOrNextChallenge(
  now: Date = new Date(),
): ChallengeWithSlug {
  const today = lagosToday(now);
  return (
    CHALLENGES.find((c) => today >= c.startDate && today <= c.endDate) ??
    CHALLENGES.find((c) => c.startDate > today) ??
    CHALLENGES[CHALLENGES.length - 1]
  );
}

export interface CountdownTarget {
  label: string;
  /** Instant the countdown runs to (UTC). Mondays 09:00 WAT = 08:00 UTC; Saturdays 10:00 WAT = 09:00 UTC. Africa/Lagos is fixed UTC+1 (no DST). */
  at: Date;
  kind: "brief" | "showcase";
}

/** Next brief release (Mon 09:00 WAT) or showcase (Sat 10:00 WAT) after `now`. */
export function getNextCountdownTarget(now: Date = new Date()): CountdownTarget {
  const today = lagosToday(now);
  const current =
    CHALLENGES.find((c) => today >= c.startDate && today <= c.endDate) ??
    CHALLENGES.find((c) => c.startDate > today);

  if (!current) {
    const last = CHALLENGES[CHALLENGES.length - 1];
    return {
      label: "Capstone showcase",
      at: new Date(`${last.endDate}T09:00:00Z`),
      kind: "showcase",
    };
  }

  const mondayNineWat = new Date(`${current.startDate}T08:00:00Z`);
  if (now < mondayNineWat) {
    return {
      label: `Week ${current.weekNumber} brief release`,
      at: mondayNineWat,
      kind: "brief",
    };
  }
  const saturdayTenWat = new Date(`${current.endDate}T09:00:00Z`);
  if (now < saturdayTenWat) {
    return {
      label: `Week ${current.weekNumber} Saturday showcase`,
      at: saturdayTenWat,
      kind: "showcase",
    };
  }
  const next = CHALLENGES.find((c) => c.weekNumber === current.weekNumber + 1);
  if (next) {
    return {
      label: `Week ${next.weekNumber} brief release`,
      at: new Date(`${next.startDate}T08:00:00Z`),
      kind: "brief",
    };
  }
  return {
    label: "Capstone showcase",
    at: saturdayTenWat,
    kind: "showcase",
  };
}

export interface ChallengeFilters {
  query?: string;
  quarter?: Quarter | "all";
  platform?: Platform | "all";
  status?: ChallengeStatus | "all";
  now?: Date;
}

export function filterChallenges(
  challenges: ChallengeWithSlug[],
  filters: ChallengeFilters,
): ChallengeWithSlug[] {
  const query = filters.query?.trim().toLowerCase() ?? "";
  return challenges.filter((challenge) => {
    if (filters.quarter && filters.quarter !== "all" && challenge.quarter !== filters.quarter) {
      return false;
    }
    if (filters.platform && filters.platform !== "all" && challenge.platform !== filters.platform) {
      return false;
    }
    if (
      filters.status &&
      filters.status !== "all" &&
      getChallengeStatus(challenge, filters.now) !== filters.status
    ) {
      return false;
    }
    if (query) {
      const haystack = [
        challenge.title,
        challenge.brief,
        challenge.caseStudy,
        challenge.platform,
        challenge.quarter,
        `week ${challenge.weekNumber}`,
        ...challenge.mustHave,
      ]
        .join(" ")
        .toLowerCase();
      if (!haystack.includes(query)) return false;
    }
    return true;
  });
}

const dateFormatter = new Intl.DateTimeFormat("en-GB", {
  weekday: "short",
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

export function formatDateRange(startDate: string, endDate: string): string {
  return `${dateFormatter.format(parseDateOnly(startDate))} – ${dateFormatter.format(parseDateOnly(endDate))}`;
}

export function formatDate(value: string): string {
  return dateFormatter.format(parseDateOnly(value));
}

/** Validate the full dataset. Returns a list of human-readable problems (empty = valid). */
export function validateChallenges(
  challenges: WeeklyChallenge[] = CHALLENGE_2027,
): string[] {
  const problems: string[] = [];

  const parsed = z.array(weeklyChallengeSchema).safeParse(challenges);
  if (!parsed.success) {
    for (const issue of parsed.error.issues) {
      problems.push(`schema: ${issue.path.join(".")} — ${issue.message}`);
    }
    return problems;
  }

  if (challenges.length !== 52) {
    problems.push(`expected 52 records, found ${challenges.length}`);
  }

  const weekNumbers = challenges.map((c) => c.weekNumber);
  for (let week = 1; week <= 52; week += 1) {
    if (!weekNumbers.includes(week)) problems.push(`missing week ${week}`);
  }
  if (new Set(weekNumbers).size !== weekNumbers.length) {
    problems.push("duplicate week numbers");
  }

  const slugs = challenges.map(challengeSlug);
  if (new Set(slugs).size !== slugs.length) {
    problems.push("duplicate challenge slugs");
  }

  for (const challenge of challenges) {
    if (!isMonday(challenge.startDate)) {
      problems.push(`week ${challenge.weekNumber} startDate ${challenge.startDate} is not a Monday`);
    }
    if (!isSaturday(challenge.endDate)) {
      problems.push(`week ${challenge.weekNumber} endDate ${challenge.endDate} is not a Saturday`);
    }
    const spanDays =
      (parseDateOnly(challenge.endDate).getTime() -
        parseDateOnly(challenge.startDate).getTime()) /
      86_400_000;
    if (spanDays !== 5) {
      problems.push(`week ${challenge.weekNumber} must run Monday to Saturday (5-day span), got ${spanDays}`);
    }
    const expectedQuarter: Quarter =
      challenge.weekNumber <= 13 ? "Q1" : challenge.weekNumber <= 26 ? "Q2" : challenge.weekNumber <= 39 ? "Q3" : "Q4";
    if (challenge.quarter !== expectedQuarter) {
      problems.push(`week ${challenge.weekNumber} quarter ${challenge.quarter}, expected ${expectedQuarter}`);
    }
  }

  const sorted = [...challenges].sort((a, b) => a.weekNumber - b.weekNumber);
  if (sorted[0]?.startDate !== "2027-01-04") {
    problems.push(`first startDate must be 2027-01-04, got ${sorted[0]?.startDate}`);
  }
  if (sorted[sorted.length - 1]?.endDate !== "2028-01-01") {
    problems.push(`final endDate must be 2028-01-01, got ${sorted[sorted.length - 1]?.endDate}`);
  }
  for (let i = 1; i < sorted.length; i += 1) {
    const gap =
      (parseDateOnly(sorted[i].startDate).getTime() -
        parseDateOnly(sorted[i - 1].endDate).getTime()) /
      86_400_000;
    if (gap !== 2) {
      problems.push(`week ${sorted[i].weekNumber} must start the Monday after week ${sorted[i - 1].weekNumber}'s Saturday`);
    }
  }

  return problems;
}
