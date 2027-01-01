import * as React from "react";
import { cn } from "@/registry/strata/lib/utils";
import { useReducedMotion } from "@/registry/strata/hooks/use-reduced-motion";

export interface MeshGradientProps extends React.HTMLAttributes<HTMLDivElement> {
  opacity?: number;
  animate?: boolean;
  speed?: number;
}

export function MeshGradient({ opacity = 0.65, animate = true, speed = 1, className, ...props }: MeshGradientProps) {
  const reduced = useReducedMotion();
  const dur = Math.max(6, 20 / Math.max(0.1, speed));

  return (
    <div
      aria-hidden
      data-slot="bg-mesh"
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
      {...props}
    >
      <style>{`
        @keyframes strata-mesh-drift {
          0%, 100% { transform: scale(1.06) translate(0%, 0%); }
          33% { transform: scale(1.12) translate(2%, -3%); }
          66% { transform: scale(1.08) translate(-3%, 2%); }
        }
      `}</style>
      <div
        className="absolute inset-0"
        style={{
          opacity,
          backgroundImage: [
            "radial-gradient(at 18% 22%, color-mix(in oklch, var(--color-accent) 62%, transparent) 0px, transparent 52%)",
            "radial-gradient(at 82% 18%, color-mix(in oklch, var(--color-accent-2) 55%, transparent) 0px, transparent 50%)",
            "radial-gradient(at 68% 82%, color-mix(in oklch, var(--color-info) 48%, transparent) 0px, transparent 55%)",
            "radial-gradient(at 15% 84%, color-mix(in oklch, var(--color-warning) 35%, transparent) 0px, transparent 48%)",
          ].join(", "),
          animation: animate && !reduced ? `strata-mesh-drift ${dur}s ease-in-out infinite` : undefined,
        }}
      />
    </div>
  );
}
