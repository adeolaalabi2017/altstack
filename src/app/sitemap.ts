import type { MetadataRoute } from "next";
import { TOOLS } from "@/data/tools";
import { PROPRIETARY_TOOLS } from "@/data/alternatives";
import { CATEGORIES } from "@/data/categories";
import { COLLECTIONS } from "@/data/collections";
import { LICENSES } from "@/data/licenses";
import { BLOG_POSTS } from "@/data/blog";
import { AI_LABS } from "@/data/labs";
import { getAllTags } from "@/data/queries";
import { absoluteUrl } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const entries: MetadataRoute.Sitemap = [];
  const seen = new Set<string>();

  const push = (
    path: string,
    priority: number,
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] = "weekly"
  ) => {
    const url = absoluteUrl(path);
    if (seen.has(url)) return;
    seen.add(url);
    entries.push({
      url,
      lastModified: now,
      changeFrequency,
      priority,
    });
  };

  // Core static pages
  push("/", 1.0, "daily");
  push("/stack-builder/", 0.9, "weekly");
  push("/compare/", 0.9, "weekly");
  push("/alternatives/", 0.9, "weekly");
  push("/categories/", 0.9, "weekly");
  push("/collections/", 0.8, "weekly");
  push("/licenses/", 0.7, "monthly");
  push("/tags/", 0.7, "weekly");
  push("/blog/", 0.8, "weekly");
  push("/labs/", 0.85, "weekly");
  push("/about/", 0.5, "monthly");

  for (const lab of AI_LABS) {
    push(`/labs/${lab.slug}/`, 0.75, "weekly");
  }

  // 54 Tool detail pages
  for (const tool of TOOLS) {
    push(`/${tool.slug}/`, 0.85, "weekly");
  }

  // 18 Proprietary alternative pages
  for (const alt of PROPRIETARY_TOOLS) {
    push(`/alternatives/${alt.slug}/`, 0.9, "weekly");
  }

  // Category & subcategory pages (matching generateStaticParams)
  for (const cat of CATEGORIES) {
    push(`/categories/${cat.slug}/`, 0.8, "weekly");
    for (const sub of cat.subcategories) {
      push(`/categories/${cat.slug}/${sub.slug}/`, 0.75, "weekly");
      push(`/categories/${sub.slug}/`, 0.75, "weekly");
    }
  }

  // Collections
  for (const col of COLLECTIONS) {
    push(`/collections/${col.slug}/`, 0.8, "weekly");
  }

  // Licenses
  for (const lic of LICENSES) {
    push(`/licenses/${lic.slug}/`, 0.7, "monthly");
  }

  // Tags
  for (const tag of getAllTags()) {
    push(`/tags/${tag.slug}/`, 0.65, "weekly");
  }

  // Blog posts
  for (const post of BLOG_POSTS) {
    push(`/blog/${post.slug}/`, 0.8, "monthly");
  }

  return entries;
}
