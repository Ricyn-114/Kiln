import * as React from "react";
import { cn } from "@/registry/strata/lib/utils";
import { useReducedMotion } from "@/registry/strata/hooks/use-reduced-motion";

export interface MatrixRainProps extends React.HTMLAttributes<HTMLCanvasElement> {
  speed?: number;
  fontSize?: number;
  opacity?: number;
}

const CHARS = "01アイウエオカキクケコサシスセソタチツテト#$%&*+-=<>{}";

export function MatrixRain({ speed = 1, fontSize = 14, opacity = 0.42, className, ...props }: MatrixRainProps) {
  const ref = React.useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  React.useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let drops: number[] = [];
    const resize = () => {
      const r = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(r.width));
      canvas.height = Math.max(1, Math.floor(r.height));
      const cols = Math.ceil(canvas.width / fontSize);
      drops = Array.from({ length: cols }, () => Math.floor(Math.random() * (canvas.height / fontSize)));
    };
    resize();

    let visible = true;
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && reduced) step();
    });
    io.observe(canvas);
    const ro = new ResizeObserver(() => {
      resize();
      step();
    });
    ro.observe(canvas);

    const step = () => {
      if (!visible) return;
      const style = getComputedStyle(canvas);
      const bg = style.getPropertyValue("--color-bg").trim() || "#0b110d";
      const accent = style.getPropertyValue("--color-accent").trim() || "#22c55e";

      ctx.fillStyle = bg;
      ctx.globalAlpha = 0.14;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = accent;
      ctx.globalAlpha = opacity;
      ctx.font = `${fontSize}px ${style.getPropertyValue("--font-mono").trim() || "monospace"}`;

      for (let i = 0; i < drops.length; i++) {
        const ch = CHARS[Math.floor(Math.random() * CHARS.length)];
        ctx.fillText(ch, i * fontSize, drops[i] * fontSize);
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.96) drops[i] = 0;
        drops[i] += 1;
      }
    };

    step();
    if (reduced) {
      return () => {
        io.disconnect();
        ro.disconnect();
      };
    }

    const id = window.setInterval(step, Math.max(24, Math.round(65 / Math.max(0.2, speed))));
    return () => {
      window.clearInterval(id);
      io.disconnect();
      ro.disconnect();
    };
  }, [speed, fontSize, opacity, reduced]);

  return (
    <canvas
      ref={ref}
      aria-hidden
      data-slot="bg-matrix-rain"
      className={cn("pointer-events-none absolute inset-0 size-full", className)}
      {...props}
    />
  );
}
