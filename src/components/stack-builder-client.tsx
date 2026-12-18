"use client";

import React, { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  ArrowUpRight,
  Check,
  Copy,
  Layers,
  Share2,
  Sparkles,
  Star,
} from "lucide-react";
import { BrandIcon } from "./brand-icon";
import { TOOLS, getToolBySlug } from "@/data/tools";
import { formatNumber } from "@/data/queries";

interface StackLayer {
  id: "chat" | "code" | "inference" | "rag" | "obs" | "security";
  label: string;
  subtitle: string;
  categorySlugs: string[];
  defaultSlug: string;
}

const STACK_LAYERS: StackLayer[] = [
  {
    id: "chat",
    label: "1. Chat & Search UI",
    subtitle: "User-facing workspace or answer engine",
    categorySlugs: ["ai-chat-interfaces", "ai-search-tools"],
    defaultSlug: "open-webui",
  },
  {
    id: "code",
    label: "2. Coding Agent / IDE",
    subtitle: "Terminal agent or IDE assistant",
    categorySlugs: ["terminal-coding-agents", "ai-code-editors"],
    defaultSlug: "opencode",
  },
  {
    id: "inference",
    label: "3. Model Inference & Gateway",
    subtitle: "Local runner, GPU server, or unified proxy",
    categorySlugs: ["local-llm-runners", "inference-engines", "ai-gateways"],
    defaultSlug: "ollama",
  },
  {
    id: "rag",
    label: "4. Vector DB & RAG",
    subtitle: "Embeddings store and document indexing",
    categorySlugs: ["vector-databases", "rag-engines"],
    defaultSlug: "qdrant",
  },
  {
    id: "obs",
    label: "5. Observability & Evals",
    subtitle: "Tracing, prompt versioning, and CI evals",
    categorySlugs: ["llm-observability", "prompt-evaluation"],
    defaultSlug: "langfuse",
  },
  {
    id: "security",
    label: "6. Guardrails & Sandboxes",
    subtitle: "Runtime safety rails and isolated agent code execution",
    categorySlugs: ["ai-guardrails", "agent-sandboxes"],
    defaultSlug: "llm-guard",
  },
];

const PRESETS: {
  name: string;
  description: string;
  picks: Record<StackLayer["id"], string>;
}[] = [
  {
    name: "100% Local Laptop Stack",
    description: "Offline Apple Silicon / GPU workflow with zero cloud APIs",
    picks: {
      chat: "open-webui",
      code: "opencode",
      inference: "ollama",
      rag: "lancedb",
      obs: "promptfoo",
      security: "llm-guard",
    },
  },
  {
    name: "Enterprise Self-Hosted RAG",
    description: "High-throughput GPU cluster, hybrid vector search & OTel",
    picks: {
      chat: "librechat",
      code: "tabby",
      inference: "vllm",
      rag: "qdrant",
      obs: "langfuse",
      security: "nemo-guardrails",
    },
  },
  {
    name: "Coding Agent Power Stack",
    description: "Autonomous IDE + terminal coding with multi-provider routing",
    picks: {
      chat: "perplexica",
      code: "cline",
      inference: "litellm",
      rag: "chroma",
      obs: "opik",
      security: "e2b",
    },
  },
];

