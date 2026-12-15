"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  ChevronDown,
  ChevronUp,
  GitCompareArrows,
  X,
} from "lucide-react";
import { useAppContext } from "./theme-provider";
import { BrandIcon } from "./brand-icon";
import { getToolBySlug } from "@/data/tools";

function isDirectoryRoute(pathname: string): boolean {
  if (pathname === "/") return true;
  return (
    pathname.startsWith("/categories") ||
    pathname.startsWith("/collections") ||
    pathname.startsWith("/licenses") ||
    pathname.startsWith("/tags")
  );
}

export function CompareTray() {
  const pathname = usePathname();
  const {
    compareSlugs,
    toggleCompare,
    clearCompare,
    toast,
    dismissToast,
  } = useAppContext();

  const [collapsed, setCollapsed] = useState(false);

  // Auto-collapse into a compact bottom-right pill on non-directory pages (e.g. Stack Builder, Tool Detail)
  useEffect(() => {
    setCollapsed(!isDirectoryRoute(pathname));
  }, [pathname]);

  const hideTray = compareSlugs.length === 0 || pathname.startsWith("/compare");
  const tools = compareSlugs
    .map((slug) => getToolBySlug(slug))
    .filter((v): v is NonNullable<typeof v> => Boolean(v));

  if (hideTray && !toast) {
    return null;
  }

  return (
    <>
      {/* Polite Live Toast for Compare Cap / Undo Feedback */}
      <div
        aria-live="polite"
        aria-atomic="true"
        className="fixed bottom-20 right-4 z-50 pointer-events-none max-w-sm"
      >
        {toast && (
          <div className="pointer-events-auto flex items-center gap-3 rounded-xl border border-primary/40 bg-popover px-3.5 py-2.5 text-xs text-foreground shadow-xl">
            <span className="leading-snug">{toast.message}</span>
            {toast.onUndo && toast.undoLabel && (
              <button
                type="button"
                onClick={toast.onUndo}
                className="font-semibold text-primary hover:underline shrink-0 cursor-pointer"
              >
                {toast.undoLabel}
              </button>
            )}
            <button
              type="button"
              onClick={dismissToast}
              aria-label="Dismiss notification"
              className="rounded p-0.5 text-muted-foreground hover:text-foreground cursor-pointer shrink-0"
            >
              <X className="size-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* Collapsible Floating Compare Tray */}
      {!hideTray && tools.length > 0 && (
        <div
          className={`fixed bottom-4 z-40 pointer-events-none ${
            collapsed ? "right-4" : "inset-x-0 px-4"
          }`}
        >
          {collapsed ? (
            <div className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-primary/40 bg-popover/95 backdrop-blur-md pl-3 pr-1.5 py-1.5 shadow-xl">
              <button
                type="button"
                onClick={() => setCollapsed(false)}
                aria-expanded={false}
                aria-label={`Expand compare tray (${tools.length} tools pinned)`}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-foreground hover:text-primary cursor-pointer"
              >
                <GitCompareArrows className="size-3.5 text-primary" />
                <span>Compare ({tools.length}/4)</span>
                <ChevronUp className="size-3.5 text-muted-foreground" />
              </button>
              <Link
                href={`/compare/?tools=${encodeURIComponent(
                  tools.map((t) => t.slug).join(",")
                )}`}
                className="inline-flex items-center gap-1 rounded-full bg-primary px-2.5 py-1 text-xs font-semibold text-primary-foreground hover:opacity-90"
              >
                <span>Open</span>
                <ArrowRight className="size-3" />
              </Link>
            </div>
          ) : (
            <div className="mx-auto max-w-2xl pointer-events-auto rounded-xl border border-primary/40 bg-popover/95 backdrop-blur-md px-4 py-3 shadow-2xl flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-primary mr-1">
                  <GitCompareArrows className="size-3.5" />
                  <span>Compare ({tools.length}/4)</span>
                </span>
                {tools.map((tool) => (
                  <div
                    key={tool.slug}
                    className="inline-flex items-center gap-1.5 rounded-md border border-border bg-card pl-1.5 pr-1 py-1 text-xs text-foreground"
                  >
                    <BrandIcon
                      iconKey={tool.iconKey}
                      name={tool.name}
                      accentColor={tool.accentColor}
                      size="xs"
                    />
                    <span className="max-w-[96px] truncate font-medium">
                      {tool.name}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleCompare(tool.slug)}
                      aria-label={`Remove ${tool.name} from compare`}
                      className="rounded p-0.5 text-muted-foreground hover:text-foreground hover:bg-accent cursor-pointer"
                    >
                      <X className="size-3" />
                    </button>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-2 ml-auto">
                <button
                  type="button"
                  onClick={() => setCollapsed(true)}
                  aria-expanded={true}
                  aria-label="Minimize compare tray"
                  className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs text-muted-foreground hover:text-foreground hover:bg-accent cursor-pointer"
                >
                  <ChevronDown className="size-3.5" />
                  <span className="hidden sm:inline">Minimize</span>
                </button>
                <button
                  type="button"
                  onClick={clearCompare}
                  className="text-xs text-muted-foreground hover:text-foreground px-2 py-1 cursor-pointer"
                >
                  Clear
                </button>
                <Link
                  href={`/compare/?tools=${encodeURIComponent(
                    tools.map((t) => t.slug).join(",")
                  )}`}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground hover:opacity-90 transition-opacity"
                >
                  <span>Compare {tools.length}</span>
                  <ArrowRight className="size-3.5" />
                </Link>
              </div>
            </div>
          )}
        </div>
      )}
    </>
  );
}
