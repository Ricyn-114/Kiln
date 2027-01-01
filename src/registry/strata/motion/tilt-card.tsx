import * as React from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { cn } from "@/registry/strata/lib/utils";
import { useReducedMotion } from "@/registry/strata/hooks/use-reduced-motion";

export interface TiltCardProps {
  children: React.ReactNode;
  maxTilt?: number;
  glare?: boolean;
  className?: string;
}

export function TiltCard({ children, maxTilt = 10, glare = true, className }: TiltCardProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);

  const rx = useSpring(useTransform(py, [0, 1], [maxTilt, -maxTilt]), { stiffness: 260, damping: 24 });
  const ry = useSpring(useTransform(px, [0, 1], [-maxTilt, maxTilt]), { stiffness: 260, damping: 24 });
  const [sheen, setSheen] = React.useState({ x: 50, y: 50, active: false });

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduced || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width;
    const ny = (e.clientY - r.top) / r.height;
    px.set(nx);
    py.set(ny);
    setSheen({ x: nx * 100, y: ny * 100, active: true });
  };

  const onLeave = () => {
    px.set(0.5);
    py.set(0.5);
    setSheen((s) => ({ ...s, active: false }));
  };

  return (
    <div style={{ perspective: 900 }}>
      <motion.div
        ref={ref}
        style={reduced ? undefined : { rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        className={cn("edge border-border relative overflow-hidden rounded-xl bg-surface shadow-md", className)}
      >
        {children}
        {glare && !reduced && (
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 transition-opacity duration-200"
            style={{
              opacity: sheen.active ? 1 : 0,
              background: `radial-gradient(240px circle at ${sheen.x}% ${sheen.y}%, oklch(1 0 0 / 0.14), transparent 70%)`,
            }}
          />
        )}
      </motion.div>
    </div>
  );
}
