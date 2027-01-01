import * as React from "react";
import { DropdownMenu as RadixMenu } from "radix-ui";
import { Check } from "lucide-react";
import { cn } from "@/registry/strata/lib/utils";

export const DropdownMenu = RadixMenu.Root;
export const DropdownMenuTrigger = RadixMenu.Trigger;
export const DropdownMenuGroup = RadixMenu.Group;

export const DropdownMenuContent = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<typeof RadixMenu.Content> & { container?: HTMLElement | null }
>(function DropdownMenuContent({ className, container, sideOffset = 6, ...props }, ref) {
  return (
    <RadixMenu.Portal container={container}>
      <RadixMenu.Content
        ref={ref}
        sideOffset={sideOffset}
        data-slot="dropdown-content"
        className={cn(
          "edge border-border-strong material-overlay z-50 min-w-48 overflow-hidden rounded-lg p-1 text-fg shadow-lg data-[state=open]:animate-fade-in data-[state=closed]:animate-fade-out",
          className,
        )}
        {...props}
      />
    </RadixMenu.Portal>
  );
});

export const DropdownMenuItem = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<typeof RadixMenu.Item> & { danger?: boolean; shortcut?: string }
>(function DropdownMenuItem({ className, danger, shortcut, children, ...props }, ref) {
  return (
    <RadixMenu.Item
      ref={ref}
      data-slot="dropdown-item"
      className={cn(
        "relative flex cursor-pointer select-none items-center gap-2 rounded-sm px-2.5 py-1.5 text-xs outline-none transition-ui",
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
    </RadixMenu.Item>
  );
});

export const DropdownMenuCheckboxItem = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<typeof RadixMenu.CheckboxItem>
>(function DropdownMenuCheckboxItem({ className, children, ...props }, ref) {
  return (
    <RadixMenu.CheckboxItem
      ref={ref}
      className={cn(
        "relative flex cursor-pointer select-none items-center rounded-sm py-1.5 pr-2.5 pl-7 text-xs text-fg outline-none transition-ui data-highlighted:bg-accent-soft data-highlighted:text-accent-ink",
        className,
      )}
      {...props}
    >
      <span className="absolute left-2 flex items-center">
        <RadixMenu.ItemIndicator>
          <Check className="size-3.5" />
        </RadixMenu.ItemIndicator>
      </span>
      {children}
    </RadixMenu.CheckboxItem>
  );
});

export function DropdownMenuLabel({ className, ...props }: React.ComponentPropsWithoutRef<typeof RadixMenu.Label>) {
  return <RadixMenu.Label className={cn("eyebrow px-2.5 py-1.5", className)} {...props} />;
}

export function DropdownMenuSeparator({
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof RadixMenu.Separator>) {
  return <RadixMenu.Separator className={cn("my-1 h-px bg-border", className)} {...props} />;
}
