"use client";

import React, { useMemo, useState } from "react";
import { ChevronDown, Search, X } from "lucide-react";
import { AlternativeCard } from "./alternative-card";
import type { ProprietaryTool } from "@/data/types";

interface AlternativesBrowserProps {
  items: { alternative: ProprietaryTool; count: number }[];
}

export function AlternativesBrowser({ items }: AlternativesBrowserProps) {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<"count" | "name-asc" | "name-desc">("count");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = items.filter(
      ({ alternative }) =>
        !q ||
        alternative.name.toLowerCase().includes(q) ||
        alternative.description.toLowerCase().includes(q) ||
        alternative.tagline.toLowerCase().includes(q)
    );

    if (sort === "name-asc") {
      return [...list].sort((a, b) =>
        a.alternative.name.localeCompare(b.alternative.name)
      );
    }
    if (sort === "name-desc") {
      return [...list].sort((a, b) =>
        b.alternative.name.localeCompare(a.alternative.name)
      );
    }
    return [...list].sort(
      (a, b) =>
        b.count - a.count || a.alternative.name.localeCompare(b.alternative.name)
    );
  }, [items, query, sort]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative grow min-w-0">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search proprietary AI tools…"
            aria-label="Search proprietary AI tools"
            className="w-full rounded-lg border border-border bg-background pl-10 pr-9 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none transition-colors"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground cursor-pointer"
            >
              <X className="size-3.5" />
            </button>
          )}
        </div>

        <div className="relative shrink-0 sm:w-48">
          <select
            value={sort}
            onChange={(e) =>
              setSort(e.target.value as "count" | "name-asc" | "name-desc")
            }
            aria-label="Order proprietary tools by"
            style={{ appearance: "none", WebkitAppearance: "none" }}
            className="w-full appearance-none rounded-lg border border-border bg-background pl-3.5 pr-9 py-2.5 text-sm text-foreground focus:border-ring focus:outline-none transition-colors cursor-pointer"
          >
            <option value="count">Most alternatives</option>
            <option value="name-asc">Name (A to Z)</option>
            <option value="name-desc">Name (Z to A)</option>
          </select>
          <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map(({ alternative, count }) => (
          <AlternativeCard
            key={alternative.slug}
            alternative={alternative}
            count={count}
          />
        ))}
      </div>
    </div>
  );
}
