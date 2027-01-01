import * as React from "react";
import { cn } from "@/registry/strata/lib/utils";

export interface DitherProps extends React.HTMLAttributes<HTMLDivElement> {
  pattern?: "checker" | "diagonal" | "dots";
  opacity?: number;
  scale?: number;
}

export function Dither({ pattern = "checker", opacity = 0.14, scale = 4, className, ...props }: DitherProps) {
  const bg =
    pattern === "checker"
      ? `conic-gradient(var(--color-fg) 25%, transparent 0 50%, var(--color-fg) 0 75%, transparent 0)`
      : pattern === "diagonal"
        ? `repeating-linear-gradient(45deg, var(--color-fg) 0 1px, transparent 1px ${scale}px)`
        : `radial-gradient(var(--color-fg) 1px, transparent 1px)`;

  return (
    <div
      aria-hidden
      data-slot="bg-dither"
      className={cn("pointer-events-none absolute inset-0", className)}
      style={{
        opacity,
        backgroundImage: bg,
        backgroundSize: `${scale * 2}px ${scale * 2}px`,
      }}
      {...props}
    />
  );
}
