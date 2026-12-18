import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  GitCompareArrows,
  Layers,
} from "lucide-react";
import { ToolDirectory } from "@/components/tool-directory";
import { AlternativeCard } from "@/components/alternative-card";
import { CategoryCard } from "@/components/category-card";
import {
  HeroPipeline,
  type HeroPipelineRoute,
  type PipelineToolNode,
} from "@/components/hero-pipeline";
import { TOOLS, LAST_SYNCED_AT, getToolBySlug } from "@/data/tools";
import { PROPRIETARY_TOOLS, getProprietaryBySlug } from "@/data/alternatives";
import { CATEGORIES } from "@/data/categories";
import {
  formatNumber,
  getToolsForAlternative,
  getToolsForCategory,
} from "@/data/queries";
import { JsonLd, SITE_NAME, SITE_URL } from "@/lib/seo";

const PIPELINE_SPECS: {
  targetSlug: string;
  primarySlug: string;
  downstream: { slug: string; layerLabel: string }[];
  stackBuilderHref: string;
}[] = [
  {
    targetSlug: "claude-code",
    primarySlug: "opencode",
    downstream: [
      { slug: "ollama", layerLabel: "Inference" },
      { slug: "qdrant", layerLabel: "Vector DB" },
      { slug: "langfuse", layerLabel: "Observability" },
    ],
    stackBuilderHref: "/stack-builder/?code=opencode&inference=ollama&rag=qdrant&obs=langfuse",
  },
  {
    targetSlug: "cursor",
    primarySlug: "cline",
    downstream: [
      { slug: "litellm", layerLabel: "Gateway" },
      { slug: "lancedb", layerLabel: "Vector DB" },
      { slug: "promptfoo", layerLabel: "Evals" },
    ],
    stackBuilderHref: "/stack-builder/?code=cline&inference=litellm&rag=lancedb&obs=promptfoo",
  },
  {
    targetSlug: "chatgpt",
    primarySlug: "open-webui",
    downstream: [
      { slug: "ollama", layerLabel: "Local LLM" },
      { slug: "searxng", layerLabel: "Web Search" },
      { slug: "llm-guard", layerLabel: "Guardrails" },
    ],
    stackBuilderHref: "/stack-builder/?chat=open-webui&inference=ollama&security=llm-guard",
  },
  {
    targetSlug: "langsmith",
    primarySlug: "langfuse",
    downstream: [
      { slug: "litellm", layerLabel: "Gateway" },
      { slug: "promptfoo", layerLabel: "Evals" },
      { slug: "nemo-guardrails", layerLabel: "Guardrails" },
    ],
    stackBuilderHref: "/stack-builder/?inference=litellm&obs=langfuse&security=nemo-guardrails",
  },
  {
    targetSlug: "pinecone",
    primarySlug: "qdrant",
    downstream: [
      { slug: "docling", layerLabel: "Parser" },
      { slug: "vllm", layerLabel: "Inference" },
      { slug: "arize-phoenix", layerLabel: "Tracing" },
    ],
    stackBuilderHref: "/stack-builder/?rag=qdrant&inference=vllm&obs=arize-phoenix",
  },
  {
    targetSlug: "n8n",
    primarySlug: "activepieces",
    downstream: [
      { slug: "dify", layerLabel: "AI Builder" },
      { slug: "firecrawl", layerLabel: "Web Data" },
      { slug: "e2b", layerLabel: "Sandbox" },
    ],
    stackBuilderHref: "/stack-builder/?security=e2b",
  },
];

function toPipelineNode(slug: string, layerLabel: string): PipelineToolNode | null {
  const tool = getToolBySlug(slug);
  if (!tool) return null;
  return {
    slug: tool.slug,
    name: tool.name,
    tagline: tool.tagline,
    iconKey: tool.iconKey,
    accentColor: tool.accentColor,
    stars: tool.stars,
    license: tool.license,
    layerLabel,
  };
}

