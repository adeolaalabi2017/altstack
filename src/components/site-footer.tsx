"use client";

import React from "react";
import Link from "next/link";
import { Info, Monitor, Moon, Sun, Terminal } from "lucide-react";
import { AltStackLogo } from "./brand-icon";
import { useAppContext } from "./theme-provider";
import { PROPRIETARY_TOOLS } from "@/data/alternatives";
import { TOOLS } from "@/data/tools";
import { CATEGORIES } from "@/data/categories";
import { getToolsForAlternative, getToolsForCategory } from "@/data/queries";

export function SiteFooter() {
  const { resolvedTheme, setTheme } = useAppContext();

  const popularAlts = PROPRIETARY_TOOLS.slice(0, 12).map((alt) => ({
    slug: alt.slug,
    name: alt.name,
    count: getToolsForAlternative(alt.slug).length,
  }));

  const popularCats = CATEGORIES.flatMap((cat) =>
    cat.subcategories.map((sub) => ({
      slug: sub.slug,
      href: `/categories/${cat.slug}/${sub.slug}/`,
      name: sub.name,
      count: getToolsForCategory(sub.slug).length,
    }))
  ).slice(0, 12);

  return (
    <footer className="mt-20 border-t border-border pt-12 pb-16">
      <div className="oa-container flex flex-col gap-y-10">
        {/* Top Row: Brand Column + 4 Link Columns */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-6">
          <div className="md:col-span-2 flex flex-col items-start gap-3">
            <Link
              href="/"
              className="group/logo inline-flex items-center gap-2 text-foreground"
            >
              <AltStackLogo className="size-5" />
              <span className="font-display font-semibold text-base tracking-tight">
                AltStack
              </span>
            </Link>
            <p className="text-xs leading-relaxed text-muted-foreground max-w-xs">
              Curated open-source alternatives to proprietary AI tools, coding
              agents, local inference engines, vector databases, and agent
              observability stacks.
            </p>
            <div className="mt-1 flex items-center gap-1.5">
              <button
                type="button"
                onClick={() =>
                  setTheme(resolvedTheme === "dark" ? "light" : "dark")
                }
                title="Switch color theme"
                aria-label="Switch color theme"
                className="inline-flex items-center justify-center size-9 rounded-md border border-border bg-card text-muted-foreground hover:text-foreground hover:border-ring transition-colors cursor-pointer"
              >
                {resolvedTheme === "dark" ? (
                  <Sun className="size-3.5" />
                ) : (
                  <Moon className="size-3.5" />
                )}
              </button>
              <button
                type="button"
                onClick={() => setTheme("system")}
                title="Use system theme"
                aria-label="Use system theme"
                className="inline-flex items-center justify-center size-9 rounded-md border border-border bg-card text-muted-foreground hover:text-foreground hover:border-ring transition-colors cursor-pointer"
              >
                <Monitor className="size-3.5" />
              </button>
              <Link
                href="/stack-builder/"
                title="AI Stack Builder"
                aria-label="Open AI Stack Builder"
                className="inline-flex items-center justify-center size-9 rounded-md border border-border bg-card text-muted-foreground hover:text-foreground hover:border-ring transition-colors"
              >
                <Terminal className="size-3.5" />
              </Link>
              <Link
                href="/about/"
                title="About AltStack"
                aria-label="About AltStack"
                className="inline-flex items-center justify-center size-9 rounded-md border border-border bg-card text-muted-foreground hover:text-foreground hover:border-ring transition-colors"
              >
                <Info className="size-3.5" />
              </Link>
            </div>
          </div>

          <div className="flex flex-col gap-2.5 text-xs">
            <h4 className="font-medium text-foreground">Workspace</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li>
                <Link href="/" className="hover:text-foreground transition-colors">
                  All AI Tools
                </Link>
              </li>
              <li>
                <Link
                  href="/stack-builder/"
                  className="hover:text-foreground transition-colors"
                >
                  Stack Builder
                </Link>
              </li>
              <li>
                <Link
                  href="/compare/"
                  className="hover:text-foreground transition-colors"
                >
                  Compare Tools
                </Link>
              </li>
              <li>
                <Link
                  href="/alternatives/"
                  className="hover:text-foreground transition-colors"
                >
                  Alternatives
                </Link>
              </li>
              <li>
                <Link
                  href="/blog/"
                  className="hover:text-foreground transition-colors"
                >
                  Blog
                </Link>
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-2.5 text-xs">
            <h4 className="font-medium text-foreground">Collections</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li>
                <Link
                  href="/collections/latest/"
                  className="hover:text-foreground transition-colors"
                >
                  Latest
                </Link>
              </li>
              <li>
                <Link
                  href="/collections/trending/"
                  className="hover:text-foreground transition-colors"
                >
                  Trending
                </Link>
              </li>
              <li>
                <Link
                  href="/collections/self-hosted/"
                  className="hover:text-foreground transition-colors"
                >
                  Self-hosted
                </Link>
              </li>
              <li>
                <Link
                  href="/collections/ai-native/"
                  className="hover:text-foreground transition-colors"
                >
                  AI-native
                </Link>
              </li>
              <li>
                <Link
                  href="/collections/local-first/"
                  className="hover:text-foreground transition-colors"
                >
                  Local-first
                </Link>
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-2.5 text-xs">
            <h4 className="font-medium text-foreground">Resources</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li>
                <Link
                  href="/categories/"
                  className="hover:text-foreground transition-colors"
                >
                  Categories
                </Link>
              </li>
              <li>
                <Link
                  href="/tags/"
                  className="hover:text-foreground transition-colors"
                >
                  Tags
                </Link>
              </li>
              <li>
                <Link
                  href="/licenses/"
                  className="hover:text-foreground transition-colors"
                >
                  OSS Licenses
                </Link>
              </li>
              <li>
                <Link
                  href="/licenses/mit/"
                  className="hover:text-foreground transition-colors"
                >
                  MIT Licensed
                </Link>
              </li>
              <li>
                <Link
                  href="/licenses/apache-2-0/"
                  className="hover:text-foreground transition-colors"
                >
                  Apache-2.0
                </Link>
              </li>
              <li>
                <Link
                  href="/about/"
                  className="hover:text-foreground transition-colors"
                >
                  About AltStack
                </Link>
              </li>
              <li>
                <a
                  href="mailto:contact@altstack.cc"
                  className="hover:text-foreground transition-colors"
                >
                  Contact
                </a>
              </li>
              <li>
                <a
                  href="https://paystack.shop/pay/j94nstc12k"
                  target="_blank"
                  rel="noopener"
                  className="hover:text-foreground transition-colors"
                >
                  Support
                </a>
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-2.5 text-xs">
            <h4 className="font-medium text-foreground">Top Stacks</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li>
                <Link
                  href="/alternatives/claude/"
                  className="hover:text-foreground transition-colors"
                >
                  Claude Alternatives
                </Link>
              </li>
              <li>
                <Link
                  href="/alternatives/claude-code/"
                  className="hover:text-foreground transition-colors"
                >
                  Claude Code Alternatives
                </Link>
              </li>
              <li>
                <Link
                  href="/alternatives/cursor/"
                  className="hover:text-foreground transition-colors"
                >
                  Cursor Alternatives
                </Link>
              </li>
              <li>
                <Link
                  href="/alternatives/pinecone/"
                  className="hover:text-foreground transition-colors"
                >
                  Pinecone Alternatives
                </Link>
              </li>
              <li>
                <Link
                  href="/alternatives/langsmith/"
                  className="hover:text-foreground transition-colors"
                >
                  LangSmith Alternatives
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Browse Directory Grids */}
        <div className="space-y-6 border-t border-border/70 pt-8 text-xs">
          <div>
            <h4 className="mb-3 font-medium text-foreground">
              Popular proprietary AI tools:
            </h4>
            <div className="grid grid-cols-1 gap-x-8 gap-y-1.5 sm:grid-cols-2 lg:grid-cols-4">
              {popularAlts.map((item) => (
                <Link
                  key={item.slug}
                  href={`/alternatives/${item.slug}/`}
                  className="group flex items-center justify-between gap-2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <span className="truncate">{item.name}</span>
                  <span className="tabular-nums font-mono text-[11px] shrink-0">
                    {item.count}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-3 font-medium text-foreground">
              Popular categories:
            </h4>
            <div className="grid grid-cols-1 gap-x-8 gap-y-1.5 sm:grid-cols-2 lg:grid-cols-4">
              {popularCats.map((item) => (
                <Link
                  key={item.slug}
                  href={item.href}
                  className="group flex items-center justify-between gap-2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <span className="truncate">{item.name}</span>
                  <span className="tabular-nums font-mono text-[11px] shrink-0">
                    {item.count}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Closing Attribution / Colophon Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-t border-border/70 pt-6 text-xs text-muted-foreground">
          <div className="inline-flex items-center gap-2">
            <span className="rounded bg-primary/10 px-1.5 py-0.5 font-mono text-[11px] text-primary">
              AltStack
            </span>
            <span>Open Source AI Stacks &amp; Architecture Directory</span>
          </div>
          <span className="font-mono">
            {TOOLS.length} open-source AI tools · {PROPRIETARY_TOOLS.length}{" "}
            proprietary targets
          </span>
        </div>
      </div>
    </footer>
  );
}
