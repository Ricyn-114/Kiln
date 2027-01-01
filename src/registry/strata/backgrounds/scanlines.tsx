import * as React from "react";
import { cn } from "@/registry/strata/lib/utils";

export interface ScanlinesProps extends React.HTMLAttributes<HTMLDivElement> {
  opacity?: number;
  spacing?: number;
  vignette?: boolean;
}

export function Scanlines({ opacity = 0.18, spacing = 3, vignette = true, className, ...props }: ScanlinesProps) {
  return (
    <div
      aria-hidden
      data-slot="bg-scanlines"
      className={cn("pointer-events-none absolute inset-0", className)}
      {...props}
    >
      <div
        className="absolute inset-0"
        style={{
          opacity,
          backgroundImage: `repeating-linear-gradient(to bottom, transparent 0, transparent ${spacing}px, var(--color-fg) ${spacing}px, var(--color-fg) ${
            spacing + 1
          }px)`,
        }}
      />
      {vignette && (
        <div
          className="absolute inset-0"
          style={{
            background: "radial-gradient(ellipse at center, transparent 55%, color-mix(in oklch, var(--color-bg), black 45%) 100%)",
          }}
        />
      )}
    </div>
  );
}
