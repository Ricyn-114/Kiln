import * as React from "react";
import { motion } from "motion/react";
import { useReducedMotion } from "@/registry/strata/hooks/use-reduced-motion";

export interface FadeInProps {
  children: React.ReactNode;
  direction?: "up" | "down" | "left" | "right" | "none";
  distance?: number;
  delay?: number;
  duration?: number;
  blur?: boolean;
  /** When true (default), animates when scrolled into view; when false, animates immediately on mount. */
  inView?: boolean;
  className?: string;
}

export function FadeIn({
  children,
  direction = "up",
  distance = 16,
  delay = 0,
  duration = 0.45,
  blur = false,
  inView = true,
  className,
}: FadeInProps) {
  const reduced = useReducedMotion();
  const offset =
    reduced || direction === "none"
      ? { x: 0, y: 0 }
      : direction === "up"
        ? { x: 0, y: distance }
        : direction === "down"
          ? { x: 0, y: -distance }
          : direction === "left"
            ? { x: distance, y: 0 }
            : { x: -distance, y: 0 };

  const target = { opacity: 1, x: 0, y: 0, filter: "blur(0px)" };

  return (
    <motion.div
      initial={{ opacity: 0, ...offset, filter: blur && !reduced ? "blur(6px)" : "blur(0px)" }}
      animate={inView ? undefined : target}
      whileInView={inView ? target : undefined}
      viewport={inView ? { once: true, amount: 0.2 } : undefined}
      transition={{ duration: reduced ? 0.01 : duration, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
