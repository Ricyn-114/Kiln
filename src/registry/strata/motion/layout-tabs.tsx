import * as React from "react";
import { motion } from "motion/react";
import { cn } from "@/registry/strata/lib/utils";
import { useReducedMotion } from "@/registry/strata/hooks/use-reduced-motion";

export interface LayoutTabOption {
  id: string;
  label: string;
}

export interface LayoutTabsProps {
  items: LayoutTabOption[];
  value: string;
  onChange: (id: string) => void;
  stiffness?: number;
  damping?: number;
  className?: string;
}

export function LayoutTabs({
  items,
  value,
  onChange,
  stiffness = 420,
  damping = 34,
  className,
}: LayoutTabsProps) {
  const id = React.useId();
  const reduced = useReducedMotion();

  return (
    <div
      role="tablist"
      onKeyDown={event => {
        const tabs = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>('button[role="tab"]'));
        const index = tabs.indexOf(event.target as HTMLButtonElement);
        if (index < 0) return;
        let next: number;
        switch (event.key) {
          case "ArrowRight": next = (index + 1) % tabs.length; break;
          case "ArrowLeft": next = (index + tabs.length - 1) % tabs.length; break;
          case "Home": next = 0; break;
          case "End": next = tabs.length - 1; break;
          default: return;
        }
        event.preventDefault();
        tabs[next].focus({ preventScroll: true });
        onChange(items[next].id);
      }}
      className={cn("edge border-border inline-flex items-center gap-1 rounded-lg bg-surface-2 p-1", className)}
    >
      {items.map((item) => {
        const active = item.id === value;
        return (
          <button
            key={item.id}
            role="tab"
            tabIndex={active ? 0 : -1}
            type="button"
            aria-selected={active}
            onClick={() => onChange(item.id)}
            className={cn(
              "relative cursor-pointer rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors focus-ring",
              active ? "text-fg" : "text-fg-muted hover:text-fg",
            )}
          >
            {active && (
              <motion.span
                layoutId={`strata-pill-${id}`}
                transition={reduced ? { duration: 0 } : { type: "spring", stiffness, damping }}
                className="edge border-border absolute inset-0 rounded-md bg-surface shadow-xs"
              />
            )}
            <span className="relative z-10">{item.label}</span>
          </button>
        );
      })}
    </div>
  );
}
