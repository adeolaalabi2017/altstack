import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Check, ChevronRight, Home, Info } from "lucide-react";
import { ToolDirectory } from "@/components/tool-directory";
import { LICENSES, getLicenseBySlug } from "@/data/licenses";
import { getToolsForLicense } from "@/data/queries";
import { buildMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return LICENSES.map((lic) => ({ slug: lic.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const lic = getLicenseBySlug(slug);
  if (!lic) return { title: "License Not Found" };
  return buildMetadata({
    title: `${lic.name} Licensed Open Source AI Tools`,
    description: lic.summary,
    path: `/licenses/${lic.slug}/`,
  });
}

export default async function LicenseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const lic = getLicenseBySlug(slug);
  if (!lic) notFound();

  const tools = getToolsForLicense(lic.slug);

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
        <Link
          href="/licenses"
          className="hover:text-foreground transition-colors"
        >
          Licenses
        </Link>
        <ChevronRight className="size-3.5" />
        <span className="text-foreground font-medium">{lic.name}</span>
      </nav>

      <header className="space-y-4 max-w-3xl">
        <h1 className="text-3xl sm:text-4xl font-[550] tracking-tight text-foreground">
          {lic.name} Licensed AI Tools
        </h1>
        <p className="text-sm sm:text-base text-secondary-foreground leading-relaxed">
          {lic.summary}
        </p>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 rounded-lg border border-border bg-card p-4 text-xs">
          <div className="space-y-2">
            <h2 className="font-medium text-foreground">Permissions</h2>
            <ul className="space-y-1 text-secondary-foreground">
              {lic.permissions.map((perm) => (
                <li key={perm} className="inline-flex items-center gap-1.5 mr-3">
                  <Check className="size-3.5 text-[var(--success-text)]" />
                  <span>{perm}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-2">
            <h2 className="font-medium text-foreground">Conditions</h2>
            <ul className="space-y-1 text-secondary-foreground">
              {lic.conditions.map((cond) => (
                <li key={cond} className="inline-flex items-center gap-1.5 mr-3">
                  <Info className="size-3.5 text-primary" />
                  <span>{cond}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </header>

      <ToolDirectory
        baseTools={tools}
        lockedLicense={lic.name}
        hideFilterColumns={["license"]}
      />
    </div>
  );
}
