import * as React from "react";
import { cn } from "@/registry/strata/lib/utils";
import { useReducedMotion } from "@/registry/strata/hooks/use-reduced-motion";

export interface CursorGridProps extends React.HTMLAttributes<HTMLDivElement> {
  cellSize?: number;
  radius?: number;
  opacity?: number;
}

export function CursorGrid({ cellSize = 36, radius = 260, opacity = 0.45, className, ...props }: CursorGridProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [pt, setPt] = React.useState({ x: 240, y: 180 });

  React.useEffect(() => {
    if (reduced) return;
    const parent = ref.current?.parentElement;
    if (!parent) return;
    const onMove = (e: PointerEvent) => {
      const r = parent.getBoundingClientRect();
      setPt({ x: e.clientX - r.left, y: e.clientY - r.top });
    };
    parent.addEventListener("pointermove", onMove, { passive: true });
    return () => parent.removeEventListener("pointermove", onMove);
  }, [reduced]);

  const gridBg = [
    "linear-gradient(to right, var(--color-accent) 1px, transparent 1px)",
    "linear-gradient(to bottom, var(--color-accent) 1px, transparent 1px)",
  ].join(", ");

  return (
    <div ref={ref} aria-hidden data-slot="bg-cursor-grid" className={cn("pointer-events-none absolute inset-0", className)} {...props}>
      <div
        className="absolute inset-0 opacity-12"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--color-fg) 1px, transparent 1px), linear-gradient(to bottom, var(--color-fg) 1px, transparent 1px)",
          backgroundSize: `${cellSize}px ${cellSize}px`,
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          opacity,
          backgroundImage: gridBg,
          backgroundSize: `${cellSize}px ${cellSize}px`,
          maskImage: `radial-gradient(${radius}px circle at ${pt.x}px ${pt.y}px, black 0%, transparent 100%)`,
          WebkitMaskImage: `radial-gradient(${radius}px circle at ${pt.x}px ${pt.y}px, black 0%, transparent 100%)`,
        }}
      />
    </div>
  );
}
