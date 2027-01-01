import * as React from "react";
import { cn } from "@/registry/strata/lib/utils";
import { useReducedMotion } from "@/registry/strata/hooks/use-reduced-motion";

export interface SoftBlobsProps extends React.HTMLAttributes<HTMLDivElement> {
  opacity?: number;
  speed?: number;
  blur?: number;
}

export function SoftBlobs({ opacity = 0.45, speed = 0.8, blur = 64, className, ...props }: SoftBlobsProps) {
  const reduced = useReducedMotion();
  const dur = Math.max(6, 16 / Math.max(0.1, speed));

  return (
    <div
      aria-hidden
      data-slot="bg-soft-blobs"
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
      {...props}
    >
      <style>{`
        @keyframes strata-blob-float {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(24px, -18px) scale(1.08); }
        }
      `}</style>
      <div className="absolute inset-0" style={{ opacity, filter: `blur(${blur}px)` }}>
        <div
          className="absolute top-[10%] left-[12%] size-72 rounded-full bg-accent"
          style={{ animation: reduced ? undefined : `strata-blob-float ${dur}s ease-in-out infinite` }}
        />
        <div
          className="absolute right-[10%] bottom-[12%] size-80 rounded-full bg-accent-2"
          style={{ animation: reduced ? undefined : `strata-blob-float ${dur * 1.3}s ease-in-out infinite reverse` }}
        />
      </div>
    </div>
  );
}
