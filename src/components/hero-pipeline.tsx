"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Layers, Star } from "lucide-react";
import { BrandIcon } from "./brand-icon";

export interface PipelineToolNode {
  slug: string;
  name: string;
  tagline: string;
  iconKey: string;
  accentColor: string;
  stars: number;
  license: string;
  layerLabel: string;
}

export interface HeroPipelineRoute {
  targetSlug: string;
  targetName: string;
  targetIconKey: string;
  targetAccent: string;
  alternativeCount: number;
  primaryMatch: PipelineToolNode;
  downstream: PipelineToolNode[];
  stackBuilderHref: string;
}

interface HeroPipelineProps {
  routes: HeroPipelineRoute[];
  totalTargets: number;
}

// 6 top anchor X positions in a 600px-wide SVG viewBox (matching a 6-col grid)
const TOP_ANCHORS_X = [50, 150, 250, 350, 450, 550];
// 3 bottom anchor X positions in a 600px-wide SVG viewBox (matching a 3-col grid)
const BOTTOM_ANCHORS_X = [100, 300, 500];

function topBezierPath(index: number): string {
  const x = TOP_ANCHORS_X[index] ?? 300;
  return `M ${x} 0 C ${x} 24, 300 18, 300 42`;
}

function bottomBezierPath(index: number): string {
  const x = BOTTOM_ANCHORS_X[index] ?? 300;
  return `M 300 0 C 300 22, ${x} 16, ${x} 40`;
}

