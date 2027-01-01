import * as React from "react";
import { Dialog as RadixDialog } from "radix-ui";
import { X } from "lucide-react";
import { cn } from "@/registry/strata/lib/utils";

export const Sheet = RadixDialog.Root;
export const SheetTrigger = RadixDialog.Trigger;
export const SheetClose = RadixDialog.Close;

export interface SheetContentProps extends React.ComponentPropsWithoutRef<typeof RadixDialog.Content> {
  side?: "right" | "left" | "bottom";
  container?: HTMLElement | null;
}

export const SheetContent = React.forwardRef<HTMLDivElement, SheetContentProps>(function SheetContent(
  { side = "right", container, className, children, ...props },
  ref,
) {
  return (
    <RadixDialog.Portal container={container}>
      <RadixDialog.Overlay className="fixed inset-0 z-50 bg-scrim backdrop-blur-xs data-[state=open]:animate-fade-in data-[state=closed]:animate-fade-out" />
      <RadixDialog.Content
        ref={ref}
        data-slot="sheet-content"
        className={cn(
          "material-overlay fixed z-50 flex flex-col p-6 text-fg shadow-xl focus:outline-none",
          side === "right" &&
            "edge-l border-border-strong inset-y-0 right-0 w-full max-w-md data-[state=open]:animate-slide-in-right data-[state=closed]:animate-slide-out-right",
          side === "left" &&
            "edge-r border-border-strong inset-y-0 left-0 w-full max-w-md data-[state=open]:animate-slide-in-left data-[state=closed]:animate-slide-out-left",
          side === "bottom" &&
            "edge-t border-border-strong inset-x-0 bottom-0 max-h-[85dvh] rounded-t-2xl data-[state=open]:animate-slide-in-bottom data-[state=closed]:animate-slide-out-bottom",
          className,
        )}
        {...props}
      >
        {children}
        <RadixDialog.Close
          aria-label="Close drawer"
          className="absolute top-4 right-4 grid size-7 place-items-center rounded-md text-fg-muted transition-ui hover:bg-hover hover:text-fg focus-ring"
        >
          <X className="size-4" />
        </RadixDialog.Close>
      </RadixDialog.Content>
    </RadixDialog.Portal>
  );
});

export function SheetTitle({ className, ...props }: React.ComponentPropsWithoutRef<typeof RadixDialog.Title>) {
  return <RadixDialog.Title className={cn("heading text-lg", className)} {...props} />;
}

export function SheetDescription({
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof RadixDialog.Description>) {
  return <RadixDialog.Description className={cn("mt-1 text-xs text-fg-muted", className)} {...props} />;
}
