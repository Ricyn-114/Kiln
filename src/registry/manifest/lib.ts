import type { RegistryItem } from "./types";

/** Foundations every other item builds on. */
export const libItems: RegistryItem[] = [
  {
    name: "use-reduced-motion",
    title: "useReducedMotion",
    description: "Watches the OS and app preference for reduced animation.",
    category: "Foundation",
    kind: "hook",
    files: ["src/registry/strata/hooks/use-reduced-motion.ts"],
    exports: ["useReducedMotion"],
  },
  {
    name: "utils",
    kind: "lib",
    title: "cn()",
    description: "Class name helper that merges Tailwind classes without conflicts (clsx + tailwind-merge). Same signature as shadcn/ui.",
    category: "Foundation",
    files: ["src/registry/strata/lib/utils.ts"],
    dependencies: ["clsx", "tailwind-merge"],
    exports: ["cn"],
  },
  {
    name: "strata-css",
    kind: "style",
    title: "strata.css",
    description:
      "Tailwind v4 base layer: registers token namespaces, disables the default palette, re-derives mixed colors per theme scope and adds the edge / heading / eyebrow / material / transition-ui / focus-ring utilities.",
    category: "Foundation",
    files: ["src/registry/strata/styles/strata.css"],
    dependencies: ["tailwindcss"],
  },
  {
    name: "tokens",
    kind: "lib",
    title: "Token engine",
    description:
      "Theme model, the 10 built-in themes, and functions that turn a ThemeConfig into CSS variables, DTCG tokens JSON, shadcn CSS, Tailwind CSS and DESIGN.md. Use it for runtime theming or build-time export.",
    category: "Foundation",
    files: [
      "src/registry/strata/lib/tokens/index.ts",
      "src/registry/strata/lib/tokens/types.ts",
      "src/registry/strata/lib/tokens/fonts.ts",
      "src/registry/strata/lib/tokens/engine.ts",
      "src/registry/strata/lib/tokens/exporters.ts",
      "src/registry/strata/lib/tokens/themes/index.ts",
      "src/registry/strata/lib/tokens/themes/paper.ts",
      "src/registry/strata/lib/tokens/themes/graphite.ts",
      "src/registry/strata/lib/tokens/themes/aurora.ts",
      "src/registry/strata/lib/tokens/themes/brutal-terminal.ts",
      "src/registry/strata/lib/tokens/themes/clay-swiss.ts",
      "src/registry/strata/lib/tokens/themes/noir-retro-moss.ts",
    ],
    exports: ["themes", "themeToCss", "themeToVars", "applyThemeVars", "themeToTokens", "themeToDesignMd", "themeToShadcnCss"],
  },
];
