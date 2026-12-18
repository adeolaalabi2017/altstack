import React, { useId } from "react";

interface StarsSparklineProps {
  points: number[];
}

export function StarsSparkline({ points }: StarsSparklineProps) {
  const gradId = useId();
  if (points.length === 0) return null;

  const width = 260;
  const height = 46;
  const padY = 4;

  const min = Math.min(...points);
  const max = Math.max(...points);
  const range = max - min || 1;

  const coords = points.map((val, idx) => {
    const x = (idx / Math.max(1, points.length - 1)) * width;
    const y = height - padY - ((val - min) / range) * (height - padY * 2);
    return { x, y };
  });

  const linePath = coords
    .map((pt, idx) => `${idx === 0 ? "M" : "L"} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`)
    .join(" ");

  const areaPath = `${linePath} L ${width} ${height} L 0 ${height} Z`;

  return (
    <div className="w-full">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-11 overflow-visible"
        aria-label="30-day GitHub stars trend"
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop
              offset="0%"
              stopColor="var(--success-text)"
              stopOpacity="0.22"
            />
            <stop
              offset="100%"
              stopColor="var(--success-text)"
              stopOpacity="0.0"
            />
          </linearGradient>
        </defs>
        <path d={areaPath} fill={`url(#${gradId})`} />
        <path
          d={linePath}
          fill="none"
          stroke="var(--success-text)"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <div className="mt-1 flex justify-end text-[11px] text-muted-foreground">
        Last 30 days
      </div>
    </div>
  );
}
