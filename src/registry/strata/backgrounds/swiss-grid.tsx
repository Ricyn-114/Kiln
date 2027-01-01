import * as React from "react";
import { cn } from "@/registry/strata/lib/utils";

export interface SwissGridProps extends React.HTMLAttributes<HTMLDivElement> {
  columns?: number;
  opacity?: number;
  accentLine?: boolean;
}

export function SwissGrid({ columns = 6, opacity = 0.14, accentLine = true, className, ...props }: SwissGridProps) {
  return (
    <div
      aria-hidden
      data-slot="bg-swiss-grid"
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
      {...props}
    >
      <div
        className="mx-auto grid h-full max-w-6xl px-6"
        style={{
          gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
          opacity,
        }}
      >
        {Array.from({ length: columns }).map((_, i) => (
          <div key={i} className="border-r border-fg first:border-l" />
        ))}
      </div>
      {accentLine && <div className="absolute inset-x-0 top-1/3 h-px bg-accent/45" />}
    </div>
  );
}
