import * as React from "react";
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotion } from "@/registry/strata/hooks/use-reduced-motion";

export interface PageTransitionProps {
  pageKey: string | number;
  variant?: "fade" | "slide" | "scale";
  duration?: number;
  children: React.ReactNode;
  className?: string;
}

export function PageTransition({
  pageKey,
  variant = "slide",
  duration = 0.28,
  children,
  className,
}: PageTransitionProps) {
  const reduced = useReducedMotion();
  const initial =
    reduced || variant === "fade"
      ? { opacity: 0 }
      : variant === "scale"
        ? { opacity: 0, scale: 0.97 }
        : { opacity: 0, y: 12 };
  const exit =
    reduced || variant === "fade"
      ? { opacity: 0 }
      : variant === "scale"
        ? { opacity: 0, scale: 0.97 }
        : { opacity: 0, y: -10 };

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pageKey}
        initial={initial}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={exit}
        transition={{ duration: reduced ? 0.01 : duration, ease: [0.16, 1, 0.3, 1] }}
        className={className}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
