import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Info, CheckCircle2, AlertTriangle, XCircle } from "lucide-react";
import { cn } from "@/registry/strata/lib/utils";

const alertVariants = cva("edge flex gap-3 rounded-lg p-4 text-sm", {
  variants: {
    variant: {
      neutral: "border-border bg-surface text-fg",
      info: "border-info/30 bg-info-soft text-fg [&_[data-slot=alert-icon]]:text-info",
      success: "border-success/30 bg-success-soft text-fg [&_[data-slot=alert-icon]]:text-success",
      warning: "border-warning/35 bg-warning-soft text-fg [&_[data-slot=alert-icon]]:text-warning",
      danger: "border-danger/30 bg-danger-soft text-fg [&_[data-slot=alert-icon]]:text-danger",
    },
  },
  defaultVariants: { variant: "neutral" },
});

const icons = {
  neutral: Info,
  info: Info,
  success: CheckCircle2,
  warning: AlertTriangle,
  danger: XCircle,
};

export interface AlertProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title">, VariantProps<typeof alertVariants> {
  title?: React.ReactNode;
  icon?: React.ReactNode;
}

export function Alert({ className, variant = "neutral", title, icon, children, ...props }: AlertProps) {
  const Icon = icons[variant ?? "neutral"];
  return (
    <div role="status" data-slot="alert" className={cn(alertVariants({ variant }), className)} {...props}>
      <span data-slot="alert-icon" className="mt-0.5 shrink-0 text-fg-muted">
        {icon ?? <Icon className="size-4" />}
      </span>
      <div className="min-w-0 flex-1 space-y-1">
        {title && <div className="font-medium leading-snug text-fg">{title}</div>}
        {children && <div className="text-xs leading-relaxed text-fg-muted">{children}</div>}
      </div>
    </div>
  );
}
