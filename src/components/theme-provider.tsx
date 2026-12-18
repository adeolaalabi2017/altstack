"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

export type ThemeMode = "light" | "dark" | "system";

const MAX_COMPARE = 4;

export interface AppToast {
  id: number;
  message: string;
  undoLabel?: string;
  onUndo?: () => void;
}

interface AppContextValue {
  theme: ThemeMode;
  resolvedTheme: "light" | "dark";
  setTheme: (mode: ThemeMode) => void;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  compareSlugs: string[];
  toggleCompare: (slug: string) => void;
  clearCompare: () => void;
  isInCompare: (slug: string) => boolean;
  toast: AppToast | null;
  dismissToast: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

const STORAGE_KEY = "altstack-theme";
const COMPARE_KEY = "altstack-compare";

function getSystemTheme(): "light" | "dark" {
  if (typeof window === "undefined") return "dark";
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function applyThemeClass(mode: ThemeMode): "light" | "dark" {
  const resolved = mode === "system" ? getSystemTheme() : mode;
  if (typeof document !== "undefined") {
    document.documentElement.classList.toggle("dark", resolved === "dark");
    document.documentElement.classList.toggle("light", resolved === "light");
  }
  return resolved;
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>("dark");
  const [resolvedTheme, setResolvedTheme] = useState<"light" | "dark">("dark");
  const [searchOpen, setSearchOpen] = useState(false);
  const [compareSlugs, setCompareSlugs] = useState<string[]>([]);
  const [toast, setToast] = useState<AppToast | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = useCallback(
    (message: string, undoLabel?: string, onUndo?: () => void) => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
      setToast({ id: Date.now(), message, undoLabel, onUndo });
      toastTimerRef.current = setTimeout(() => {
        setToast(null);
      }, 4500);
    },
    []
  );

  const dismissToast = useCallback(() => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast(null);
  }, []);

  useEffect(() => {
    let initial: ThemeMode = "dark";
    try {
      const stored = localStorage.getItem(STORAGE_KEY) as ThemeMode | null;
      if (stored === "light" || stored === "dark" || stored === "system") {
        initial = stored;
      }
      const rawCompare = localStorage.getItem(COMPARE_KEY);
      if (rawCompare) {
        const parsed = JSON.parse(rawCompare);
        if (Array.isArray(parsed)) {
          setCompareSlugs(
            parsed
              .filter((s): s is string => typeof s === "string")
              .slice(0, MAX_COMPARE)
          );
        }
      }
    } catch {
      // Ignore storage errors in restricted environments
    }
    setThemeState(initial);
    setResolvedTheme(applyThemeClass(initial));
  }, []);

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => {
      if (theme === "system") {
        setResolvedTheme(applyThemeClass("system"));
      }
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, [theme]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const transitionTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const setTheme = useCallback((mode: ThemeMode) => {
    setThemeState(mode);
    try {
      localStorage.setItem(STORAGE_KEY, mode);
    } catch {
      // Ignore storage errors
    }

    const nextResolved = mode === "system" ? getSystemTheme() : mode;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (
      typeof document === "undefined" ||
      prefersReduced ||
      nextResolved === resolvedTheme
    ) {
      setResolvedTheme(applyThemeClass(mode));
      return;
    }

    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => void;
    };

    if (typeof doc.startViewTransition === "function") {
      doc.startViewTransition(() => {
        setResolvedTheme(applyThemeClass(mode));
      });
      return;
    }

    // Fallback for browsers without View Transitions API
    if (transitionTimerRef.current) clearTimeout(transitionTimerRef.current);
    document.documentElement.classList.add("theme-transitioning");
    setResolvedTheme(applyThemeClass(mode));
    transitionTimerRef.current = setTimeout(() => {
      document.documentElement.classList.remove("theme-transitioning");
    }, 320);
  }, [resolvedTheme]);

  const persistCompare = useCallback((next: string[]) => {
    try {
      localStorage.setItem(COMPARE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
  }, []);

  const toggleCompare = useCallback(
    (slug: string) => {
      setCompareSlugs((prev) => {
        if (prev.includes(slug)) {
          const next = prev.filter((item) => item !== slug);
          persistCompare(next);
          return next;
        }
        if (prev.length >= MAX_COMPARE) {
          const evicted = prev[0];
          const next = [...prev.slice(1), slug];
          persistCompare(next);
          showToast(
            `Compare limit (4/4): replaced "${evicted}" with "${slug}".`,
            "Undo",
            () => {
              setCompareSlugs(prev);
              persistCompare(prev);
              dismissToast();
            }
          );
          return next;
        }
        const next = [...prev, slug];
        persistCompare(next);
        return next;
      });
    },
    [persistCompare, showToast, dismissToast]
  );

  const clearCompare = useCallback(() => {
    setCompareSlugs((prev) => {
      if (prev.length === 0) return prev;
      const snapshot = [...prev];
      persistCompare([]);
      showToast("Cleared compare selection.", "Undo", () => {
        setCompareSlugs(snapshot);
        persistCompare(snapshot);
        dismissToast();
      });
      return [];
    });
  }, [persistCompare, showToast, dismissToast]);

  const isInCompare = useCallback(
    (slug: string) => compareSlugs.includes(slug),
    [compareSlugs]
  );

  return (
    <AppContext.Provider
      value={{
        theme,
        resolvedTheme,
        setTheme,
        searchOpen,
        setSearchOpen,
        compareSlugs,
        toggleCompare,
        clearCompare,
        isInCompare,
        toast,
        dismissToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useAppContext must be used inside ThemeProvider");
  }
  return ctx;
}
