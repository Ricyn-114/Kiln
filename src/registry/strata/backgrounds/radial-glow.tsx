import * as React from "react";
import { cn } from "@/registry/strata/lib/utils";

export interface RadialGlowProps extends React.HTMLAttributes<HTMLDivElement> {
  position?: "top" | "center" | "bottom";
  opacity?: number;
  spread?: number;
}

const origins = {
  top: "50% 0%",
  center: "50% 50%",
  bottom: "50% 100%",
};

export function RadialGlow({ position = "top", opacity = 0.35, spread = 65, className, ...props }: RadialGlowProps) {
  return (
    <div
      aria-hidden
      data-slot="bg-radial-glow"
      className={cn("pointer-events-none absolute inset-0", className)}
      style={{
        background: `radial-gradient(ellipse ${spread}% 55% at ${origins[position]}, color-mix(in oklch, var(--color-accent) ${Math.round(
          opacity * 100,
        )}%, transparent), transparent 72%)`,
      }}
      {...props}
    />
  );
}
