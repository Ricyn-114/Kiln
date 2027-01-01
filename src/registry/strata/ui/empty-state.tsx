import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/registry/strata/lib/utils";

const emptyStateVariants = cva(
  "flex w-full flex-col items-center justify-center text-center transition-ui",
  {
    variants: {
      size: {
        sm: "gap-2 rounded-lg px-4 py-6",
        md: "gap-3 rounded-xl px-6 py-10",
        lg: "gap-4 rounded-2xl px-8 py-14",
      },
      bordered: {
        true: "edge border-dashed border-border-strong bg-surface/50",
        false: "bg-transparent",
      },
    },
    defaultVariants: {
      size: "md",
      bordered: true,
    },
  },
);

export interface EmptyStateProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof emptyStateVariants> {}

export const EmptyState = React.forwardRef<HTMLDivElement, EmptyStateProps>(function EmptyState(
  { className, size, bordered, ...props },
  ref,
) {
  return (
    <div
      ref={ref}
      data-slot="empty-state"
      className={cn(emptyStateVariants({ size, bordered }), className)}
      {...props}
    />
  );
});

export const EmptyStateIcon = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  function EmptyStateIcon({ className, ...props }, ref) {
    return (
      <div
        ref={ref}
        data-slot="empty-state-icon"
        className={cn(
          "edge border-border grid size-11 shrink-0 place-items-center rounded-xl bg-surface-2 text-fg-muted shadow-xs [&_svg]:size-5",
          className,
        )}
        {...props}
      />
    );
  },
);

export const EmptyStateTitle = React.forwardRef<HTMLHeadingElement, React.HTMLAttributes<HTMLHeadingElement>>(
  function EmptyStateTitle({ className, ...props }, ref) {
    return (
      <h3
        ref={ref}
        data-slot="empty-state-title"
        className={cn("heading text-base text-fg", className)}
        {...props}
      />
    );
  },
);

export const EmptyStateDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(function EmptyStateDescription({ className, ...props }, ref) {
  return (
    <p
      ref={ref}
      data-slot="empty-state-description"
      className={cn("max-w-sm text-xs leading-relaxed text-fg-muted", className)}
      {...props}
    />
  );
});

export const EmptyStateActions = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  function EmptyStateActions({ className, ...props }, ref) {
    return (
      <div
        ref={ref}
        data-slot="empty-state-actions"
        className={cn("mt-1 flex flex-wrap items-center justify-center gap-2", className)}
        {...props}
      />
    );
  },
);
