"use client";

import { useSyncExternalStore } from "react";
import { lagosToday } from "./challenges";

/**
 * Shared 1-second clock backed by a single interval.
 * `useNowMs` returns null during SSR/hydration (components render their
 * server-computed fallback first), then the live time after mount.
 * `useLagosToday` returns the server-provided date string during hydration,
 * then the live Africa/Lagos date.
 */
const listeners = new Set<() => void>();
let timer: ReturnType<typeof setInterval> | null = null;
let cachedMs = 0;
let cachedToday = "";
let cachedTodayAt = 0;

function notify() {
  cachedMs = Date.now();
  listeners.forEach((listener) => listener());
}

function subscribe(onStoreChange: () => void): () => void {
  listeners.add(onStoreChange);
  if (!timer) {
    cachedMs = Date.now();
    timer = setInterval(notify, 1000);
  }
  return () => {
    listeners.delete(onStoreChange);
    if (listeners.size === 0 && timer) {
      clearInterval(timer);
      timer = null;
    }
  };
}

function getClientNowMs(): number {
  const now = Date.now();
  if (Math.abs(now - cachedMs) >= 250) cachedMs = now;
  return cachedMs;
}

function getServerNowMs(): number | null {
  return null;
}

export function useNowMs(): number | null {
  return useSyncExternalStore(subscribe, getClientNowMs, getServerNowMs);
}

function getClientToday(): string {
  const now = Date.now();
  if (!cachedToday || now - cachedTodayAt >= 60_000) {
    cachedToday = lagosToday(new Date(now));
    cachedTodayAt = now;
  }
  return cachedToday;
}

export function useLagosToday(serverToday: string): string {
  return useSyncExternalStore(
    subscribe,
    getClientToday,
    () => serverToday,
  );
}
