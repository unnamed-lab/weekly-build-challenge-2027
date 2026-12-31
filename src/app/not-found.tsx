import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  description: "This page doesn't exist in the Weekly Build Challenge 2027 schedule.",
};

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
      {/* eslint-disable-next-line @next/next/no-img-element -- mascot empty state */}
      <img
        src="/mascot.png"
        alt=""
        width={214}
        height={573}
        className="mx-auto h-64 w-auto [filter:drop-shadow(6px_6px_0_var(--hard-shadow))]"
      />
      <p aria-hidden className="mt-4 font-serif text-6xl font-semibold text-accent">404</p>
      <h1 className="mt-4 font-serif text-4xl font-semibold">This week doesn&apos;t exist</h1>
      <p className="mx-auto mt-3 max-w-md leading-relaxed text-muted">
        The page you&apos;re looking for isn&apos;t in the 2027 schedule. It may
        have moved, or the week number may be out of range (1–52).
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link
          href="/challenges"
          className="inline-flex min-h-11 items-center rounded-xl bg-accent rounded-xl shadow-[3px_3px_0_var(--hard-shadow)] px-5 text-sm font-semibold text-accent-contrast"
        >
          Browse all 52 challenges
        </Link>
        <Link
          href="/"
          className="inline-flex min-h-11 items-center rounded-xl border-2 border-border bg-surface px-5 text-sm font-semibold hover:border-accent"
        >
          Back to home
        </Link>
      </div>
    </div>
  );
}
