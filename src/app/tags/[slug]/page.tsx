import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ChevronRight, Home } from "lucide-react";
import { ToolDirectory } from "@/components/tool-directory";
import { formatTagName, getAllTags, getToolsForTag } from "@/data/queries";
import { buildMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return getAllTags().map((tag) => ({ slug: tag.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const label = formatTagName(slug);
  return buildMetadata({
    title: `#${label} Open Source AI Tools`,
    description: `Explore open-source AI tools tagged with ${label}.`,
    path: `/tags/${slug}/`,
  });
}

export default async function TagDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tools = getToolsForTag(slug);
  if (tools.length === 0) notFound();

  const label = formatTagName(slug);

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
        <Link href="/tags" className="hover:text-foreground transition-colors">
          Tags
        </Link>
        <ChevronRight className="size-3.5" />
        <span className="text-foreground font-medium">#{label}</span>
      </nav>

      <header className="space-y-3 max-w-2xl">
        <h1 className="text-3xl sm:text-4xl font-[550] tracking-tight text-foreground">
          #{label} AI Tools
        </h1>
        <p className="text-sm sm:text-base text-secondary-foreground leading-relaxed">
          {tools.length} open-source AI{" "}
          {tools.length === 1 ? "project" : "projects"} tagged with {label}.
        </p>
      </header>

      <ToolDirectory baseTools={tools} lockedTag={slug} />
    </div>
  );
}
