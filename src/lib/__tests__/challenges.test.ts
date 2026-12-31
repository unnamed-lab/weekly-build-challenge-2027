import { describe, expect, it } from "vitest";
import { CHALLENGE_2027 } from "../challenges-data";
import {
  CHALLENGES,
  challengeSlug,
  filterChallenges,
  formatDateRange,
  getChallengeStatus,
  getCurrentOrNextChallenge,
  getNextCountdownTarget,
  isMonday,
  isSaturday,
  lagosToday,
  platformCounts,
  quarterCounts,
  slugifyTitle,
  validateChallenges,
} from "../challenges";

describe("#given the supplied 2027 dataset", () => {
  it("#when validated #then it has exactly 52 records, weeks 1-52 once each", () => {
    expect(CHALLENGE_2027).toHaveLength(52);
    const weeks = CHALLENGE_2027.map((c) => c.weekNumber).sort((a, b) => a - b);
    expect(weeks).toEqual(Array.from({ length: 52 }, (_, i) => i + 1));
  });

  it("#then every startDate is a Monday and every endDate is a Saturday", () => {
    for (const challenge of CHALLENGE_2027) {
      expect(isMonday(challenge.startDate), `week ${challenge.weekNumber} start`).toBe(true);
      expect(isSaturday(challenge.endDate), `week ${challenge.weekNumber} end`).toBe(true);
    }
  });

  it("#then first and final dates match the published schedule", () => {
    const sorted = [...CHALLENGE_2027].sort((a, b) => a.weekNumber - b.weekNumber);
    expect(sorted[0].startDate).toBe("2027-01-04");
    expect(sorted[sorted.length - 1].endDate).toBe("2028-01-01");
  });

  it("#then every record has content, at least one must-have, do, and don't", () => {
    for (const challenge of CHALLENGE_2027) {
      expect(challenge.title.trim().length, `week ${challenge.weekNumber} title`).toBeGreaterThan(0);
      expect(challenge.brief.trim().length).toBeGreaterThan(0);
      expect(challenge.caseStudy.trim().length).toBeGreaterThan(0);
      expect(challenge.mustHave.length).toBeGreaterThanOrEqual(1);
      expect(challenge.dos.length).toBeGreaterThanOrEqual(1);
      expect(challenge.donts.length).toBeGreaterThanOrEqual(1);
    }
  });

  it("#then quarter assignment is consistent (13 weeks each)", () => {
    expect(quarterCounts()).toEqual({ Q1: 13, Q2: 13, Q3: 13, Q4: 13 });
  });

  it("#then platform counts calculated from records are 39 Web and 13 Mobile", () => {
    expect(platformCounts()).toEqual({ Web: 39, Mobile: 13 });
  });

  it("#then the full validator reports no problems", () => {
    expect(validateChallenges()).toEqual([]);
  });
});

describe("#given slug generation", () => {
  it("#when slugifying #then punctuation, ampersands, and case are normalized", () => {
    expect(slugifyTitle("Hotel & Accommodation Booking Engine")).toBe(
      "hotel-and-accommodation-booking-engine",
    );
    expect(slugifyTitle("Capstone — Self-Hosted Mini-PaaS Deployer")).toBe(
      "capstone-self-hosted-mini-paas-deployer",
    );
  });

  it("#then all 52 slugs are unique and week-prefixed", () => {
    const slugs = CHALLENGES.map((c) => c.slug);
    expect(new Set(slugs).size).toBe(52);
    expect(slugs[0]).toBe("week-01-hotel-and-accommodation-booking-engine");
    expect(slugs[51]).toContain("week-52-");
    for (const challenge of CHALLENGES) {
      expect(challenge.slug).toBe(challengeSlug(challenge));
    }
  });
});

