import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ChevronRight, CornerDownRight, Home } from "lucide-react";
import { CategoryCard } from "@/components/category-card";
import { CATEGORIES } from "@/data/categories";
import { getToolsForCategory } from "@/data/queries";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Open Source AI Software Categories",
  description:
    "Browse open-source AI tools organized by category: coding agents, local LLM inference, RAG engines, vector databases, and LLM observability.",
  path: "/categories/",
});

export default function CategoriesIndexPage() {
  const trendingCats = CATEGORIES.filter((c) => c.isTrending).slice(0, 6);

  return (
    <div className="oa-container pt-8 pb-12 space-y-12">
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
        <span className="text-foreground font-medium">Categories</span>
      </nav>

      <header className="space-y-3 max-w-2xl">
        <h1 className="text-3xl sm:text-4xl font-[550] tracking-tight text-foreground">
          Open Source Software Categories
        </h1>
        <p className="text-sm sm:text-base text-secondary-foreground leading-relaxed">
          Browse top AI stack categories and specialized subcategories to find
          your best open-source options.
        </p>
      </header>

      {/* 3-Column Hierarchical Directory matching openalternative.co */}
      <section className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {CATEGORIES.map((cat) => (
          <div key={cat.slug} className="space-y-3">
            <h2 className="text-base font-[550] tracking-tight text-foreground">
              <Link
                href={`/categories/${cat.slug}`}
                className="hover:text-primary transition-colors"
              >
                {cat.name}
              </Link>
            </h2>

            <ul className="space-y-2 text-sm text-secondary-foreground">
              {cat.subcategories.map((sub) => (
                <li key={sub.slug}>
                  <Link
                    href={`/categories/${cat.slug}/${sub.slug}`}
                    className="group inline-flex items-center gap-2 hover:text-foreground transition-colors"
                  >
                    <CornerDownRight className="size-3.5 text-muted-foreground group-hover:text-foreground shrink-0" />
                    <span>{sub.name}</span>
                    {sub.isTrending && (
                      <span
                        className="text-[10px] text-[var(--success-text)]"
                        aria-label="Trending category"
                      >
                        ▲
                      </span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      {/* Trending Categories 3x2 Grid */}
      <section className="space-y-6 border-t border-border pt-10">
        <div className="flex items-center gap-4">
          <h2 className="text-xl font-[550] tracking-tight text-foreground shrink-0">
            Trending categories
          </h2>
          <hr className="flex-1 border-border" />
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {trendingCats.map((cat) => (
            <CategoryCard
              key={cat.slug}
              category={cat}
              toolCount={getToolsForCategory(cat.slug).length}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
