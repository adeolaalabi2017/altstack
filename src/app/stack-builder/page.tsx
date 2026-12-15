import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ChevronRight, Home } from "lucide-react";
import { StackBuilderClient } from "@/components/stack-builder-client";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Open-Source AI Stack Builder",
  description:
    "Assemble a complete open-source AI stack across Chat UI, Coding Agents, Model Inference, Vector DB/RAG, and Observability with shareable quickstart scripts.",
  path: "/stack-builder/",
});

export default function StackBuilderPage() {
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
        <span className="text-foreground font-medium">Stack Builder</span>
      </nav>

      <header className="space-y-3 max-w-2xl">
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-foreground">
          Open-Source AI Stack Builder
        </h1>
        <p className="text-sm sm:text-base text-secondary-foreground leading-relaxed">
          Pick one open-source tool per architectural layer or start from a
          preset to generate a shareable blueprint and quickstart script.
        </p>
      </header>

      <StackBuilderClient />
    </div>
  );
}
