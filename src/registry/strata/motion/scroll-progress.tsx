import * as React from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { cn } from "@/registry/strata/lib/utils";

export interface ScrollProgressProps {
  container?: React.RefObject<HTMLElement | null>;
  className?: string;
}

export function ScrollProgress({ container, className }: ScrollProgressProps) {
  const { scrollYProgress } = useScroll(container ? { container } : undefined);
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 32, restDelta: 0.001 });

  return (
    <motion.div
      aria-hidden
      style={{ scaleX, transformOrigin: "0% 50%" }}
      className={cn("h-1 w-full bg-accent", className)}
    />
  );
}
