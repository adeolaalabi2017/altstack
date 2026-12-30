import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Bot,
  ChevronRight,
  Home,
  Scale,
  Star,
} from "lucide-react";
import { BrandIcon } from "@/components/brand-icon";
import { renderRichText } from "@/components/rich-text";
import { ToolPreview } from "@/components/tool-preview";
import { PROPRIETARY_TOOLS, getProprietaryBySlug } from "@/data/alternatives";
import { findCategoryByPath } from "@/data/categories";
import { formatNumber, getToolsForAlternative } from "@/data/queries";
import { JsonLd, absoluteUrl, buildMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return PROPRIETARY_TOOLS.map((alt) => ({ slug: alt.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const alt = getProprietaryBySlug(slug);
  if (!alt) return { title: "Alternative Not Found" };
  return buildMetadata({
    title: `Open Source ${alt.name} Alternatives`,
    description: `Curated list of the best open-source alternatives to ${alt.name}. Compare GitHub stars, licenses, and self-hosting options.`,
    path: `/alternatives/${alt.slug}/`,
  });
}

export default async function AlternativeDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const alt = getProprietaryBySlug(slug);
  if (!alt) notFound();

  const tools = getToolsForAlternative(alt.slug);
  const topTool = tools[0];
  const otherTop = tools.slice(1, 5);

  const relatedCategories = Array.from(
    new Set(tools.flatMap((t) => t.categories))
  )
    .map((catSlug) => {
      const m = findCategoryByPath([catSlug]);
      return m?.type === "sub"
        ? {
            slug: m.sub.slug,
            name: m.sub.name,
            href: `/categories/${m.parent.slug}/${m.sub.slug}`,
          }
        : null;
    })
    .filter((v): v is NonNullable<typeof v> => Boolean(v))
    .slice(0, 4);

  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `Open Source ${alt.name} Alternatives`,
    description: `Top ${tools.length} open-source alternatives to ${alt.name}.`,
    url: absoluteUrl(`/alternatives/${alt.slug}/`),
    numberOfItems: tools.length,
    itemListElement: tools.map((t, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: t.name,
      url: absoluteUrl(`/${t.slug}/`),
    })),
  };

  return (
    <div className="oa-container pt-8 pb-12 space-y-12">
      <JsonLd data={itemListJsonLd} />
      {/* Breadcrumbs */}
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-1.5 text-xs text-muted-foreground"
      >
        <Link
          href="/"
          className="inline-flex items-center hover:text-foreground transition-colors"
        >
          <Home className="size-3.5" />
          <span className="sr-only">Home</span>
        </Link>
        <ChevronRight className="size-3.5" />
        <Link
          href="/alternatives"
          className="hover:text-foreground transition-colors"
        >
          Alternatives
        </Link>
        <ChevronRight className="size-3.5" />
        <span className="text-foreground font-medium">{alt.name}</span>
      </nav>

      {/* 2-Col Editorial Intro + Proprietary Card */}
      <section className="grid grid-cols-1 gap-8 md:grid-cols-3 items-start">
        <div className="md:col-span-2 space-y-5">
          <h1 className="text-3xl sm:text-4xl font-[550] tracking-tight text-foreground">
            Open Source {alt.name} Alternatives
          </h1>
          <p className="text-base text-secondary-foreground">
            A curated collection of {tools.length} open source{" "}
            {tools.length === 1 ? "alternative" : "alternatives"} to {alt.name}.
          </p>

          <div className="space-y-4 text-sm sm:text-[15px] leading-relaxed text-secondary-foreground">
            {topTool && (
              <p>
                The most popular open source alternative to {alt.name} is{" "}
                <Link
                  href={`/${topTool.slug}`}
                  className="text-foreground underline underline-offset-4 hover:text-primary"
                >
                  {topTool.name}
                </Link>
                .{" "}
                {otherTop.length > 0 && (
                  <>
                    Other top open source {alt.name} alternatives include{" "}
                    {otherTop.map((t, idx) => (
                      <React.Fragment key={t.slug}>
                        <Link
                          href={`/${t.slug}`}
                          className="text-foreground underline underline-offset-4 hover:text-primary"
                        >
                          {t.name}
                        </Link>
                        {idx < otherTop.length - 2
                          ? ", "
                          : idx === otherTop.length - 2
                          ? ", and "
                          : "."}
                      </React.Fragment>
                    ))}
                  </>
                )}
              </p>
            )}

            {alt.editorialIntro.map((para, idx) => (
              <p key={idx}>{renderRichText(para)}</p>
            ))}

            {alt.comparison && (
              <div className="overflow-x-auto rounded-lg border border-border bg-card">
                <table className="w-full border-collapse text-left text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-border bg-muted/50">
                      {alt.comparison.headers.map((h) => (
                        <th key={h} className="px-3 py-2 font-medium text-foreground">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {alt.comparison.rows.map((row, i) => (
                      <tr key={i} className="border-b border-border/60 last:border-0">
                        {row.map((cell, j) => (
                          <td
                            key={j}
                            className={`px-3 py-2 align-top ${
                              j === 0 ? "font-medium text-foreground" : "text-secondary-foreground"
                            }`}
                          >
                            {renderRichText(cell)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {relatedCategories.length > 0 && (
              <p>
                {alt.name} alternatives span{" "}
                {relatedCategories.map((cat, idx) => (
                  <React.Fragment key={cat.slug}>
                    <Link
                      href={cat.href}
                      className="text-foreground underline underline-offset-4 hover:text-primary"
                    >
                      {cat.name}
                    </Link>
                    {idx < relatedCategories.length - 1 ? ", " : "."}
                  </React.Fragment>
                ))}
              </p>
            )}
          </div>

          <div className="pt-1 text-xs text-muted-foreground space-y-0.5">
            <p>Curated by AltStack Directory</p>
            <p>Last updated: {alt.updatedAt}</p>
          </div>
        </div>

        {/* Right Proprietary Tool Card */}
        <div className="oa-card overflow-hidden">
          <div className="flex items-center gap-3 w-full">
            <BrandIcon
              iconKey={alt.iconKey}
              name={alt.name}
              accentColor={alt.accentColor}
              size="md"
            />
            <span className="text-lg font-[550] tracking-tight text-foreground">
              {alt.name}
            </span>
          </div>
          <p className="text-sm text-secondary-foreground leading-relaxed">
            {alt.description}
          </p>
          <a
            href={alt.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex w-full items-center justify-between rounded-md bg-foreground px-3.5 py-2 text-xs font-medium text-background hover:opacity-90 transition-opacity"
          >
            <span>Visit {alt.name}</span>
            <ArrowUpRight className="size-3.5" />
          </a>
        </div>
      </section>

      {/* Ranked Alternatives List (#1..#N) */}
      <section className="space-y-12 border-t border-border pt-10">
        {tools.map((tool, index) => (
          <article
            key={tool.slug}
            className="space-y-5 pb-10 border-b border-border/70 last:border-b-0"
          >
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-xl sm:text-2xl font-[550] tabular-nums text-muted-foreground">
                #{index + 1}
              </span>
              <BrandIcon
                iconKey={tool.iconKey}
                name={tool.name}
                accentColor={tool.accentColor}
                size="md"
              />
              <h2 className="text-xl sm:text-2xl font-[550] tracking-tight text-foreground">
                <Link
                  href={`/${tool.slug}`}
                  className="hover:text-primary transition-colors"
                >
                  {tool.name}
                </Link>
              </h2>
              {tool.isVerified && (
                <BadgeCheck className="size-5 fill-yellow-500 stroke-background -ml-1.5" />
              )}
              {tool.isAiNative && (
                <span className="inline-flex items-center gap-1 rounded-sm bg-border/50 px-1.5 py-0.5 text-xs text-secondary-foreground">
                  <Bot className="size-3.5" />
                  <span>AI</span>
                </span>
              )}

              <div className="ml-auto flex items-center gap-4 text-xs text-muted-foreground tabular-nums">
                <span className="inline-flex items-center gap-1 text-foreground">
                  <Star className="size-3.5 text-muted-foreground" />
                  {formatNumber(tool.stars)}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Scale className="size-3.5" />
                  {tool.license}
                </span>
              </div>
            </div>

            <p className="text-sm sm:text-[15px] text-secondary-foreground leading-relaxed max-w-3xl">
              {tool.extendedDescription}
            </p>

            <div className="max-w-3xl">
              <ToolPreview tool={tool} />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href={`/${tool.slug}`}
                className="inline-flex items-center gap-1.5 rounded-md border border-border bg-card px-3.5 py-1.5 text-xs font-medium text-foreground hover:border-ring hover:bg-accent transition-colors"
              >
                <span>Read more about {tool.name}</span>
                <ArrowRight className="size-3.5" />
              </Link>
              <a
                href={tool.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
              >
                <span>Official website</span>
                <ArrowUpRight className="size-3.5" />
              </a>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
