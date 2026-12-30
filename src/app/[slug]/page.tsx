import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ArrowUpRight,
  BadgeCheck,
  Bot,
  CalendarClock,
  ChevronRight,
  Clock,
  GitBranch,
  Home,
  Scale,
  Server,
  Star,
  Tag,
} from "lucide-react";
import { BrandIcon } from "@/components/brand-icon";
import { renderRichText } from "@/components/rich-text";
import { ToolPreview } from "@/components/tool-preview";
import { StarsSparkline } from "@/components/stars-sparkline";
import { CopyLinkBar } from "@/components/copy-link-bar";
import { ToolCard } from "@/components/tool-card";
import { ToolQuickstart } from "@/components/tool-quickstart";
import { ComparePinButton } from "@/components/compare-pin-button";
import { TOOLS, getToolBySlug } from "@/data/tools";
import { getProprietaryBySlug } from "@/data/alternatives";
import { findCategoryByPath } from "@/data/categories";
import { licenseNameToSlug } from "@/data/licenses";
import {
  formatNumber,
  formatTagName,
  getComplementaryTools,
  getSimilarTools,
} from "@/data/queries";
import availablePreviews from "@/data/available-previews.json";
import {
  DEFAULT_OG_IMAGE,
  JsonLd,
  absoluteUrl,
  buildMetadata,
} from "@/lib/seo";

const PREVIEW_SET = new Set<string>(availablePreviews as string[]);

