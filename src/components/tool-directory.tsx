"use client";

import React, { Suspense, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Check,
  ChevronsUpDown,
  GitCompareArrows,
  LayoutGrid,
  ListFilter,
  Plus,
  RotateCcw,
  Search,
  Star,
  Table2,
  X,
} from "lucide-react";
import { ToolCard } from "./tool-card";
import { BrandIcon } from "./brand-icon";
import { useAppContext } from "./theme-provider";
import { getProprietaryBySlug } from "@/data/alternatives";
import {
  SORT_OPTIONS,
  TOOLS_PER_PAGE,
  filterAndSortTools,
  formatNumber,
  getFilterFacets,
} from "@/data/queries";
import type { SortOption, Tool } from "@/data/types";

interface ToolDirectoryProps {
  baseTools?: Tool[];
  lockedAlternative?: string;
  lockedCategory?: string;
  lockedCollection?: string;
  lockedTag?: string;
  lockedLicense?: string;
  hideFilterColumns?: ("alternative" | "category" | "license")[];
  syncUrl?: boolean;
  perPage?: number;
}

function getWindowedPages(
  current: number,
  total: number
): (number | "ellipsis-left" | "ellipsis-right")[] {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  const pages: (number | "ellipsis-left" | "ellipsis-right")[] = [1];
  if (current > 3) pages.push("ellipsis-left");
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);
  for (let i = start; i <= end; i++) pages.push(i);
  if (current < total - 2) pages.push("ellipsis-right");
  pages.push(total);
  return pages;
}

