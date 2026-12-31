"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Moon, Sun, X } from "@/components/icons";
import { SITE_NAME, X_URL } from "@/lib/site";
import { XIcon } from "@/components/x-icon";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/challenges", label: "Challenges" },
  { href: "/schedule", label: "Schedule" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/standards", label: "Standards" },
  { href: "/showcase", label: "Showcase" },
  { href: "/share", label: "Share" },
] as const;

function isActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function subscribeToDark(onStoreChange: () => void): () => void {
  const observer = new MutationObserver(onStoreChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  return () => observer.disconnect();
}

function getDarkSnapshot(): boolean {
  return document.documentElement.classList.contains("dark");
}

function getDarkServerSnapshot(): boolean {
  return false;
}

export function ThemeToggle() {
  const dark = useSyncExternalStore(
    subscribeToDark,
    getDarkSnapshot,
    getDarkServerSnapshot,
  );

  function toggle() {
    const next = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {
      // storage unavailable (private mode) — theme still applies for the visit
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
      className="inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-border bg-surface text-foreground shadow-[2px_2px_0_var(--hard-shadow)] transition-colors hover:bg-surface-muted"
    >
      {dark ? (
        <Sun className="h-5 w-5" aria-hidden />
      ) : (
        <Moon className="h-5 w-5" aria-hidden />
      )}
    </button>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [previousPathname, setPreviousPathname] = useState(pathname);

  // Close the mobile menu on navigation (render-phase state adjustment).
  if (previousPathname !== pathname) {
    setPreviousPathname(pathname);
    setOpen(false);
  }

  return (
    <header className="sticky top-0 z-40 border-b-2 border-border bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          href="/"
          className="flex min-h-11 items-center gap-3"
          aria-label={`${SITE_NAME} — Weekly Build Challenge 2027, home`}
        >
          <span
            aria-hidden
            className="flex h-10 w-10 items-center justify-center rounded-lg border-2 border-border bg-accent font-mono text-sm font-bold text-accent-contrast shadow-[2px_2px_0_var(--hard-shadow)]"
          >
            UC
          </span>
          <span className="leading-tight">
            <span className="block font-serif text-base font-bold tracking-tight sm:text-lg">
              unnamedcodes
            </span>
            <span className="block font-mono text-[11px] tracking-wide text-muted uppercase">
              Weekly Build Challenge 2027
            </span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(pathname, link.href) ? "page" : undefined}
              className={cn(
                "inline-flex min-h-11 items-center rounded-xl px-3 text-sm font-medium transition-colors",
                isActive(pathname, link.href)
                  ? "bg-surface-muted text-foreground"
                  : "text-muted hover:bg-surface-muted hover:text-foreground",
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={X_URL}
            target="_blank"
            rel="noreferrer"
            aria-label="unnamedcodes on X"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-border bg-surface text-foreground shadow-[2px_2px_0_var(--hard-shadow)] transition-colors hover:bg-surface-muted"
          >
            <XIcon className="h-4 w-4" />
          </a>
          <ThemeToggle />
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-border bg-surface lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
          </button>
        </div>
      </div>

      {open ? (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="border-t-2 border-border bg-background lg:hidden"
        >
          <ul className="mx-auto max-w-6xl px-4 py-2 sm:px-6">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={isActive(pathname, link.href) ? "page" : undefined}
                  className={cn(
                    "flex min-h-11 items-center border-b-2 border-border/60 px-2 text-base font-medium last:border-b-0",
                    isActive(pathname, link.href) ? "text-accent" : "text-foreground",
                  )}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
