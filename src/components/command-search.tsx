"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  FolderKanban,
  Layers,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { useAppContext } from "./theme-provider";
import { BrandIcon } from "./brand-icon";
import { TOOLS } from "@/data/tools";
import { PROPRIETARY_TOOLS } from "@/data/alternatives";
import { CATEGORIES } from "@/data/categories";
import { AI_LABS } from "@/data/labs";

export function CommandSearchModal() {
  const { searchOpen, setSearchOpen } = useAppContext();
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (searchOpen) {
      setQuery("");
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [searchOpen]);

  useEffect(() => {
    if (!searchOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSearchOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [searchOpen, setSearchOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return {
        tools: TOOLS.filter((t) => t.isFeatured).slice(0, 6),
        alts: PROPRIETARY_TOOLS.filter((a) => a.featured).slice(0, 4),
        labs: [] as typeof AI_LABS,
        cats: [] as typeof CATEGORIES,
      };
    }

    return {
      tools: TOOLS.filter(
        (t) =>
          t.name.toLowerCase().includes(q) ||
          t.tagline.toLowerCase().includes(q) ||
          t.tags.some((tag) => tag.toLowerCase().includes(q))
      ).slice(0, 8),
      alts: PROPRIETARY_TOOLS.filter(
        (a) =>
          a.name.toLowerCase().includes(q) ||
          a.tagline.toLowerCase().includes(q)
      ).slice(0, 4),
      labs: AI_LABS.filter(
        (l) =>
          l.name.toLowerCase().includes(q) ||
          l.tagline.toLowerCase().includes(q) ||
          l.focus.some((f) => f.toLowerCase().includes(q)) ||
          l.popularModelsAndTools.some((m) => m.name.toLowerCase().includes(q))
      ).slice(0, 5),
      cats: CATEGORIES.filter((c) =>
        c.name.toLowerCase().includes(q)
      ).slice(0, 4),
    };
  }, [query]);

  if (!searchOpen) return null;

  const navigateTo = (href: string) => {
    setSearchOpen(false);
    router.push(href);
  };

  const hasResults =
    results.tools.length > 0 ||
    results.alts.length > 0 ||
    results.labs.length > 0 ||
    results.cats.length > 0;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search open source AI tools"
      className="fixed inset-0 z-[100] flex items-start justify-center bg-black/60 backdrop-blur-[2px] px-4 pt-[12vh]"
      onClick={() => setSearchOpen(false)}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-xl border border-border bg-popover shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input */}
        <div className="flex items-center gap-3 border-b border-border px-4 py-3">
          <Search className="size-4 text-muted-foreground shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search open-source tools, models, AI labs, or targets…"
            className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setSearchOpen(false)}
            aria-label="Close search"
            className="inline-flex items-center justify-center rounded-sm border border-border px-1.5 py-0.5 text-[11px] text-muted-foreground hover:text-foreground cursor-pointer"
          >
            <X className="size-3.5" />
          </button>
        </div>

        {/* Body */}
        <div className="max-h-[60vh] overflow-y-auto p-2 space-y-3">
          {/* Quick Links when idle */}
          {!query.trim() && (
            <div>
              <p className="px-2.5 py-1 text-[11px] font-medium text-muted-foreground">
                Quick links
              </p>
              <div className="grid grid-cols-2 gap-1">
                {[
                  { label: "All AI Tools", href: "/", Icon: Sparkles },
                  {
                    label: "Alternatives",
                    href: "/alternatives",
                    Icon: Layers,
                  },
                  {
                    label: "Categories",
                    href: "/categories",
                    Icon: FolderKanban,
                  },
                  {
                    label: "Self-hosted Stack",
                    href: "/collections/self-hosted",
                    Icon: ArrowRight,
                  },
                ].map(({ label, href, Icon }) => (
                  <button
                    key={href}
                    type="button"
                    onClick={() => navigateTo(href)}
                    className="flex items-center gap-2 rounded-md px-2.5 py-2 text-left text-xs text-secondary-foreground hover:bg-accent hover:text-foreground transition-colors cursor-pointer"
                  >
                    <Icon className="size-3.5 text-muted-foreground" />
                    <span>{label}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Tools */}
          {results.tools.length > 0 && (
            <div>
              <p className="px-2.5 py-1 text-[11px] font-medium text-muted-foreground">
                {query.trim() ? "Open Source Tools" : "Featured AI Tools"}
              </p>
              <div className="space-y-0.5">
                {results.tools.map((tool) => (
                  <button
                    key={tool.slug}
                    type="button"
                    onClick={() => navigateTo(`/${tool.slug}`)}
                    className="flex w-full items-center gap-3 rounded-md px-2.5 py-2 text-left hover:bg-accent transition-colors cursor-pointer"
                  >
                    <BrandIcon
                      iconKey={tool.iconKey}
                      name={tool.name}
                      accentColor={tool.accentColor}
                      size="sm"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-foreground truncate">
                          {tool.name}
                        </span>
                        <span className="text-[11px] text-muted-foreground">
                          {tool.license}
                        </span>
                      </div>
                      <p className="truncate text-xs text-muted-foreground">
                        {tool.tagline}
                      </p>
                    </div>
                    <span className="text-[11px] tabular-nums text-muted-foreground shrink-0">
                      ★ {tool.stars.toLocaleString("en-US")}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Proprietary Alternatives */}
          {results.alts.length > 0 && (
            <div>
              <p className="px-2.5 py-1 text-[11px] font-medium text-muted-foreground">
                Alternatives to
              </p>
              <div className="space-y-0.5">
                {results.alts.map((alt) => (
                  <button
                    key={alt.slug}
                    type="button"
                    onClick={() => navigateTo(`/alternatives/${alt.slug}`)}
                    className="flex w-full items-center gap-3 rounded-md px-2.5 py-2 text-left hover:bg-accent transition-colors cursor-pointer"
                  >
                    <BrandIcon
                      iconKey={alt.iconKey}
                      name={alt.name}
                      accentColor={alt.accentColor}
                      size="sm"
                    />
                    <div className="min-w-0 flex-1">
                      <span className="text-sm font-medium text-foreground">
                        {alt.name} Alternatives
                      </span>
                      <p className="truncate text-xs text-muted-foreground">
                        {alt.tagline}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* AI Labs */}
          {results.labs.length > 0 && (
            <div>
              <p className="px-2.5 py-1 text-[11px] font-medium text-muted-foreground">
                AI Labs
              </p>
              <div className="space-y-0.5">
                {results.labs.map((lab) => (
                  <button
                    key={lab.slug}
                    type="button"
                    onClick={() => navigateTo(`/labs/${lab.slug}`)}
                    className="flex w-full items-center gap-3 rounded-md px-2.5 py-2 text-left hover:bg-accent transition-colors cursor-pointer"
                  >
                    <BrandIcon
                      iconKey={lab.iconKey}
                      name={lab.name}
                      accentColor={lab.accentColor}
                      size="sm"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-foreground truncate">
                          {lab.name}
                        </span>
                        <span className="text-[11px] text-muted-foreground">
                          {lab.openness}
                        </span>
                      </div>
                      <p className="truncate text-xs text-muted-foreground">
                        {lab.tagline}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Categories */}
          {results.cats.length > 0 && (
            <div>
              <p className="px-2.5 py-1 text-[11px] font-medium text-muted-foreground">
                Categories
              </p>
              <div className="space-y-0.5">
                {results.cats.map((cat) => (
                  <button
                    key={cat.slug}
                    type="button"
                    onClick={() => navigateTo(`/categories/${cat.slug}`)}
                    className="flex w-full items-center justify-between rounded-md px-2.5 py-2 text-left text-sm text-secondary-foreground hover:bg-accent hover:text-foreground transition-colors cursor-pointer"
                  >
                    <span>{cat.name}</span>
                    <ArrowRight className="size-3.5 text-muted-foreground" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {!hasResults && (
            <div className="py-8 text-center text-sm text-muted-foreground">
              No AI tools matched &ldquo;{query}&rdquo;.
            </div>
          )}
        </div>

        {/* Footer Hints */}
        <div className="flex items-center justify-between border-t border-border bg-card px-4 py-2 text-[11px] text-muted-foreground">
          <span>Click any item to open</span>
          <span className="inline-flex items-center gap-2">
            <kbd className="rounded border border-border bg-background px-1.5 py-0.5 text-[10px]">
              ESC
            </kbd>
            <span>to close</span>
          </span>
        </div>
      </div>
    </div>
  );
}
