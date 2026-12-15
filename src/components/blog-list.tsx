"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { BrandIcon } from "./brand-icon";
import { BLOG_CATEGORIES, type BlogPost } from "@/data/blog";
import { getToolBySlug } from "@/data/tools";

export function BlogList({ posts }: { posts: BlogPost[] }) {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const filtered = useMemo(() => {
    if (activeCategory === "All") return posts;
    return posts.filter((p) => p.category === activeCategory);
  }, [posts, activeCategory]);

  return (
    <div className="space-y-8">
      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center gap-2">
        {BLOG_CATEGORIES.map((cat) => {
          const active = activeCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                active
                  ? "border-ring bg-accent text-foreground"
                  : "border-border bg-card text-secondary-foreground hover:border-ring hover:text-foreground"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Blog Cards Grid */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((post) => {
          const relatedTools = post.relatedToolSlugs
            .map((slug) => getToolBySlug(slug))
            .filter((v): v is NonNullable<typeof v> => Boolean(v));

          return (
            <article
              key={post.slug}
              className="oa-card group cursor-pointer justify-between min-h-[248px]"
            >
              <div className="space-y-3 w-full">
                <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
                  <span className="rounded-sm bg-border/50 px-2 py-0.5 text-[11px] font-medium text-secondary-foreground">
                    {post.category}
                  </span>
                  <span className="inline-flex items-center gap-1 tabular-nums">
                    <Clock className="size-3" />
                    {post.readingTime}
                  </span>
                </div>

                <h2 className="text-lg font-[550] tracking-tight text-foreground leading-snug">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="focus:outline-none"
                  >
                    <span
                      className="absolute inset-0 z-10"
                      aria-hidden="true"
                    />
                    {post.title}
                  </Link>
                </h2>

                <p className="line-clamp-3 text-sm text-secondary-foreground leading-relaxed">
                  {post.excerpt}
                </p>
              </div>

              <div className="mt-auto flex items-center justify-between w-full pt-3 border-t border-border/60 text-xs text-muted-foreground">
                <div className="flex items-center -space-x-1">
                  {relatedTools.slice(0, 4).map((tool) => (
                    <BrandIcon
                      key={tool.slug}
                      iconKey={tool.iconKey}
                      name={tool.name}
                      accentColor={tool.accentColor}
                      size="sm"
                      className="ring-2 ring-card"
                    />
                  ))}
                </div>

                <span className="inline-flex items-center gap-1 text-foreground group-hover:text-primary transition-colors">
                  <span>Read</span>
                  <ArrowRight className="size-3.5" />
                </span>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
