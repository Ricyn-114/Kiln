import * as React from "react";
import { Select as RadixSelect } from "radix-ui";
import { Check, ChevronDown } from "lucide-react";
import { cn } from "@/registry/strata/lib/utils";

export const Select = RadixSelect.Root;
export const SelectGroup = RadixSelect.Group;
export const SelectValue = RadixSelect.Value;

export const SelectTrigger = React.forwardRef<
  HTMLButtonElement,
  React.ComponentPropsWithoutRef<typeof RadixSelect.Trigger> & { invalid?: boolean }
>(function SelectTrigger({ className, invalid, children, ...props }, ref) {
  return (
    <RadixSelect.Trigger
      ref={ref}
      data-slot="select-trigger"
      aria-invalid={invalid || undefined}
      className={cn(
        "edge inline-flex h-9 w-full items-center justify-between gap-2 rounded-md bg-surface px-3 text-sm text-fg shadow-xs transition-ui",
        "hover:bg-surface-2 focus-ring disabled:cursor-not-allowed disabled:opacity-50",
        "data-placeholder:text-fg-subtle",
        invalid ? "border-danger" : "border-border-strong",
        className,
      )}
      {...props}
    >
      <span className="truncate">{children}</span>
      <RadixSelect.Icon asChild>
        <ChevronDown className="size-4 shrink-0 text-fg-muted" />
      </RadixSelect.Icon>
    </RadixSelect.Trigger>
  );
});

export const SelectContent = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<typeof RadixSelect.Content> & { container?: HTMLElement | null }
>(function SelectContent({ className, children, container, position = "popper", sideOffset = 4, ...props }, ref) {
  return (
    <RadixSelect.Portal container={container}>
      <RadixSelect.Content
        ref={ref}
        position={position}
        sideOffset={sideOffset}
        data-slot="select-content"
        className={cn(
          "edge border-border-strong material-overlay z-50 min-w-36 overflow-hidden rounded-lg p-1 text-fg shadow-lg",
          "data-[state=open]:animate-fade-in data-[state=closed]:animate-fade-out",
          position === "popper" && "w-(--radix-select-trigger-width)",
          className,
        )}
        {...props}
      >
        <RadixSelect.Viewport className="max-h-72 overflow-y-auto">{children}</RadixSelect.Viewport>
      </RadixSelect.Content>
    </RadixSelect.Portal>
  );
});

export const SelectItem = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<typeof RadixSelect.Item>
>(function SelectItem({ className, children, ...props }, ref) {
  return (
    <RadixSelect.Item
      ref={ref}
      data-slot="select-item"
      className={cn(
        "relative flex cursor-pointer select-none items-center rounded-sm py-1.5 pr-8 pl-2.5 text-sm text-fg outline-none transition-ui",
        "data-highlighted:bg-accent-soft data-highlighted:text-accent-ink data-disabled:pointer-events-none data-disabled:opacity-45",
        className,
      )}
      {...props}
    >
      <RadixSelect.ItemText>{children}</RadixSelect.ItemText>
      <RadixSelect.ItemIndicator className="absolute right-2 flex items-center">
        <Check className="size-3.5 text-accent-ink" />
      </RadixSelect.ItemIndicator>
    </RadixSelect.Item>
  );
});

export function SelectLabel({ className, ...props }: React.ComponentPropsWithoutRef<typeof RadixSelect.Label>) {
  return <RadixSelect.Label className={cn("eyebrow px-2.5 py-1.5", className)} {...props} />;
}

export function SelectSeparator({ className, ...props }: React.ComponentPropsWithoutRef<typeof RadixSelect.Separator>) {
  return <RadixSelect.Separator className={cn("my-1 h-px bg-border", className)} {...props} />;
}
