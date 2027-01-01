import * as React from "react";
import { cn } from "@/registry/strata/lib/utils";

export interface LineGridProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: number;
  opacity?: number;
  fade?: boolean;
}

export function LineGrid({ size = 32, opacity = 0.16, fade = false, className, ...props }: LineGridProps) {
  return (
    <div
      aria-hidden
      data-slot="bg-line-grid"
      className={cn("pointer-events-none absolute inset-0", className)}
      style={{
        opacity,
        backgroundImage: [
          "linear-gradient(to right, var(--color-fg) 1px, transparent 1px)",
          "linear-gradient(to bottom, var(--color-fg) 1px, transparent 1px)",
        ].join(", "),
        backgroundSize: `${size}px ${size}px`,
        maskImage: fade ? "radial-gradient(ellipse 80% 70% at 50% 40%, black 35%, transparent 100%)" : undefined,
        WebkitMaskImage: fade ? "radial-gradient(ellipse 80% 70% at 50% 40%, black 35%, transparent 100%)" : undefined,
      }}
      {...props}
    />
  );
}
