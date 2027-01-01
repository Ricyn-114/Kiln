import { fonts } from "./fonts";
import type { ColorSet, Mode, ThemeConfig, TokenVars } from "./types";

const px = (n: number) => `${+n.toFixed(3)}px`;
const rem = (n: number) => `${+(n / 16).toFixed(4)}rem`;

const colorKeys: Record<keyof ColorSet, string> = {
  bg: "--color-bg",
  surface: "--color-surface",
  surface2: "--color-surface-2",
  overlay: "--color-overlay",
  fg: "--color-fg",
  fgMuted: "--color-fg-muted",
  fgSubtle: "--color-fg-subtle",
  border: "--color-border",
  borderStrong: "--color-border-strong",
  accent: "--color-accent",
  accentFg: "--color-accent-fg",
  accentInk: "--color-accent-ink",
  accent2: "--color-accent-2",
  success: "--color-success",
  warning: "--color-warning",
  danger: "--color-danger",
  info: "--color-info",
  scrim: "--color-scrim",
};

/** Color tokens for one mode. */
export function colorVars(colors: ColorSet): TokenVars {
  const out: TokenVars = {};
  for (const [k, v] of Object.entries(colors)) {
    const name = colorKeys[k as keyof ColorSet];
    if (name && v) out[name as `--${string}`] = v;
  }
  out["--color-accent-ink"] = colors.accentInk ?? colors.accent;
  return out;
}

/** Shadows for the theme's elevation style. Uses --color-shadow so it adapts per mode. */
export function elevationVars(theme: ThemeConfig, mode: Mode): TokenVars {
  const { style, strength: s } = theme.elevation;
  const dark = mode === "dark";
  const a = (v: number) => +(Math.min(1, v * s * (dark ? 1.8 : 1))).toFixed(3);
  const sh = (alpha: number) => `oklch(0.2 0.02 260 / ${a(alpha)})`;
  const hi = dark ? "oklch(1 0 0 / 0.06)" : "oklch(1 0 0 / 0.7)";

  switch (style) {
    case "none":
      return {
        "--elevation-xs": "none",
        "--elevation-sm": "none",
        "--elevation-md": "none",
        "--elevation-lg": "none",
        "--elevation-xl": "none",
        "--elevation-inset": "none",
      };
    case "hard": {
      const c = "var(--color-shadow, var(--color-border-strong))";
      const o = (n: number) => px(Math.round(n * Math.max(0.5, s)));
      return {
        "--elevation-xs": `${o(1)} ${o(1)} 0 0 ${c}`,
        "--elevation-sm": `${o(2)} ${o(2)} 0 0 ${c}`,
        "--elevation-md": `${o(4)} ${o(4)} 0 0 ${c}`,
        "--elevation-lg": `${o(6)} ${o(6)} 0 0 ${c}`,
        "--elevation-xl": `${o(10)} ${o(10)} 0 0 ${c}`,
        "--elevation-inset": `inset ${o(2)} ${o(2)} 0 0 ${c}`,
      };
    }
    case "bevel": {
      const light = dark ? "oklch(1 0 0 / 0.22)" : "oklch(1 0 0 / 0.95)";
      const darkEdge = dark ? "oklch(0 0 0 / 0.55)" : "oklch(0.35 0 0 / 0.55)";
      const bevel = `inset 1px 1px 0 ${light}, inset -1px -1px 0 ${darkEdge}`;
      return {
        "--elevation-xs": bevel,
        "--elevation-sm": bevel,
        "--elevation-md": `${bevel}, 2px 2px 0 oklch(0 0 0 / ${dark ? 0.5 : 0.25})`,
        "--elevation-lg": `${bevel}, 3px 3px 0 oklch(0 0 0 / ${dark ? 0.55 : 0.3})`,
        "--elevation-xl": `${bevel}, 4px 4px 0 oklch(0 0 0 / ${dark ? 0.6 : 0.35})`,
        "--elevation-inset": `inset 1px 1px 0 ${darkEdge}, inset -1px -1px 0 ${light}`,
      };
    }
    case "clay": {
      const top = dark ? "oklch(1 0 0 / 0.07)" : "oklch(1 0 0 / 0.8)";
      const bottom = dark ? "oklch(0 0 0 / 0.3)" : "oklch(0.3 0.04 280 / 0.08)";
      const inner = `inset 0 1.5px 0 ${top}, inset 0 -2px 0 ${bottom}`;
      return {
        "--elevation-xs": `${inner}, 0 1px 2px ${sh(0.06)}`,
        "--elevation-sm": `${inner}, 0 4px 10px -4px ${sh(0.14)}`,
        "--elevation-md": `${inner}, 0 12px 24px -10px ${sh(0.2)}`,
        "--elevation-lg": `${inner}, 0 24px 40px -16px ${sh(0.26)}`,
        "--elevation-xl": `${inner}, 0 40px 70px -24px ${sh(0.32)}`,
        "--elevation-inset": `inset 0 2px 6px ${sh(0.12)}, inset 0 -1px 0 ${top}`,
      };
    }
    case "crisp": {
      const ring = dark ? "oklch(1 0 0 / 0.06)" : "oklch(0.2 0.01 260 / 0.06)";
      const inner = dark ? `, inset 0 1px 0 ${hi}` : "";
      return {
        "--elevation-xs": `0 0 0 1px ${ring}, 0 1px 1px ${sh(0.05)}${inner}`,
        "--elevation-sm": `0 0 0 1px ${ring}, 0 1px 2px ${sh(0.08)}${inner}`,
        "--elevation-md": `0 0 0 1px ${ring}, 0 2px 4px ${sh(0.06)}, 0 6px 16px -4px ${sh(0.12)}${inner}`,
        "--elevation-lg": `0 0 0 1px ${ring}, 0 4px 8px ${sh(0.06)}, 0 16px 32px -8px ${sh(0.18)}${inner}`,
        "--elevation-xl": `0 0 0 1px ${ring}, 0 8px 16px ${sh(0.08)}, 0 32px 64px -16px ${sh(0.28)}${inner}`,
        "--elevation-inset": `inset 0 1px 2px ${sh(0.1)}`,
      };
    }
    case "soft":
    default:
      return {
        "--elevation-xs": `0 1px 2px ${sh(0.05)}`,
        "--elevation-sm": `0 1px 2px ${sh(0.06)}, 0 2px 6px -2px ${sh(0.08)}`,
        "--elevation-md": `0 2px 4px -1px ${sh(0.06)}, 0 8px 20px -6px ${sh(0.12)}`,
        "--elevation-lg": `0 4px 8px -2px ${sh(0.06)}, 0 20px 40px -12px ${sh(0.18)}`,
        "--elevation-xl": `0 8px 16px -4px ${sh(0.08)}, 0 36px 72px -20px ${sh(0.28)}`,
        "--elevation-inset": `inset 0 1px 3px ${sh(0.08)}`,
      };
  }
}

