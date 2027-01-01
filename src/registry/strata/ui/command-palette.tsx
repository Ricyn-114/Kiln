import * as React from "react";
import { Command as Cmdk } from "cmdk";
import { Search } from "lucide-react";
import { cn } from "@/registry/strata/lib/utils";

export const Command = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<typeof Cmdk>
>(function Command({ className, ...props }, ref) {
  return (
    <Cmdk
      ref={ref}
      data-slot="command"
      className={cn(
        "edge border-border-strong material-overlay flex w-full flex-col overflow-hidden rounded-xl text-fg shadow-lg",
        className,
      )}
      {...props}
    />
  );
});

export const CommandInput = React.forwardRef<
  HTMLInputElement,
  React.ComponentPropsWithoutRef<typeof Cmdk.Input>
>(function CommandInput({ className, ...props }, ref) {
  return (
    <div className="edge-b border-border flex items-center gap-2 px-3.5">
      <Search className="size-4 shrink-0 text-fg-subtle" />
      <Cmdk.Input
        ref={ref}
        className={cn(
          "h-11 w-full bg-transparent text-sm text-fg outline-none placeholder:text-fg-subtle",
          className,
        )}
        {...props}
      />
    </div>
  );
});

export function CommandList({ className, ...props }: React.ComponentPropsWithoutRef<typeof Cmdk.List>) {
  return <Cmdk.List className={cn("max-h-72 overflow-y-auto p-1.5", className)} {...props} />;
}

export function CommandEmpty({ className, ...props }: React.ComponentPropsWithoutRef<typeof Cmdk.Empty>) {
  return <Cmdk.Empty className={cn("py-8 text-center text-xs text-fg-muted", className)} {...props} />;
}

export function CommandGroup({ className, ...props }: React.ComponentPropsWithoutRef<typeof Cmdk.Group>) {
  return (
    <Cmdk.Group
      className={cn(
        "p-1 [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-2xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-fg-subtle",
        className,
      )}
      {...props}
    />
  );
}

export const CommandItem = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<typeof Cmdk.Item> & { shortcut?: string }
>(function CommandItem({ className, shortcut, children, ...props }, ref) {
  return (
    <Cmdk.Item
      ref={ref}
      className={cn(
        "flex cursor-pointer select-none items-center gap-2 rounded-md px-2.5 py-2 text-xs text-fg outline-none transition-ui",
        "aria-selected:bg-accent-soft aria-selected:text-accent-ink",
        className,
      )}
      {...props}
    >
      <span className="flex flex-1 items-center gap-2 [&>svg]:size-3.5">{children}</span>
      {shortcut && <span className="font-mono text-2xs text-fg-subtle">{shortcut}</span>}
    </Cmdk.Item>
  );
});
