import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ArrowLeft,
  ArrowUpRight,
  ChevronRight,
  Github,
  Globe,
  Home,
} from "lucide-react";
import { BrandIcon } from "@/components/brand-icon";
import { AI_LABS, getLabBySlug } from "@/data/labs";
import { buildMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return AI_LABS.map((lab) => ({ slug: lab.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const lab = getLabBySlug(slug);
  if (!lab) return { title: "AI Lab Not Found" };
  return buildMetadata({
    title: `${lab.name} — Models, Tools & Open-Source Releases`,
    description: lab.description,
    path: `/labs/${lab.slug}/`,
  });
}

export default async function LabDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const lab = getLabBySlug(slug);
  if (!lab) notFound();

  return (
    <div className="oa-container pt-8 pb-12 space-y-10">
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground"
      >
        <Link
          href="/"
          className="inline-flex items-center hover:text-foreground transition-colors"
        >
          <Home className="size-3.5" />
          <span className="sr-only">Home</span>
        </Link>
        <ChevronRight className="size-3.5" />
        <Link href="/labs" className="hover:text-foreground transition-colors">
          AI Labs
        </Link>
        <ChevronRight className="size-3.5" />
        <span className="text-foreground font-medium">{lab.name}</span>
      </nav>

      <header className="max-w-3xl space-y-5">
        <div className="flex items-start gap-4">
          <BrandIcon
            iconKey={lab.iconKey}
            name={lab.name}
            accentColor={lab.accentColor}
            size="lg"
          />
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="text-3xl sm:text-4xl font-[550] tracking-tight text-foreground">
                {lab.name}
              </h1>
              <span className="rounded-sm border border-border bg-card px-2 py-0.5 text-xs font-medium text-secondary-foreground">
                {lab.openness}
              </span>
            </div>
            <p className="text-base text-secondary-foreground leading-relaxed">
              {lab.tagline}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 max-w-2xl">
          <div className="rounded-lg border border-border bg-card px-3.5 py-2.5">
            <div className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
              Founded
            </div>
            <div className="mt-0.5 text-sm font-semibold text-foreground">
              {lab.founded}
            </div>
          </div>
          <div className="rounded-lg border border-border bg-card px-3.5 py-2.5">
            <div className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
              Valuation
            </div>
            <div className="mt-0.5 text-sm font-semibold text-foreground">
              {lab.valuation}
            </div>
          </div>
        </div>

        <div className="space-y-3">
          {lab.overview.map((paragraph, idx) => (
            <p
              key={idx}
              className="text-sm sm:text-[15px] text-secondary-foreground leading-relaxed"
            >
              {paragraph}
            </p>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {lab.focus.map((tag) => (
            <span
              key={tag}
              className="rounded-sm border border-border bg-card px-2.5 py-1 text-xs text-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <a
            href={lab.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-md bg-primary px-3.5 py-2 text-xs font-medium text-primary-foreground hover:opacity-90 transition-opacity"
          >
            <Globe className="size-3.5" />
            <span>Visit website</span>
            <ArrowUpRight className="size-3.5" />
          </a>

          {lab.githubOrg && (
            <a
              href={`https://github.com/${lab.githubOrg}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-border bg-card px-3.5 py-2 text-xs font-medium text-foreground hover:border-ring transition-colors"
            >
              <Github className="size-3.5" />
              <span>github.com/{lab.githubOrg}</span>
              <ArrowUpRight className="size-3.5" />
            </a>
          )}
        </div>
      </header>

      <section className="space-y-4 border-t border-border pt-8">
        <h2 className="text-xl font-[550] tracking-tight text-foreground">
          Popular Models &amp; Tools
        </h2>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {lab.popularModelsAndTools.map((item) => {
            const internalHref = item.toolSlug
              ? `/${item.toolSlug}/`
              : item.alternativeSlug
              ? `/alternatives/${item.alternativeSlug}/`
              : null;

            return (
              <div
                key={item.name}
                className="rounded-xl border border-border bg-card p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-base font-[550] text-foreground">
                      {item.name}
                    </h3>
                    <span className="rounded-sm border border-border bg-background/70 px-2 py-0.5 text-[11px] font-mono text-muted-foreground">
                      {item.type}
                    </span>
                  </div>
                  <p className="text-sm text-secondary-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-border/60 text-xs">
                  {internalHref && (
                    <Link
                      href={internalHref}
                      className="inline-flex items-center gap-1 font-medium text-primary hover:underline"
                    >
                      <span>
                        {item.toolSlug
                          ? "View on AltStack"
                          : "Browse open-source alternatives"}
                      </span>
                      <ArrowUpRight className="size-3.5" />
                    </Link>
                  )}
                  {item.repoUrl && (
                    <a
                      href={item.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-foreground hover:text-primary transition-colors"
                    >
                      <Github className="size-3.5" />
                      <span>GitHub</span>
                      <ArrowUpRight className="size-3" />
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <div className="pt-2">
        <Link
          href="/labs"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="size-3.5" />
          <span>Back to all AI labs</span>
        </Link>
      </div>
    </div>
  );
}
