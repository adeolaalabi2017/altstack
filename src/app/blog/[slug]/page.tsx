import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowUpRight,
  ChevronRight,
  Clock,
  GitCompareArrows,
  Home,
  Info,
  Layers,
} from "lucide-react";
import { CopyLinkBar } from "@/components/copy-link-bar";
import { ToolCard } from "@/components/tool-card";
import { BLOG_POSTS, getBlogPostBySlug } from "@/data/blog";
import { getToolBySlug } from "@/data/tools";
import {
  JsonLd,
  SITE_NAME,
  absoluteUrl,
  buildMetadata,
} from "@/lib/seo";

const TOKEN_RE = /(\[[^\]]+\]\([^)]+\)|`[^`]+`|\*\*[^*]+\*\*)/g;

function renderRichText(text: string): React.ReactNode {
  const parts = text.split(TOKEN_RE);
  return parts.map((part, i) => {
    if (!part) return null;

    if (part.startsWith("[") && part.endsWith(")")) {
      const match = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
      if (match) {
        const [, label, href] = match;
        return (
          <Link
            key={i}
            href={href}
            className="font-medium text-foreground underline decoration-primary/60 underline-offset-4 hover:text-primary hover:decoration-primary transition-colors"
          >
            {label}
          </Link>
        );
      }
    }

    if (part.startsWith("`") && part.endsWith("`") && part.length >= 2) {
      return (
        <code
          key={i}
          className="rounded border border-border/70 bg-muted/70 px-1.5 py-0.5 font-mono text-[0.86em] text-foreground"
        >
          {part.slice(1, -1)}
        </code>
      );
    }

    if (part.startsWith("**") && part.endsWith("**") && part.length >= 4) {
      return (
        <strong key={i} className="font-semibold text-foreground">
          {part.slice(2, -2)}
        </strong>
      );
    }

    return <React.Fragment key={i}>{part}</React.Fragment>;
  });
}

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return { title: "Article Not Found" };
  const isoDate = new Date(post.publishedAt).toISOString();
  return buildMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}/`,
    type: "article",
    publishedTime: isoDate,
  });
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const relatedTools = post.relatedToolSlugs
    .map((s) => getToolBySlug(s))
    .filter((v): v is NonNullable<typeof v> => Boolean(v));

  const articleUrl = absoluteUrl(`/blog/${post.slug}/`);
  const publishedIso = new Date(post.publishedAt).toISOString();

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: publishedIso,
    dateModified: publishedIso,
    articleSection: post.category,
    author: {
      "@type": "Organization",
      name: post.author,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: absoluteUrl("/"),
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": articleUrl,
    },
  };

  return (
    <div className="oa-container pt-8 pb-12 space-y-12">
      <JsonLd data={articleJsonLd} />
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
        <Link href="/blog" className="hover:text-foreground transition-colors">
          Blog
        </Link>
        <ChevronRight className="size-3.5" />
        <span className="text-foreground font-medium truncate max-w-xs sm:max-w-md">
          {post.title}
        </span>
      </nav>

      <article className="max-w-3xl space-y-8">
        <header className="space-y-4">
          <div className="flex flex-wrap items-center gap-2.5 text-xs text-muted-foreground">
            <span className="rounded-sm bg-border/50 px-2 py-0.5 font-medium text-secondary-foreground">
              {post.category}
            </span>
            <span>·</span>
            <span>{post.publishedAt}</span>
            <span>·</span>
            <span>{post.author}</span>
            <span>·</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="size-3" />
              {post.readingTime}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-[550] tracking-tight text-foreground leading-[1.15]">
            {post.title}
          </h1>

          <p className="text-base sm:text-lg text-secondary-foreground leading-relaxed">
            {post.excerpt}
          </p>

          <div className="pt-1">
            <CopyLinkBar title={post.title} slug={`blog/${post.slug}`} />
          </div>
        </header>

        {/* Short version (TL;DR) */}
        <aside className="rounded-xl border border-border bg-card p-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-primary">
              Short Version
            </span>
          </div>
          <p className="text-sm sm:text-[15px] leading-relaxed text-secondary-foreground">
            {renderRichText(post.tldr)}
          </p>
          {(post.compareUrl || post.stackBuilderUrl) && (
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              {post.compareUrl && (
                <Link
                  href={post.compareUrl}
                  className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground hover:border-ring transition-colors"
                >
                  <GitCompareArrows className="size-3.5 text-primary" />
                  <span>Compare side by side</span>
                </Link>
              )}
              {post.stackBuilderUrl && (
                <Link
                  href={post.stackBuilderUrl}
                  className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground hover:border-ring transition-colors"
                >
                  <Layers className="size-3.5 text-primary" />
                  <span>Open stack in Stack Builder</span>
                </Link>
              )}
            </div>
          )}
        </aside>

        {/* Table of Contents */}
        <nav
          aria-label="Article sections"
          className="border-y border-border/70 py-4 space-y-2"
        >
          <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
            Contents
          </p>
          <ol className="grid grid-cols-1 gap-1.5 sm:grid-cols-2 text-sm">
            {post.sections.map((sec, idx) => (
              <li key={sec.id}>
                <a
                  href={`#${sec.id}`}
                  className="inline-flex items-baseline gap-2 text-secondary-foreground hover:text-primary transition-colors"
                >
                  <span className="font-mono text-xs text-muted-foreground tabular-nums">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span>{sec.heading}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>

        {/* Sections */}
        <div className="space-y-10">
          {post.sections.map((sec) => (
            <section key={sec.id} className="space-y-4">
              <h2
                id={sec.id}
                className="scroll-mt-24 text-xl sm:text-2xl font-[550] tracking-tight text-foreground"
              >
                {sec.heading}
              </h2>

              {sec.image && (
                <img
                  src={sec.image.src}
                  alt={sec.image.alt}
                  width={sec.image.width ?? 1200}
                  height={sec.image.height ?? 675}
                  loading="lazy"
                  className="w-full h-auto rounded-lg border border-border bg-card"
                />
              )}

              {sec.paragraphs?.map((p, idx) => (
                <p
                  key={idx}
                  className="text-[15px] sm:text-base leading-[1.75] text-secondary-foreground"
                >
                  {renderRichText(p)}
                </p>
              ))}

              {sec.bullets && sec.bullets.length > 0 && (
                <ul className="list-disc pl-5 space-y-2.5 text-[15px] sm:text-base leading-[1.7] text-secondary-foreground">
                  {sec.bullets.map((b, idx) => (
                    <li key={idx}>{renderRichText(b)}</li>
                  ))}
                </ul>
              )}

              {sec.table && (
                <div className="overflow-x-auto rounded-lg border border-border bg-card">
                  <table className="w-full border-collapse text-left text-xs sm:text-sm">
                    <thead>
                      <tr className="border-b border-border bg-background/60">
                        {sec.table.headers.map((header) => (
                          <th
                            key={header}
                            className="px-3.5 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-muted-foreground whitespace-nowrap"
                          >
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/70">
                      {sec.table.rows.map((row, rIdx) => (
                        <tr key={rIdx} className="align-top">
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`px-3.5 py-3 leading-relaxed ${
                                cIdx === 0
                                  ? "font-medium text-foreground"
                                  : "text-secondary-foreground"
                              }`}
                            >
                              {renderRichText(cell)}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {sec.code && (
                <div className="overflow-hidden rounded-lg border border-border bg-card">
                  <div className="flex items-center justify-between border-b border-border bg-background/60 px-3.5 py-2 text-xs">
                    <span className="font-mono text-secondary-foreground">
                      {sec.code.label}
                    </span>
                    <span className="font-mono text-[11px] uppercase text-muted-foreground">
                      {sec.code.lang}
                    </span>
                  </div>
                  <pre className="overflow-x-auto p-4 font-mono text-xs sm:text-[13px] leading-relaxed text-foreground">
                    <code>{sec.code.content}</code>
                  </pre>
                </div>
              )}

              {sec.callout && (
                <div
                  className={`rounded-r-lg border border-border border-l-4 bg-card px-4 py-3.5 space-y-1.5 ${
                    sec.callout.tone === "warning"
                      ? "border-l-amber-500"
                      : "border-l-primary"
                  }`}
                >
                  <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
                    {sec.callout.tone === "warning" ? (
                      <AlertTriangle className="size-3.5 text-amber-500 shrink-0" />
                    ) : (
                      <Info className="size-3.5 text-primary shrink-0" />
                    )}
                    <span>{sec.callout.title}</span>
                  </div>
                  <p className="text-sm leading-relaxed text-secondary-foreground">
                    {renderRichText(sec.callout.body)}
                  </p>
                </div>
              )}
            </section>
          ))}
        </div>

        <div className="pt-4 border-t border-border/70 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="size-3.5" />
            <span>Back to all articles</span>
          </Link>
          {post.stackBuilderUrl && (
            <Link
              href={post.stackBuilderUrl}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:underline"
            >
              <span>Assemble this stack in Stack Builder</span>
              <ArrowUpRight className="size-3.5" />
            </Link>
          )}
        </div>
      </article>

      {relatedTools.length > 0 && (
        <section className="space-y-5 border-t border-border pt-10">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-xl font-[550] tracking-tight text-foreground">
              Tools covered in this guide
            </h2>
            {post.compareUrl && (
              <Link
                href={post.compareUrl}
                className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
              >
                <span>Compare core tools</span>
                <ArrowUpRight className="size-3.5" />
              </Link>
            )}
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {relatedTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
