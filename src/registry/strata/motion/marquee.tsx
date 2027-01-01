import * as React from "react";
import { cn } from "@/registry/strata/lib/utils";
import { useReducedMotion } from "@/registry/strata/hooks/use-reduced-motion";

export interface MarqueeProps {
  children: React.ReactNode;
  speed?: number;
  reverse?: boolean;
  pauseOnHover?: boolean;
  className?: string;
}

export function Marquee({
  children,
  speed = 24,
  reverse = false,
  pauseOnHover = true,
  className,
}: MarqueeProps) {
  const reduced = useReducedMotion();
  return (
    <div
      data-slot="marquee"
      className={cn(
        "group relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]",
        className,
      )}
    >
      <style>{`
        @keyframes strata-marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
      <div
        className={cn("flex shrink-0 gap-4", pauseOnHover && "group-hover:[animation-play-state:paused]")}
        style={{
          animation: reduced
            ? undefined
            : `strata-marquee ${speed}s linear infinite ${reverse ? "reverse" : "normal"}`,
        }}
      >
        <div className="flex shrink-0 items-center gap-4">{children}</div>
        <div aria-hidden className="flex shrink-0 items-center gap-4">
          {children}
        </div>
      </div>
    </div>
  );
}