/** Typography, shape, density, material and motion tokens (mode independent). */
export function structureVars(theme: ThemeConfig): TokenVars {
  const t = theme.typography;
  const b = t.baseSize;
  const s = t.scale;
  const lg = b * 1.125;
  const steps = [lg * s, lg * s ** 2, lg * s ** 3, lg * s ** 4, lg * s ** 5, lg * s ** 6];
  const r = theme.shape.radius;
  const [x1, y1, x2, y2] = theme.motion.easing;
  const d = theme.motion.duration;

  const vars: TokenVars = {
    "--font-sans": fonts[t.sans].stack,
    "--font-display": fonts[t.display].stack,
    "--font-mono": fonts[t.mono].stack,
    "--font-weight-body": String(t.bodyWeight),
    "--font-weight-display": String(t.displayWeight),
    "--tracking-display": `${t.displayTracking}em`,
    "--display-case": t.displayCase,
    "--label-case": t.labelCase,
    "--tracking-label": `${t.labelTracking}em`,
    "--leading-body": String(t.lineHeight),

    "--text-2xs": rem(Math.max(10, b * 0.7)),
    "--text-2xs--line-height": "1.4",
    "--text-xs": rem(Math.max(11, b * 0.8)),
    "--text-xs--line-height": "1.45",
    "--text-sm": rem(Math.max(12.5, b * 0.9)),
    "--text-sm--line-height": "1.5",
    "--text-base": rem(b),
    "--text-base--line-height": String(t.lineHeight),
    "--text-lg": rem(lg),
    "--text-lg--line-height": "1.45",
    "--text-xl": rem(steps[0]),
    "--text-xl--line-height": "1.35",
    "--text-2xl": rem(steps[1]),
    "--text-2xl--line-height": "1.25",
    "--text-3xl": rem(steps[2]),
    "--text-3xl--line-height": "1.15",
    "--text-4xl": rem(steps[3]),
    "--text-4xl--line-height": "1.08",
    "--text-5xl": rem(steps[4]),
    "--text-5xl--line-height": "1.02",
    "--text-6xl": rem(steps[5]),
    "--text-6xl--line-height": "1",

    "--radius-xs": px(Math.round(r * 0.35)),
    "--radius-sm": px(Math.round(r * 0.6)),
    "--radius-md": px(r),
    "--radius-lg": px(Math.round(r * 1.4)),
    "--radius-xl": px(Math.round(r * 1.9)),
    "--radius-2xl": px(Math.round(r * 2.6)),
    "--border-width": px(theme.shape.borderWidth),

    "--spacing": rem(4 * theme.density),

    "--material-alpha": String(theme.material.alpha),
    "--material-blur": px(theme.material.blur),
    "--noise-opacity": String(theme.material.noise),

    "--duration-fast": `${Math.round(d * 0.6)}ms`,
    "--duration-base": `${Math.round(d)}ms`,
    "--duration-slow": `${Math.round(d * 1.8)}ms`,
    "--ease-standard": `cubic-bezier(${x1}, ${y1}, ${x2}, ${y2})`,
    "--ease-out": "cubic-bezier(0.16, 1, 0.3, 1)",
    "--ease-in-out": "cubic-bezier(0.65, 0, 0.35, 1)",
    "--spring-stiffness": String(theme.motion.spring.stiffness),
    "--spring-damping": String(theme.motion.spring.damping),
  };
  return vars;
}

