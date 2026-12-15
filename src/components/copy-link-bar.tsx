"use client";

import React, { useCallback, useEffect, useState } from "react";
import { Check, Copy, Share2 } from "lucide-react";

interface CopyLinkBarProps {
  title: string;
  slug: string;
}

export function CopyLinkBar({ title, slug }: CopyLinkBarProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    const url =
      typeof window !== "undefined" ? window.location.href : `/${slug}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback ignored
    }
  }, [slug]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }
      if (!e.metaKey && !e.ctrlKey && !e.altKey && e.key.toLowerCase() === "c") {
        handleCopy();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleCopy]);

  const encodedTitle = encodeURIComponent(`${title} — Open Source AI Alternative on AltStack`);

  return (
    <div className="inline-flex flex-wrap items-center gap-3 rounded-md border border-border bg-card px-3 py-1.5 text-xs">
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex items-center gap-2 text-secondary-foreground hover:text-foreground transition-colors cursor-pointer"
      >
        {copied ? (
          <>
            <Check className="size-3.5 text-[var(--success-text)]" />
            <span className="text-[var(--success-text)] font-medium">
              Copied!
            </span>
          </>
        ) : (
          <>
            <Copy className="size-3.5" />
            <span>Copy link</span>
          </>
        )}
        <kbd className="rounded border border-border bg-background px-1.5 py-0.5 text-[10px] text-muted-foreground">
          C
        </kbd>
      </button>

      <span className="h-3.5 w-px bg-border" />

      <div className="inline-flex items-center gap-2.5 text-muted-foreground">
        <span className="inline-flex items-center gap-1">
          <Share2 className="size-3" />
          <span>Share:</span>
        </span>
        <a
          href={`https://x.com/intent/tweet?text=${encodedTitle}`}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-foreground transition-colors"
        >
          X
        </a>
        <a
          href={`https://bsky.app/intent/compose?text=${encodedTitle}`}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-foreground transition-colors"
        >
          Bluesky
        </a>
        <a
          href={`https://news.ycombinator.com/submitlink?t=${encodedTitle}`}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-foreground transition-colors"
        >
          HN
        </a>
        <a
          href={`https://www.reddit.com/submit?title=${encodedTitle}`}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-foreground transition-colors"
        >
          Reddit
        </a>
      </div>
    </div>
  );
}
