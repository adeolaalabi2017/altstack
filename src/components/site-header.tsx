"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  ChevronDown,
  Coffee,
  GitCompareArrows,
  Layers,
  Menu,
  Monitor,
  Moon,
  Search,
  Sun,
  X,
} from "lucide-react";
import { AnimatedAltStackLogo } from "./animated-logo";
import { useAppContext } from "./theme-provider";
import { COLLECTIONS } from "@/data/collections";

export function SiteHeader() {
  const pathname = usePathname();
  const { theme, setTheme, setSearchOpen, compareSlugs } = useAppContext();

  const [openMenu, setOpenMenu] = useState<
    "collections" | "resources" | "theme" | null
  >(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onClickOutside);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const navLinkClass = (active: boolean) =>
    `text-sm transition-colors whitespace-nowrap ${
      active
        ? "text-foreground font-medium"
        : "text-muted-foreground hover:text-foreground"
    }`;

  return (
    <header
      ref={navRef}
      className={`fixed top-0 inset-x-0 z-50 h-[56px] bg-background/90 backdrop-blur-md border-b transition-colors ${
        scrolled ? "border-border" : "border-border/50"
      }`}
    >
      <div className="oa-container h-full flex items-center gap-4 md:gap-6 text-sm">
        {/* Brand Logo */}
        <Link
          href="/"
          className="group/logo inline-flex items-center gap-2 shrink-0 text-foreground"
        >
          <AnimatedAltStackLogo className="size-6" />
          <span className="font-display font-semibold text-base tracking-tight">
            AltStack
          </span>
        </Link>

        {/* Primary Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex flex-1 items-center gap-x-5"
        >
          <Link
            href="/alternatives/"
            className={navLinkClass(pathname.startsWith("/alternatives"))}
          >
            Alternatives
          </Link>

          <Link
            href="/categories/"
            className={navLinkClass(pathname.startsWith("/categories"))}
          >
            Categories
          </Link>

          <Link
            href="/stack-builder/"
            className={`inline-flex items-center gap-1.5 ${navLinkClass(
              pathname.startsWith("/stack-builder")
            )}`}
          >
            <Layers className="size-3.5 text-primary" />
            <span>Stack Builder</span>
          </Link>

          <Link
            href="/compare/"
            className={`inline-flex items-center gap-1.5 ${navLinkClass(
              pathname.startsWith("/compare")
            )}`}
          >
            <GitCompareArrows className="size-3.5 text-muted-foreground" />
            <span>Compare</span>
            {compareSlugs.length > 0 && (
              <span className="rounded bg-primary/15 px-1.5 py-0.2 font-mono text-[10px] font-semibold text-primary tabular-nums">
                {compareSlugs.length}
              </span>
            )}
          </Link>

          <Link
            href="/blog/"
            className={navLinkClass(pathname.startsWith("/blog"))}
          >
            Blog
          </Link>

          {/* Collections Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() =>
                setOpenMenu((prev) =>
                  prev === "collections" ? null : "collections"
                )
              }
              aria-expanded={openMenu === "collections"}
              className={`inline-flex items-center gap-1 cursor-pointer ${navLinkClass(
                pathname.startsWith("/collections")
              )}`}
            >
              <span>Collections</span>
              <ChevronDown
                className={`size-3.5 transition-transform duration-150 ${
                  openMenu === "collections" ? "rotate-180" : ""
                }`}
              />
            </button>

            {openMenu === "collections" && (
              <div className="absolute left-0 top-full mt-2.5 w-[440px] rounded-xl border border-border bg-popover p-2 shadow-xl grid grid-cols-5 gap-2">
                <div className="col-span-3 flex flex-col gap-0.5">
                  {COLLECTIONS.map((col) => (
                    <Link
                      key={col.slug}
                      href={`/collections/${col.slug}/`}
                      className="flex items-center justify-between rounded-lg px-3 py-2 text-sm text-secondary-foreground hover:bg-accent hover:text-foreground transition-colors"
                    >
                      <span>{col.name}</span>
                      {col.badge && (
                        <span className="rounded bg-primary/15 px-1.5 py-0.5 text-[10px] font-medium text-primary">
                          {col.badge}
                        </span>
                      )}
                    </Link>
                  ))}
                  <div className="my-1 border-t border-border/60" />
                  <Link
                    href="/labs/"
                    className="flex items-center justify-between rounded-lg px-3 py-2 text-sm text-secondary-foreground hover:bg-accent hover:text-foreground transition-colors"
                  >
                    <span>AI Labs</span>
                    <span className="rounded bg-primary/15 px-1.5 py-0.5 text-[10px] font-medium text-primary">
                      42
                    </span>
                  </Link>
                </div>
                <Link
                  href="/collections/"
                  className="col-span-2 flex flex-col justify-between rounded-lg border border-border/70 bg-muted/50 p-3 hover:border-primary/40 hover:bg-accent transition-colors"
                >
                  <div>
                    <p className="text-xs font-medium text-foreground">
                      Curated stacks
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
                      Explore local-first, self-hosted, and trending AI tools.
                    </p>
                  </div>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-primary">
                    All collections <ArrowRight className="size-3" />
                  </span>
                </Link>
              </div>
            )}
          </div>

          {/* Resources Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() =>
                setOpenMenu((prev) =>
                  prev === "resources" ? null : "resources"
                )
              }
              aria-expanded={openMenu === "resources"}
              className={`inline-flex items-center gap-1 cursor-pointer ${navLinkClass(
                pathname.startsWith("/tags") ||
                  pathname.startsWith("/licenses") ||
                  pathname === "/about"
              )}`}
            >
              <span>Resources</span>
              <ChevronDown
                className={`size-3.5 transition-transform duration-150 ${
                  openMenu === "resources" ? "rotate-180" : ""
                }`}
              />
            </button>

            {openMenu === "resources" && (
              <div className="absolute left-0 top-full mt-2.5 w-52 rounded-xl border border-border bg-popover p-1.5 shadow-xl flex flex-col gap-0.5">
                <Link
                  href="/tags/"
                  className="rounded-lg px-3 py-2 text-sm text-secondary-foreground hover:bg-accent hover:text-foreground transition-colors"
                >
                  Tags
                </Link>
                <Link
                  href="/licenses/"
                  className="rounded-lg px-3 py-2 text-sm text-secondary-foreground hover:bg-accent hover:text-foreground transition-colors"
                >
                  Licenses
                </Link>
                <Link
                  href="/about/"
                  className="rounded-lg px-3 py-2 text-sm text-secondary-foreground hover:bg-accent hover:text-foreground transition-colors"
                >
                  About AltStack
                </Link>
              </div>
            )}
          </div>
        </nav>

        {/* Right Utility Controls */}
        <div className="ml-auto flex items-center gap-2">
          <a
            href="https://paystack.shop/pay/j94nstc12k"
            target="_blank"
            rel="noopener"
            aria-label="Support AltStack (opens donation page)"
            className="hidden lg:inline-flex items-center gap-1.5 h-8 rounded-lg border border-border bg-card px-2.5 text-xs text-muted-foreground hover:border-ring hover:text-foreground transition-colors"
          >
            <Coffee className="size-3.5 text-primary" />
            <span>Support</span>
          </a>

          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label="Search tools (Command+K)"
            className="inline-flex items-center gap-2 h-10 lg:h-8 rounded-lg border border-border bg-card px-3 lg:px-2.5 text-xs text-muted-foreground hover:border-ring hover:text-foreground transition-colors cursor-pointer"
          >
            <Search className="size-3.5" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="hidden md:inline rounded border border-border bg-background px-1 py-0.2 text-[10px]">
              ⌘K
            </kbd>
          </button>

          {/* Theme Switcher */}
          <div className="relative">
            <button
              type="button"
              onClick={() =>
                setOpenMenu((prev) => (prev === "theme" ? null : "theme"))
              }
              aria-label="Toggle theme"
              aria-expanded={openMenu === "theme"}
              className="inline-flex items-center justify-center size-10 lg:size-8 rounded-lg border border-border bg-card text-muted-foreground hover:border-ring hover:text-foreground transition-colors cursor-pointer"
            >
              {theme === "light" ? (
                <Sun className="size-4" />
              ) : theme === "system" ? (
                <Monitor className="size-4" />
              ) : (
                <Moon className="size-4" />
              )}
            </button>

            {openMenu === "theme" && (
              <div className="absolute right-0 top-full mt-2.5 w-36 rounded-xl border border-border bg-popover p-1 shadow-xl flex flex-col gap-0.5">
                {(
                  [
                    { mode: "light", label: "Light", Icon: Sun },
                    { mode: "dark", label: "Dark", Icon: Moon },
                    { mode: "system", label: "System", Icon: Monitor },
                  ] as const
                ).map(({ mode, label, Icon }) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => {
                      setTheme(mode);
                      setOpenMenu(null);
                    }}
                    className={`flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs text-left transition-colors cursor-pointer ${
                      theme === mode
                        ? "bg-accent text-foreground font-medium"
                        : "text-secondary-foreground hover:bg-accent hover:text-foreground"
                    }`}
                  >
                    <Icon className="size-3.5" />
                    <span>{label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-label="Toggle mobile menu"
            className="lg:hidden inline-flex items-center justify-center size-10 rounded-lg border border-border bg-card text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-b border-border bg-background px-6 py-4 space-y-2 shadow-xl">
          <a
            href="https://paystack.shop/pay/j94nstc12k"
            target="_blank"
            rel="noopener"
            className="flex items-center gap-2 py-1.5 text-sm font-medium text-primary"
          >
            <Coffee className="size-3.5" />
            <span>Support</span>
          </a>
          {[
            { label: "Alternatives", href: "/alternatives/" },
            { label: "Categories", href: "/categories/" },
            { label: "Stack Builder", href: "/stack-builder/" },
            { label: "Compare", href: "/compare/" },
            { label: "Blog", href: "/blog/" },
            { label: "Collections", href: "/collections/" },
            { label: "Tags", href: "/tags/" },
            { label: "Licenses", href: "/licenses/" },
            { label: "About", href: "/about/" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="block py-1.5 text-sm text-secondary-foreground hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