export default function HomePage() {
  const featuredAlternatives = PROPRIETARY_TOOLS.filter((a) => a.featured).slice(
    0,
    6
  );
  const trendingCategories = CATEGORIES.filter((c) => c.isTrending).slice(0, 6);
  const syncedDate = LAST_SYNCED_AT ? LAST_SYNCED_AT.slice(0, 10) : null;
  const totalStars = TOOLS.reduce((sum, t) => sum + t.stars, 0);

  const pipelineRoutes: HeroPipelineRoute[] = PIPELINE_SPECS.map((spec) => {
    const target = getProprietaryBySlug(spec.targetSlug);
    const primaryMatch = toPipelineNode(spec.primarySlug, "Primary");
    const downstream = spec.downstream
      .map((d) => toPipelineNode(d.slug, d.layerLabel))
      .filter((v): v is PipelineToolNode => Boolean(v));
    if (!target || !primaryMatch || downstream.length === 0) return null;
    return {
      targetSlug: target.slug,
      targetName: target.name,
      targetIconKey: target.iconKey,
      targetAccent: target.accentColor,
      alternativeCount: getToolsForAlternative(target.slug).length,
      primaryMatch,
      downstream,
      stackBuilderHref: spec.stackBuilderHref,
    };
  }).filter((v): v is HeroPipelineRoute => Boolean(v));

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    description:
      "Curated directory of open-source alternatives to proprietary AI stacks and developer tools.",
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE_URL}/?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <div className="oa-container pb-8">
      <JsonLd data={websiteJsonLd} />

      {/* Split Hero Section (No eyebrow pill above H1) */}
      <section className="hero-grid-bg pt-10 pb-12 sm:pt-14 sm:pb-14">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          {/* Left Column: Positioning & Actions */}
          <div className="lg:col-span-6 space-y-5">
            <h1 className="text-4xl sm:text-5xl lg:text-[3.25rem] font-medium tracking-tight text-balance text-foreground leading-[1.06] max-w-[14ch]">
              Build your{" "}
              <span className="text-primary">open-source</span> AI stack
            </h1>

            <p className="text-base sm:text-lg text-pretty text-secondary-foreground max-w-[42ch] leading-relaxed">
              Replace closed AI SaaS with self-hostable coding agents, local LLM
              runners, vector databases, RAG pipelines, and observability tools
              you own end to end.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/stack-builder/"
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:opacity-90 transition-opacity"
              >
                <Layers className="size-4" />
                <span>Open Stack Builder</span>
              </Link>
              <Link
                href="/compare/"
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground hover:border-ring hover:bg-accent transition-colors"
              >
                <GitCompareArrows className="size-4 text-primary" />
                <span>Compare Tools</span>
              </Link>
              <Link
                href="/collections/local-first/"
                className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-medium text-secondary-foreground underline underline-offset-4 decoration-border hover:text-foreground hover:decoration-primary transition-colors"
              >
                <span>Browse 100% local-first</span>
                <ArrowRight className="size-3.5" />
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-1 text-xs font-mono text-muted-foreground">
              {syncedDate && (
                <Link
                  href="/about/#methodology"
                  className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors"
                >
                  <span
                    aria-hidden="true"
                    className="size-1.5 rounded-full bg-[var(--success-text)]"
                  />
                  <span>Live GitHub stats · Updated {syncedDate}</span>
                </Link>
              )}
              <span className="tabular-nums">
                {TOOLS.length} curated tools · {formatNumber(Math.round(totalStars / 1_000_000 * 10) / 10)}M+ ★
              </span>
            </div>
          </div>

          {/* Right Column: Interactive Proprietary -> OSS Stack Pipeline */}
          <div className="lg:col-span-6">
            <HeroPipeline
              routes={pipelineRoutes}
              totalTargets={PROPRIETARY_TOOLS.length}
            />
          </div>
        </div>
      </section>

      {/* Main Directory (Persistent Left Rail + Search + Grid/Table + Pagination) */}
      <section aria-labelledby="directory-heading" className="pt-2">
        <h2 id="directory-heading" className="sr-only">
          Open-Source AI Tool Directory
        </h2>
        <ToolDirectory />
      </section>

      {/* Popular proprietary alternatives */}
      <section className="mt-16 space-y-6">
        <div className="flex flex-wrap items-center gap-4">
          <h2 className="text-2xl font-medium tracking-tight text-foreground shrink-0">
            Popular proprietary AI tools to replace
          </h2>
          <hr className="hidden sm:block flex-1 border-border" />
          <Link
            href="/alternatives/"
            className="ml-auto inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground hover:border-ring hover:bg-accent transition-colors shrink-0"
          >
            <span>View all alternatives</span>
            <ArrowRight className="size-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featuredAlternatives.map((alt) => (
            <AlternativeCard
              key={alt.slug}
              alternative={alt}
              count={getToolsForAlternative(alt.slug).length}
            />
          ))}
        </div>
      </section>

      {/* Trending Categories */}
      <section className="mt-16 space-y-6">
        <div className="flex flex-wrap items-center gap-4">
          <h2 className="text-2xl font-medium tracking-tight text-foreground shrink-0">
            Trending AI stack layers
          </h2>
          <hr className="hidden sm:block flex-1 border-border" />
          <Link
            href="/categories/"
            className="ml-auto inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground hover:border-ring hover:bg-accent transition-colors shrink-0"
          >
            <span>View all categories</span>
            <ArrowRight className="size-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {trendingCategories.map((cat) => (
            <CategoryCard
              key={cat.slug}
              category={cat}
              toolCount={getToolsForCategory(cat.slug).length}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
