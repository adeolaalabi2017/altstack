"use client";

import React from "react";
import { Check, GitCompareArrows, Plus } from "lucide-react";
import { useAppContext } from "./theme-provider";

export function ComparePinButton({ slug }: { slug: string }) {
  const { isInCompare, toggleCompare } = useAppContext();
  const pinned = isInCompare(slug);

  return (
    <button
      type="button"
      onClick={() => toggleCompare(slug)}
      aria-pressed={pinned}
      className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium transition-colors cursor-pointer ${
        pinned
          ? "border-primary bg-primary/15 text-primary"
          : "border-border bg-card text-foreground hover:border-ring hover:bg-accent"
      }`}
    >
      {pinned ? (
        <>
          <Check className="size-4" />
          <span>In Compare</span>
        </>
      ) : (
        <>
          <Plus className="size-4" />
          <GitCompareArrows className="size-4 text-muted-foreground" />
          <span>Compare</span>
        </>
      )}
    </button>
  );
}
