import type { Metadata } from "next";
import { ChallengeDirectory } from "@/components/challenge-directory";
import { CHALLENGES, lagosToday } from "@/lib/challenges";

export const metadata: Metadata = {
  title: "All 52 Challenges",
  description:
    "Browse every 2027 weekly challenge. Filter by quarter, platform (Web or Mobile), and status — updated against the Africa/Lagos calendar.",
  alternates: { canonical: "/challenges" },
};

export default function ChallengesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <p className="font-mono text-xs font-semibold tracking-widest text-accent uppercase">
        Directory · 52 weeks
      </p>
      <h1 className="mt-2 font-serif text-5xl font-semibold">All 52 challenges</h1>
      <p className="mt-4 max-w-2xl leading-relaxed text-muted">
        Every brief runs Monday to Saturday (Africa/Lagos). Filter by quarter,
        platform, or live status, or search by title, keyword, case study, or
        must-have requirement. Statuses: upcoming, in progress, showcase day
        (Saturday), and completed.
      </p>
      <div className="mt-8">
        <ChallengeDirectory challenges={CHALLENGES} serverToday={lagosToday()} />
      </div>
    </div>
  );
}
