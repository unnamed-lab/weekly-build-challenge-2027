"use client";

import { useState } from "react";
import { Check, Copy } from "@/components/icons";

export function CopySummary({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  const [failed, setFailed] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setFailed(false);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setFailed(true);
    }
  }

  return (
    <div>
      <button
        type="button"
        onClick={copy}
        className="inline-flex min-h-11 items-center gap-2 rounded-xl border-2 border-border bg-surface px-4 text-sm font-semibold hover:border-accent"
      >
        {copied ? (
          <Check className="h-4 w-4 text-accent" aria-hidden />
        ) : (
          <Copy className="h-4 w-4" aria-hidden />
        )}
        {copied ? "Copied to clipboard" : "Copy challenge summary"}
      </button>
      <p className="mt-2 text-xs text-muted" role="status" aria-live="polite">
        {failed
          ? "Copy failed in this browser — select the summary text below and copy manually."
          : "Copies the week, dates, brief, and must-haves for sharing with teammates."}
      </p>
      <pre className="mt-3 overflow-x-auto border-2 border-border bg-surface-muted rounded-2xl shadow-[5px_5px_0_var(--hard-shadow)] p-4 font-mono text-xs leading-relaxed whitespace-pre-wrap text-foreground">
        {text}
      </pre>
    </div>
  );
}