describe("#given Africa/Lagos status calculations", () => {
  const week1 = CHALLENGES[0];

  it("#when today is before the Monday start #then upcoming", () => {
    expect(getChallengeStatus(week1, new Date("2027-01-03T12:00:00Z"))).toBe("upcoming");
  });

  it("#when today is Wednesday #then in-progress", () => {
    expect(getChallengeStatus(week1, new Date("2027-01-06T12:00:00Z"))).toBe("in-progress");
  });

  it("#when today is the Saturday end date #then showcase-day", () => {
    expect(getChallengeStatus(week1, new Date("2027-01-09T08:00:00Z"))).toBe("showcase-day");
  });

  it("#when today is the Sunday after #then completed", () => {
    expect(getChallengeStatus(week1, new Date("2027-01-10T12:00:00Z"))).toBe("completed");
  });

  it("#when Lagos is ahead of UTC (23:30Z Sunday = Monday 00:30 WAT) #then already in-progress week 2 context", () => {
    // 2027-01-10T23:30Z is Mon 2027-01-11 00:30 in Lagos.
    expect(lagosToday(new Date("2027-01-10T23:30:00Z"))).toBe("2027-01-11");
    expect(getChallengeStatus(CHALLENGES[1], new Date("2027-01-10T23:30:00Z"))).toBe(
      "in-progress",
    );
  });

  it("#when before the season #then current challenge is week 1 upcoming", () => {
    const current = getCurrentOrNextChallenge(new Date("2026-12-31T12:00:00Z"));
    expect(current.weekNumber).toBe(1);
    expect(getChallengeStatus(current, new Date("2026-12-31T12:00:00Z"))).toBe("upcoming");
  });

  it("#when after the capstone #then current falls back to week 52", () => {
    expect(getCurrentOrNextChallenge(new Date("2028-06-01T12:00:00Z")).weekNumber).toBe(52);
  });
});

describe("#given the countdown target (Mon 09:00 / Sat 10:00 WAT)", () => {
  it("#when before week 1 brief #then targets Mon 2027-01-04 09:00 WAT", () => {
    const target = getNextCountdownTarget(new Date("2026-12-31T12:00:00Z"));
    expect(target.kind).toBe("brief");
    expect(target.at.toISOString()).toBe("2027-01-04T08:00:00.000Z");
  });

  it("#when mid-week #then targets that Saturday 10:00 WAT showcase", () => {
    const target = getNextCountdownTarget(new Date("2027-01-06T12:00:00Z"));
    expect(target.kind).toBe("showcase");
    expect(target.at.toISOString()).toBe("2027-01-09T09:00:00.000Z");
  });

  it("#when Saturday after the showcase #then targets next Monday brief", () => {
    const target = getNextCountdownTarget(new Date("2027-01-09T12:00:00Z"));
    expect(target.kind).toBe("brief");
    expect(target.at.toISOString()).toBe("2027-01-11T08:00:00.000Z");
  });
});

describe("#given directory filtering", () => {
  const now = new Date("2027-01-06T12:00:00Z"); // Wednesday of week 1

  it("#when filtering by quarter #then only that quarter returns", () => {
    expect(filterChallenges(CHALLENGES, { quarter: "Q3", now })).toHaveLength(13);
  });

  it("#when filtering by platform #then counts match the dataset", () => {
    expect(filterChallenges(CHALLENGES, { platform: "Mobile", now })).toHaveLength(13);
    expect(filterChallenges(CHALLENGES, { platform: "Web", now })).toHaveLength(39);
  });

  it("#when filtering by status #then in-progress returns only week 1", () => {
    const result = filterChallenges(CHALLENGES, { status: "in-progress", now });
    expect(result.map((c) => c.weekNumber)).toEqual([1]);
  });

  it("#when searching text #then title/brief keywords match case-insensitively", () => {
    const result = filterChallenges(CHALLENGES, { query: "ESCROW", now });
    expect(result.map((c) => c.weekNumber)).toEqual([14]);
  });

  it("#when filters combine #then all conditions must hold", () => {
    const result = filterChallenges(CHALLENGES, {
      quarter: "Q1",
      platform: "Mobile",
      now: new Date("2027-01-06T12:00:00Z"),
    });
    expect(result.length).toBeGreaterThan(0);
    expect(result.every((c) => c.quarter === "Q1" && c.platform === "Mobile")).toBe(true);
  });

  it("#when query matches nothing #then empty result (drives the empty state)", () => {
    expect(filterChallenges(CHALLENGES, { query: "zzz-no-such-challenge", now })).toEqual([]);
  });
});

describe("#given date formatting", () => {
  it("#then ranges render both endpoints", () => {
    expect(formatDateRange("2027-01-04", "2027-01-09")).toContain("Mon, 4 Jan 2027");
    expect(formatDateRange("2027-01-04", "2027-01-09")).toContain("Sat, 9 Jan 2027");
  });
});
