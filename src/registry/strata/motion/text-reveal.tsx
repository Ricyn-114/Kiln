import { motion } from "motion/react";
import { cn } from "@/registry/strata/lib/utils";
import { useReducedMotion } from "@/registry/strata/hooks/use-reduced-motion";

export interface TextRevealProps {
  text: string;
  stagger?: number;
  duration?: number;
  className?: string;
}

export function TextReveal({ text, stagger = 0.045, duration = 0.45, className }: TextRevealProps) {
  const reduced = useReducedMotion();
  const words = text.split(/\s+/);

  return (
    <span className={cn("inline-flex flex-wrap gap-x-[0.28em] gap-y-1", className)}>
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`} className="inline-block overflow-hidden">
          <motion.span
            className="inline-block"
            initial={reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: "100%" }}
            animate={{ opacity: 1, y: "0%" }}
            transition={{
              duration: reduced ? 0 : duration,
              delay: reduced ? 0 : idx * stagger,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
