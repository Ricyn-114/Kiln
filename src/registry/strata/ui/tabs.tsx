import * as React from "react";
import { Tabs as RadixTabs } from "radix-ui";
import { cn } from "@/registry/strata/lib/utils";

const TabsVariantContext = React.createContext<"segmented" | "line" | "pill">("segmented");

export interface TabsProps extends React.ComponentPropsWithoutRef<typeof RadixTabs.Root> {
  variant?: "segmented" | "line" | "pill";
}

export function Tabs({ variant = "segmented", className, ...props }: TabsProps) {
  return (
    <TabsVariantContext.Provider value={variant}>
      <RadixTabs.Root data-slot="tabs" className={cn("flex flex-col gap-3", className)} {...props} />
    </TabsVariantContext.Provider>
  );
}

export const TabsList = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<typeof RadixTabs.List>
>(function TabsList({ className, ...props }, ref) {
  const variant = React.useContext(TabsVariantContext);
  return (
    <RadixTabs.List
      ref={ref}
      data-slot="tabs-list"
      className={cn(
        "inline-flex items-center",
        variant === "segmented" && "edge border-border gap-1 rounded-lg bg-surface-2 p-1",
        variant === "line" && "edge-b border-border gap-5",
        variant === "pill" && "gap-1.5",
        className,
      )}
      {...props}
    />
  );
});

export const TabsTrigger = React.forwardRef<
  HTMLButtonElement,
  React.ComponentPropsWithoutRef<typeof RadixTabs.Trigger>
>(function TabsTrigger({ className, ...props }, ref) {
  const variant = React.useContext(TabsVariantContext);
  return (
    <RadixTabs.Trigger
      ref={ref}
      data-slot="tabs-trigger"
      className={cn(
        "inline-flex cursor-pointer select-none items-center justify-center gap-1.5 whitespace-nowrap text-xs font-medium text-fg-muted transition-ui focus-ring disabled:pointer-events-none disabled:opacity-45",
        variant === "segmented" &&
          "rounded-md px-3 py-1.5 hover:text-fg data-[state=active]:bg-surface data-[state=active]:text-fg data-[state=active]:shadow-xs",
        variant === "line" &&
          "relative -mb-px border-b-2 border-transparent pb-2.5 hover:text-fg data-[state=active]:border-accent data-[state=active]:text-fg",
        variant === "pill" &&
          "rounded-full px-3 py-1 hover:bg-hover hover:text-fg data-[state=active]:bg-accent data-[state=active]:text-accent-fg",
        className,
      )}
      {...props}
    />
  );
});

export const TabsContent = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<typeof RadixTabs.Content>
>(function TabsContent({ className, ...props }, ref) {
  return <RadixTabs.Content ref={ref} data-slot="tabs-content" className={cn("focus-ring", className)} {...props} />;
});
