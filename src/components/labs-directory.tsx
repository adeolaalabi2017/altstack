"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { BrandIcon } from "./brand-icon";
import type { AILab, LabOpenness } from "@/data/labs";

const OPENNESS_FILTERS: ("All" | LabOpenness)[] = [
  "All",
  "Open-Weight & OSS",
  "Hybrid (OSS + API)",
  "Proprietary",
];

function opennessBadgeClass(openness: LabOpenness): string {
  if (openness === "Open-Weight & OSS") {
    return "border-emerald-500/30 bg-emerald-500/10 text-emerald-400";
  }
  if (openness === "Hybrid (OSS + API)") {
    return "border-primary/30 bg-primary/10 text-primary";
  }
  return "border-border bg-background/60 text-muted-foreground";
}

export function LabsDirectory({ labs }: { labs: AILab[] }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<"All" | LabOpenness>("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return labs.filter((lab) => {
      if (filter !== "All" && lab.openness !== filter) return false;
      if (!q) return true;
      return (
        lab.name.toLowerCase().includes(q) ||
        lab.tagline.toLowerCase().includes(q) ||
        lab.focus.some((f) => f.toLowerCase().includes(q)) ||
        lab.popularModelsAndTools.some((m) =>
          m.name.toLowerCase().includes(q)
        )
      );
    });
  }, [labs, query, filter]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          {OPENNESS_FILTERS.map((tab) => {
            const active = filter === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? "border-ring bg-accent text-foreground"
                    : "border-border bg-card text-secondary-foreground hover:border-ring hover:text-foreground"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 size-3.5 text-muted-foreground" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search labs, models, focus..."
            aria-label="Search AI labs"
            className="w-full rounded-md border border-border bg-card pl-8 pr-3 py-1.5 text-xs text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none"
          />
        </div>
      </div>

      <p className="text-xs font-mono text-muted-foreground">
        Showing {filtered.length} of {labs.length} AI labs
      </p>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-border bg-card p-8 text-center text-sm text-muted-foreground">
          No AI labs match your filter.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((lab) => (
            <article
              key={lab.slug}
              className="oa-card group cursor-pointer justify-between min-h-[210px]"
            >
              <div className="space-y-3 w-full">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <BrandIcon
                      iconKey={lab.iconKey}
                      name={lab.name}
                      accentColor={lab.accentColor}
                      size="md"
                    />
                    <div className="min-w-0">
                      <h2 className="text-base font-[550] tracking-tight text-foreground truncate">
                        <Link
                          href={`/labs/${lab.slug}`}
                          className="focus:outline-none"
                        >
                          <span
                            className="absolute inset-0 z-10"
                            aria-hidden="true"
                          />
                          {lab.name}
                        </Link>
                      </h2>
                      <span
                        className={`inline-block mt-1 rounded-sm border px-1.5 py-0.5 text-[10px] font-medium ${opennessBadgeClass(
                          lab.openness
                        )}`}
                      >
                        {lab.openness}
                      </span>
                    </div>
                  </div>
                </div>

                <p className="line-clamp-2 text-xs sm:text-sm text-secondary-foreground leading-relaxed">
                  {lab.tagline}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {lab.focus.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-sm bg-background/70 border border-border/60 px-1.5 py-0.5 text-[11px] text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-auto flex items-center justify-between w-full pt-3 border-t border-border/60 text-xs text-muted-foreground">
                <span className="font-mono">
                  {lab.popularModelsAndTools.length}{" "}
                  {lab.popularModelsAndTools.length === 1
                    ? "release"
                    : "releases"}
                </span>
                <span className="inline-flex items-center gap-1 text-foreground group-hover:text-primary transition-colors">
                  <span>Explore</span>
                  <ArrowRight className="size-3.5" />
                </span>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
