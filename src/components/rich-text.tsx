import React from "react";
import Link from "next/link";

const TOKEN_RE = /(\[[^\]]+\]\([^)]+\)|`[^`]+`|\*\*[^*]+\*\*)/g;

/**
 * Minimal inline rich text for directory copy: [label](/href) links,
 * `code`, and **bold**. Safe for overview/intro paragraphs that are
 * authored in our own data files (never user input).
 */
export function renderRichText(text: string): React.ReactNode {
  const parts = text.split(TOKEN_RE);
  return parts.map((part, i) => {
    if (!part) return null;

    if (part.startsWith("[") && part.endsWith(")")) {
      const match = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
      if (match) {
        const [, label, href] = match;
        return (
          <Link
            key={i}
            href={href}
            className="font-medium text-foreground underline decoration-primary/60 underline-offset-4 hover:text-primary hover:decoration-primary transition-colors"
          >
            {label}
          </Link>
        );
      }
    }

    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={i}
          className="rounded bg-muted px-1 py-0.5 font-mono text-[0.85em] text-foreground"
        >
          {part.slice(1, -1)}
        </code>
      );
    }

    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="font-semibold text-foreground">
          {part.slice(2, -2)}
        </strong>
      );
    }

    return part;
  });
}
