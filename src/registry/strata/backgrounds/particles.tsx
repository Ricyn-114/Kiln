import * as React from "react";
import { cn } from "@/registry/strata/lib/utils";
import { useReducedMotion } from "@/registry/strata/hooks/use-reduced-motion";

export interface ParticlesProps extends React.HTMLAttributes<HTMLCanvasElement> {
  density?: number;
  speed?: number;
  linkDistance?: number;
  opacity?: number;
}

export function Particles({
  density = 55,
  speed = 0.6,
  linkDistance = 120,
  opacity = 0.55,
  className,
  ...props
}: ParticlesProps) {
  const ref = React.useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  React.useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let visible = true;
    let raf = 0;
    const pointer = { x: -9999, y: -9999 };

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      const width = Math.max(1, Math.round(r.width * dpr));
      const height = Math.max(1, Math.round(r.height * dpr));
      if (width !== canvas.width) canvas.width = width;
      if (height !== canvas.height) canvas.height = height;
    };
    resize();

    const pts = Array.from({ length: density }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * speed * dpr,
      vy: (Math.random() - 0.5) * speed * dpr,
    }));

    const parent = canvas.parentElement;
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      pointer.x = (e.clientX - r.left) * dpr;
      pointer.y = (e.clientY - r.top) * dpr;
    };
    const onLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };
    parent?.addEventListener("pointermove", onMove, { passive: true });
    parent?.addEventListener("pointerleave", onLeave);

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
      const { width, height } = canvas;
      resize();
      for (const p of pts) {
        p.x *= canvas.width / width;
        p.y *= canvas.height / height;
      }
      refresh();
    });
    ro.observe(canvas);

    const maxD = linkDistance * dpr;
    const draw = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      const style = getComputedStyle(canvas);
      const accent = style.getPropertyValue("--color-accent").trim() || "#6366f1";
      const fg = style.getPropertyValue("--color-fg").trim() || "#888888";

      for (const p of pts) {
        if (!reduced) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > w) { p.vx *= -1; p.x = Math.min(w, Math.max(0, p.x)); }
          if (p.y < 0 || p.y > h) { p.vy *= -1; p.y = Math.min(h, Math.max(0, p.y)); }
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist > 0 && dist < 90 * dpr) {
            p.x += (dx / dist) * 1.4 * dpr;
            p.y += (dy / dist) * 1.4 * dpr;
          }
        }
      }

      ctx.strokeStyle = fg;
      ctx.lineWidth = 1 * dpr;
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const d = Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y);
          if (d < maxD) {
            ctx.globalAlpha = (1 - d / maxD) * opacity * 0.45;
            ctx.beginPath();
            ctx.moveTo(pts[i].x, pts[i].y);
            ctx.lineTo(pts[j].x, pts[j].y);
            ctx.stroke();
          }
        }
      }

      ctx.fillStyle = accent;
      ctx.globalAlpha = opacity;
      for (const p of pts) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.8 * dpr, 0, Math.PI * 2);
        ctx.fill();
      }

      if (visible && !reduced) raf = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      parent?.removeEventListener("pointermove", onMove);
      parent?.removeEventListener("pointerleave", onLeave);
    };
  }, [density, speed, linkDistance, opacity, reduced]);

  return (
    <canvas
      ref={ref}
      aria-hidden
      data-slot="bg-particles"
      className={cn("pointer-events-none absolute inset-0 size-full", className)}
      {...props}
    />
  );
}
