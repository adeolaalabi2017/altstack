import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ChevronRight, Home } from "lucide-react";
import { AlternativesBrowser } from "@/components/alternatives-browser";
import { PROPRIETARY_TOOLS } from "@/data/alternatives";
import { getToolsForAlternative } from "@/data/queries";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Open Source Alternatives to Proprietary AI Software",
  description:
    "Browse curated open-source replacements for Claude, Claude Code, ChatGPT, Cursor, Perplexity, Pinecone, LangSmith, n8n, and more.",
  path: "/alternatives/",
});

export default function AlternativesIndexPage() {
  const items = PROPRIETARY_TOOLS.map((alt) => ({
    alternative: alt,
    count: getToolsForAlternative(alt.slug).length,
  }));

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
        <span className="text-foreground font-medium">Alternatives</span>
      </nav>

      <header className="space-y-3 max-w-2xl">
        <h1 className="text-3xl sm:text-4xl font-[550] tracking-tight text-foreground">
          Open Source Alternatives to Proprietary AI Software
        </h1>
        <p className="text-sm sm:text-base text-secondary-foreground leading-relaxed">
          Select any proprietary AI assistant, coding IDE, vector database, or
          workflow platform below to compare its top open-source replacements.
        </p>
      </header>

      <AlternativesBrowser items={items} />
    </div>
  );
}
