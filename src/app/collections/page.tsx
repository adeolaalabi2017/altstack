import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, ChevronRight, Home } from "lucide-react";
import { COLLECTIONS } from "@/data/collections";
import { getToolsForCollection } from "@/data/queries";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Curated AI Stack Collections",
  description:
    "Explore open-source AI collections: Latest additions, Trending repositories, Self-hosted servers, AI-native apps, and Local-first tools.",
  path: "/collections/",
});

export default function CollectionsIndexPage() {
  return (
    <div className="oa-container pt-8 pb-12 space-y-8">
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
        <span className="text-foreground font-medium">Collections</span>
      </nav>

      <header className="space-y-3 max-w-2xl">
        <h1 className="text-3xl sm:text-4xl font-[550] tracking-tight text-foreground">
          Curated AI Stack Collections
        </h1>
        <p className="text-sm sm:text-base text-secondary-foreground leading-relaxed">
          Hand-picked slices of the open-source AI ecosystem grouped by
          deployment model, recency, and momentum.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {COLLECTIONS.map((col) => {
          const count = getToolsForCollection(col.slug).length;
          return (
            <div
              key={col.slug}
              className="oa-card group cursor-pointer justify-between min-h-[156px]"
            >
              <div className="w-full space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-lg font-[550] tracking-tight text-foreground">
                    <Link
                      href={`/collections/${col.slug}`}
                      className="focus:outline-none"
                    >
                      <span
                        className="absolute inset-0 z-10"
                        aria-hidden="true"
                      />
                      {col.name}
                    </Link>
                  </h2>
                  {col.badge && (
                    <span className="rounded-sm bg-border/60 px-1.5 py-0.5 text-[11px] font-medium text-foreground">
                      {col.badge}
                    </span>
                  )}
                </div>
                <p className="text-sm text-secondary-foreground leading-relaxed">
                  {col.description}
                </p>
              </div>

              <div className="mt-auto flex items-center justify-between w-full text-xs text-muted-foreground">
                <span className="tabular-nums">{count} tools</span>
                <span className="inline-flex items-center gap-1 text-foreground group-hover:text-primary transition-colors">
                  Browse <ArrowRight className="size-3.5" />
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
