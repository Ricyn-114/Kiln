import * as React from "react";
import { cn } from "@/registry/strata/lib/utils";
import { useReducedMotion } from "@/registry/strata/hooks/use-reduced-motion";

export interface StarfieldProps extends React.HTMLAttributes<HTMLCanvasElement> {
  count?: number;
  speed?: number;
  opacity?: number;
}

export function Starfield({ count = 140, speed = 0.5, opacity = 0.8, className, ...props }: StarfieldProps) {
  const ref = React.useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  React.useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let visible = true;
    let raf = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      const width = Math.max(1, Math.round(r.width * dpr));
      const height = Math.max(1, Math.round(r.height * dpr));
      if (width !== canvas.width) canvas.width = width;
      if (height !== canvas.height) canvas.height = height;
    };
    resize();

    const stars = Array.from({ length: count }, () => ({
      x: Math.random() - 0.5,
      y: Math.random() - 0.5,
      z: Math.random(),
    }));

    // Resume on re-entry and repaint a still frame after resizing in reduced motion.
    const refresh = () => {
      cancelAnimationFrame(raf);
      if (visible) draw();
    };
    const io = new IntersectionObserver(entries => {
      visible = entries[entries.length - 1].isIntersecting;
      refresh();
    });
    io.observe(canvas);
    const ro = new ResizeObserver(() => {
      resize();
      refresh();
    });
    ro.observe(canvas);

    const draw = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      const fg = getComputedStyle(canvas).getPropertyValue("--color-fg").trim() || "#ffffff";
      ctx.fillStyle = fg;

      const cx = w / 2;
      const cy = h / 2;
      for (const s of stars) {
        if (!reduced) {
          s.z -= 0.0025 * speed;
          if (s.z <= 0.02) {
            s.x = Math.random() - 0.5;
            s.y = Math.random() - 0.5;
            s.z = 1;
          }
        }
        const px = cx + (s.x / s.z) * (w * 0.55);
        const py = cy + (s.y / s.z) * (h * 0.55);
        const rad = (0.65 + (1 - s.z) * 1.7) * dpr;
        if (px >= 0 && px <= w && py >= 0 && py <= h) {
          ctx.globalAlpha = Math.min(1, (1 - s.z * .78) * opacity);
          ctx.beginPath();
          ctx.arc(px, py, rad, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      if (visible && !reduced) raf = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
    };
  }, [count, speed, opacity, reduced]);

  return (
    <canvas
      ref={ref}
      aria-hidden
      data-slot="bg-starfield"
      className={cn("pointer-events-none absolute inset-0 size-full", className)}
      {...props}
    />
  );
}
