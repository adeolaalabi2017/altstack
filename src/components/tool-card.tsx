"use client";

import React from "react";
import Link from "next/link";
import {
  BadgeCheck,
  Check,
  GitCompareArrows,
  Plus,
  Star,
} from "lucide-react";
import { BrandIcon } from "./brand-icon";
import { useAppContext } from "./theme-provider";
import { getProprietaryBySlug } from "@/data/alternatives";
import { formatNumber } from "@/data/queries";
import type { Tool } from "@/data/types";

export function ToolCard({ tool }: { tool: Tool }) {
  const { isInCompare, toggleCompare } = useAppContext();
  const pinned = isInCompare(tool.slug);

  const primaryAlt = tool.alternatives[0]
    ? getProprietaryBySlug(tool.alternatives[0])
    : undefined;
  const extraAltCount = Math.max(0, tool.alternatives.length - 1);
  const hasMcp = tool.tags.includes("mcp");

  return (
    <div className="oa-card group justify-between min-h-[232px]">
      {/* Top Row: Logo, Title + Stretched Link, Standardized Compare Button */}
      <div className="flex items-start justify-between gap-2.5 w-full">
        <div className="flex items-center gap-2.5 min-w-0">
          <BrandIcon
            iconKey={tool.iconKey}
            name={tool.name}
            accentColor={tool.accentColor}
            size="md"
          />
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <h3 className="text-base sm:text-lg font-semibold tracking-tight text-foreground truncate">
                <Link href={`/${tool.slug}/`}>
                  <span className="absolute inset-0 z-10" aria-hidden="true" />
                  {tool.name}
                </Link>
              </h3>
              {tool.isVerified && (
                <BadgeCheck
                  aria-label="Verified open source project"
                  className="size-4 shrink-0 fill-primary stroke-card"
                />
              )}
            </div>
            <p className="text-xs font-mono text-muted-foreground truncate">
              {tool.repoSlug}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleCompare(tool.slug);
          }}
          aria-pressed={pinned}
          aria-label={
            pinned
              ? `Remove ${tool.name} from compare`
              : `Add ${tool.name} to compare`
          }
          className={`relative z-20 inline-flex min-h-[30px] items-center gap-1 rounded-md border px-2.5 py-1 text-xs font-medium transition-colors shrink-0 cursor-pointer ${
            pinned
              ? "border-primary bg-primary/15 text-primary"
              : "border-border bg-background/80 text-secondary-foreground hover:border-ring hover:text-foreground"
          }`}
        >
          {pinned ? (
            <>
              <Check className="size-3.5" />
              <span>In Compare</span>
            </>
          ) : (
            <>
              <Plus className="size-3.5" />
              <GitCompareArrows className="size-3.5" />
              <span className="sr-only sm:not-sr-only">Compare</span>
            </>
          )}
        </button>
      </div>

      {/* Middle: Always-Visible Replaces Badge + 2-Line Description */}
      <div className="w-full space-y-2.5">
        {primaryAlt && (
          <div className="inline-flex max-w-full items-center gap-1.5 rounded-md border border-border/80 bg-muted/80 px-2 py-0.5 text-xs text-secondary-foreground">
            <span className="text-muted-foreground shrink-0">Replaces</span>
            <BrandIcon
              iconKey={primaryAlt.iconKey}
              name={primaryAlt.name}
              accentColor={primaryAlt.accentColor}
              size="xs"
            />
            <span className="font-medium text-foreground truncate">
              {primaryAlt.name}
            </span>
            {extraAltCount > 0 && (
              <span className="text-muted-foreground">+{extraAltCount}</span>
            )}
          </div>
        )}

        <p className="line-clamp-2 text-sm/relaxed text-secondary-foreground">
          {tool.description}
        </p>
      </div>

      {/* Bottom Strip: Stack Capabilities + Stars & Momentum */}
      <div className="mt-auto flex w-full items-center justify-between gap-2 pt-3 border-t border-border/70 text-xs">
        <div className="flex flex-wrap items-center gap-1.5 min-w-0">
          <span className="rounded bg-muted px-1.5 py-0.5 font-mono text-[11px] text-secondary-foreground">
            {tool.license}
          </span>
          {tool.isLocalFirst && (
            <span className="rounded bg-muted px-1.5 py-0.5 font-mono text-[11px] text-secondary-foreground">
              Local
            </span>
          )}
          {hasMcp && (
            <span className="rounded border border-primary/35 bg-primary/10 px-1.5 py-0.5 font-mono text-[11px] text-primary">
              MCP
            </span>
          )}
        </div>

        <div className="inline-flex items-center gap-2 shrink-0 tabular-nums">
          <span className="inline-flex items-center gap-1 font-medium text-foreground">
            <Star className="size-3.5 text-muted-foreground" />
            {formatNumber(tool.stars)}
          </span>
          {tool.isTrending && (
            <span className="font-mono font-medium text-[var(--success-text)]">
              +{tool.starsGrowthPercent}%
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
