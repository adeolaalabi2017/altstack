"use client";

import React, { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  ArrowUpRight,
  Check,
  GitFork,
  Layers,
  Plus,
  Search,
  Star,
  X,
} from "lucide-react";
import { BrandIcon } from "./brand-icon";
import { useAppContext } from "./theme-provider";
import { TOOLS, getToolBySlug } from "@/data/tools";
import { getProprietaryBySlug } from "@/data/alternatives";
import { formatNumber, formatTagName } from "@/data/queries";
import type { Tool } from "@/data/types";

function getStackBuilderHref(tool: Tool): string | null {
  if (
    tool.categories.some((c) =>
      ["ai-chat-interfaces", "ai-search-tools"].includes(c)
    )
  ) {
    return `/stack-builder/?chat=${tool.slug}`;
  }
  if (
    tool.categories.some((c) =>
      ["terminal-coding-agents", "ai-code-editors"].includes(c)
    )
  ) {
    return `/stack-builder/?code=${tool.slug}`;
  }
  if (
    tool.categories.some((c) =>
      ["local-llm-runners", "inference-engines", "ai-gateways"].includes(c)
    )
  ) {
    return `/stack-builder/?inference=${tool.slug}`;
  }
  if (
    tool.categories.some((c) =>
      ["vector-databases", "rag-engines"].includes(c)
    )
  ) {
    return `/stack-builder/?rag=${tool.slug}`;
  }
  if (
    tool.categories.some((c) =>
      ["llm-observability", "prompt-evaluation"].includes(c)
    )
  ) {
    return `/stack-builder/?obs=${tool.slug}`;
  }
  if (
    tool.categories.some((c) =>
      ["ai-guardrails", "agent-sandboxes"].includes(c)
    )
  ) {
    return `/stack-builder/?security=${tool.slug}`;
  }
  return null;
}

const COMPARE_PRESETS = [
  {
    label: "Coding Agents",
    slugs: ["opencode", "aider", "cline", "goose"],
  },
  {
    label: "Vector Databases",
    slugs: ["qdrant", "milvus", "weaviate", "pgvector"],
  },
  {
    label: "LLM Inference",
    slugs: ["ollama", "vllm", "llama-cpp", "sglang"],
  },
  {
    label: "AI Chat UIs",
    slugs: ["open-webui", "lobe-chat", "librechat", "jan"],
  },
  {
    label: "LLM Observability",
    slugs: ["langfuse", "arize-phoenix", "opik", "helicone"],
  },
  {
    label: "Fine-Tuning & RL",
    slugs: ["unsloth", "llama-factory", "axolotl", "verl"],
  },
  {
    label: "Sandboxes & Guardrails",
    slugs: ["e2b", "opensandbox", "nemo-guardrails", "llm-guard"],
  },
];

