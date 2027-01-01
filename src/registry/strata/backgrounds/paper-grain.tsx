import * as React from "react";
import { cn } from "@/registry/strata/lib/utils";

export interface PaperGrainProps extends React.HTMLAttributes<HTMLDivElement> {
  opacity?: number;
  frequency?: number;
}

export function PaperGrain({ opacity = 0.22, frequency = 0.85, className, ...props }: PaperGrainProps) {
  const id = React.useId();
  return (
    <div
      aria-hidden
      data-slot="bg-paper-grain"
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
      {...props}
    >
      <svg className="size-full" style={{ opacity, mixBlendMode: "multiply" }}>
        <filter id={id}>
          <feTurbulence type="fractalNoise" baseFrequency={frequency} numOctaves={3} stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#${id})`} />
      </svg>
    </div>
  );
}
