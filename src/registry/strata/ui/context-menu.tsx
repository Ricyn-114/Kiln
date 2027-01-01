import * as React from "react";
import { ContextMenu as RadixContext } from "radix-ui";
import { cn } from "@/registry/strata/lib/utils";

export const ContextMenu = RadixContext.Root;
export const ContextMenuTrigger = RadixContext.Trigger;

export const ContextMenuContent = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<typeof RadixContext.Content>
>(function ContextMenuContent({ className, ...props }, ref) {
  return (
    <RadixContext.Portal>
      <RadixContext.Content
        ref={ref}
        data-slot="context-menu-content"
        className={cn(
          "edge border-border-strong material-overlay z-50 min-w-48 overflow-hidden rounded-lg p-1 text-fg shadow-lg animate-fade-in",
          className,
        )}
        {...props}
      />
    </RadixContext.Portal>
  );
});

export const ContextMenuItem = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<typeof RadixContext.Item> & { danger?: boolean; shortcut?: string }
>(function ContextMenuItem({ className, danger, shortcut, children, ...props }, ref) {
  return (
    <RadixContext.Item
      ref={ref}
      className={cn(
        "flex cursor-pointer select-none items-center gap-2 rounded-sm px-2.5 py-1.5 text-xs outline-none transition-ui",
        "data-disabled:pointer-events-none data-disabled:opacity-45",
        danger
          ? "text-danger data-highlighted:bg-danger-soft"
          : "text-fg data-highlighted:bg-accent-soft data-highlighted:text-accent-ink",
        className,
      )}
      {...props}
    >
      <span className="flex flex-1 items-center gap-2 [&>svg]:size-3.5">{children}</span>
      {shortcut && <span className="font-mono text-2xs text-fg-subtle">{shortcut}</span>}
    </RadixContext.Item>
  );
});

export function ContextMenuSeparator({
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof RadixContext.Separator>) {
  return <RadixContext.Separator className={cn("my-1 h-px bg-border", className)} {...props} />;
}
