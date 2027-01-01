import * as React from "react";
import { motion, useMotionValue, useSpring, useTransform, type MotionValue } from "motion/react";
import { cn } from "@/registry/strata/lib/utils";
import { useReducedMotion } from "@/registry/strata/hooks/use-reduced-motion";

export interface DockItemDef {
  id: string;
  label: string;
  icon: React.ReactNode;
  onClick?: () => void;
}

export interface DockProps {
  items: DockItemDef[];
  magnification?: number;
  distance?: number;
  className?: string;
}

export function Dock({ items, magnification = 58, distance = 120, className }: DockProps) {
  const mouseX = useMotionValue(Infinity);

  return (
    <div
      onPointerMove={(e) => mouseX.set(e.pageX)}
      onPointerLeave={() => mouseX.set(Infinity)}
      className={cn(
        "edge border-border-strong material inline-flex h-16 items-end gap-2 rounded-2xl px-3 pb-2.5 shadow-lg",
        className,
      )}
    >
      {items.map((item) => (
        <DockIcon key={item.id} item={item} mouseX={mouseX} magnification={magnification} distance={distance} />
      ))}
    </div>
  );
}

function DockIcon({
  item,
  mouseX,
  magnification,
  distance,
}: {
  item: DockItemDef;
  mouseX: MotionValue<number>;
  magnification: number;
  distance: number;
}) {
  const ref = React.useRef<HTMLButtonElement>(null);
  const reduced = useReducedMotion();

  const dist = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const widthSync = useTransform(dist, [-distance, 0, distance], [40, magnification, 40]);
  const size = useSpring(widthSync, { mass: 0.15, stiffness: 220, damping: 16 });

  return (
    <motion.button
      ref={ref}
      type="button"
      title={item.label}
      aria-label={item.label}
      onClick={item.onClick}
      style={reduced ? { width: 40, height: 40 } : { width: size, height: size }}
      className="edge border-border grid shrink-0 cursor-pointer place-items-center rounded-xl bg-surface text-fg shadow-xs transition-colors hover:border-border-strong hover:bg-accent-soft hover:text-accent-ink focus-ring"
    >
      <span className="[&>svg]:size-5">{item.icon}</span>
    </motion.button>
  );
}
