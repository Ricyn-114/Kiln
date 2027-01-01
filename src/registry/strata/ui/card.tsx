import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/registry/strata/lib/utils";

const cardVariants = cva("edge rounded-xl text-fg transition-ui", {
  variants: {
    variant: {
      default: "border-border bg-surface shadow-xs",
      elevated: "border-border bg-surface shadow-md",
      glass: "border-border material shadow-md",
      inset: "border-border bg-surface-2 shadow-inset",
      outline: "border-border-strong bg-transparent",
    },
    interactive: {
      true: "hover:border-border-strong hover:shadow-md cursor-pointer",
      false: "",
    },
  },
  defaultVariants: { variant: "default", interactive: false },
});

export interface CardProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof cardVariants> {}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(function Card(
  { className, variant, interactive, ...props },
  ref,
) {
  return <div ref={ref} data-slot="card" className={cn(cardVariants({ variant, interactive }), className)} {...props} />;
});

export function CardHeader({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div data-slot="card-header" className={cn("flex flex-col gap-1.5 p-5", className)} {...props} />;
}

export function CardTitle({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) {
  return <h3 data-slot="card-title" className={cn("heading text-lg leading-snug", className)} {...props} />;
}

export function CardDescription({ className, ...props }: React.HTMLAttributes<HTMLParagraphElement>) {
  return <p data-slot="card-description" className={cn("text-xs text-fg-muted", className)} {...props} />;
}

export function CardContent({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div data-slot="card-content" className={cn("px-5 pb-5", className)} {...props} />;
}

export function CardFooter({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-slot="card-footer"
      className={cn("edge-t border-border flex items-center justify-between gap-2 px-5 py-3.5", className)}
      {...props}
    />
  );
}
