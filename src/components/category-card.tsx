import React from "react";
import Link from "next/link";
import type { Category } from "@/data/types";

interface CategoryCardProps {
  category: Category;
  toolCount: number;
}

export function CategoryCard({ category, toolCount }: CategoryCardProps) {
  return (
    <div className="oa-card group cursor-pointer justify-between min-h-[112px]">
      <div className="w-full space-y-1.5">
        <h3 className="text-base font-[550] tracking-tight text-foreground truncate">
          <Link
            href={`/categories/${category.slug}/`}
            className="focus:outline-none"
          >
            <span className="absolute inset-0 z-10" aria-hidden="true" />
            {category.name}
          </Link>
        </h3>
        <p className="line-clamp-2 text-xs text-muted-foreground">
          {category.description}
        </p>
      </div>

      <div className="mt-auto flex items-center justify-between w-full text-xs tabular-nums">
        <span className="text-muted-foreground">
          {toolCount} {toolCount === 1 ? "tool" : "tools"}
        </span>
        <span className="font-medium text-[var(--success-text)]">
          +{category.growthPercent}% growth
        </span>
      </div>
    </div>
  );
}
