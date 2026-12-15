import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ChevronRight, Home } from "lucide-react";
import { CompareClient } from "@/components/compare-client";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Side-by-Side AI Tool Comparison",
  description:
    "Compare up to 4 open-source AI tools side-by-side on license, GitHub velocity, local-first support, self-hosting, and MCP readiness.",
  path: "/compare/",
});

export default function ComparePage() {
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
        <span className="text-foreground font-medium">Compare</span>
      </nav>

      <header className="space-y-3 max-w-2xl">
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-foreground">
          Side-by-Side Tool Comparison
        </h1>
        <p className="text-sm sm:text-base text-secondary-foreground leading-relaxed">
          Pin up to 4 open-source AI tools to compare licensing, GitHub
          momentum, local execution, self-hosting, and protocol support.
        </p>
      </header>

      <CompareClient />
    </div>
  );
}