function ToolDirectoryInner({
  baseTools,
  lockedAlternative,
  lockedCategory,
  lockedCollection,
  lockedTag,
  lockedLicense,
  hideFilterColumns = [],
  syncUrl = true,
  perPage = TOOLS_PER_PAGE,
}: ToolDirectoryProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { isInCompare, toggleCompare } = useAppContext();

  const [query, setQuery] = useState(() =>
    syncUrl ? searchParams.get("q") ?? "" : ""
  );
  const [selectedAlts, setSelectedAlts] = useState<string[]>(() => {
    if (!syncUrl) return [];
    const val = searchParams.get("alternative");
    return val ? val.split(",").filter(Boolean) : [];
  });
  const [selectedCats, setSelectedCats] = useState<string[]>(() => {
    if (!syncUrl) return [];
    const val = searchParams.get("category");
    return val ? val.split(",").filter(Boolean) : [];
  });
  const [selectedLicenses, setSelectedLicenses] = useState<string[]>(() => {
    if (!syncUrl) return [];
    const val = searchParams.get("license");
    return val ? val.split(",").filter(Boolean) : [];
  });
  const [onlySelfHosted, setOnlySelfHosted] = useState(() =>
    syncUrl ? searchParams.get("selfHosted") === "1" : false
  );
  const [onlyLocalFirst, setOnlyLocalFirst] = useState(() =>
    syncUrl ? searchParams.get("local") === "1" : false
  );
  const [onlyMcp, setOnlyMcp] = useState(() =>
    syncUrl ? searchParams.get("mcp") === "1" : false
  );
  const [viewMode, setViewMode] = useState<"grid" | "table">(() =>
    syncUrl && searchParams.get("view") === "table" ? "table" : "grid"
  );
  const [sort, setSort] = useState<SortOption>(() => {
    if (!syncUrl) return "default";
    return (searchParams.get("sort") as SortOption) || "default";
  });
  const [page, setPage] = useState<number>(() => {
    if (!syncUrl) return 1;
    const p = Number(searchParams.get("page") || "1");
    return Number.isFinite(p) && p >= 1 ? p : 1;
  });

  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [sortOpen, setSortOpen] = useState(false);
  const sortRef = useRef<HTMLDivElement>(null);
  const [altSearch, setAltSearch] = useState("");
  const [catSearch, setCatSearch] = useState("");
  const [licSearch, setLicSearch] = useState("");

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (sortRef.current && !sortRef.current.contains(e.target as Node)) {
        setSortOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSortOpen(false);
        setMobileFiltersOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onClickOutside);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  useEffect(() => {
    if (!syncUrl) return;
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    if (selectedAlts.length) params.set("alternative", selectedAlts.join(","));
    if (selectedCats.length) params.set("category", selectedCats.join(","));
    if (selectedLicenses.length)
      params.set("license", selectedLicenses.join(","));
    if (onlySelfHosted) params.set("selfHosted", "1");
    if (onlyLocalFirst) params.set("local", "1");
    if (onlyMcp) params.set("mcp", "1");
    if (viewMode === "table") params.set("view", "table");
    if (sort !== "default") params.set("sort", sort);
    if (page > 1) params.set("page", String(page));

    const qs = params.toString();
    const target = qs ? `${pathname}?${qs}` : pathname;
    router.replace(target, { scroll: false });
  }, [
    query,
    selectedAlts,
    selectedCats,
    selectedLicenses,
    onlySelfHosted,
    onlyLocalFirst,
    onlyMcp,
    viewMode,
    sort,
    page,
    pathname,
    router,
    syncUrl,
  ]);

  const facets = useMemo(() => getFilterFacets(baseTools), [baseTools]);

  const altNameBySlug = useMemo(
    () => new Map(facets.altFacets.map((f) => [f.slug, f.name])),
    [facets.altFacets]
  );
  const catNameBySlug = useMemo(
    () => new Map(facets.catFacets.map((f) => [f.slug, f.name])),
    [facets.catFacets]
  );

  const filteredTools = useMemo(() => {
    let result = filterAndSortTools(
      {
        q: query,
        alternatives: lockedAlternative
          ? [lockedAlternative]
          : selectedAlts,
        categories: lockedCategory ? [lockedCategory] : selectedCats,
        licenses: lockedLicense ? [lockedLicense] : selectedLicenses,
        collection: lockedCollection,
        tag: lockedTag,
        sort,
      },
      baseTools
    );
    if (onlySelfHosted) result = result.filter((t) => t.selfHosted);
    if (onlyLocalFirst) result = result.filter((t) => t.isLocalFirst);
    if (onlyMcp) result = result.filter((t) => t.tags.includes("mcp"));
    return result;
  }, [
    baseTools,
    query,
    lockedAlternative,
    selectedAlts,
    lockedCategory,
    selectedCats,
    lockedLicense,
    selectedLicenses,
    lockedCollection,
    lockedTag,
    sort,
    onlySelfHosted,
    onlyLocalFirst,
    onlyMcp,
  ]);

  const effectivePerPage = viewMode === "table" ? Math.max(perPage, 18) : perPage;
  const totalPages = Math.max(
    1,
    Math.ceil(filteredTools.length / effectivePerPage)
  );
  const safePage = Math.min(page, totalPages);
  const pagedTools = useMemo(() => {
    const start = (safePage - 1) * effectivePerPage;
    return filteredTools.slice(start, start + effectivePerPage);
  }, [filteredTools, safePage, effectivePerPage]);

  const activeFilterCount =
    selectedAlts.length +
    selectedCats.length +
    selectedLicenses.length +
    (onlySelfHosted ? 1 : 0) +
    (onlyLocalFirst ? 1 : 0) +
    (onlyMcp ? 1 : 0);

  const toggleItem = (
    slug: string,
    setter: React.Dispatch<React.SetStateAction<string[]>>
  ) => {
    setPage(1);
    setter((prev) =>
      prev.includes(slug) ? prev.filter((item) => item !== slug) : [...prev, slug]
    );
  };

  const resetAll = () => {
    setQuery("");
    setSelectedAlts([]);
    setSelectedCats([]);
    setSelectedLicenses([]);
    setOnlySelfHosted(false);
    setOnlyLocalFirst(false);
    setOnlyMcp(false);
    setAltSearch("");
    setCatSearch("");
    setLicSearch("");
    setSort("default");
    setPage(1);
  };

  const visibleColumns = (
    [
      !hideFilterColumns.includes("alternative") && !lockedAlternative
        ? "alternative"
        : null,
      !hideFilterColumns.includes("category") && !lockedCategory
        ? "category"
        : null,
      !hideFilterColumns.includes("license") && !lockedLicense
        ? "license"
        : null,
    ] as const
  ).filter(Boolean) as ("alternative" | "category" | "license")[];

  const windowedPages = useMemo(
    () => getWindowedPages(safePage, totalPages),
    [safePage, totalPages]
  );

  const activeSortLabel =
    sort === "default"
      ? "Sort: Popular"
      : `Sort: ${SORT_OPTIONS.find((opt) => opt.value === sort)?.label ?? "Popular"}`;

  const filteredAltFacets = facets.altFacets.filter((f) =>
    f.name.toLowerCase().includes(altSearch.toLowerCase())
  );
  const filteredCatFacets = facets.catFacets.filter((f) =>
    f.name.toLowerCase().includes(catSearch.toLowerCase())
  );
  const filteredLicFacets = facets.licFacets.filter((f) =>
    f.name.toLowerCase().includes(licSearch.toLowerCase())
  );

  const filterSidebarContent = (
    <div className="space-y-5">
      {/* Quick AI Stack Capabilities */}
      <div className="space-y-2">
        <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
          Capabilities
        </p>
        <div role="group" aria-label="Capabilities" className="space-y-1">
          {[
            {
              label: "Self-hosted",
              checked: onlySelfHosted,
              toggle: () => {
                setOnlySelfHosted((v) => !v);
                setPage(1);
              },
            },
            {
              label: "Local-first",
              checked: onlyLocalFirst,
              toggle: () => {
                setOnlyLocalFirst((v) => !v);
                setPage(1);
              },
            },
            {
              label: "MCP ready",
              checked: onlyMcp,
              toggle: () => {
                setOnlyMcp((v) => !v);
                setPage(1);
              },
            },
          ].map((item) => (
            <button
              key={item.label}
              type="button"
              role="checkbox"
              aria-checked={item.checked}
              onClick={item.toggle}
              className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-xs hover:bg-accent transition-colors cursor-pointer"
            >
              <span
                aria-hidden="true"
                className={`inline-flex size-3.5 shrink-0 items-center justify-center rounded-[4px] border ${
                  item.checked
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-background"
                }`}
              >
                {item.checked && <Check className="size-2.5 stroke-[3]" />}
              </span>
              <span className="text-secondary-foreground">{item.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Replaces (Proprietary Alternative) */}
      {visibleColumns.includes("alternative") && (
        <div className="space-y-2 border-t border-border/70 pt-4">
          <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
            Replaces
          </p>
          <div className="relative">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 size-3 text-muted-foreground" />
            <input
              type="text"
              value={altSearch}
              onChange={(e) => setAltSearch(e.target.value)}
              placeholder="Filter targets…"
              aria-label="Filter proprietary targets"
              className="w-full rounded-md border border-border bg-background pl-7 pr-7 py-1.5 text-xs text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
            />
            {altSearch && (
              <button
                type="button"
                onClick={() => setAltSearch("")}
                aria-label="Clear target filter"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded p-0.5 text-muted-foreground hover:text-foreground cursor-pointer"
              >
                <X className="size-3" />
              </button>
            )}
          </div>
          <div
            role="group"
            aria-label="Replaces proprietary target"
            className="max-h-44 overflow-y-auto pr-1 space-y-0.5"
          >
            {filteredAltFacets.length === 0 ? (
              <p className="px-2 py-2 text-xs text-muted-foreground">
                No matching targets
              </p>
            ) : (
              filteredAltFacets.map((facet) => {
                const checked = selectedAlts.includes(facet.slug);
                return (
                  <button
                    key={facet.slug}
                    type="button"
                    role="checkbox"
                    aria-checked={checked}
                    onClick={() => toggleItem(facet.slug, setSelectedAlts)}
                    className="flex w-full items-center gap-2 rounded-md px-2 py-1 text-left text-xs hover:bg-accent transition-colors cursor-pointer"
                  >
                    <span
                      aria-hidden="true"
                      className={`inline-flex size-3.5 shrink-0 items-center justify-center rounded-[4px] border ${
                        checked
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border bg-background"
                      }`}
                    >
                      {checked && <Check className="size-2.5 stroke-[3]" />}
                    </span>
                    <span className="truncate text-secondary-foreground flex-1">
                      {facet.name}
                    </span>
                    <span className="tabular-nums font-mono text-xs text-muted-foreground">
                      {facet.count}
                    </span>
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* Category */}
      {visibleColumns.includes("category") && (
        <div className="space-y-2 border-t border-border/70 pt-4">
          <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
            Category
          </p>
          <div className="relative">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 size-3 text-muted-foreground" />
            <input
              type="text"
              value={catSearch}
              onChange={(e) => setCatSearch(e.target.value)}
              placeholder="Filter categories…"
              aria-label="Filter categories"
              className="w-full rounded-md border border-border bg-background pl-7 pr-7 py-1.5 text-xs text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
            />
            {catSearch && (
              <button
                type="button"
                onClick={() => setCatSearch("")}
                aria-label="Clear category filter"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded p-0.5 text-muted-foreground hover:text-foreground cursor-pointer"
              >
                <X className="size-3" />
              </button>
            )}
          </div>
          <div
            role="group"
            aria-label="Category"
            className="max-h-44 overflow-y-auto pr-1 space-y-0.5"
          >
            {filteredCatFacets.length === 0 ? (
              <p className="px-2 py-2 text-xs text-muted-foreground">
                No matching categories
              </p>
            ) : (
              filteredCatFacets.map((facet) => {
                const checked = selectedCats.includes(facet.slug);
                return (
                  <button
                    key={facet.slug}
                    type="button"
                    role="checkbox"
                    aria-checked={checked}
                    onClick={() => toggleItem(facet.slug, setSelectedCats)}
                    className="flex w-full items-center gap-2 rounded-md px-2 py-1 text-left text-xs hover:bg-accent transition-colors cursor-pointer"
                  >
                    <span
                      aria-hidden="true"
                      className={`inline-flex size-3.5 shrink-0 items-center justify-center rounded-[4px] border ${
                        checked
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border bg-background"
                      }`}
                    >
                      {checked && <Check className="size-2.5 stroke-[3]" />}
                    </span>
                    <span className="truncate text-secondary-foreground flex-1">
                      {facet.name}
                    </span>
                    <span className="tabular-nums font-mono text-xs text-muted-foreground">
                      {facet.count}
                    </span>
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* License */}
      {visibleColumns.includes("license") && (
        <div className="space-y-2 border-t border-border/70 pt-4">
          <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
            License
          </p>
          <div className="relative">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 size-3 text-muted-foreground" />
            <input
              type="text"
              value={licSearch}
              onChange={(e) => setLicSearch(e.target.value)}
              placeholder="Filter licenses…"
              aria-label="Filter licenses"
              className="w-full rounded-md border border-border bg-background pl-7 pr-7 py-1.5 text-xs text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
            />
            {licSearch && (
              <button
                type="button"
                onClick={() => setLicSearch("")}
                aria-label="Clear license filter"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded p-0.5 text-muted-foreground hover:text-foreground cursor-pointer"
              >
                <X className="size-3" />
              </button>
            )}
          </div>
          <div
            role="group"
            aria-label="License"
            className="max-h-36 overflow-y-auto pr-1 space-y-0.5"
          >
            {filteredLicFacets.length === 0 ? (
              <p className="px-2 py-2 text-xs text-muted-foreground">
                No matching licenses
              </p>
            ) : (
              filteredLicFacets.map((facet) => {
                const checked = selectedLicenses.includes(facet.name);
                return (
                  <button
                    key={facet.slug}
                    type="button"
                    role="checkbox"
                    aria-checked={checked}
                    onClick={() => toggleItem(facet.name, setSelectedLicenses)}
                    className="flex w-full items-center gap-2 rounded-md px-2 py-1 text-left text-xs hover:bg-accent transition-colors cursor-pointer"
                  >
                    <span
                      aria-hidden="true"
                      className={`inline-flex size-3.5 shrink-0 items-center justify-center rounded-[4px] border ${
                        checked
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border bg-background"
                      }`}
                    >
                      {checked && <Check className="size-2.5 stroke-[3]" />}
                    </span>
                    <span className="truncate font-mono text-secondary-foreground flex-1">
                      {facet.name}
                    </span>
                    <span className="tabular-nums font-mono text-xs text-muted-foreground">
                      {facet.count}
                    </span>
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div className="grid grid-cols-1 gap-6 items-start lg:grid-cols-[248px_minmax(0,1fr)]">
      {/* Persistent Desktop Left Filter Rail */}
      <aside
        aria-label="Filter AI tools"
        className="hidden lg:block sticky top-[72px] rounded-xl border border-border bg-card p-4"
      >
        <div className="mb-4 flex items-center justify-between">
          <span className="text-xs font-semibold text-foreground">
            Filter Stack
          </span>
          {activeFilterCount > 0 && (
            <button
              type="button"
              onClick={resetAll}
              className="inline-flex items-center gap-1 text-xs text-primary hover:underline cursor-pointer"
            >
              <RotateCcw className="size-3" />
              <span>Clear ({activeFilterCount})</span>
            </button>
          )}
        </div>
        {filterSidebarContent}
      </aside>

      {/* Main Directory Column */}
      <div className="space-y-4 min-w-0">
        {/* Top Controls Toolbar */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative grow min-w-0">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
            <input
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              placeholder="Search AI tools, models, protocols, or licenses…"
              aria-label="Search AI tools"
              className="w-full rounded-xl border border-border bg-card pl-10 pr-24 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none transition-colors"
            />
            <div className="absolute right-2 inset-y-1.5 flex items-center gap-1">
              {query && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setPage(1);
                  }}
                  aria-label="Clear search"
                  className="inline-flex items-center justify-center size-7 rounded-md text-muted-foreground hover:text-foreground hover:bg-accent cursor-pointer"
                >
                  <X className="size-3.5" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setMobileFiltersOpen((o) => !o)}
                aria-expanded={mobileFiltersOpen}
                aria-label="Toggle filters"
                className="lg:hidden inline-flex h-full items-center gap-1.5 rounded-lg border border-border bg-background px-2.5 text-xs font-medium text-foreground cursor-pointer"
              >
                <ListFilter className="size-3.5" />
                <span>Filters</span>
                {activeFilterCount > 0 && (
                  <span className="rounded bg-primary px-1 text-[10px] font-semibold text-primary-foreground">
                    {activeFilterCount}
                  </span>
                )}
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {/* Sort Dropdown */}
            <div ref={sortRef} className="relative flex-1 sm:w-48">
              <button
                type="button"
                aria-haspopup="listbox"
                aria-expanded={sortOpen}
                aria-controls="directory-sort-listbox"
                aria-label={activeSortLabel}
                onClick={() => setSortOpen((o) => !o)}
                className="flex w-full items-center justify-between rounded-xl border border-border bg-card px-3.5 py-2.5 text-sm text-foreground hover:border-ring transition-colors cursor-pointer"
              >
                <span className="truncate">{activeSortLabel}</span>
                <ChevronsUpDown className="size-3.5 shrink-0 text-muted-foreground" />
              </button>

              {sortOpen && (
                <div
                  id="directory-sort-listbox"
                  role="listbox"
                  aria-label="Sort AI tools"
                  className="absolute right-0 top-full z-30 mt-1.5 w-full min-w-[200px] rounded-xl border border-border bg-popover p-1 shadow-xl"
                >
                  {SORT_OPTIONS.map((opt) => {
                    const selected = opt.value === sort;
                    const displayLabel =
                      opt.value === "default" ? "Popular (default)" : opt.label;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        role="option"
                        aria-selected={selected}
                        onClick={() => {
                          setSort(opt.value);
                          setPage(1);
                          setSortOpen(false);
                        }}
                        className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-xs transition-colors cursor-pointer ${
                          selected
                            ? "bg-accent font-medium text-foreground"
                            : "text-secondary-foreground hover:bg-accent hover:text-foreground"
                        }`}
                      >
                        <span>{displayLabel}</span>
                        {selected && <Check className="size-3 text-primary" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Grid / Table View Toggle */}
            <div
              role="group"
              aria-label="View layout"
              className="inline-flex rounded-xl border border-border bg-card p-1"
            >
              <button
                type="button"
                onClick={() => {
                  setViewMode("grid");
                  setPage(1);
                }}
                aria-pressed={viewMode === "grid"}
                aria-label="Grid view"
                title="Grid view"
                className={`inline-flex items-center justify-center rounded-lg px-2.5 py-1.5 text-xs transition-colors cursor-pointer ${
                  viewMode === "grid"
                    ? "bg-accent text-foreground font-medium"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <LayoutGrid className="size-3.5" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setViewMode("table");
                  setPage(1);
                }}
                aria-pressed={viewMode === "table"}
                aria-label="Table view"
                title="Table view"
                className={`inline-flex items-center justify-center rounded-lg px-2.5 py-1.5 text-xs transition-colors cursor-pointer ${
                  viewMode === "table"
                    ? "bg-accent text-foreground font-medium"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Table2 className="size-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Collapsible Filter Panel */}
        {mobileFiltersOpen && (
          <div className="lg:hidden rounded-xl border border-border bg-card p-4">
            {filterSidebarContent}
          </div>
        )}

        {/* Active Status & Human-Readable Filter Chips */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex flex-wrap items-center gap-2">
            <span
              aria-live="polite"
              className="font-mono text-muted-foreground tabular-nums"
            >
              {filteredTools.length}{" "}
              {filteredTools.length === 1 ? "tool" : "tools"}
            </span>

            {onlySelfHosted && (
              <button
                type="button"
                onClick={() => setOnlySelfHosted(false)}
                className="inline-flex items-center gap-1 rounded-md border border-primary/40 bg-primary/10 px-2 py-0.5 text-primary cursor-pointer"
              >
                <span>Self-hosted</span>
                <X className="size-3" />
              </button>
            )}
            {onlyLocalFirst && (
              <button
                type="button"
                onClick={() => setOnlyLocalFirst(false)}
                className="inline-flex items-center gap-1 rounded-md border border-primary/40 bg-primary/10 px-2 py-0.5 text-primary cursor-pointer"
              >
                <span>Local-first</span>
                <X className="size-3" />
              </button>
            )}
            {onlyMcp && (
              <button
                type="button"
                onClick={() => setOnlyMcp(false)}
                className="inline-flex items-center gap-1 rounded-md border border-primary/40 bg-primary/10 px-2 py-0.5 text-primary cursor-pointer"
              >
                <span>MCP ready</span>
                <X className="size-3" />
              </button>
            )}

            {selectedAlts.map((slug) => (
              <button
                key={`alt-${slug}`}
                type="button"
                onClick={() => toggleItem(slug, setSelectedAlts)}
                className="inline-flex items-center gap-1 rounded-md border border-border bg-card px-2 py-0.5 text-secondary-foreground hover:text-foreground cursor-pointer"
              >
                <span>Replaces: {altNameBySlug.get(slug) ?? slug}</span>
                <X className="size-3" />
              </button>
            ))}

            {selectedCats.map((slug) => (
              <button
                key={`cat-${slug}`}
                type="button"
                onClick={() => toggleItem(slug, setSelectedCats)}
                className="inline-flex items-center gap-1 rounded-md border border-border bg-card px-2 py-0.5 text-secondary-foreground hover:text-foreground cursor-pointer"
              >
                <span>Category: {catNameBySlug.get(slug) ?? slug}</span>
                <X className="size-3" />
              </button>
            ))}

            {selectedLicenses.map((name) => (
              <button
                key={`lic-${name}`}
                type="button"
                onClick={() => toggleItem(name, setSelectedLicenses)}
                className="inline-flex items-center gap-1 rounded-md border border-border bg-card px-2 py-0.5 text-secondary-foreground hover:text-foreground cursor-pointer"
              >
                <span>License: {name}</span>
                <X className="size-3" />
              </button>
            ))}

            {(activeFilterCount > 0 || query.trim() || sort !== "default") && (
              <button
                type="button"
                onClick={resetAll}
                className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground ml-1 cursor-pointer"
              >
                <RotateCcw className="size-3" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>

        {/* Results Grid or Table */}
        {pagedTools.length === 0 ? (
          <div className="rounded-xl border border-border bg-card py-16 px-6 text-center space-y-3">
            <p className="text-sm font-medium text-foreground">
              No matching open-source AI tools found
            </p>
            <p className="text-xs text-muted-foreground">
              No tools match the current combination of search and filters.
            </p>
            <button
              type="button"
              onClick={resetAll}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground hover:border-ring cursor-pointer"
            >
              <RotateCcw className="size-3.5" />
              <span>Reset all filters</span>
            </button>
          </div>
        ) : viewMode === "grid" ? (
          <div className="w-full grid grid-cols-1 place-content-start gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {pagedTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
            {/* Future AdSense / sponsor in-grid card slot */}
          </div>
        ) : (
          <div className="overflow-x-auto rounded-xl border border-border bg-card">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-border bg-muted/50 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                <tr>
                  <th className="py-3 pl-4 pr-3 font-medium">Tool</th>
                  <th className="px-3 py-3 font-medium">Replaces</th>
                  <th className="px-3 py-3 font-medium">License</th>
                  <th className="px-3 py-3 font-medium">Stack</th>
                  <th className="px-3 py-3 font-medium text-right">Stars</th>
                  <th className="px-3 py-3 font-medium text-right">30d</th>
                  <th className="py-3 pl-3 pr-4 font-medium text-right">
                    Compare
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/70">
                {pagedTools.map((tool) => {
                  const alt = tool.alternatives[0]
                    ? getProprietaryBySlug(tool.alternatives[0])
                    : undefined;
                  const pinned = isInCompare(tool.slug);
                  return (
                    <tr
                      key={tool.slug}
                      className="hover:bg-accent/50 transition-colors"
                    >
                      <td className="py-3 pl-4 pr-3">
                        <Link
                          href={`/${tool.slug}/`}
                          className="flex items-center gap-2.5 group"
                        >
                          <BrandIcon
                            iconKey={tool.iconKey}
                            name={tool.name}
                            accentColor={tool.accentColor}
                            size="sm"
                          />
                          <div className="min-w-0">
                            <div className="flex items-center gap-1 font-medium text-foreground group-hover:text-primary transition-colors">
                              <span>{tool.name}</span>
                              {tool.isVerified && (
                                <BadgeCheck className="size-3.5 fill-primary stroke-card shrink-0" />
                              )}
                            </div>
                            <p className="max-w-[260px] truncate text-xs text-muted-foreground">
                              {tool.tagline}
                            </p>
                          </div>
                        </Link>
                      </td>
                      <td className="px-3 py-3 whitespace-nowrap">
                        {alt ? (
                          <Link
                            href={`/alternatives/${alt.slug}/`}
                            className="inline-flex items-center gap-1.5 text-secondary-foreground hover:text-foreground"
                          >
                            <BrandIcon
                              iconKey={alt.iconKey}
                              name={alt.name}
                              accentColor={alt.accentColor}
                              size="xs"
                            />
                            <span>{alt.name}</span>
                          </Link>
                        ) : (
                          "—"
                        )}
                      </td>
                      <td className="px-3 py-3 whitespace-nowrap font-mono text-secondary-foreground">
                        {tool.license}
                      </td>
                      <td className="px-3 py-3 whitespace-nowrap">
                        <div className="flex items-center gap-1 font-mono text-[11px]">
                          {tool.isLocalFirst && (
                            <span className="rounded bg-muted px-1.5 py-0.5 text-secondary-foreground">
                              Local
                            </span>
                          )}
                          {tool.tags.includes("mcp") && (
                            <span className="rounded bg-primary/10 px-1.5 py-0.5 text-primary">
                              MCP
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="px-3 py-3 whitespace-nowrap text-right font-mono tabular-nums text-foreground">
                        <span className="inline-flex items-center gap-1">
                          <Star className="size-3 text-muted-foreground" />
                          {formatNumber(tool.stars)}
                        </span>
                      </td>
                      <td className="px-3 py-3 whitespace-nowrap text-right font-mono tabular-nums text-[var(--success-text)]">
                        {tool.isTrending ? `+${tool.starsGrowthPercent}%` : "—"}
                      </td>
                      <td className="py-3 pl-3 pr-4 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => toggleCompare(tool.slug)}
                          aria-pressed={pinned}
                          aria-label={
                            pinned
                              ? `Remove ${tool.name} from compare`
                              : `Add ${tool.name} to compare`
                          }
                          className={`inline-flex items-center gap-1 rounded-md border px-2 py-1 text-xs cursor-pointer ${
                            pinned
                              ? "border-primary bg-primary/15 text-primary"
                              : "border-border bg-background text-secondary-foreground hover:text-foreground"
                          }`}
                        >
                          {pinned ? (
                            <Check className="size-3" />
                          ) : (
                            <Plus className="size-3" />
                          )}
                          <GitCompareArrows className="size-3" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* Windowed Pagination */}
        {totalPages > 1 && (
          <nav
            aria-label="Pagination"
            className="flex items-center justify-between pt-4 text-xs"
          >
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-secondary-foreground hover:text-foreground disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
            >
              <ArrowLeft className="size-3.5" />
              <span>Prev</span>
            </button>

            <div className="flex items-center gap-1">
              <span className="text-muted-foreground mr-1 font-mono">Page</span>
              {windowedPages.map((item) =>
                typeof item === "string" ? (
                  <span
                    key={item}
                    className="px-1.5 font-mono text-muted-foreground"
                  >
                    …
                  </span>
                ) : (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setPage(item)}
                    aria-current={safePage === item ? "page" : undefined}
                    className={`inline-flex size-7 items-center justify-center rounded-md font-mono tabular-nums transition-colors cursor-pointer ${
                      safePage === item
                        ? "bg-primary text-primary-foreground font-semibold"
                        : "text-muted-foreground hover:bg-card hover:text-foreground"
                    }`}
                  >
                    {item}
                  </button>
                )
              )}
            </div>

            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-secondary-foreground hover:text-foreground disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
            >
              <span>Next</span>
              <ArrowRight className="size-3.5" />
            </button>
          </nav>
        )}
      </div>
    </div>
  );
}

export function ToolDirectory(props: ToolDirectoryProps) {
  return (
    <Suspense
      fallback={
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div
              key={idx}
              className="h-[232px] rounded-xl border border-border bg-card animate-pulse"
            />
          ))}
        </div>
      }
    >
      <ToolDirectoryInner {...props} />
    </Suspense>
  );
}
