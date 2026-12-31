"use client";

import { useState } from "react";
import { Check, Copy, Download, Link2 } from "@/components/icons";
import { SHARE_FORMATS, type ShareFormat } from "@/lib/share-formats";
import { SITE_URL } from "@/lib/site";
import { cn } from "@/lib/utils";

export function ShareCard({
  slug,
  weekNumber,
  title,
}: {
  slug: string;
  weekNumber: number;
  title: string;
}) {
  const [format, setFormat] = useState<ShareFormat>("square");
  const [message, setMessage] = useState<string | null>(null);
  const [loaded, setLoaded] = useState(false);

  const imageUrl = `/api/share/${slug}?format=${format}`;
  const absoluteImageUrl = `${SITE_URL}${imageUrl}`;
  const pageUrl = `${SITE_URL}/challenges/${slug}`;
  const fileName = `week-${String(weekNumber).padStart(2, "0")}-${format}.png`;

  async function copyImage() {
    setMessage(null);
    try {
      const response = await fetch(imageUrl);
      if (!response.ok) throw new Error("image fetch failed");
      const blob = await response.blob();
      await navigator.clipboard.write([
        new ClipboardItem({ "image/png": blob }),
      ]);
      setMessage("Image copied — paste it straight into your post.");
    } catch {
      setMessage(
        "Copying the image isn't supported here — download it and attach the file instead.",
      );
    }
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(pageUrl);
      setMessage("Challenge page link copied.");
    } catch {
      setMessage("Copy failed — select the page URL from your address bar.");
    }
  }

  return (
    <div className="border-2 border-border bg-surface p-5 shadow-[5px_5px_0_var(--hard-shadow)] sm:p-6 rounded-2xl">
      <div
        role="tablist"
        aria-label="Share image format"
        className="flex flex-wrap gap-2"
      >
        {SHARE_FORMATS.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={format === item.id}
            onClick={() => {
              setFormat(item.id);
              setLoaded(false);
              setMessage(null);
            }}
            className={cn(
              "inline-flex min-h-11 items-center rounded-full border-2 px-3.5 text-sm font-bold transition-colors",
              format === item.id
                ? "border-foreground bg-candy-blue text-white"
                : "border-border bg-background text-foreground hover:bg-surface-muted",
            )}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="mt-5 overflow-hidden rounded-xl border-2 border-border bg-background">
        {!loaded ? (
          <p className="px-4 py-10 text-center font-mono text-sm text-muted">
            Generating your share image…
          </p>
        ) : null}
        {/* eslint-disable-next-line @next/next/no-img-element -- generated PNG from /api/share */}
        <img
          src={imageUrl}
          alt={`Share card for week ${weekNumber}: ${title} (${SHARE_FORMATS.find((f) => f.id === format)?.size})`}
          width={1080}
          height={1080}
          onLoad={() => setLoaded(true)}
          className={cn("h-auto w-full", loaded ? "block" : "hidden")}
        />
      </div>

      <div className="mt-5 flex flex-wrap gap-3">
        <a
          href={imageUrl}
          download={fileName}
          className="inline-flex min-h-11 items-center gap-2 rounded-xl border-2 border-border bg-accent px-4 text-sm font-bold text-accent-contrast shadow-[3px_3px_0_var(--hard-shadow)]"
        >
          <Download className="h-4 w-4" aria-hidden />
          Download PNG
        </a>
        <button
          type="button"
          onClick={copyImage}
          className="inline-flex min-h-11 items-center gap-2 rounded-xl border-2 border-border bg-background px-4 text-sm font-bold hover:bg-surface-muted"
        >
          <Copy className="h-4 w-4" aria-hidden />
          Copy image
        </button>
        <button
          type="button"
          onClick={copyLink}
          className="inline-flex min-h-11 items-center gap-2 rounded-xl border-2 border-border bg-background px-4 text-sm font-bold hover:bg-surface-muted"
        >
          <Link2 className="h-4 w-4" aria-hidden />
          Copy page link
        </button>
      </div>

      <p className="mt-3 text-sm text-muted" role="status" aria-live="polite">
        {message ??
          `Direct image URL for schedulers: ${absoluteImageUrl}`}
      </p>
      <p className="mt-1 flex items-center gap-1.5 text-xs text-muted">
        <Check className="h-3.5 w-3.5 text-accent" aria-hidden />
        Link previews (1200×630) are also served automatically when the
        challenge page is shared — no download needed.
      </p>
    </div>
  );
}
