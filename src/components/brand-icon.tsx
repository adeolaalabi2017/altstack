"use client";

import React, { useState } from "react";

// Isometric Cantilever Plinths: two foundation slabs and a vermilion top slab.
// Fills follow the theme tokens so the base slabs stay visible in light and dark mode.
const SLAB_FILLS = {
  base: {
    top: "color-mix(in srgb, var(--foreground) 72%, white)",
    left: "color-mix(in srgb, var(--foreground) 78%, black)",
    right: "color-mix(in srgb, var(--foreground) 60%, black)",
  },
  accent: {
    top: "var(--primary)",
    left: "color-mix(in srgb, var(--primary) 78%, black)",
    right: "color-mix(in srgb, var(--primary) 60%, black)",
  },
};

function Slab({
  top,
  left,
  right,
  fills,
}: {
  top: string;
  left: string;
  right: string;
  fills: { top: string; left: string; right: string };
}) {
  return (
    <>
      <polygon points={top} style={{ fill: fills.top }} />
      <polygon points={left} style={{ fill: fills.left }} />
      <polygon points={right} style={{ fill: fills.right }} />
    </>
  );
}

export function AltStackLogo({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="3 4 18 20" fill="none" aria-hidden="true" className={className}>
      <Slab
        fills={SLAB_FILLS.base}
        top="10,14 18,18 12,21 4,17"
        left="4,17 12,21 12,23 4,19"
        right="12,21 18,18 18,20 12,23"
      />
      <Slab
        fills={SLAB_FILLS.base}
        top="11,9.5 19,13.5 13,16.5 5,12.5"
        left="5,12.5 13,16.5 13,18.5 5,14.5"
        right="13,16.5 19,13.5 19,15.5 13,18.5"
      />
      <Slab
        fills={SLAB_FILLS.accent}
        top="12,5 20,9 14,12 6,8"
        left="6,8 14,12 14,14 6,10"
        right="14,12 20,9 20,11 14,14"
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

  if (imgError) {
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
