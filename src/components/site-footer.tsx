import Link from "next/link";
import { GithubIcon as Github } from "@/components/github-icon";
import { GITHUB_URL, SITE_NAME, SITE_TAGLINE, X_HANDLE, X_URL } from "@/lib/site";
import { XIcon } from "@/components/x-icon";

const FOOTER_LINKS = [
  { href: "/challenges", label: "All 52 challenges" },
  { href: "/schedule", label: "Full-year schedule" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/standards", label: "Engineering standards" },
  { href: "/showcase", label: "Saturday showcase" },
  { href: "/share", label: "Share cards for socials" },
] as const;

export function SiteFooter() {
  return (
    <footer className="border-t-2 border-border bg-surface-muted">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <span
                aria-hidden
                className="flex h-14 w-14 items-center justify-center rounded-xl border-2 border-border bg-accent font-mono text-xl font-bold text-accent-contrast shadow-[3px_3px_0_var(--hard-shadow)]"
              >
                UC
              </span>
              <p className="font-serif text-2xl font-bold tracking-tight">{SITE_NAME}</p>
            </div>
            <p className="mt-1 font-mono text-xs tracking-widest text-muted uppercase">
              Weekly Build Challenge 2027
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
              {SITE_TAGLINE} Every Monday a new brief, every Saturday a live
              showcase. Built in public, judged on working software.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-xl border-2 border-border bg-background px-3 text-sm font-semibold hover:border-accent"
              >
                <Github className="h-4 w-4" aria-hidden />
                weekly-build-challenge-2027 on GitHub
              </a>
              <a
                href={X_URL}
                target="_blank"
                rel="noreferrer"
                aria-label={`unnamedcodes on X ${X_HANDLE}`}
                className="inline-flex min-h-11 items-center gap-2 rounded-xl border-2 border-border bg-background px-3 text-sm font-semibold hover:border-accent"
              >
                <XIcon className="h-4 w-4" />
                {X_HANDLE} on X
              </a>
            </div>
          </div>

          <nav aria-label="Challenge">
            <h2 className="font-mono text-xs font-semibold tracking-widest text-muted uppercase">
              The challenge
            </h2>
            <ul className="mt-3 space-y-1">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-11 items-center text-sm text-foreground hover:text-accent"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Contributors">
            <h2 className="font-mono text-xs font-semibold tracking-widest text-muted uppercase">
              Contributors
            </h2>
            <ul className="mt-3 space-y-1">
              <li>
                <a
                  className="inline-flex min-h-11 items-center text-sm text-foreground hover:text-accent"
                  href={`${GITHUB_URL}/blob/main/CONTRIBUTING.md`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Contribution guide
                </a>
              </li>
              <li>
                <Link
                  href="/showcase"
                  className="inline-flex min-h-11 items-center text-sm text-foreground hover:text-accent"
                >
                  Showcase submission instructions
                </Link>
              </li>
              <li>
                <a
                  className="inline-flex min-h-11 items-center text-sm text-foreground hover:text-accent"
                  href={`${GITHUB_URL}/blob/main/docs/DEPLOYMENT.md`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Deployment guide
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-2 border-t-2 border-border pt-5 text-xs text-muted">
          <p>
            © 2027 {SITE_NAME}. Schedule in Africa/Lagos (WAT): briefs Monday,
            showcases Saturday.
          </p>
          <p className="font-mono">Mon brief → Sat ship</p>
        </div>
      </div>
    </footer>
  );
}
