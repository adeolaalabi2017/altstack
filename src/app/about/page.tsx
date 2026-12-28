import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, ChevronDown, ChevronRight, Home } from "lucide-react";
import { LAST_SYNCED_AT, TOOLS } from "@/data/tools";
import { PROPRIETARY_TOOLS } from "@/data/alternatives";
import { CATEGORIES } from "@/data/categories";
import { formatNumber } from "@/data/queries";
import { buildMetadata } from "@/lib/seo";

const METHODOLOGY_FAQS = [
  {
    q: "How are tools selected and categorized?",
    a: "Every tool in AltStack is manually curated and mapped to specific AI stack layers (chat UIs, coding agents, inference engines, vector/RAG, observability, fine-tuning, and sandboxes) as well as the proprietary SaaS products it can replace.",
  },
  {
    q: "How fresh are the GitHub stars, forks, and release versions?",
    a: "An automated GitHub Actions workflow queries the GitHub REST API daily and commits updated repository counts, latest release tags, commit recency, and 30-day star deltas to the static dataset before redeploying.",
  },
  {
    q: "How are 30-day star growth and trending metrics calculated?",
    a: "Each daily sync records a dated star snapshot (retaining a rolling 35-day window). 30-day growth compares the current star count against the earliest snapshot in that 30-day window rather than relying on short-term spikes.",
  },
  {
    q: "Why does AltStack include fair-code or source-available tools like n8n?",
    a: "While OSI-approved licenses (MIT, Apache-2.0, BSD-3-Clause, GPL/AGPL) are prioritized, widely adopted self-hostable platforms with source-available terms (such as Elastic-2.0 or Sustainable-Use) are included and explicitly labeled by license so teams can filter them in or out.",
  },
  {
    q: "Does AltStack track users or require an account?",
    a: "No account is required. Comparison pins and theme preferences stay in your browser's localStorage, and all directory filtering runs client-side on static data.",
  },
];

export const metadata: Metadata = buildMetadata({
  title: "About AltStack",
  description:
    "About AltStack — a fast, static directory of open-source alternatives to proprietary AI stacks and developer tools.",
  path: "/about/",
});

export default function AboutPage() {
  const syncedDate = LAST_SYNCED_AT ? LAST_SYNCED_AT.slice(0, 10) : null;
  const totalStars = TOOLS.reduce((sum, t) => sum + t.stars, 0);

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
        <div className="space-y-3">
          <h1 className="text-3xl sm:text-4xl font-[550] tracking-tight text-foreground">
            About AltStack
          </h1>
          {syncedDate && (
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-mono text-muted-foreground">
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-[var(--success-text)]"
              />
              <span>
                Live GitHub data · Updated {syncedDate} ·{" "}
                {formatNumber(Math.round(totalStars / 1_000_000 * 10) / 10)}M+ combined ★
              </span>
            </div>
          )}
        </div>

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
          <p>
            Beyond the directory, we publish editorial deep dives —{" "}
            <Link href="/blog/open-source-personal-ai-agents-dots-duet-muse/" className="underline decoration-primary/60 underline-offset-4 hover:text-primary">
              ten open-source personal AI agents compared
            </Link>{" "}
            is the latest — and dedicated alternative guides like{" "}
            <Link href="/alternatives/khoj/" className="underline decoration-primary/60 underline-offset-4 hover:text-primary">
              open-source Khoj alternatives
            </Link>
            , where a single proprietary or self-hosted target deserves a
            closer look than a listing row can give it.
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

        <section id="support" className="pt-6 border-t border-border space-y-3">
          <h2 className="text-xl font-[550] tracking-tight text-foreground">
            Support &amp; contact
          </h2>
          <p className="text-sm sm:text-[15px] text-secondary-foreground leading-relaxed max-w-xl">
            AltStack is free and independent. If you find it useful, a small
            donation via our Paystack page keeps the directory running — and
            for questions, feedback, or listing suggestions, email us
            directly.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="https://paystack.shop/pay/u45ce44yod"
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90 transition-opacity"
            >
              <span>Support AltStack</span>
              <ArrowRight className="size-4" />
            </a>
            <a
              href="mailto:contact@altstack.cc"
              className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-4 py-2 text-sm font-medium text-foreground hover:border-ring hover:bg-accent transition-colors"
            >
              <span>contact@altstack.cc</span>
            </a>
          </div>
        </section>

        <section id="methodology" className="pt-6 border-t border-border space-y-4">
          <h2 className="text-xl font-[550] tracking-tight text-foreground">
            Methodology &amp; FAQ
          </h2>
          <div className="space-y-2.5">
            {METHODOLOGY_FAQS.map((item) => (
              <details
                key={item.q}
                className="group rounded-lg border border-border bg-card px-4 py-3 text-sm"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-medium text-foreground">
                  <span>{item.q}</span>
                  <ChevronDown className="size-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" />
                </summary>
                <p className="mt-2.5 text-secondary-foreground leading-relaxed">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
