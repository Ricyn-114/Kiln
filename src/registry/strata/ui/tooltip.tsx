import * as React from "react";
import { Tooltip as RadixTooltip } from "radix-ui";
import { cn } from "@/registry/strata/lib/utils";

export const TooltipProvider = RadixTooltip.Provider;
export const Tooltip = RadixTooltip.Root;
export const TooltipTrigger = RadixTooltip.Trigger;

export const TooltipContent = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<typeof RadixTooltip.Content>
>(function TooltipContent({ className, sideOffset = 6, ...props }, ref) {
  return (
    <RadixTooltip.Portal>
      <RadixTooltip.Content
        ref={ref}
        sideOffset={sideOffset}
        data-slot="tooltip-content"
        className={cn(
          "edge border-border-strong z-50 rounded-md bg-fg px-2.5 py-1 text-xs font-medium text-bg shadow-md animate-fade-in",
          className,
        )}
        {...props}
      />
    </RadixTooltip.Portal>
  );
});