export function HeroPipeline({ routes, totalTargets }: HeroPipelineProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (routes.length === 0) return null;

  const active = routes[activeIndex] ?? routes[0];
  const { primaryMatch, downstream } = active;

  return (
    <div className="rounded-xl border border-border bg-card p-3.5 sm:p-4 shadow-sm">
      {/* Header Bar */}
      <div className="flex items-center justify-between gap-2 pb-3 text-xs">
        <div className="flex items-center gap-2 min-w-0">
          <span
            aria-hidden="true"
            className="size-1.5 shrink-0 rounded-full bg-primary"
          />
          <span className="font-medium text-muted-foreground truncate">
            Replace &amp; compose stack
          </span>
        </div>
        <Link
          href="/alternatives/"
          className="inline-flex items-center gap-1 font-medium text-primary hover:underline whitespace-nowrap shrink-0"
        >
          <span>All {totalTargets} targets</span>
          <ArrowRight className="size-3" />
        </Link>
      </div>

      {/* Stage 1: Clickable Proprietary Target Nodes */}
      <div
        role="group"
        aria-label="Select proprietary tool to replace"
        className="grid grid-cols-3 sm:grid-cols-6 gap-1.5"
      >
        {routes.map((route, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={route.targetSlug}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-pressed={isActive}
              className={`group flex flex-col items-center justify-center gap-1.5 rounded-lg border px-1.5 py-2 text-center transition-colors cursor-pointer ${
                isActive
                  ? "border-primary bg-primary/10 text-foreground"
                  : "border-border/80 bg-background/60 text-muted-foreground hover:border-ring hover:bg-accent hover:text-foreground"
              }`}
            >
              <BrandIcon
                iconKey={route.targetIconKey}
                name={route.targetName}
                accentColor={route.targetAccent}
                size="xs"
                eager
              />
              <span className="w-full truncate text-[11px] font-medium leading-none">
                {route.targetName}
              </span>
            </button>
          );
        })}
      </div>

      {/* Connector 1: Top Targets -> Center OSS Match */}
      <div className="sm:hidden flex justify-center py-1.5" aria-hidden="true">
        <div className="h-4 w-px bg-gradient-to-b from-border via-primary/70 to-primary" />
      </div>
      <div className="hidden sm:block relative h-9 w-full select-none" aria-hidden="true">
        <svg
          viewBox="0 0 600 42"
          preserveAspectRatio="none"
          className="h-full w-full overflow-visible"
        >
          {routes.map((route, idx) => {
            const d = topBezierPath(idx);
            const isActive = idx === activeIndex;
            return (
              <g key={route.targetSlug}>
                <path
                  d={d}
                  fill="none"
                  stroke={isActive ? "var(--primary)" : "var(--border)"}
                  strokeOpacity={isActive ? 0.55 : 0.75}
                  strokeWidth={isActive ? 1.75 : 1.1}
                />
                {isActive && (
                  <path
                    d={d}
                    fill="none"
                    stroke="var(--primary)"
                    strokeWidth={2.25}
                    strokeLinecap="round"
                    className="pipeline-pulse"
                  />
                )}
              </g>
            );
          })}
          <circle cx="300" cy="40" r="3" fill="var(--primary)" />
        </svg>
      </div>

      {/* Stage 2: Center Matched Open-Source Replacement */}
      <div className="rounded-lg border border-primary/45 bg-background/90 p-3 space-y-2.5">
        <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
          <span className="inline-flex items-center gap-1.5 text-primary uppercase tracking-wider">
            <span>Replaces {active.targetName}</span>
          </span>
          <Link
            href={`/alternatives/${active.targetSlug}/`}
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            {active.alternativeCount} alternatives →
          </Link>
        </div>

        <Link
          href={`/${primaryMatch.slug}/`}
          className="group flex items-start gap-3 rounded-md p-1 -m-1 hover:bg-accent/50 transition-colors"
        >
          <BrandIcon
            iconKey={primaryMatch.iconKey}
            name={primaryMatch.name}
            accentColor={primaryMatch.accentColor}
            size="md"
            eager
          />
          <div className="min-w-0 flex-1 space-y-1">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors truncate">
                {primaryMatch.name}
              </span>
              <div className="flex items-center gap-1.5 text-[11px] font-mono">
                <span className="rounded border border-border bg-card px-1.5 py-0.5 text-muted-foreground">
                  {primaryMatch.license}
                </span>
                <span className="inline-flex items-center gap-1 text-foreground tabular-nums">
                  <Star className="size-3 fill-amber-400 text-amber-400" />
                  {primaryMatch.stars.toLocaleString("en-US")}
                </span>
              </div>
            </div>
            <p className="text-xs text-secondary-foreground line-clamp-1">
              {primaryMatch.tagline}
            </p>
          </div>
        </Link>
      </div>

      {/* Connector 2: Center OSS Match -> Compatible Stack Layers */}
      <div className="sm:hidden flex justify-center py-1.5" aria-hidden="true">
        <div className="h-4 w-px bg-gradient-to-b from-primary to-border" />
      </div>
      <div className="hidden sm:block relative h-8 w-full select-none" aria-hidden="true">
        <svg
          viewBox="0 0 600 40"
          preserveAspectRatio="none"
          className="h-full w-full overflow-visible"
        >
          <circle cx="300" cy="2" r="2.5" fill="var(--primary)" />
          {downstream.map((node, idx) => {
            const d = bottomBezierPath(idx);
            return (
              <g key={node.slug}>
                <path
                  d={d}
                  fill="none"
                  stroke="var(--border)"
                  strokeWidth={1.25}
                />
                <path
                  d={d}
                  fill="none"
                  stroke="var(--primary)"
                  strokeOpacity={0.65}
                  strokeWidth={1.75}
                  strokeLinecap="round"
                  className="pipeline-pulse-slow"
                />
              </g>
            );
          })}
        </svg>
      </div>

      {/* Stage 3: Compatible Downstream OSS Stack */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
        {downstream.map((node) => (
          <Link
            key={node.slug}
            href={`/${node.slug}/`}
            className="group flex items-center gap-2 rounded-lg border border-border/80 bg-background/70 px-2.5 py-2 hover:border-primary/50 hover:bg-accent transition-colors"
          >
            <BrandIcon
              iconKey={node.iconKey}
              name={node.name}
              accentColor={node.accentColor}
              size="sm"
              eager
            />
            <div className="min-w-0 flex-1">
              <div className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground truncate">
                {node.layerLabel}
              </div>
              <div className="text-xs font-medium text-foreground truncate group-hover:text-primary transition-colors">
                {node.name}
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Footer CTA to Stack Builder */}
      <div className="mt-3 pt-2.5 border-t border-border/70 flex items-center justify-between gap-2 text-xs">
        <span className="font-mono text-[11px] text-muted-foreground">
          {primaryMatch.name} + {downstream.map((d) => d.name).join(" + ")}
        </span>
        <Link
          href={active.stackBuilderHref}
          className="inline-flex items-center gap-1 font-medium text-primary hover:underline shrink-0"
        >
          <Layers className="size-3" />
          <span>Customize stack</span>
          <ArrowRight className="size-3" />
        </Link>
      </div>
    </div>
  );
}
