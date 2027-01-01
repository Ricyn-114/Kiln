import * as React from "react";
import { motion } from "motion/react";
import { useReducedMotion } from "@/registry/strata/hooks/use-reduced-motion";

export interface SpringPressProps {
  children: React.ReactNode;
  hoverScale?: number;
  tapScale?: number;
  stiffness?: number;
  damping?: number;
  className?: string;
}

export function SpringPress({
  children,
  hoverScale = 1.03,
  tapScale = 0.96,
  stiffness = 460,
  damping = 24,
  className,
}: SpringPressProps) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      whileHover={reduced ? undefined : { scale: hoverScale }}
      whileTap={reduced ? undefined : { scale: tapScale }}
      transition={{ type: "spring", stiffness, damping }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
