import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ChevronRight, Home } from "lucide-react";
import { BlogList } from "@/components/blog-list";
import { BLOG_POSTS } from "@/data/blog";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Blog — Open Source AI Stacks & Guides",
  description:
    "Guides, architecture comparisons, and tutorials on replacing proprietary AI tools with open-source software.",
  path: "/blog/",
});

export default function BlogIndexPage() {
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
        <span className="text-foreground font-medium">Blog</span>
      </nav>

      <header className="space-y-3 max-w-2xl">
        <h1 className="text-3xl sm:text-4xl font-[550] tracking-tight text-foreground">
          AltStack Blog
        </h1>
        <p className="text-sm sm:text-base text-secondary-foreground leading-relaxed">
          Guides, architecture comparisons, and practical blueprints for
          replacing proprietary AI platforms with open-source software.
        </p>
      </header>

      <BlogList posts={BLOG_POSTS} />
    </div>
  );
}
