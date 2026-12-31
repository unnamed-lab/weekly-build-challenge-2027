"use client";

import { useMemo, useState } from "react";
import { RotateCcw, Search, SearchX } from "@/components/icons";
import {
  PLATFORMS,
  QUARTERS,
  STATUSES,
  STATUS_LABELS,
  filterChallenges,
  getStatusForDateStrings,
  type ChallengeStatus,
  type ChallengeWithSlug,
  type Platform,
  type Quarter,
} from "@/lib/challenges";
import { useLagosToday } from "@/lib/use-now";
import { cn } from "@/lib/utils";
import { ChallengeCard } from "./challenge-card";

const selectClass =
  "min-h-11 w-full rounded-xl border-2 border-border bg-surface px-3 text-sm text-foreground";

function FilterField({
  id,
  label,
  children,
}: {
  id: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">
        {label}
      </label>
      {children}
    </div>
  );
}

export function ChallengeDirectory({
  challenges,
  serverToday,
}: {
  challenges: ChallengeWithSlug[];
  serverToday: string;
}) {
  const [query, setQuery] = useState("");
  const [quarter, setQuarter] = useState<Quarter | "all">("all");
  const [platform, setPlatform] = useState<Platform | "all">("all");
  const [status, setStatus] = useState<ChallengeStatus | "all">("all");
  const today = useLagosToday(serverToday);

  const results = useMemo(
    () =>
      filterChallenges(challenges, {
        query,
        quarter,
        platform,
        status,
        now: new Date(`${today}T12:00:00Z`),
      }),
    [challenges, query, quarter, platform, status, today],
  );

  const hasActiveFilters =
    query.trim() !== "" || quarter !== "all" || platform !== "all" || status !== "all";

  function resetFilters() {
    setQuery("");
    setQuarter("all");
    setPlatform("all");
    setStatus("all");
  }

  return (
    <div>
      <form
        className="border-2 border-border bg-surface rounded-2xl shadow-[5px_5px_0_var(--hard-shadow)] p-4 sm:p-5"
        aria-label="Filter challenges"
        onSubmit={(event) => event.preventDefault()}
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr_auto]">
          <FilterField id="filter-search" label="Search title or keywords">
            <div className="relative">
              <Search
                className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted"
                aria-hidden
              />
              <input
                id="filter-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="e.g. escrow, offline, webhook"
                autoComplete="off"
                className={cn(selectClass, "pl-9")}
              />
            </div>
          </FilterField>

          <FilterField id="filter-quarter" label="Quarter">
            <select
              id="filter-quarter"
              value={quarter}
              onChange={(event) => setQuarter(event.target.value as Quarter | "all")}
              className={selectClass}
            >
              <option value="all">All quarters</option>
              {QUARTERS.map((q) => (
                <option key={q} value={q}>
                  {q}
                </option>
              ))}
            </select>
          </FilterField>

          <FilterField id="filter-platform" label="Platform">
            <select
              id="filter-platform"
              value={platform}
              onChange={(event) => setPlatform(event.target.value as Platform | "all")}
              className={selectClass}
            >
              <option value="all">Web &amp; Mobile</option>
              {PLATFORMS.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </FilterField>

          <FilterField id="filter-status" label="Status">
            <select
              id="filter-status"
              value={status}
              onChange={(event) =>
                setStatus(event.target.value as ChallengeStatus | "all")
              }
              className={selectClass}
            >
              <option value="all">Any status</option>
              {STATUSES.map((s) => (
                <option key={s} value={s}>
                  {STATUS_LABELS[s]}
                </option>
              ))}
            </select>
          </FilterField>

          <div className="flex items-end">
            <button
              type="button"
              onClick={resetFilters}
              disabled={!hasActiveFilters}
              className="inline-flex min-h-11 items-center gap-2 rounded-xl border-2 border-border bg-background px-3 text-sm font-semibold whitespace-nowrap hover:border-accent disabled:cursor-not-allowed disabled:opacity-50"
            >
              <RotateCcw className="h-4 w-4" aria-hidden />
              Reset filters
            </button>
          </div>
        </div>
      </form>

      <p className="mt-4 text-sm text-muted" role="status" aria-live="polite">
        Showing{" "}
        <strong className="text-foreground">{results.length}</strong> of{" "}
        {challenges.length} challenges
        {hasActiveFilters ? " with your filters applied." : "."}
      </p>

      {results.length > 0 ? (
        <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((challenge) => (
            <li key={challenge.slug}>
              <ChallengeCard
                challenge={challenge}
                status={getStatusForDateStrings(challenge, today)}
              />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-4 rounded-2xl border-2 border-dashed border-border bg-surface px-6 py-14 text-center shadow-[5px_5px_0_var(--hard-shadow)]">
          {/* eslint-disable-next-line @next/next/no-img-element -- mascot empty state */}
          <img
            src="/mascot-head.png"
            alt=""
            width={96}
            height={96}
            loading="lazy"
            className="mx-auto h-24 w-24 rounded-full border-2 border-border bg-accent object-cover"
          />
          <SearchX className="sr-only" aria-hidden />
          <h2 className="mt-3 font-serif text-2xl font-semibold">No challenges match</h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted">
            No week matches that combination of search, quarter, platform, and
            status. Try a broader search term or clear the filters.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-xl bg-accent rounded-xl shadow-[3px_3px_0_var(--hard-shadow)] px-4 text-sm font-semibold text-accent-contrast"
          >
            <RotateCcw className="h-4 w-4" aria-hidden />
            Clear all filters
          </button>
        </div>
      )}
    </div>
  );
}