function CompareInner() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { compareSlugs, toggleCompare } = useAppContext();

  const [selectedSlugs, setSelectedSlugs] = useState<string[]>(() => {
    const param = searchParams.get("tools");
    if (param) {
      return param
        .split(",")
        .filter((s) => Boolean(getToolBySlug(s)))
        .slice(0, 4);
    }
    if (compareSlugs.length > 0) return compareSlugs.slice(0, 4);
    return COMPARE_PRESETS[0].slugs;
  });

  const [pickerOpen, setPickerOpen] = useState(false);
  const [pickerQuery, setPickerQuery] = useState("");

  useEffect(() => {
    if (selectedSlugs.length > 0) {
      router.replace(
        `${pathname}?tools=${encodeURIComponent(selectedSlugs.join(","))}`,
        { scroll: false }
      );
    }
  }, [selectedSlugs, pathname, router]);

  const tools = useMemo(
    () =>
      selectedSlugs
        .map((s) => getToolBySlug(s))
        .filter((v): v is NonNullable<typeof v> => Boolean(v)),
    [selectedSlugs]
  );

  const availableToAdd = useMemo(() => {
    const q = pickerQuery.trim().toLowerCase();
    return TOOLS.filter(
      (t) =>
        !selectedSlugs.includes(t.slug) &&
        (!q ||
          t.name.toLowerCase().includes(q) ||
          t.tagline.toLowerCase().includes(q))
    )
      .sort((a, b) => b.stars - a.stars)
      .slice(0, 12);
  }, [selectedSlugs, pickerQuery]);

  const addTool = (slug: string) => {
    setSelectedSlugs((prev) =>
      prev.includes(slug) ? prev : [...prev.slice(0, 3), slug]
    );
    setPickerOpen(false);
    setPickerQuery("");
  };

  const removeTool = (slug: string) => {
    setSelectedSlugs((prev) => prev.filter((s) => s !== slug));
    if (compareSlugs.includes(slug)) {
      toggleCompare(slug);
    }
  };

  return (
    <div className="space-y-6">
      {/* Presets & Add Tool Button */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-mono text-muted-foreground mr-1">
            Presets:
          </span>
          {COMPARE_PRESETS.map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => setSelectedSlugs(preset.slugs)}
              className="rounded-lg border border-border bg-card px-2.5 py-1 text-xs text-secondary-foreground hover:border-primary/50 hover:text-foreground transition-colors cursor-pointer"
            >
              {preset.label}
            </button>
          ))}
        </div>

        {selectedSlugs.length < 4 && (
          <div className="relative">
            <button
              type="button"
              onClick={() => setPickerOpen((o) => !o)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground hover:opacity-90 cursor-pointer"
            >
              <Plus className="size-3.5" />
              <span>Add tool ({selectedSlugs.length}/4)</span>
            </button>

            {pickerOpen && (
              <div className="absolute right-0 top-full z-30 mt-2 w-72 rounded-xl border border-border bg-popover p-2 shadow-2xl space-y-2">
                <div className="relative">
                  <Search className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 size-3.5 text-muted-foreground" />
                  <input
                    type="text"
                    value={pickerQuery}
                    onChange={(e) => setPickerQuery(e.target.value)}
                    placeholder="Search 110 tools…"
                    autoFocus
                    className="w-full rounded-lg border border-border bg-background pl-8 pr-2.5 py-1.5 text-xs text-foreground placeholder:text-muted-foreground focus:border-primary/60 focus:outline-none"
                  />
                </div>
                <div className="max-h-56 overflow-y-auto space-y-0.5">
                  {availableToAdd.map((t) => (
                    <button
                      key={t.slug}
                      type="button"
                      onClick={() => addTool(t.slug)}
                      className="flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left text-xs hover:bg-accent cursor-pointer"
                    >
                      <BrandIcon
                        iconKey={t.iconKey}
                        name={t.name}
                        accentColor={t.accentColor}
                        size="xs"
                      />
                      <span className="font-medium text-foreground truncate flex-1">
                        {t.name}
                      </span>
                      <span className="font-mono text-[10px] text-muted-foreground">
                        ★ {formatNumber(t.stars)}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Comparison Matrix */}
      {tools.length === 0 ? (
        <div className="rounded-xl border border-border bg-card py-14 text-center space-y-3">
          <p className="text-sm text-foreground">No tools selected to compare.</p>
          <button
            type="button"
            onClick={() => setSelectedSlugs(COMPARE_PRESETS[0].slugs)}
            className="rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground cursor-pointer"
          >
            Load Coding Agents comparison
          </button>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-border bg-card">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                <th className="w-40 p-4 font-mono text-[11px] uppercase tracking-wider text-muted-foreground align-top">
                  Dimension
                </th>
                {tools.map((tool) => (
                  <th key={tool.slug} className="min-w-[210px] p-4 align-top">
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        href={`/${tool.slug}/`}
                        className="flex items-center gap-2.5 group"
                      >
                        <BrandIcon
                          iconKey={tool.iconKey}
                          name={tool.name}
                          accentColor={tool.accentColor}
                          size="md"
                        />
                        <div>
                          <div className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                            {tool.name}
                          </div>
                          <div className="font-mono text-[10px] font-normal text-muted-foreground">
                            {tool.repoSlug}
                          </div>
                        </div>
                      </Link>
                      <button
                        type="button"
                        onClick={() => removeTool(tool.slug)}
                        aria-label={`Remove ${tool.name}`}
                        className="rounded p-1 text-muted-foreground hover:text-foreground hover:bg-accent cursor-pointer"
                      >
                        <X className="size-3.5" />
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border/70">
              <tr>
                <td className="p-4 font-medium text-muted-foreground">
                  Summary
                </td>
                {tools.map((tool) => (
                  <td
                    key={tool.slug}
                    className="p-4 text-secondary-foreground leading-relaxed align-top"
                  >
                    {tool.description}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-muted-foreground">
                  Replaces
                </td>
                {tools.map((tool) => (
                  <td key={tool.slug} className="p-4 align-top">
                    <div className="flex flex-wrap gap-1.5">
                      {tool.alternatives.map((slug) => {
                        const alt = getProprietaryBySlug(slug);
                        return alt ? (
                          <Link
                            key={slug}
                            href={`/alternatives/${alt.slug}/`}
                            className="inline-flex items-center gap-1 rounded border border-border bg-background px-1.5 py-0.5 text-[11px] text-foreground hover:border-primary/50"
                          >
                            <BrandIcon
                              iconKey={alt.iconKey}
                              name={alt.name}
                              accentColor={alt.accentColor}
                              size="xs"
                            />
                            <span>{alt.name}</span>
                          </Link>
                        ) : null;
                      })}
                    </div>
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-muted-foreground">
                  License
                </td>
                {tools.map((tool) => (
                  <td
                    key={tool.slug}
                    className="p-4 font-mono text-foreground"
                  >
                    {tool.license}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-muted-foreground">
                  GitHub Stars
                </td>
                {tools.map((tool) => (
                  <td
                    key={tool.slug}
                    className="p-4 font-mono tabular-nums text-foreground"
                  >
                    <span className="inline-flex items-center gap-1">
                      <Star className="size-3 text-muted-foreground" />
                      {formatNumber(tool.stars)}
                    </span>
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-muted-foreground">
                  30-Day Growth
                </td>
                {tools.map((tool) => (
                  <td
                    key={tool.slug}
                    className="p-4 font-mono tabular-nums text-[var(--success-text)]"
                  >
                    +{formatNumber(tool.starsGrowth30d)} (+
                    {tool.starsGrowthPercent}%)
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-muted-foreground">Forks</td>
                {tools.map((tool) => (
                  <td
                    key={tool.slug}
                    className="p-4 font-mono tabular-nums text-secondary-foreground"
                  >
                    <span className="inline-flex items-center gap-1">
                      <GitFork className="size-3" />
                      {formatNumber(tool.forks)}
                    </span>
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-muted-foreground">
                  Last Commit / Age
                </td>
                {tools.map((tool) => (
                  <td
                    key={tool.slug}
                    className="p-4 text-secondary-foreground tabular-nums"
                  >
                    {tool.lastCommit} · {tool.repoAge}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-muted-foreground">
                  Self-Hosted
                </td>
                {tools.map((tool) => (
                  <td key={tool.slug} className="p-4">
                    {tool.selfHosted ? (
                      <span className="inline-flex items-center gap-1 text-[var(--success-text)]">
                        <Check className="size-3.5" /> Yes
                      </span>
                    ) : (
                      <span className="text-muted-foreground">No</span>
                    )}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-muted-foreground">
                  Local-First / Offline
                </td>
                {tools.map((tool) => (
                  <td key={tool.slug} className="p-4">
                    {tool.isLocalFirst ? (
                      <span className="inline-flex items-center gap-1 text-[var(--success-text)]">
                        <Check className="size-3.5" /> Yes
                      </span>
                    ) : (
                      <span className="text-muted-foreground">Server / Cloud</span>
                    )}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-muted-foreground">
                  MCP Support
                </td>
                {tools.map((tool) => (
                  <td key={tool.slug} className="p-4">
                    {tool.tags.includes("mcp") ? (
                      <span className="inline-flex items-center gap-1 text-primary font-mono">
                        <Check className="size-3.5" /> MCP Ready
                      </span>
                    ) : (
                      <span className="text-muted-foreground">—</span>
                    )}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-muted-foreground">Tags</td>
                {tools.map((tool) => (
                  <td key={tool.slug} className="p-4">
                    <div className="flex flex-wrap gap-1">
                      {tool.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded bg-muted px-1.5 py-0.5 text-[10px] text-secondary-foreground"
                        >
                          #{formatTagName(tag)}
                        </span>
                      ))}
                    </div>
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-muted-foreground">Links</td>
                {tools.map((tool) => {
                  const stackHref = getStackBuilderHref(tool);
                  return (
                    <td key={tool.slug} className="p-4">
                      <div className="flex flex-wrap gap-2">
                        <Link
                          href={`/${tool.slug}/`}
                          className="rounded-md bg-primary px-2.5 py-1 text-[11px] font-semibold text-primary-foreground hover:opacity-90"
                        >
                          Details
                        </Link>
                        <a
                          href={tool.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-md border border-border bg-background px-2.5 py-1 text-[11px] text-foreground hover:border-ring"
                        >
                          <span>GitHub</span>
                          <ArrowUpRight className="size-3" />
                        </a>
                        {stackHref && (
                          <Link
                            href={stackHref}
                            className="inline-flex items-center gap-1 rounded-md border border-primary/40 bg-primary/10 px-2.5 py-1 text-[11px] font-medium text-primary hover:bg-primary/15"
                          >
                            <Layers className="size-3" />
                            <span>Use in Stack</span>
                          </Link>
                        )}
                      </div>
                    </td>
                  );
                })}
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export function CompareClient() {
  return (
    <Suspense
      fallback={
        <div className="h-96 rounded-xl border border-border bg-card animate-pulse" />
      }
    >
      <CompareInner />
    </Suspense>
  );
}