function getQuickstartLine(slug: string): string {
  const custom: Record<string, string> = {
    "open-webui":
      "docker run -d -p 3000:8080 --name open-webui ghcr.io/open-webui/open-webui:main",
    ollama: "curl -fsSL https://ollama.com/install.sh | sh && ollama run qwen3",
    opencode: "npm install -g opencode-ai && opencode",
    qdrant: "docker run -d -p 6333:6333 qdrant/qdrant",
    langfuse: "git clone https://github.com/langfuse/langfuse.git && cd langfuse && docker compose up -d",
    vllm: "pip install vllm && vllm serve Qwen/Qwen2.5-32B-Instruct",
    litellm: "pip install 'litellm[proxy]' && litellm --model ollama/qwen3",
    cline: "code --install-extension saoudrizwan.claude-dev",
    aider: "pip install aider-install && aider-install",
    promptfoo: "npx promptfoo@latest init && npx promptfoo@latest eval",
    "gemini-cli": "npm install -g @google/gemini-cli && gemini",
    "qwen-code": "npm install -g @qwen-code/qwen-code && qwen",
    "open-notebook": "docker run -d -p 8502:8502 lfnovo/open_notebook",
    letta: "pip install letta && letta server",
    lightrag: "pip install 'lightrag-hku[api]' && lightrag-server",
    exo: "pip install exo && exo",
    tensorzero: "git clone https://github.com/tensorzero/tensorzero.git && docker compose up -d",
    fastmcp: "pip install fastmcp && fastmcp version",
    "livekit-agents": "pip install livekit-agents && livekit-agents dev",
    e2b: "npm install @e2b/code-interpreter",
    unsloth: "pip install unsloth",
    "llama-factory": "pip install llamafactory && llamafactory-cli webui",
    "nemo-guardrails": "pip install nemoguardrails && nemoguardrails server",
    "llm-guard": "pip install llm-guard llm-guard-api",
    garak: "pip install garak && python -m garak --model_type huggingface",
  };
  if (custom[slug]) return custom[slug];
  const tool = getToolBySlug(slug);
  return tool
    ? `git clone ${tool.repoUrl}.git`
    : `git clone https://github.com/${slug}`;
}

