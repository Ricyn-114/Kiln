import * as React from "react";
import { cn } from "@/registry/strata/lib/utils";
import { useReducedMotion } from "@/registry/strata/hooks/use-reduced-motion";

export interface SpotlightProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: number;
  opacity?: number;
  color?: string;
}

export function Spotlight({
  size = 420,
  opacity = 0.28,
  color = "var(--color-accent)",
  className,
  ...props
}: SpotlightProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [pos, setPos] = React.useState({ x: 50, y: 35 });

  React.useEffect(() => {
    if (reduced) return;
    const parent = ref.current?.parentElement;
    if (!parent) return;
    const onMove = (e: PointerEvent) => {
      const rect = parent.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      setPos({
        x: ((e.clientX - rect.left) / rect.width) * 100,
        y: ((e.clientY - rect.top) / rect.height) * 100,
      });
    };
    parent.addEventListener("pointermove", onMove, { passive: true });
    return () => parent.removeEventListener("pointermove", onMove);
  }, [reduced]);

  return (
    <div
      ref={ref}
      aria-hidden
      data-slot="bg-spotlight"
      className={cn("pointer-events-none absolute inset-0", className)}
      style={{
        background: `radial-gradient(${size}px circle at ${pos.x}% ${pos.y}%, color-mix(in oklch, ${color} ${Math.round(
          opacity * 100,
        )}%, transparent), transparent 72%)`,
      }}
      {...props}
    />
  );
}
