import * as React from "react";
import { Separator as RadixSeparator } from "radix-ui";
import { cn } from "@/registry/strata/lib/utils";

export interface SeparatorProps extends React.ComponentPropsWithoutRef<typeof RadixSeparator.Root> {
  label?: React.ReactNode;
}

export function Separator({ className, orientation = "horizontal", decorative = true, label, ...props }: SeparatorProps) {
  if (label && orientation === "horizontal") {
    return (
      <div className={cn("flex items-center gap-3", className)}>
        <RadixSeparator.Root decorative={decorative} className="h-px flex-1 bg-border" {...props} />
        <span className="eyebrow shrink-0">{label}</span>
        <RadixSeparator.Root decorative={decorative} className="h-px flex-1 bg-border" {...props} />
      </div>
    );
  }
  return (
    <RadixSeparator.Root
      decorative={decorative}
      orientation={orientation}
      data-slot="separator"
      className={cn("shrink-0 bg-border", orientation === "horizontal" ? "h-px w-full" : "h-full w-px", className)}
      {...props}
    />
  );
}