function StackBuilderInner() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [picks, setPicks] = useState<Record<StackLayer["id"], string>>(() => ({
    chat: searchParams.get("chat") || "open-webui",
    code: searchParams.get("code") || "opencode",
    inference: searchParams.get("inference") || "ollama",
    rag: searchParams.get("rag") || "qdrant",
    obs: searchParams.get("obs") || "langfuse",
    security: searchParams.get("security") || "llm-guard",
  }));
  const [expandedLayers, setExpandedLayers] = useState<Record<string, boolean>>({});

  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams();
    for (const layer of STACK_LAYERS) {
      params.set(layer.id, picks[layer.id]);
    }
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  }, [picks, pathname, router]);

  const selectedTools = useMemo(
    () =>
      STACK_LAYERS.map((layer) => ({
        layer,
        tool:
          getToolBySlug(picks[layer.id]) || getToolBySlug(layer.defaultSlug)!,
      })),
    [picks]
  );

  const totalStars = selectedTools.reduce(
    (sum, item) => sum + (item.tool?.stars ?? 0),
    0
  );
  const allLocal = selectedTools.every((item) => item.tool?.isLocalFirst);
  const allSelfHosted = selectedTools.every((item) => item.tool?.selfHosted);

  const quickstartScript = useMemo(() => {
    const lines = [
      "# AltStack — Generated Open-Source AI Stack Quickstart",
      ...selectedTools.map(
        ({ layer, tool }) =>
          `\n# ${layer.label}: ${tool.name} (${tool.license})\n${getQuickstartLine(
            tool.slug
          )}`
      ),
    ];
    return lines.join("\n");
  }, [selectedTools]);

  const copyQuickstart = async () => {
    try {
      await navigator.clipboard.writeText(quickstartScript);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 1800);
    } catch {
      // Ignore
    }
  };

  const copyShareUrl = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedUrl(true);
      setTimeout(() => setCopiedUrl(false), 1800);
    } catch {
      // Ignore
    }
  };

  return (
    <div className="space-y-8">
      {/* Starter Presets */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        {PRESETS.map((preset) => (
          <button
            key={preset.name}
            type="button"
            onClick={() => setPicks(preset.picks)}
            className="text-left rounded-xl border border-border bg-card p-4 hover:border-primary/50 hover:bg-accent/50 transition-colors cursor-pointer space-y-1.5"
          >
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
              <Sparkles className="size-3.5" />
              <span>{preset.name}</span>
            </div>
            <p className="text-xs text-secondary-foreground leading-relaxed">
              {preset.description}
            </p>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
        {/* Left: 5 Layer Selectors */}
        <div className="lg:col-span-7 space-y-5">
          {STACK_LAYERS.map((layer) => {
            const allOptions = TOOLS.filter((t) =>
              t.categories.some((c) => layer.categorySlugs.includes(c))
            ).sort((a, b) => b.stars - a.stars);

            const activeSlug = picks[layer.id];
            const activeItem = allOptions.find((o) => o.slug === activeSlug);
            const isExpanded = Boolean(expandedLayers[layer.id]);
            const visibleOptions = isExpanded
              ? allOptions
              : activeItem
              ? [
                  activeItem,
                  ...allOptions.filter((o) => o.slug !== activeSlug).slice(0, 5),
                ]
              : allOptions.slice(0, 6);
            const hasMore = allOptions.length > 6;

            return (
              <div
                key={layer.id}
                className="rounded-xl border border-border bg-card p-5 space-y-3"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <h2 className="text-base font-semibold text-foreground">
                      {layer.label}
                    </h2>
                    <p className="text-xs text-muted-foreground">
                      {layer.subtitle}
                    </p>
                  </div>
                  {hasMore ? (
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedLayers((prev) => ({
                          ...prev,
                          [layer.id]: !prev[layer.id],
                        }))
                      }
                      aria-expanded={isExpanded}
                      className="font-mono text-xs text-primary hover:underline cursor-pointer"
                    >
                      {isExpanded
                        ? "Show fewer"
                        : `Show all ${allOptions.length} options`}
                    </button>
                  ) : (
                    <span className="font-mono text-xs text-muted-foreground">
                      {allOptions.length} options
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {visibleOptions.map((opt) => {
                    const selected = opt.slug === activeSlug;
                    return (
                      <button
                        key={opt.slug}
                        type="button"
                        onClick={() =>
                          setPicks((prev) => ({
                            ...prev,
                            [layer.id]: opt.slug,
                          }))
                        }
                        className={`flex items-center gap-2.5 rounded-lg border px-3 py-2 text-left transition-colors cursor-pointer ${
                          selected
                            ? "border-primary bg-primary/10"
                            : "border-border/80 bg-background/70 hover:border-ring hover:bg-accent"
                        }`}
                      >
                        <BrandIcon
                          iconKey={opt.iconKey}
                          name={opt.name}
                          accentColor={opt.accentColor}
                          size="sm"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-1">
                            <span className="text-xs font-medium text-foreground truncate">
                              {opt.name}
                            </span>
                            <span className="font-mono text-[10px] text-muted-foreground shrink-0">
                              {opt.license}
                            </span>
                          </div>
                          <div className="text-[11px] text-muted-foreground truncate">
                            ★ {formatNumber(opt.stars)}
                            {opt.isLocalFirst ? " · Local" : ""}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {hasMore && (
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedLayers((prev) => ({
                        ...prev,
                        [layer.id]: !prev[layer.id],
                      }))
                    }
                    className="w-full rounded-lg border border-border/80 bg-background/60 py-2 text-xs font-medium text-secondary-foreground hover:border-ring hover:text-foreground transition-colors cursor-pointer"
                  >
                    {isExpanded
                      ? "Show fewer options"
                      : `Show all ${allOptions.length} ${layer.label.replace(/^\d+\.\s*/, "")} tools`}
                  </button>
                )}
              </div>
            );
          })}
        </div>

        {/* Right: Sticky Stack Blueprint & Quickstart */}
        <aside className="lg:col-span-5 lg:sticky lg:top-[72px] rounded-xl border border-border bg-card p-5 space-y-5">
          <div className="flex items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2">
              <Layers className="size-4 text-primary" />
              <h2 className="text-base font-semibold text-foreground">
                Your AI Stack Blueprint
              </h2>
            </div>
            <button
              type="button"
              onClick={copyShareUrl}
              className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-2.5 py-1 text-xs text-secondary-foreground hover:text-foreground cursor-pointer"
            >
              {copiedUrl ? (
                <>
                  <Check className="size-3 text-[var(--success-text)]" />
                  <span className="text-[var(--success-text)]">Copied URL</span>
                </>
              ) : (
                <>
                  <Share2 className="size-3" />
                  <span>Share stack</span>
                </>
              )}
            </button>
          </div>

          {/* Stack Metrics */}
          <div className="grid grid-cols-3 gap-2 text-xs">
            <div className="rounded-lg border border-border bg-background/80 p-2.5">
              <div className="text-[10px] text-muted-foreground">Combined ★</div>
              <div className="mt-0.5 font-mono font-semibold tabular-nums text-foreground">
                {formatNumber(totalStars)}
              </div>
            </div>
            <div className="rounded-lg border border-border bg-background/80 p-2.5">
              <div className="text-[10px] text-muted-foreground">
                Self-hosted
              </div>
              <div className="mt-0.5 font-mono font-semibold text-[var(--success-text)]">
                {allSelfHosted ? "100% Yes" : "Partial"}
              </div>
            </div>
            <div className="rounded-lg border border-border bg-background/80 p-2.5">
              <div className="text-[10px] text-muted-foreground">Offline</div>
              <div className="mt-0.5 font-mono font-semibold text-foreground">
                {allLocal ? "100% Local" : "Hybrid"}
              </div>
            </div>
          </div>

          {/* Selected Tools Summary */}
          <div className="space-y-2">
            {selectedTools.map(({ layer, tool }) => (
              <Link
                key={layer.id}
                href={`/${tool.slug}/`}
                className="flex items-center justify-between gap-3 rounded-lg border border-border/80 bg-background/60 px-3 py-2 hover:border-primary/45 transition-colors"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <BrandIcon
                    iconKey={tool.iconKey}
                    name={tool.name}
                    accentColor={tool.accentColor}
                    size="sm"
                  />
                  <div className="min-w-0">
                    <div className="text-[10px] font-mono text-muted-foreground">
                      {layer.label}
                    </div>
                    <div className="text-xs font-medium text-foreground truncate">
                      {tool.name}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0 text-[11px] font-mono text-muted-foreground">
                  <span className="inline-flex items-center gap-0.5">
                    <Star className="size-3" />
                    {formatNumber(tool.stars)}
                  </span>
                  <ArrowUpRight className="size-3.5" />
                </div>
              </Link>
            ))}
          </div>

          {/* Copyable Quickstart */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-mono text-muted-foreground">
                Quickstart commands
              </span>
              <button
                type="button"
                onClick={copyQuickstart}
                className="inline-flex items-center gap-1 text-primary hover:underline cursor-pointer"
              >
                {copiedCode ? (
                  <>
                    <Check className="size-3" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="size-3" />
                    <span>Copy script</span>
                  </>
                )}
              </button>
            </div>
            <pre className="max-h-56 overflow-auto rounded-lg border border-border bg-background p-3 font-mono text-[11px] leading-relaxed text-secondary-foreground">
              {quickstartScript}
            </pre>
          </div>

          <Link
            href={`/compare/?tools=${encodeURIComponent(
              selectedTools
                .slice(0, 4)
                .map((s) => s.tool.slug)
                .join(",")
            )}`}
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-border bg-background px-3 py-2 text-xs font-medium text-foreground hover:border-ring hover:bg-accent transition-colors"
          >
            <span>Inspect tools side-by-side</span>
          </Link>
        </aside>
      </div>
    </div>
  );
}

export function StackBuilderClient() {
  return (
    <Suspense
      fallback={
        <div className="h-96 rounded-xl border border-border bg-card animate-pulse" />
      }
    >
      <StackBuilderInner />
    </Suspense>
  );
}
