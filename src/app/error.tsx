"use client";

import Link from "next/link";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
      <p aria-hidden className="font-serif text-7xl font-semibold text-accent">Oops</p>
      <h1 className="mt-4 font-serif text-4xl font-semibold">Something broke on our bench</h1>
      <p className="mx-auto mt-3 max-w-md leading-relaxed text-muted">
        The page failed to load. Try again — if it keeps happening, head back
        to the challenge directory and pick another week.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={reset}
          className="inline-flex min-h-11 items-center rounded-xl bg-accent rounded-xl shadow-[3px_3px_0_var(--hard-shadow)] px-5 text-sm font-semibold text-accent-contrast"
        >
          Try again
        </button>
        <Link
          href="/challenges"
          className="inline-flex min-h-11 items-center rounded-xl border-2 border-border bg-surface px-5 text-sm font-semibold hover:border-accent"
        >
          Browse challenges
        </Link>
      </div>
    </div>
  );
}
