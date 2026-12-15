import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ChevronRight, Home } from "lucide-react";
import { ToolDirectory } from "@/components/tool-directory";
import { COLLECTIONS, getCollectionBySlug } from "@/data/collections";
import { getToolsForCollection } from "@/data/queries";
import { buildMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return COLLECTIONS.map((col) => ({ slug: col.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const col = getCollectionBySlug(slug);
  if (!col) return { title: "Collection Not Found" };
  return buildMetadata({
    title: `${col.name} Open Source AI Tools`,
    description: col.description,
    path: `/collections/${col.slug}/`,
  });
}

export default async function CollectionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const col = getCollectionBySlug(slug);
  if (!col) notFound();

  const tools = getToolsForCollection(col.slug);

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
        <Link
          href="/collections"
          className="hover:text-foreground transition-colors"
        >
          Collections
        </Link>
        <ChevronRight className="size-3.5" />
        <span className="text-foreground font-medium">{col.name}</span>
      </nav>

      <header className="space-y-3 max-w-2xl">
        <div className="flex items-center gap-2.5">
          <h1 className="text-3xl sm:text-4xl font-[550] tracking-tight text-foreground">
            {col.name} AI Tools
          </h1>
          {col.badge && (
            <span className="rounded-sm bg-border/60 px-2 py-0.5 text-xs font-medium text-foreground">
              {col.badge}
            </span>
          )}
        </div>
        <p className="text-sm sm:text-base text-secondary-foreground leading-relaxed">
          {col.description}
        </p>
      </header>

      <ToolDirectory baseTools={tools} lockedCollection={col.slug} />
    </div>
  );
}
