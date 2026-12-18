"use client";

import React, { useState } from "react";

// Centered 3-layer diamond mark matching the Three.js AnimatedAltStackLogo.
export function AltStackLogo({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M12 3.2L3.5 7.5L12 11.8L20.5 7.5L12 3.2Z"
        style={{ fill: "var(--primary)" }}
      />
      <path
        d="M3.5 12L12 16.3L20.5 12"
        stroke="var(--foreground)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M3.5 16.5L12 20.8L20.5 16.5"
        stroke="var(--foreground)"
        strokeOpacity="0.55"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

interface BrandIconProps {
  iconKey: string;
  name: string;
  accentColor?: string;
  size?: "xs" | "sm" | "md" | "lg";
  className?: string;
  eager?: boolean;
}

const SIZE_CLASSES: Record<NonNullable<BrandIconProps["size"]>, string> = {
  xs: "size-4 rounded-[3px] p-[1px]",
  sm: "size-6 rounded-sm p-[2px]",
  md: "size-8 rounded-md p-[3px]",
  lg: "size-10 rounded-lg p-[4px]",
};

const PIXEL_SIZES: Record<NonNullable<BrandIconProps["size"]>, number> = {
  xs: 16,
  sm: 24,
  md: 32,
  lg: 40,
};

function getInitials(name: string): string {
  const cleaned = name.replace(/[^a-zA-Z0-9\s]/g, " ").trim();
  const parts = cleaned.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }
  return cleaned.slice(0, 2).toUpperCase() || "AI";
}

const NO_LOGO_KEYS = new Set(["lab-ssi"]);

export function BrandIcon({
  iconKey,
  name,
  accentColor = "#ffbe87",
  size = "md",
  className = "",
  eager = false,
}: BrandIconProps) {
  const [imgError, setImgError] = useState(false);
  const sizeClass = SIZE_CLASSES[size];
  const px = PIXEL_SIZES[size];

  if (imgError || NO_LOGO_KEYS.has(iconKey)) {
    return (
      <span
        aria-label={`${name} icon`}
        className={`inline-flex shrink-0 items-center justify-center border border-border/80 bg-card font-semibold tracking-tight select-none overflow-hidden ${sizeClass} ${className}`}
        style={{ color: accentColor }}
      >
        <span className={size === "xs" ? "text-[8px]" : "text-[11px]"}>
          {getInitials(name)}
        </span>
      </span>
    );
  }

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center border border-border/80 bg-white dark:bg-white/95 select-none overflow-hidden ${sizeClass} ${className}`}
    >
      <img
        src={`/logos/${iconKey}.png`}
        alt={`${name} logo`}
        width={px}
        height={px}
        loading={eager ? "eager" : "lazy"}
        onError={() => setImgError(true)}
        className="size-full object-contain rounded-[inherit]"
      />
    </span>
  );
}
