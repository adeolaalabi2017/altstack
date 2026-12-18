import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ChevronRight, Home } from "lucide-react";
import { ToolDirectory } from "@/components/tool-directory";
import { CATEGORIES, findCategoryByPath } from "@/data/categories";
import { getToolsForCategory } from "@/data/queries";
import { buildMetadata } from "@/lib/seo";

export function generateStaticParams() {
  const params: { slug: string[] }[] = [];
  for (const cat of CATEGORIES) {
    params.push({ slug: [cat.slug] });
    for (const sub of cat.subcategories) {
      params.push({ slug: [cat.slug, sub.slug] });
      params.push({ slug: [sub.slug] });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const resolved = findCategoryByPath(slug);
  if (!resolved) return { title: "Category Not Found" };
  const title =
    resolved.type === "parent" ? resolved.parent.name : resolved.sub.name;
  const description =
    resolved.type === "parent"
      ? resolved.parent.description
      : resolved.sub.description;
  const canonicalPath =
    resolved.type === "parent"
      ? `/categories/${resolved.parent.slug}/`
      : `/categories/${resolved.parent.slug}/${resolved.sub.slug}/`;
  return buildMetadata({
    title: `Open Source ${title}`,
    description,
    path: canonicalPath,
  });
}

export default async function CategoryDetailPage({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  const resolved = findCategoryByPath(slug);
  if (!resolved) notFound();

  const isParent = resolved.type === "parent";
  const activeSlug = isParent ? resolved.parent.slug : resolved.sub.slug;
  const title = isParent ? resolved.parent.name : resolved.sub.name;
  const description = isParent
    ? resolved.parent.description
    : resolved.sub.description;
  const tools = getToolsForCategory(activeSlug);

  return (
    <div className="oa-container pt-8 pb-12 space-y-8">
      {/* Hierarchical Breadcrumbs */}
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground"
      >
        <Link
          href="/"
          className="inline-flex items-center hover:text-foreground transition-colors"
        >
          <Home className="size-3.5" />
          <span className="sr-only">Home</span>
        </Link>
        <ChevronRight className="size-3.5" />
        <Link
          href="/categories"
          className="hover:text-foreground transition-colors"
        >
          Categories
        </Link>
        <ChevronRight className="size-3.5" />
        {isParent ? (
          <span className="text-foreground font-medium">
            {resolved.parent.name}
          </span>
        ) : (
          <>
            <Link
              href={`/categories/${resolved.parent.slug}`}
              className="hover:text-foreground transition-colors"
            >
              {resolved.parent.name}
            </Link>
            <ChevronRight className="size-3.5" />
            <span className="text-foreground font-medium">
              {resolved.sub.name}
            </span>
          </>
        )}
      </nav>

      <header className="space-y-3 max-w-2xl">
        <h1 className="text-3xl sm:text-4xl font-[550] tracking-tight text-foreground">
          Open Source {title}
        </h1>
        <p className="text-sm sm:text-base text-secondary-foreground leading-relaxed">
          {description}
        </p>

        {/* Subcategory Pills when viewing a Parent Category */}
        {isParent && (
          <div className="flex flex-wrap gap-2 pt-2">
            {resolved.parent.subcategories.map((sub) => (
              <Link
                key={sub.slug}
                href={`/categories/${resolved.parent.slug}/${sub.slug}`}
                className="rounded-md border border-border bg-card px-2.5 py-1 text-xs text-secondary-foreground hover:border-ring hover:bg-accent hover:text-foreground transition-colors"
              >
                {sub.name}
              </Link>
            ))}
          </div>
        )}
      </header>

      <ToolDirectory
        baseTools={tools}
        lockedCategory={activeSlug}
        hideFilterColumns={["category"]}
      />
    </div>
  );
}
