import * as React from "react";
import { Slot } from "radix-ui";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/registry/strata/lib/utils";

const buttonVariants = cva(
  [
    "relative inline-flex shrink-0 select-none items-center justify-center gap-2 whitespace-nowrap",
    "font-medium leading-none transition-ui pressable focus-ring",
    "disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  ],
  {
    variants: {
      variant: {
        primary:
          "edge border-transparent bg-accent text-accent-fg shadow-[inset_0_1px_0_oklch(1_0_0/0.24),var(--elevation-sm)] hover:-translate-y-[1px] hover:bg-accent-hover hover:shadow-[inset_0_1px_0_oklch(1_0_0/0.32),var(--elevation-md)]",
        secondary:
          "edge border-border-strong bg-surface text-fg shadow-xs hover:-translate-y-[1px] hover:bg-surface-2 hover:shadow-sm",
        soft: "edge border-transparent bg-accent-soft text-accent-ink hover:-translate-y-[1px] hover:bg-[color-mix(in_oklch,var(--color-accent)_22%,transparent)]",
        outline: "edge border-border-strong bg-transparent text-fg hover:-translate-y-[1px] hover:bg-hover",
        ghost: "edge border-transparent bg-transparent text-fg-muted hover:bg-hover hover:text-fg",
        danger:
          "edge border-transparent bg-danger text-white shadow-[inset_0_1px_0_oklch(1_0_0/0.2),var(--elevation-sm)] hover:-translate-y-[1px] hover:bg-[color-mix(in_oklch,var(--color-danger),black_12%)] hover:shadow-md",
        link: "h-auto border-0 bg-transparent p-0 text-accent-ink underline-offset-4 hover:underline",
        shimmer:
          "overflow-hidden edge border-transparent bg-accent text-accent-fg shadow-[inset_0_1px_0_oklch(1_0_0/0.26),var(--elevation-sm)] hover:-translate-y-[1px] hover:bg-accent-hover hover:shadow-[inset_0_1px_0_oklch(1_0_0/0.34),var(--elevation-md)] before:pointer-events-none before:absolute before:inset-y-0 before:left-0 before:w-1/2 before:bg-[linear-gradient(90deg,transparent,oklch(1_0_0/0.36),transparent)] before:animate-btn-shimmer",
        glow: "edge border-transparent bg-accent text-accent-fg shadow-[inset_0_1px_0_oklch(1_0_0/0.28),0_0_20px_-4px_color-mix(in_oklch,var(--color-accent)_65%,transparent),var(--elevation-sm)] hover:-translate-y-[1px] hover:bg-accent-hover hover:shadow-[inset_0_1px_0_oklch(1_0_0/0.36),0_0_30px_-2px_color-mix(in_oklch,var(--color-accent)_82%,transparent),var(--elevation-md)]",
        beam: "isolate overflow-hidden border-0 bg-surface text-fg shadow-sm hover:-translate-y-[1px] hover:shadow-md before:pointer-events-none before:absolute before:left-1/2 before:top-1/2 before:-z-20 before:aspect-square before:w-[220%] before:-translate-x-1/2 before:-translate-y-1/2 before:bg-[conic-gradient(from_0deg,transparent_0deg,transparent_215deg,var(--color-accent)_285deg,var(--color-accent-2)_330deg,transparent_360deg)] before:animate-beam after:pointer-events-none after:absolute after:inset-[1.5px] after:-z-10 after:rounded-[inherit] after:bg-surface after:transition-colors hover:after:bg-surface-2",
        glass:
          "border border-[color-mix(in_oklch,var(--color-fg)_14%,transparent)] bg-[color-mix(in_oklch,var(--color-surface)_58%,transparent)] text-fg backdrop-blur-md shadow-[inset_0_1px_0_oklch(1_0_0/0.28),var(--elevation-xs)] hover:-translate-y-[1px] hover:border-[color-mix(in_oklch,var(--color-fg)_24%,transparent)] hover:bg-[color-mix(in_oklch,var(--color-surface)_76%,transparent)] hover:shadow-[inset_0_1px_0_oklch(1_0_0/0.38),var(--elevation-sm)]",
      },
      size: {
        xs: "h-7 rounded-sm px-2.5 text-xs [&_svg:not([class*='size-'])]:size-3.5",
        sm: "h-8 rounded-md px-3 text-sm",
        md: "h-9 rounded-md px-4 text-sm",
        lg: "h-11 rounded-lg px-5 text-base",
        icon: "size-9 rounded-md p-0",
        "icon-sm": "size-8 rounded-md p-0",
        "icon-xs": "size-7 rounded-sm p-0 [&_svg:not([class*='size-'])]:size-3.5",
      },
    },
    compoundVariants: [{ variant: "link", className: "h-auto px-0" }],
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  /** Render the child element instead of a <button>, merging props (e.g. for links). */
  asChild?: boolean;
  /** Shows a spinner, keeps the width stable and blocks clicks. */
  loading?: boolean;
}

/**
 * The primary action control. Eleven variants and seven sizes. Press feedback,
 * radius, border width and shadow all follow the active theme.
 */
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { className, variant, size, asChild = false, loading = false, disabled, children, ...props },
  ref,
) {
  const Comp = asChild ? Slot.Root : "button";
  return (
    <Comp
      ref={ref}
      data-slot="button"
      data-variant={variant ?? "primary"}
      className={cn(buttonVariants({ variant, size }), className)}
      disabled={asChild ? undefined : disabled || loading}
      aria-disabled={asChild && (disabled || loading) ? true : undefined}
      aria-busy={loading || undefined}
      {...props}
    >
      {asChild ? (
        children
      ) : (
        <>
          {loading && (
            <span className="absolute inset-0 grid place-items-center" aria-hidden>
              <svg viewBox="0 0 24 24" className="size-4 animate-spin" fill="none">
                <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.25" strokeWidth="3" />
                <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </span>
          )}
          <span className={cn("inline-flex items-center gap-[inherit]", loading && "invisible")}>{children}</span>
        </>
      )}
    </Comp>
  );
});

export { buttonVariants };
