import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ChevronRight, Home } from "lucide-react";
import { LabsDirectory } from "@/components/labs-directory";
import { AI_LABS } from "@/data/labs";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "AI Labs & Open-Weight Releases — AltStack",
  description:
    "Explore 42 leading AI research labs, their open-weight releases, and popular models and tools.",
  path: "/labs/",
});

export default function LabsIndexPage() {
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
        <span className="text-foreground font-medium">AI Labs</span>
      </nav>

      <header className="space-y-3 max-w-2xl">
        <h1 className="text-3xl sm:text-4xl font-[550] tracking-tight text-foreground">
          AI Labs &amp; Model Releases
        </h1>
        <p className="text-sm sm:text-base text-secondary-foreground leading-relaxed">
          {AI_LABS.length} frontier, open-weight, and vertical AI labs alongside
          their flagship models, developer tools, and open-source releases.
        </p>
      </header>

      <LabsDirectory labs={AI_LABS} />
    </div>
  );
}
