import * as React from "react";
import { cn } from "@/registry/strata/lib/utils";

export function Kbd({ className, ...props }: React.HTMLAttributes<HTMLElement>) {
  return (
    <kbd
      data-slot="kbd"
      className={cn(
        "edge border-border-strong inline-flex h-5 min-w-5 items-center justify-center rounded-xs bg-surface-2 px-1.5 font-mono text-2xs font-medium text-fg-muted shadow-xs",
        className,
      )}
      {...props}
    />
  );
}
