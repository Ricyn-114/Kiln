import * as React from "react";
import { cn } from "@/registry/strata/lib/utils";
import { useReducedMotion } from "@/registry/strata/hooks/use-reduced-motion";

export interface FluidWavesProps extends React.HTMLAttributes<HTMLCanvasElement> {
  speed?: number;
  scale?: number;
  opacity?: number;
}

const VERT = `
attribute vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }
`;

const FRAG = `
precision mediump float;
uniform vec2 u_res;
uniform float u_time;
uniform float u_scale;
uniform vec3 u_c1;
uniform vec3 u_c2;
uniform vec3 u_bg;

void main() {
  vec2 uv = gl_FragCoord.xy / u_res.xy;
  vec2 p = (uv - 0.5) * u_scale;
  float t = u_time;
  for (int i = 1; i < 4; i++) {
    float fi = float(i);
    p.x += 0.35 / fi * sin(fi * 2.2 * p.y + t * 0.7);
    p.y += 0.35 / fi * cos(fi * 2.2 * p.x + t * 0.55);
  }
  float m1 = 0.5 + 0.5 * sin(p.x + p.y);
  float m2 = 0.5 + 0.5 * cos(p.x - p.y * 1.3);
  vec3 col = mix(u_bg, u_c1, m1 * 0.55);
  col = mix(col, u_c2, m2 * 0.42);
  gl_FragColor = vec4(col, 1.0);
}
`;

function parseCssColor(
  style: CSSStyleDeclaration,
  prop: string,
  fallback: [number, number, number],
): [number, number, number] {
  const probe = document.createElement("canvas");
  probe.width = 1;
  probe.height = 1;
  const ctx = probe.getContext("2d");
  if (!ctx) return fallback;
  const val = style.getPropertyValue(prop).trim();
  if (!val) return fallback;
  ctx.fillStyle = val;
  ctx.fillRect(0, 0, 1, 1);
  const d = ctx.getImageData(0, 0, 1, 1).data;
  return [d[0] / 255, d[1] / 255, d[2] / 255];
}

export function FluidWaves({ speed = 0.6, scale = 2.4, opacity = 0.75, className, ...props }: FluidWavesProps) {
  const ref = React.useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  React.useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", { alpha: true, antialias: false });
    if (!gl) {
      canvas.style.background = "radial-gradient(ellipse at 90% 10%, var(--color-accent-2), transparent 68%), linear-gradient(120deg, var(--color-accent), var(--color-bg))";
      return () => { canvas.style.background = ""; };
    }

    const compile = (type: number, src: string) => {
      const sh = gl.createShader(type);
      if (!sh) return null;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      return gl.getShaderParameter(sh, gl.COMPILE_STATUS) ? sh : null;
    };
    const vs = compile(gl.VERTEX_SHADER, VERT);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) return;
    const prog = gl.createProgram();
    if (!prog) return;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "a_pos");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, "u_res");
    const uTime = gl.getUniformLocation(prog, "u_time");
    const uScale = gl.getUniformLocation(prog, "u_scale");
    const uC1 = gl.getUniformLocation(prog, "u_c1");
    const uC2 = gl.getUniformLocation(prog, "u_c2");
    const uBg = gl.getUniformLocation(prog, "u_bg");

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const resize = () => {
      const r = canvas.getBoundingClientRect();
      const width = Math.max(1, Math.round(r.width * dpr));
      const height = Math.max(1, Math.round(r.height * dpr));
      if (width !== canvas.width) canvas.width = width;
      if (height !== canvas.height) canvas.height = height;
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();

    let visible = true;
    let raf = 0;
    const start = performance.now();
    // Resume on re-entry and repaint a still frame after resizing in reduced motion.
    const refresh = () => {
      cancelAnimationFrame(raf);
      if (visible) render(performance.now());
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

    let palette = "";
    let colorsDirty = true;
    let frameCount = 0;

    const syncColors = () => {
      const style = getComputedStyle(canvas);
      const colors = ["--color-accent", "--color-accent-2", "--color-bg"]
        .map((key) => style.getPropertyValue(key))
        .join("|");
      if (colors !== palette) {
        palette = colors;
        gl.uniform3fv(uC1, parseCssColor(style, "--color-accent", [0.4, 0.35, 0.9]));
        gl.uniform3fv(uC2, parseCssColor(style, "--color-accent-2", [0.2, 0.75, 0.85]));
        gl.uniform3fv(uBg, parseCssColor(style, "--color-bg", [0.08, 0.08, 0.12]));
      }
      colorsDirty = false;
      frameCount = 0;
    };

    const mo = new MutationObserver(() => {
      colorsDirty = true;
      if (visible && reduced) refresh();
    });
    const attrFilter = ["data-theme", "data-mode", "style", "class"];
    mo.observe(document.documentElement, { attributes: true, attributeFilter: attrFilter });
    const themeHost = canvas.closest("[data-theme]");
    if (themeHost && themeHost !== document.documentElement) {
      mo.observe(themeHost, { attributes: true, attributeFilter: attrFilter });
    }

    syncColors();

    const render = (now: number) => {
      const t = ((now - start) / 1000) * speed;
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, reduced ? 1.2 : t);
      gl.uniform1f(uScale, scale);
      if (colorsDirty || frameCount >= 30) {
        syncColors();
      } else {
        frameCount += 1;
      }
      gl.drawArrays(gl.TRIANGLES, 0, 6);
      if (visible && !reduced) raf = requestAnimationFrame(render);
    };
    render(start);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      mo.disconnect();
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.deleteBuffer(buf);
    };
  }, [speed, scale, reduced]);

  return (
    <canvas
      ref={ref}
      aria-hidden
      data-slot="bg-fluid-waves"
      style={{ opacity }}
      className={cn("pointer-events-none absolute inset-0 size-full", className)}
      {...props}
    />
  );
}
