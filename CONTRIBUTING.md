# Kiln — contributor conventions

These rules keep the registry consistent, portable and readable by AI agents.
Read them before adding or changing anything under `src/registry`, `src/demos` or `src/registry/manifest`.

## Layout

```
src/
  registry/
    strata/                 # everything installable (portable, no site imports)
      lib/utils.ts          # cn()
      lib/tokens/           # theme model, built-in themes, exporters
      hooks/                # shared hooks (use-reduced-motion, …)
      styles/strata.css     # Tailwind v4 base layer + semantic utilities
      ui/                   # themed controls and standalone ui/collection/ pieces
      backgrounds/          # background effects and standalone backgrounds/collection/ pieces
      motion/               # motion / interaction     -> kind "motion"
      blocks/               # full pages and theme workbench layouts
    manifest/               # pure-data metadata (no React!) per kind
  demos/shelf/<name>.tsx    # interactive examples for shared primitives
  demos/                    # playground adapters for primitives
  site/                     # the documentation app (never imported by registry code)
```

## Adding a gallery piece

1. Put the portable component in `src/registry/strata/ui/collection/<name>.tsx` or
   `src/registry/strata/backgrounds/collection/<name>.tsx`. Export it by name for consumers
   and as the default export for the preview. Keep its local palette and styles scoped.
2. Add the matching record in `src/registry/manifest/pieces.ts` or its navigation list
   `nav-selection.ts`. Include the two display names, a short interaction hint, search terms,
   public props and real dependencies. Use `relation: "uses"` for packages the component runs
   and `relation: "inspired"` for design references. The library filter reads these credits.
3. Test the main interaction directly in the gallery. Use the same component for the large
   preview, the detail view and the downloaded example. Set the browsing order in
   `src/site/lib/shelf.ts`. The `new arrivals` tag also selects pieces for the arrivals ZIP.

The public catalog is assembled in `src/registry/manifest/index.ts`. It includes the
collection, selected shared primitives and standalone pages. Removing a shared primitive
from the gallery leaves its application imports available. Keep old images and retired
examples in `archive/` outside the site and exported packages.

## Shared primitives and theme conventions

1. **Imports**: only `react`, npm deps listed in the manifest entry, and `@/registry/strata/...`
   (`lib/utils`, `hooks/*`, `ui/*`). Never import from `@/site` or `@/demos`.
   Use the alias exactly like `@/registry/strata/ui/button` — the shadcn CLI rewrites it on install.
2. **Tokens only**. No hex/rgb/oklch literals, no default Tailwind palette (it is disabled).
   Colors: `bg-bg | bg-surface | bg-surface-2 | bg-overlay | text-fg | text-fg-muted | text-fg-subtle |
   border-border | border-border-strong | bg-accent | text-accent-fg | text-accent-ink | bg-accent-soft |
   bg-accent-hover | bg-hover | bg-active | text-success|warning|danger|info | bg-*-soft | accent-2 | chart-1..5 | bg-scrim`.
   Opacity modifiers work (`bg-surface/70`). For mixes use `color-mix(in_oklch,var(--color-accent)_20%,transparent)`.
   Canvas/WebGL code reads token colors at runtime with `getComputedStyle(el).getPropertyValue("--color-accent")`
   or accepts color props (defaulting to token values).
3. **Shape/depth from tokens**: `rounded-xs…2xl`, `shadow-xs…xl`, `shadow-inset`. Themed strokes use
   `edge`, `edge-t|b|l|r|x|y` (width = `--border-width`, may be 0, 1 or 2px) + `border-border(-strong)`.
   Use plain `border` only when a 1px line must exist regardless of theme.
4. **Semantic utilities** (defined in strata.css): `heading` (display font/weight/tracking/case),
   `eyebrow` (small label), `material` / `material-overlay` (translucent surfaces honoring the theme),
   `transition-ui` (theme duration + easing), `pressable` (theme-aware :active feedback),
   `focus-ring` (focus-visible outline), `grain` (noise overlay, needs a positioned parent).
5. **Motion**: CSS transitions use `transition-ui` or `duration-(--duration-fast|base|slow) ease-standard`.
   Motion (the `motion` package, import from `"motion/react"`) for springs/layout/gestures.
   Always respect reduced motion via `useReducedMotion` from `@/registry/strata/hooks/use-reduced-motion`.
6. **Accessibility**: keyboard reachable, visible `focus-ring`, ARIA roles via Radix primitives
   (`import { Dialog, Popover, … } from "radix-ui"`) wherever a pattern exists. Decorative canvases get `aria-hidden`.
7. **API style**: named exports, `forwardRef` (or ref-as-prop) for DOM components, `className` passthrough merged with `cn()`,
   `data-slot="<part>"` attributes on parts, cva for variants, sensible defaults so `<X />` looks good.
8. **Self-contained**: one entry file per item where practical. If a file needs another registry item, list it in
   `registryDependencies`. Keep hooks used by a single item inside that item's file.
9. **Performance**: animations pause when offscreen (IntersectionObserver) and when the tab is hidden; canvases
   cap devicePixelRatio at 2; clean up every listener, RAF, observer and GL context on unmount.
10. **Licenses**: original code by default. Adapting MIT/ISC/Apache code is fine — add a `credits` entry with
    `relation: "adapted"` and keep a header comment with the original copyright. React Bits (MIT + Commons Clause)
    and Aceternity UI (proprietary) are **visual reference only**: never copy their code; mark `relation: "inspired"`.

## Manifest entry checklist

Every item needs: `name`, `kind`, `title`, `description` (what + when), `category`, `files`, `dependencies`,
`registryDependencies`, `exports`, `usage`, and — where meaningful — `controls`, `props`, `a11y`, `credits`,
`cost` (backgrounds/motion), `status`.
`controls` drive the playground. Each control's `name` is passed as a prop to the demo.

## Demos

For a themed primitive, put the interactive example in `src/demos/shelf/<name>.tsx`.
Connect its configurable version in `src/demos/ui-demos.tsx` or `src/demos/motion-demos.tsx`.
Check the source imports in `src/site/lib/catalog.tsx` when publishing a new primitive or page.
Standalone collection pieces are discovered automatically. Backgrounds fill a positioned parent.

## Checking your work

- `pnpm typecheck` must pass for your files.
- Preview: `/preview/<kind>/<name>?theme=<id>&mode=light|dark` renders the demo in isolation;
  `/components/<name>`, `/backgrounds/<name>`, `/motion/<name>`, `/templates/<name>` render the docs page.
- Check themed controls in both modes and with varied typography, radii and border widths.
- Run `pnpm build` to refresh the registry and production site, then `pnpm test` to check the published files.
- Refresh the portable projects with `pnpm export:starter` and `pnpm export:arrivals` after component changes.
