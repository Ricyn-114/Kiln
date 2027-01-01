import * as React from "react";
import { cn } from "@/registry/strata/lib/utils";

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  shimmer?: boolean;
}

export function Skeleton({ className, shimmer = true, ...props }: SkeletonProps) {
  return (
    <div
      aria-hidden
      data-slot="skeleton"
      className={cn(
        "rounded-md bg-surface-2",
        shimmer
          ? "animate-shimmer bg-[linear-gradient(110deg,transparent_25%,color-mix(in_oklch,var(--color-fg)_8%,transparent)_50%,transparent_75%)] bg-[length:200%_100%]"
          : "animate-pulse",
        className,
      )}
      {...props}
    />
  );
}