export function generateStaticParams() {
  return TOOLS.map((tool) => ({ slug: tool.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  if (!tool) return { title: "Tool Not Found" };
  const ogImage = PREVIEW_SET.has(tool.slug)
    ? `/previews/${tool.slug}.png`
    : DEFAULT_OG_IMAGE;
  return buildMetadata({
    title: tool.metaTitle ?? `${tool.name} — Open Source AI Alternative`,
    description: tool.metaDescription ?? tool.description,
    path: `/${tool.slug}/`,
    ogImage,
  });
}

export default async function ToolDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  if (!tool) notFound();

  const proprietaryTargets = tool.alternatives
    .map((s) => getProprietaryBySlug(s))
    .filter((v): v is NonNullable<typeof v> => Boolean(v));

  const categoryObjects = tool.categories
    .map((catSlug) => {
      const match = findCategoryByPath([catSlug]);
      if (match?.type === "sub") {
        return {
          slug: match.sub.slug,
          href: `/categories/${match.parent.slug}/${match.sub.slug}`,
          name: match.sub.name,
        };
      }
      return null;
    })
    .filter((v): v is NonNullable<typeof v> => Boolean(v));

  const similarTools = getSimilarTools(tool, 4);
  const worksWellWith = getComplementaryTools(tool, 4);
  const featuredTools = TOOLS.filter(
    (t) => t.isFeatured && t.slug !== tool.slug
  ).slice(0, 4);

  const softwareJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: tool.name,
    description: tool.description,
    url: absoluteUrl(`/${tool.slug}/`),
    sameAs: [tool.websiteUrl, tool.repoUrl],
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Linux, macOS, Windows",
    softwareVersion: tool.version,
    license: tool.license,
    codeRepository: tool.repoUrl,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
  };

  return (
    <div className="oa-container pt-8 pb-12 space-y-12">
      <JsonLd data={softwareJsonLd} />
      {/* Breadcrumbs */}
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-1.5 text-xs text-muted-foreground"
      >
        <Link
          href="/"
          className="inline-flex items-center gap-1 hover:text-foreground transition-colors"
        >
          <Home className="size-3.5" />
          <span className="sr-only">Home</span>
        </Link>
        <ChevronRight className="size-3.5" />
        <Link href="/" className="hover:text-foreground transition-colors">
          Tools
        </Link>
        <ChevronRight className="size-3.5" />
        <span className="text-foreground font-medium truncate">{tool.name}</span>
      </nav>

      {/* Main 2/3 + 1/3 Grid */}
      <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-3">
        {/* Left 2/3 Content */}
        <div className="md:col-span-2 space-y-7">
          {/* Tool Header */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <BrandIcon
                iconKey={tool.iconKey}
                name={tool.name}
                accentColor={tool.accentColor}
                size="lg"
              />
              <h1 className="text-2xl sm:text-3xl font-[550] tracking-tight text-foreground">
                {tool.name}
              </h1>
              {tool.isVerified && (
                <BadgeCheck className="size-5 shrink-0 fill-primary stroke-card -ml-1.5" />
              )}
              {tool.isAiNative && (
                <span className="inline-flex items-center gap-1 rounded-sm bg-border/50 px-2 py-0.5 text-xs text-secondary-foreground">
                  <Bot className="size-3.5" />
                  <span>AI</span>
                </span>
              )}
            </div>

            <p className="text-base sm:text-lg text-secondary-foreground leading-relaxed">
              {tool.tagline}
            </p>

            {/* Open Source Alternative To */}
            {proprietaryTargets.length > 0 && (
              <div className="space-y-2 pt-1">
                <p className="text-xs text-muted-foreground">
                  Open Source Alternative to:
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  {proprietaryTargets.map((alt) => (
                    <Link
                      key={alt.slug}
                      href={`/alternatives/${alt.slug}`}
                      className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-2.5 py-1 text-xs font-medium text-foreground hover:border-ring hover:bg-accent transition-colors"
                    >
                      <BrandIcon
                        iconKey={alt.iconKey}
                        name={alt.name}
                        accentColor={alt.accentColor}
                        size="xs"
                      />
                      <span>{alt.name}</span>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Primary Visit CTA */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={tool.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90 transition-opacity"
              >
                <span>Visit {tool.name}</span>
                <ArrowUpRight className="size-4" />
              </a>
              <a
                href={tool.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2 text-sm font-medium text-foreground hover:border-ring hover:bg-accent transition-colors"
              >
                <GitBranch className="size-4 text-muted-foreground" />
                <span>View Repository</span>
              </a>
              <ComparePinButton slug={tool.slug} />
            </div>
          </div>

          {/* Quickstart Command */}
          <ToolQuickstart tool={tool} />

          {/* 16:9 Preview */}
          <ToolPreview tool={tool} />

          {/* Copy Link + Share Bar */}
          <div>
            <CopyLinkBar title={tool.name} slug={tool.slug} />
          </div>

          {/* Overview & Key Capabilities */}
          <div className="space-y-4 text-sm sm:text-[15px] leading-relaxed text-secondary-foreground">
            <h2 className="text-xl font-[550] tracking-tight text-foreground">
              What is {tool.name}?
            </h2>
            {tool.overview.map((paragraph, i) => (
              <p key={i}>{renderRichText(paragraph)}</p>
            ))}

            <h3 className="pt-2 text-base font-[550] tracking-tight text-foreground">
              Key capabilities
            </h3>
            <ul className="space-y-2 list-disc pl-5">
              {tool.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          {/* Categories & Tags */}
          <div className="space-y-4 border-t border-border pt-6">
            {categoryObjects.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="text-muted-foreground mr-1">Categories:</span>
                {categoryObjects.map((cat) => (
                  <Link
                    key={cat.slug}
                    href={cat.href}
                    className="rounded-md border border-border bg-card px-2.5 py-1 text-secondary-foreground hover:border-ring hover:text-foreground transition-colors"
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
            )}

            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="text-muted-foreground mr-1">Tags:</span>
              {tool.tags.map((tag) => (
                <Link
                  key={tag}
                  href={`/tags/${tag}`}
                  className="inline-flex items-center gap-1 rounded-sm bg-border/50 px-2 py-0.5 text-secondary-foreground hover:bg-border/80 hover:text-foreground transition-colors"
                >
                  <span>#{formatTagName(tag)}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Right 1/3 Sidebar */}
        <aside className="space-y-6">
          {/* GitHub Repository Card */}
          <div className="rounded-lg border border-border bg-card p-5 space-y-5">
            <div>
              <div className="flex items-baseline justify-between gap-2">
                <div className="inline-flex items-center gap-1.5 text-foreground">
                  <Star className="size-4 text-muted-foreground" />
                  <span className="text-xl font-semibold tabular-nums">
                    {formatNumber(tool.stars)}
                  </span>
                  <span className="text-xs text-muted-foreground">stars</span>
                </div>
                <span className="text-xs font-medium tabular-nums text-[var(--success-text)]">
                  +{formatNumber(tool.starsGrowth30d)} (+
                  {tool.starsGrowthPercent}%)
                </span>
              </div>

              <div className="mt-3">
                <StarsSparkline points={tool.starsHistory} />
              </div>
            </div>

            <ul className="space-y-2.5 text-xs text-muted-foreground border-t border-border/80 pt-4">
              <li className="flex items-center">
                <span className="inline-flex items-center gap-1.5 shrink-0">
                  <Clock className="size-3.5" />
                  <span>Last commit</span>
                </span>
                <hr className="mx-2 min-w-2 flex-1 border-border/70" />
                <span className="text-foreground tabular-nums">
                  {tool.lastCommit}
                </span>
              </li>

              <li className="flex items-center">
                <span className="inline-flex items-center gap-1.5 shrink-0">
                  <CalendarClock className="size-3.5" />
                  <span>Repository age</span>
                </span>
                <hr className="mx-2 min-w-2 flex-1 border-border/70" />
                <span className="text-foreground tabular-nums">
                  {tool.repoAge}
                </span>
              </li>

              <li className="flex items-center">
                <span className="inline-flex items-center gap-1.5 shrink-0">
                  <Tag className="size-3.5" />
                  <span>Version</span>
                </span>
                <hr className="mx-2 min-w-2 flex-1 border-border/70" />
                <span className="text-foreground font-mono">
                  {tool.version}
                </span>
              </li>

              <li className="flex items-center">
                <span className="inline-flex items-center gap-1.5 shrink-0">
                  <Scale className="size-3.5" />
                  <span>License</span>
                </span>
                <hr className="mx-2 min-w-2 flex-1 border-border/70" />
                <Link
                  href={`/licenses/${licenseNameToSlug(tool.license)}/`}
                  className="text-foreground hover:text-primary transition-colors"
                >
                  {tool.license}
                </Link>
              </li>

              <li className="flex items-center">
                <span className="inline-flex items-center gap-1.5 shrink-0">
                  <Server className="size-3.5" />
                  <span>Self-hosted</span>
                </span>
                <hr className="mx-2 min-w-2 flex-1 border-border/70" />
                <span className="text-foreground">
                  {tool.selfHosted ? "Yes" : "No"}
                </span>
              </li>

              <li className="flex items-center">
                <span className="inline-flex items-center gap-1.5 shrink-0">
                  <GitBranch className="size-3.5" />
                  <span>Repository</span>
                </span>
                <hr className="mx-2 min-w-2 flex-1 border-border/70" />
                <a
                  href={tool.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline truncate max-w-[140px]"
                >
                  {tool.repoSlug}
                </a>
              </li>
            </ul>
          </div>

          {/* Future AdSense / Sidebar Sponsor Slot */}

          {/* Featured Projects */}
          <div className="rounded-lg border border-border bg-card p-5 space-y-3">
            <h3 className="text-sm font-medium text-foreground">
              Featured AI projects
            </h3>
            <div className="space-y-2.5">
              {featuredTools.map((ft) => (
                <Link
                  key={ft.slug}
                  href={`/${ft.slug}`}
                  className="flex items-center gap-3 rounded-md p-1.5 -mx-1.5 hover:bg-accent transition-colors"
                >
                  <BrandIcon
                    iconKey={ft.iconKey}
                    name={ft.name}
                    accentColor={ft.accentColor}
                    size="sm"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-medium text-foreground truncate">
                      {ft.name}
                    </div>
                    <div className="text-[11px] text-muted-foreground truncate">
                      {ft.tagline}
                    </div>
                  </div>
                  <span className="text-[11px] tabular-nums text-muted-foreground shrink-0">
                    ★ {formatNumber(ft.stars)}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </div>

      {/* Works Well With (Complementary Stack Layers) */}
      {worksWellWith.length > 0 && (
        <section className="space-y-5 border-t border-border pt-10">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-xl font-semibold tracking-tight text-foreground">
              Works well with {tool.name}
            </h2>
            <Link
              href="/stack-builder/"
              className="text-xs font-medium text-primary hover:underline"
            >
              Open Stack Builder →
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {worksWellWith.map((item) => (
              <ToolCard key={item.slug} tool={item} />
            ))}
          </div>
        </section>
      )}

      {/* Similar Open Source Projects */}
      {similarTools.length > 0 && (
        <section className="space-y-5 border-t border-border pt-10">
          <h2 className="text-xl font-semibold tracking-tight text-foreground">
            Similar open source projects
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {similarTools.map((sim) => (
              <ToolCard key={sim.slug} tool={sim} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
