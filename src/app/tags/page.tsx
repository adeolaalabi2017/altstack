import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ChevronRight, Home } from "lucide-react";
import { getAllTags } from "@/data/queries";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Tags — Open Source AI Stacks",
  description:
    "Browse open-source AI tools by technical stack tag: MCP, RAG, Python, TypeScript, Rust, Ollama, Local-first, and more.",
  path: "/tags/",
});

export default function TagsIndexPage() {
  const tags = getAllTags();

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
        <span className="text-foreground font-medium">Tags</span>
      </nav>

      <header className="space-y-3 max-w-2xl">
        <h1 className="text-3xl sm:text-4xl font-[550] tracking-tight text-foreground">
          Browse AI Stack Tags
        </h1>
        <p className="text-sm sm:text-base text-secondary-foreground leading-relaxed">
          Explore open-source AI tools grouped by runtime, protocol, and
          architecture tag.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-x-8 gap-y-2.5 sm:grid-cols-2 lg:grid-cols-3 text-sm">
        {tags.map((tag) => (
          <Link
            key={tag.slug}
            href={`/tags/${tag.slug}`}
            className="group flex items-center py-1.5 text-secondary-foreground hover:text-foreground transition-colors"
          >
            <span className="truncate font-medium">#{tag.name}</span>
            <hr className="mx-3 min-w-2 flex-1 border-border/70 group-hover:border-ring" />
            <span className="tabular-nums text-xs text-muted-foreground">
              {tag.count}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
