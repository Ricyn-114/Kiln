import * as React from "react";
import { cn } from "@/registry/strata/lib/utils";

export interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  value?: number;
  max?: number;
  size?: "sm" | "md" | "lg";
  indeterminate?: boolean;
  tone?: "accent" | "success" | "warning" | "danger";
}

const heights = { sm: "h-1", md: "h-2", lg: "h-3" };
const tones = {
  accent: "bg-accent",
  success: "bg-success",
  warning: "bg-warning",
  danger: "bg-danger",
};

export function Progress({
  value = 0,
  max = 100,
  size = "md",
  indeterminate = false,
  tone = "accent",
  className,
  ...props
}: ProgressProps) {
  const pct = Math.max(0, Math.min(100, (value / max) * 100));
  return (
    <div
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={indeterminate ? undefined : Math.round(value)}
      data-slot="progress"
      className={cn("relative w-full overflow-hidden rounded-full bg-surface-2", heights[size], className)}
      {...props}
    >
      <div
        className={cn(
          "h-full rounded-full transition-[width] duration-(--duration-base) ease-standard",
          tones[tone],
          indeterminate && "w-1/3 animate-[strata-shimmer_1.4s_ease-in-out_infinite]",
        )}
        style={indeterminate ? undefined : { width: `${pct}%` }}
      />
    </div>
  );
}

export interface ProgressRingProps {
  value: number;
  size?: number;
  strokeWidth?: number;
  label?: React.ReactNode;
  className?: string;
}

export function ProgressRing({ value, size = 56, strokeWidth = 5, label, className }: ProgressRingProps) {
  const clamped = Math.max(0, Math.min(100, value));
  const r = (size - strokeWidth) / 2;
  const c = 2 * Math.PI * r;
  const offset = c - (clamped / 100) * c;

  return (
    <div
      role="progressbar"
      aria-valuenow={Math.round(clamped)}
      aria-valuemin={0}
      aria-valuemax={100}
      className={cn("relative inline-grid place-items-center", className)}
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--color-surface-2)" strokeWidth={strokeWidth} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="var(--color-accent)"
          strokeWidth={strokeWidth}
          strokeDasharray={c}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="transition-[stroke-dashoffset] duration-(--duration-base) ease-standard"
        />
      </svg>
      <span className="absolute font-mono text-2xs font-medium text-fg">{label ?? `${Math.round(clamped)}%`}</span>
    </div>
  );
}
