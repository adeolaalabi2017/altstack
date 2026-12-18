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
import { BrandIcon } from "@/components/brand-icon";
import { TOOLS, LAST_SYNCED_AT } from "@/data/tools";
import { PROPRIETARY_TOOLS } from "@/data/alternatives";
import { CATEGORIES } from "@/data/categories";
import {
  formatNumber,
  getToolsForAlternative,
  getToolsForCategory,
} from "@/data/queries";
import { JsonLd, SITE_NAME, SITE_URL } from "@/lib/seo";

export default function HomePage() {
  const featuredAlternatives = PROPRIETARY_TOOLS.filter((a) => a.featured).slice(
    0,
    6
  );
  const trendingCategories = CATEGORIES.filter((c) => c.isTrending).slice(0, 6);
  const syncedDate = LAST_SYNCED_AT ? LAST_SYNCED_AT.slice(0, 10) : null;
  const totalStars = TOOLS.reduce((sum, t) => sum + t.stars, 0);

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
          <div className="lg:col-span-7 space-y-5">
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

          {/* Right Column: Interactive "What are you replacing?" Switcher */}
          <div className="lg:col-span-5">
            <div className="rounded-xl border border-border bg-card p-4 space-y-3 shadow-sm">
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono uppercase tracking-wider text-muted-foreground">
                  What are you replacing?
                </span>
                <Link
                  href="/alternatives/"
                  className="inline-flex items-center gap-1 font-medium text-primary hover:underline"
                >
                  <span>All {PROPRIETARY_TOOLS.length} targets</span>
                  <ArrowRight className="size-3" />
                </Link>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {featuredAlternatives.map((alt) => {
                  const count = getToolsForAlternative(alt.slug).length;
                  return (
                    <Link
                      key={alt.slug}
                      href={`/alternatives/${alt.slug}/`}
                      className="group flex items-center gap-2.5 rounded-lg border border-border/80 bg-background/70 px-3 py-2.5 hover:border-primary/50 hover:bg-accent transition-colors"
                    >
                      <BrandIcon
                        iconKey={alt.iconKey}
                        name={alt.name}
                        accentColor={alt.accentColor}
                        size="sm"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-medium text-foreground truncate group-hover:text-primary transition-colors">
                          {alt.name}
                        </div>
                        <div className="text-xs font-mono text-muted-foreground tabular-nums">
                          {count} open tools
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>

              <div className="border-t border-border/70 pt-2.5 flex items-center justify-between text-xs font-mono text-muted-foreground">
                <span>{TOOLS.length} open-source tools indexed</span>
                <span>{PROPRIETARY_TOOLS.length} stacks</span>
              </div>
            </div>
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
