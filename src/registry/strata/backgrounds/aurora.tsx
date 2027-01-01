import * as React from "react";
import { cn } from "@/registry/strata/lib/utils";
import { useReducedMotion } from "@/registry/strata/hooks/use-reduced-motion";

export interface AuroraProps extends React.HTMLAttributes<HTMLDivElement> {
  speed?: number;
  intensity?: number;
  blur?: number;
  colorA?: string;
  colorB?: string;
}

export function Aurora({
  speed = 0.6,
  intensity = 0.85,
  blur = 72,
  colorA = "var(--color-accent)",
  colorB = "var(--color-accent-2)",
  className,
  ...props
}: AuroraProps) {
  const reduced = useReducedMotion();
  const dur = Math.max(4, 18 / Math.max(0.1, speed));

  return (
    <div
      aria-hidden
      data-slot="bg-aurora"
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
      {...props}
    >
      <style>{`
        @keyframes strata-aurora-a {
          0%, 100% { transform: translate(-12%, -10%) rotate(0deg) scale(1); }
          50% { transform: translate(14%, 8%) rotate(22deg) scale(1.15); }
        }
        @keyframes strata-aurora-b {
          0%, 100% { transform: translate(15%, 10%) rotate(0deg) scale(1.05); }
          50% { transform: translate(-16%, -12%) rotate(-24deg) scale(0.95); }
        }
      `}</style>
      <div
        className="absolute -inset-24"
        style={{
          opacity: intensity,
          filter: `blur(${blur}px)`,
        }}
      >
        <div
          className="absolute top-[-15%] left-[5%] h-[65%] w-[70%] rounded-full"
          style={{
            background: `radial-gradient(closest-side, ${colorA}, transparent 70%)`,
            animation: reduced ? undefined : `strata-aurora-a ${dur}s ease-in-out infinite`,
          }}
        />
        <div
          className="absolute right-[0%] bottom-[-15%] h-[65%] w-[68%] rounded-full"
          style={{
            background: `radial-gradient(closest-side, ${colorB}, transparent 70%)`,
            animation: reduced ? undefined : `strata-aurora-b ${dur * 1.25}s ease-in-out infinite`,
          }}
        />
      </div>
    </div>
  );
}
