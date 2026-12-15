"use client";

import React, { useState } from "react";
import { BrandIcon } from "./brand-icon";
import availablePreviews from "@/data/available-previews.json";
import type { Tool } from "@/data/types";

const PREVIEW_SET = new Set<string>(availablePreviews as string[]);

export function ToolPreview({ tool }: { tool: Tool }) {
  const [imgError, setImgError] = useState(false);
  const hasCapturedPreview = PREVIEW_SET.has(tool.slug) && !imgError;

  if (hasCapturedPreview) {
    return (
      <div className="relative aspect-video w-full overflow-hidden rounded-lg border border-border bg-card shadow-sm">
        <img
          src={`/previews/${tool.slug}.png`}
          alt={`${tool.name} interface preview`}
          width={1280}
          height={720}
          loading="lazy"
          onError={() => setImgError(true)}
          className="size-full object-cover object-top dark:brightness-90"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-background/80 via-background/20 to-transparent"
        />
      </div>
    );
  }

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-lg border border-border bg-card shadow-sm">
      {/* Window Chrome */}
      <div className="flex items-center justify-between border-b border-border bg-background/80 px-4 py-2.5 text-xs">
        <div className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-full bg-border" />
          <span className="size-2.5 rounded-full bg-border" />
          <span className="size-2.5 rounded-full bg-border" />
        </div>
        <div className="rounded-md border border-border/70 bg-card px-3 py-0.5 font-mono text-[11px] text-muted-foreground truncate max-w-[60%]">
          {tool.repoSlug}
        </div>
        <span className="text-[11px] font-mono text-muted-foreground">
          {tool.version}
        </span>
      </div>

      {/* Tailored Preview Canvas */}
      <div className="relative h-[calc(100%-38px)] p-4 sm:p-6 flex flex-col justify-between bg-gradient-to-br from-background via-card to-background">
        {tool.previewStyle === "terminal" && (
          <div className="h-full rounded-md border border-border/80 bg-background/95 p-4 font-mono text-xs space-y-2 overflow-hidden">
            <div className="flex items-center gap-2 text-muted-foreground">
              <span className="text-[var(--success-text)]">$</span>
              <span className="text-foreground">
                {tool.slug === "ollama"
                  ? "ollama run qwen3:32b"
                  : tool.slug === "opencode"
                  ? "opencode --model claude-sonnet-4"
                  : `${tool.slug} --help`}
              </span>
            </div>
            <div className="text-muted-foreground">
              › Loading {tool.name} ({tool.license}) · self-hosted runtime ready
            </div>
            <div className="rounded border border-border/60 bg-card px-3 py-2 text-secondary-foreground space-y-1">
              <div className="text-[11px] text-primary">
                [agent] {tool.tagline}
              </div>
              <div className="text-[11px] text-muted-foreground">
                ✓ {tool.highlights[0]}
              </div>
              <div className="text-[11px] text-muted-foreground">
                ✓ {tool.highlights[1]}
              </div>
            </div>
          </div>
        )}

        {tool.previewStyle === "chat" && (
          <div className="h-full grid grid-cols-4 gap-3 overflow-hidden">
            <div className="hidden sm:flex col-span-1 flex-col justify-between rounded-md border border-border/70 bg-background/90 p-3 text-[11px]">
              <div className="space-y-2">
                <div className="flex items-center gap-1.5 font-medium text-foreground">
                  <BrandIcon
                    iconKey={tool.iconKey}
                    name={tool.name}
                    accentColor={tool.accentColor}
                    size="xs"
                  />
                  <span className="truncate">{tool.name}</span>
                </div>
                <div className="h-5 rounded bg-accent/80 px-2 flex items-center text-muted-foreground">
                  New thread
                </div>
                <div className="space-y-1 pt-1 text-muted-foreground/80">
                  <div className="truncate">Architecture RAG</div>
                  <div className="truncate">Local model evals</div>
                  <div className="truncate">Codebase review</div>
                </div>
              </div>
              <span className="text-[10px] text-[var(--success-text)]">
                ● Local / Private
              </span>
            </div>
            <div className="col-span-4 sm:col-span-3 flex flex-col justify-between rounded-md border border-border/70 bg-background/90 p-3.5">
              <div className="space-y-2.5 text-xs">
                <div className="ml-auto max-w-[75%] rounded-lg bg-accent px-3 py-1.5 text-foreground">
                  Summarize architecture and key capabilities of {tool.name}.
                </div>
                <div className="max-w-[88%] space-y-1 text-secondary-foreground">
                  <p className="font-medium text-foreground">{tool.name}</p>
                  <p className="line-clamp-2 text-[11px] leading-relaxed">
                    {tool.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {tool.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="rounded border border-border px-1.5 py-0.5 text-[10px] text-muted-foreground"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="mt-2 rounded-md border border-border bg-card px-3 py-1.5 text-[11px] text-muted-foreground">
                Ask anything · Connected to {tool.license} workspace
              </div>
            </div>
          </div>
        )}

        {tool.previewStyle === "workflow" && (
          <div className="h-full rounded-md border border-border/70 bg-background/90 p-4 flex flex-col justify-center items-center gap-3 overflow-hidden">
            <div className="flex items-center gap-2 sm:gap-4 w-full justify-center">
              {[
                "Trigger / Input",
                `${tool.name} Node`,
                "LLM & Tools",
                "Output",
              ].map((step, idx) => (
                <React.Fragment key={step}>
                  <div className="rounded-md border border-border bg-card px-2.5 py-2 text-center shadow-xs min-w-[72px] sm:min-w-[100px]">
                    <div className="text-[10px] text-muted-foreground">
                      Step {idx + 1}
                    </div>
                    <div className="text-[11px] font-medium text-foreground truncate">
                      {step}
                    </div>
                  </div>
                  {idx < 3 && (
                    <span className="text-xs text-muted-foreground">→</span>
                  )}
                </React.Fragment>
              ))}
            </div>
            <p className="text-[11px] text-muted-foreground text-center max-w-md line-clamp-2">
              {tool.tagline}
            </p>
          </div>
        )}

        {(tool.previewStyle === "code" ||
          tool.previewStyle === "api" ||
          tool.previewStyle === "dashboard") && (
          <div className="h-full rounded-md border border-border/70 bg-background/95 p-4 flex flex-col justify-between overflow-hidden">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <BrandIcon
                  iconKey={tool.iconKey}
                  name={tool.name}
                  accentColor={tool.accentColor}
                  size="sm"
                />
                <div>
                  <div className="text-xs font-medium text-foreground">
                    {tool.name}
                  </div>
                  <div className="text-[11px] text-muted-foreground">
                    {tool.repoSlug}
                  </div>
                </div>
              </div>
              <span className="rounded-sm bg-accent px-2 py-0.5 text-[11px] font-mono text-[var(--success-text)]">
                +{tool.starsGrowthPercent}% / 30d
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2.5 my-2">
              <div className="rounded border border-border/70 bg-card p-2.5">
                <div className="text-[10px] text-muted-foreground">Stars</div>
                <div className="text-sm font-semibold tabular-nums text-foreground">
                  {tool.stars.toLocaleString("en-US")}
                </div>
              </div>
              <div className="rounded border border-border/70 bg-card p-2.5">
                <div className="text-[10px] text-muted-foreground">License</div>
                <div className="text-sm font-semibold text-foreground truncate">
                  {tool.license}
                </div>
              </div>
              <div className="rounded border border-border/70 bg-card p-2.5">
                <div className="text-[10px] text-muted-foreground">
                  Self-hosted
                </div>
                <div className="text-sm font-semibold text-[var(--success-text)]">
                  {tool.selfHosted ? "Yes" : "Cloud"}
                </div>
              </div>
            </div>

            <div className="rounded border border-border/60 bg-card px-3 py-2 font-mono text-[11px] text-secondary-foreground truncate">
              {tool.highlights[0]}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
