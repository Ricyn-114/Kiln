/**
 * Kiln token model.
 *
 * A ThemeConfig is a small, human-editable description of a visual language.
 * The engine (./engine.ts) expands it into a full set of CSS custom properties
 * that use Tailwind v4's theme namespaces (--color-*, --font-*, --text-*,
 * --radius-*, --spacing …) so the same variables drive Tailwind utilities and
 * plain CSS alike.
 */

export type Mode = "light" | "dark";

export interface ColorSet {
  /** App canvas — the furthest-back layer. */
  bg: string;
  /** Cards, panels, sidebars. */
  surface: string;
  /** Recessed wells, hover fills, secondary panels. */
  surface2: string;
  /** Floating layers: popovers, menus, dialogs, toasts. */
  overlay: string;
  fg: string;
  fgMuted: string;
  fgSubtle: string;
  border: string;
  borderStrong: string;
  accent: string;
  /** Text/icon color on top of `accent`. */
  accentFg: string;
  /** Accent used as text on `bg` (defaults to accent). Set when accent is too light to read. */
  accentInk?: string;
  /** Supporting hue for charts, illustrations and highlights. */
  accent2: string;
  success: string;
  warning: string;
  danger: string;
  info: string;
  /** Modal scrim. */
  scrim?: string;
}

export type FontId =
  | "inter"
  | "inter-tight"
  | "geist"
  | "geist-mono"
  | "dm-sans"
  | "nunito"
  | "space-grotesk"
  | "fraunces"
  | "newsreader"
  | "instrument-serif"
  | "cormorant"
  | "jetbrains-mono"
  | "ibm-plex-mono"
  | "silkscreen"
  | "system";

export type ElevationStyle = "none" | "soft" | "crisp" | "hard" | "bevel" | "clay";

export interface Typography {
  sans: FontId;
  display: FontId;
  mono: FontId;
  /** Root body size in px (13–17). */
  baseSize: number;
  /** Modular ratio for display sizes (1.125–1.414). */
  scale: number;
  bodyWeight: number;
  displayWeight: number;
  /** Letter-spacing for headings, in em. */
  displayTracking: number;
  displayCase: "none" | "uppercase";
  /** Small caps-style labels ("eyebrows"). */
  labelCase: "none" | "uppercase";
  labelTracking: number;
  lineHeight: number;
}

export interface Shape {
  /** Base corner radius in px. sm/lg/xl are derived. */
  radius: number;
  /** Border width in px for themed strokes (`edge` utility). */
  borderWidth: number;
}

export interface Elevation {
  style: ElevationStyle;
  /** 0–2 multiplier for shadow opacity/size. */
  strength: number;
}

export interface Material {
  /** Opacity of surfaces using the `material` utility (0–1). 1 = opaque. */
  alpha: number;
  /** Backdrop blur in px for `material` surfaces. */
  blur: number;
  /** Film-grain overlay strength (0–1). */
  noise: number;
}

export interface MotionTokens {
  /** Base duration in ms; fast = 0.6×, slow = 1.8×. */
  duration: number;
  /** cubic-bezier control points for the standard easing. */
  easing: [number, number, number, number];
  /** Spring used by Motion-powered components. */
  spring: { stiffness: number; damping: number; mass?: number };
}

export interface ThemeBackground {
  /** Registry name of a background effect. */
  id: string;
  props?: Record<string, unknown>;
}

export interface ThemeConfig {
  id: string;
  name: string;
  /** One-line personality. */
  tagline: string;
  /** Design intent — read by humans and AI agents. */
  description: string;
  /** Do/don't guidance that ends up in DESIGN.md. */
  principles: string[];
  tags: string[];
  defaultMode: Mode;
  colors: Record<Mode, ColorSet>;
  typography: Typography;
  shape: Shape;
  /** Spacing multiplier: 0.85 compact → 1.15 airy. */
  density: number;
  elevation: Elevation;
  material: Material;
  motion: MotionTokens;
  background?: ThemeBackground;
}

export type TokenVars = Record<`--${string}`, string>;
