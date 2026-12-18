import React from "react";
import Link from "next/link";
import { BrandIcon } from "./brand-icon";
import type { ProprietaryTool } from "@/data/types";

interface AlternativeCardProps {
  alternative: ProprietaryTool;
  count: number;
}

export function AlternativeCard({ alternative, count }: AlternativeCardProps) {
  return (
    <div className="oa-card group cursor-pointer overflow-hidden min-h-[164px]">
      {/* Subtle oversized watermark icon matching openalternative.co */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-4 -top-4 opacity-[0.06] transition-transform duration-300 group-hover:scale-105 group-hover:opacity-[0.09]"
      >
        <BrandIcon
          iconKey={alternative.iconKey}
          name={alternative.name}
          accentColor={alternative.accentColor}
          size="lg"
          className="!size-28 !rounded-2xl !border-0 !bg-transparent"
        />
      </div>

      <div className="flex items-center gap-2.5 w-full">
        <BrandIcon
          iconKey={alternative.iconKey}
          name={alternative.name}
          accentColor={alternative.accentColor}
          size="md"
        />
        <h3 className="text-lg font-[550] tracking-tight text-foreground truncate">
          <Link
            href={`/alternatives/${alternative.slug}/`}
            className="focus:outline-none"
          >
            <span className="absolute inset-0 z-10" aria-hidden="true" />
            {alternative.name}
          </Link>
        </h3>
      </div>

      <p className="line-clamp-3 text-sm/normal text-secondary-foreground text-pretty">
        {alternative.description}
      </p>

      <div className="mt-auto text-xs text-muted-foreground tabular-nums">
        {count} {count === 1 ? "alternative" : "alternatives"}
      </div>
    </div>
  );
}
