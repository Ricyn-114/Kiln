import type { FontId } from "./types";

export interface FontDef {
  id: FontId;
  label: string;
  /** CSS font-family stack. */
  stack: string;
  kind: "sans" | "serif" | "mono" | "display";
  /** npm package that ships the webfont (all SIL OFL 1.1). */
  pkg?: string;
  /** Import specifier to load the font with fontsource. */
  import?: string;
}

const sansFallback = `ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif`;
const serifFallback = `ui-serif, Georgia, "Times New Roman", serif`;
const monoFallback = `ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace`;

export const fonts: Record<FontId, FontDef> = {
  inter: { id: "inter", label: "Inter", kind: "sans", stack: `"Inter Variable", ${sansFallback}`, pkg: "@fontsource-variable/inter", import: "@fontsource-variable/inter" },
  "inter-tight": { id: "inter-tight", label: "Inter Tight", kind: "sans", stack: `"Inter Tight Variable", ${sansFallback}`, pkg: "@fontsource-variable/inter-tight", import: "@fontsource-variable/inter-tight" },
  geist: { id: "geist", label: "Geist", kind: "sans", stack: `"Geist Variable", ${sansFallback}`, pkg: "@fontsource-variable/geist", import: "@fontsource-variable/geist" },
  "geist-mono": { id: "geist-mono", label: "Geist Mono", kind: "mono", stack: `"Geist Mono Variable", ${monoFallback}`, pkg: "@fontsource-variable/geist-mono", import: "@fontsource-variable/geist-mono" },
  "dm-sans": { id: "dm-sans", label: "DM Sans", kind: "sans", stack: `"DM Sans Variable", ${sansFallback}`, pkg: "@fontsource-variable/dm-sans", import: "@fontsource-variable/dm-sans" },
  nunito: { id: "nunito", label: "Nunito", kind: "sans", stack: `"Nunito Variable", ${sansFallback}`, pkg: "@fontsource-variable/nunito", import: "@fontsource-variable/nunito" },
  "space-grotesk": { id: "space-grotesk", label: "Space Grotesk", kind: "sans", stack: `"Space Grotesk Variable", ${sansFallback}`, pkg: "@fontsource-variable/space-grotesk", import: "@fontsource-variable/space-grotesk" },
  fraunces: { id: "fraunces", label: "Fraunces", kind: "serif", stack: `"Fraunces Variable", ${serifFallback}`, pkg: "@fontsource-variable/fraunces", import: "@fontsource-variable/fraunces" },
  newsreader: { id: "newsreader", label: "Newsreader", kind: "serif", stack: `"Newsreader Variable", ${serifFallback}`, pkg: "@fontsource-variable/newsreader", import: "@fontsource-variable/newsreader" },
  "instrument-serif": { id: "instrument-serif", label: "Instrument Serif", kind: "serif", stack: `"Instrument Serif", ${serifFallback}`, pkg: "@fontsource/instrument-serif", import: "@fontsource/instrument-serif" },
  cormorant: { id: "cormorant", label: "Cormorant Garamond", kind: "serif", stack: `"Cormorant Garamond Variable", ${serifFallback}`, pkg: "@fontsource-variable/cormorant-garamond", import: "@fontsource-variable/cormorant-garamond" },
  "jetbrains-mono": { id: "jetbrains-mono", label: "JetBrains Mono", kind: "mono", stack: `"JetBrains Mono Variable", ${monoFallback}`, pkg: "@fontsource-variable/jetbrains-mono", import: "@fontsource-variable/jetbrains-mono" },
  "ibm-plex-mono": { id: "ibm-plex-mono", label: "IBM Plex Mono", kind: "mono", stack: `"IBM Plex Mono", ${monoFallback}`, pkg: "@fontsource/ibm-plex-mono", import: "@fontsource/ibm-plex-mono" },
  silkscreen: { id: "silkscreen", label: "Silkscreen", kind: "display", stack: `"Silkscreen", ${monoFallback}`, pkg: "@fontsource/silkscreen", import: "@fontsource/silkscreen" },
  system: { id: "system", label: "System UI", kind: "sans", stack: sansFallback },
};

export const fontList = Object.values(fonts);
