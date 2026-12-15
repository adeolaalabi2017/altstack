import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ChevronRight, Home, Scale } from "lucide-react";
import { LICENSES } from "@/data/licenses";
import { getToolsForLicense } from "@/data/queries";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Open Source AI Licenses",
  description:
    "Compare MIT, Apache-2.0, AGPL-3.0, BSD-3-Clause, MPL-2.0, GPL-3.0, and Elastic-2.0 across open-source AI tools.",
  path: "/licenses/",
});

export default function LicensesIndexPage() {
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
        <span className="text-foreground font-medium">Licenses</span>
      </nav>

      <header className="space-y-3 max-w-2xl">
        <h1 className="text-3xl sm:text-4xl font-[550] tracking-tight text-foreground">
          Open Source Licenses
        </h1>
        <p className="text-sm sm:text-base text-secondary-foreground leading-relaxed">
          Filter open-source AI infrastructure and tools by permissive or
          copyleft license terms.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {LICENSES.map((lic) => {
          const count = getToolsForLicense(lic.slug).length;
          return (
            <div
              key={lic.slug}
              className="oa-card group cursor-pointer justify-between min-h-[168px]"
            >
              <div className="space-y-2 w-full">
                <div className="flex items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-2">
                    <Scale className="size-4 text-primary" />
                    <h2 className="text-lg font-[550] tracking-tight text-foreground">
                      <Link
                        href={`/licenses/${lic.slug}/`}
                        className="focus:outline-none"
                      >
                        <span
                          className="absolute inset-0 z-10"
                          aria-hidden="true"
                        />
                        {lic.name}
                      </Link>
                    </h2>
                  </div>
                  <span className="text-xs tabular-nums text-muted-foreground">
                    {count} {count === 1 ? "tool" : "tools"}
                  </span>
                </div>
                <p className="text-xs font-medium text-muted-foreground">
                  {lic.fullName}
                </p>
                <p className="text-sm text-secondary-foreground leading-relaxed line-clamp-3">
                  {lic.summary}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
