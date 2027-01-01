import * as React from "react";
import { cn } from "@/registry/strata/lib/utils";

export interface TopographyProps extends React.HTMLAttributes<HTMLDivElement> {
  opacity?: number;
  strokeWidth?: number;
}

export function Topography({ opacity = 0.16, strokeWidth = 1, className, ...props }: TopographyProps) {
  const id = React.useId();
  return (
    <div
      aria-hidden
      data-slot="bg-topography"
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
      {...props}
    >
      <svg className="size-full text-fg" style={{ opacity }}>
        <defs>
          <pattern id={id} width="240" height="240" patternUnits="userSpaceOnUse">
            <path
              d="M0 40 C60 10, 120 70, 180 40 S240 10, 240 40 M0 95 C50 65, 130 130, 190 90 S240 60, 240 95 M0 155 C70 120, 120 190, 200 150 S240 130, 240 155 M0 210 C55 185, 145 235, 205 205 S240 190, 240 210"
              fill="none"
              stroke="currentColor"
              strokeWidth={strokeWidth}
            />
            <ellipse cx="115" cy="118" rx="46" ry="26" fill="none" stroke="currentColor" strokeWidth={strokeWidth} />
            <ellipse cx="115" cy="118" rx="22" ry="12" fill="none" stroke="currentColor" strokeWidth={strokeWidth} />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${id})`} />
      </svg>
    </div>
  );
}
