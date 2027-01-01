import * as React from "react";
import { cn } from "@/registry/strata/lib/utils";

export interface DotGridProps extends React.HTMLAttributes<HTMLDivElement> {
  gap?: number;
  size?: number;
  opacity?: number;
  fade?: boolean;
}

export function DotGrid({ gap = 22, size = 1.2, opacity = 0.35, fade = true, className, ...props }: DotGridProps) {
  return (
    <div
      aria-hidden
      data-slot="bg-dot-grid"
      className={cn("pointer-events-none absolute inset-0", className)}
      style={{
        opacity,
        backgroundImage: `radial-gradient(var(--color-fg) ${size}px, transparent ${size}px)`,
        backgroundSize: `${gap}px ${gap}px`,
        maskImage: fade ? "radial-gradient(ellipse 75% 75% at 50% 50%, black 40%, transparent 100%)" : undefined,
        WebkitMaskImage: fade ? "radial-gradient(ellipse 75% 75% at 50% 50%, black 40%, transparent 100%)" : undefined,
      }}
      {...props}
    />
  );
}
