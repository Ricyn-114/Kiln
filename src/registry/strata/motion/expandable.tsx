import * as React from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/registry/strata/lib/utils";
import { useReducedMotion } from "@/registry/strata/hooks/use-reduced-motion";

export interface ExpandableProps {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  defaultOpen?: boolean;
  children: React.ReactNode;
  className?: string;
}

export function Expandable({ title, subtitle, defaultOpen = false, children, className }: ExpandableProps) {
  const [open, setOpen] = React.useState(defaultOpen);
  const reduced = useReducedMotion();

  return (
    <div className={cn("edge border-border overflow-hidden rounded-xl bg-surface shadow-xs", className)}>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="flex w-full cursor-pointer items-center justify-between gap-4 px-4 py-3.5 text-left transition-ui hover:bg-hover focus-ring"
      >
        <div>
          <div className="text-sm font-medium text-fg">{title}</div>
          {subtitle && <div className="mt-0.5 text-xs text-fg-muted">{subtitle}</div>}
        </div>
        <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: reduced ? 0 : 0.2 }}>
          <ChevronDown className="size-4 text-fg-muted" />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: reduced ? 0.01 : 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="edge-t border-border px-4 py-3.5 text-xs leading-relaxed text-fg-muted">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