/** How pressable controls react on :active — depends on elevation style. */
export function pressVars(theme: ThemeConfig): TokenVars {
  switch (theme.elevation.style) {
    case "hard":
      return { "--press-translate": "2px 2px", "--press-scale": "1", "--press-shadow": "0 0 0 0 transparent" };
    case "bevel":
      return { "--press-translate": "1px 1px", "--press-scale": "1", "--press-shadow": "var(--elevation-inset)" };
    case "clay":
      return { "--press-translate": "0 1px", "--press-scale": "0.97", "--press-shadow": "var(--elevation-inset)" };
    case "none":
      return { "--press-translate": "0 1px", "--press-scale": "1", "--press-shadow": "none" };
    default:
      return { "--press-translate": "0 0.5px", "--press-scale": "0.98", "--press-shadow": "var(--elevation-xs)" };
  }
}

/** Every CSS variable for a theme in a given mode. */
export function themeToVars(theme: ThemeConfig, mode: Mode): TokenVars {
  return {
    ...structureVars(theme),
    ...pressVars(theme),
    ...colorVars(theme.colors[mode]),
    ...elevationVars(theme, mode),
  };
}

const block = (selector: string, vars: TokenVars, extra = "") =>
  `${selector} {\n${Object.entries(vars)
    .map(([k, v]) => `  ${k}: ${v};`)
    .join("\n")}${extra}\n}`;

export interface CssOptions {
  /** Selector for the theme scope. Defaults to `[data-theme="<id>"]`. */
  selector?: string;
  /** Selector for dark mode. Defaults to `<selector>[data-mode="dark"]`. */
  darkSelector?: string;
}

/**
 * CSS for a theme, light + dark. Light values (plus structure) live on the theme
 * selector, dark colors override when `data-mode="dark"` is present.
 */
export function themeToCss(theme: ThemeConfig, opts: CssOptions = {}): string {
  const sel = opts.selector ?? `[data-theme="${theme.id}"]`;
  const darkSel = opts.darkSelector ?? `${sel}[data-mode="dark"]`;
  const lightVars = { ...structureVars(theme), ...pressVars(theme), ...colorVars(theme.colors.light), ...elevationVars(theme, "light") };
  const darkVars = { ...colorVars(theme.colors.dark), ...elevationVars(theme, "dark") };
  return `${block(sel, lightVars, "\n  color-scheme: light;")}\n${block(darkSel, darkVars, "\n  color-scheme: dark;")}\n`;
}

export function themesToCss(themes: ThemeConfig[]): string {
  return themes.map((t) => `/* ${t.name} — ${t.tagline} */\n${themeToCss(t)}`).join("\n");
}

/** Apply a theme imperatively to an element (used for live editing). */
export function applyThemeVars(el: HTMLElement, theme: ThemeConfig, mode: Mode) {
  const vars = themeToVars(theme, mode);
  for (const [k, v] of Object.entries(vars)) el.style.setProperty(k, v);
  el.style.colorScheme = mode;
}
