import * as React from "react";
import { Popover as RadixPopover } from "radix-ui";
import { cn } from "@/registry/strata/lib/utils";

export const Popover = RadixPopover.Root;
export const PopoverTrigger = RadixPopover.Trigger;
export const PopoverClose = RadixPopover.Close;

export const PopoverContent = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<typeof RadixPopover.Content> & { container?: HTMLElement | null }
>(function PopoverContent({ className, container, align = "center", sideOffset = 6, ...props }, ref) {
  return (
    <RadixPopover.Portal container={container}>
      <RadixPopover.Content
        ref={ref}
        align={align}
        sideOffset={sideOffset}
        data-slot="popover-content"
        className={cn(
          "edge border-border-strong material-overlay z-50 w-72 rounded-xl p-4 text-sm text-fg shadow-lg outline-none data-[state=open]:animate-fade-in data-[state=closed]:animate-fade-out",
          className,
        )}
        {...props}
      />
    </RadixPopover.Portal>
  );
});
