import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, ChevronRight, Home } from "lucide-react";
import { TOOLS } from "@/data/tools";
import { PROPRIETARY_TOOLS } from "@/data/alternatives";
import { CATEGORIES } from "@/data/categories";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "About AltStack",
  description:
    "About AltStack — a fast, static directory of open-source alternatives to proprietary AI stacks and developer tools.",
  path: "/about/",
});

export default function AboutPage() {
  return (
    <div className="oa-container pt-8 pb-12 space-y-10">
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
        <span className="text-foreground font-medium">About</span>
      </nav>

      <div className="max-w-2xl space-y-6">
        <h1 className="text-3xl sm:text-4xl font-[550] tracking-tight text-foreground">
          About AltStack
        </h1>

        <p className="text-base text-secondary-foreground leading-relaxed">
          AltStack is a curated, static directory built to help engineers and
          teams replace proprietary AI SaaS products with transparent,
          self-hostable open-source software.
        </p>

        <div className="grid grid-cols-3 gap-4">
          <div className="oa-card">
            <span className="text-2xl font-semibold tabular-nums text-foreground">
              {TOOLS.length}
            </span>
            <span className="text-xs text-muted-foreground">
              Open source tools
            </span>
          </div>
          <div className="oa-card">
            <span className="text-2xl font-semibold tabular-nums text-foreground">
              {PROPRIETARY_TOOLS.length}
            </span>
            <span className="text-xs text-muted-foreground">
              Proprietary targets
            </span>
          </div>
          <div className="oa-card">
            <span className="text-2xl font-semibold tabular-nums text-foreground">
              {CATEGORIES.length}
            </span>
            <span className="text-xs text-muted-foreground">
              AI stack categories
            </span>
          </div>
        </div>

        <div className="space-y-4 text-sm sm:text-[15px] text-secondary-foreground leading-relaxed">
          <h2 className="text-xl font-[550] tracking-tight text-foreground pt-2">
            Why build open-source AI stacks?
          </h2>
          <p>
            Closed AI platforms bundle model routing, UI, memory, and agent
            telemetry behind opaque pricing tiers. Open-source alternatives put
            your prompts, embeddings, weights, and codebases back on hardware
            and VPCs you control.
          </p>
          <p>
            Every listing in AltStack surfaces license terms, self-hosting
            readiness, GitHub momentum, and direct proprietary equivalents so
            you can evaluate replacements in seconds without accounts, logins,
            or gated content.
          </p>
        </div>

        <div className="pt-2 flex flex-wrap gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90 transition-opacity"
          >
            <span>Browse all tools</span>
            <ArrowRight className="size-4" />
          </Link>
          <Link
            href="/alternatives"
            className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-4 py-2 text-sm font-medium text-foreground hover:border-ring hover:bg-accent transition-colors"
          >
            <span>Explore alternatives</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
