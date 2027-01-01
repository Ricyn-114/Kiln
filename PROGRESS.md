# Kiln — Progress, Decisions & Roadmap

## Current desktop collection

- The desktop gallery lists 44 entries in four groups. The public registry has 48 entries including four shared dependencies. The ten built-in themes are available in both modes.
- 27 UI components, 10 motion examples, five interactive backgrounds and two complete pages are visible. The 16 items tagged `new arrivals` include both new and redesigned work. The library filter checks direct runtime integrations separately from design references.
- The former navigation samples, repetitive miniatures and stock illustrations have been retired. Old reference images and retired gallery source remain available for local recovery in `archive/`. A registry rebuild also removes previously generated endpoints for retired items.
- `pnpm export:starter` writes the complete collection, the standalone component set, Offprint and Lume. `pnpm export:arrivals` writes the new-arrivals collection. See the README for the five ZIP paths.
- The gallery, enlarged preview and detail view start from the same specimen. For motion and UI primitives the detail page also offers the underlying control and its parameters. Favorites, hidden items and saved themes are browser-local.
- Build with `pnpm build` and check the resulting public catalog with `pnpm test`.

## Previous desktop collection

- The gallery has 104 entries in nine batches. The registry has 108 entries including four shared dependencies.
- 59 UI components include 26 interactive designs, with dependencies credited in THIRD_PARTY_NOTICES.md. The other groups include 21 backgrounds, 16 motion studies and eight pages.
- Photo Journal and Lamp Store are standalone pages. The other six templates are available in the theme workbench.
- The detail view, source preview, code instructions and downloadable project share the usage generator. Favorites support partial and bulk exports.
- Build with `pnpm build`, check registry output with `pnpm test`, and validate portable applications with `pnpm test:kit`. To write three ZIP files to exports, run `pnpm export:starter`.
- Components use sample data. The host application handles storage, verification, checkout and network actions.

## Earlier desktop gallery

- The 69 interactive entries are arranged in six batches. The three registry foundations are still available for reuse.
- Open a specimen directly on the shelf, enlarge it, inspect its code and return without losing its local state. The 15 standalone shelf examples live in `src/demos/shelf`.
- The theme gallery compares custom text across ten themes. Studio accepts the selected text and preview mode, and includes an editable type sample plus six bilingual page templates.
- Browser checks covered all 69 enlarged previews, keyboard navigation, category search, favorites, chart data and selected template interactions.

## Phase 1 (Delivered)
- **Token Engine & 10 Themes**: Single `ThemeConfig` schema compiling to Tailwind v4 CSS variables, W3C DTCG JSON, shadcn/ui CSS, and `DESIGN.md`. All 10 themes (`Paper`, `Graphite`, `Aurora Glass`, `Swiss`, `Brutal`, `Terminal`, `Noir`, `Moss`, `Clay`, `Platinum`) support light + dark modes with genuinely distinct typography, geometry, elevation, material blur, and press feedback.
- **Registry (72 total items)**:
  - 3 foundation items (`utils`, `strata-css`, `tokens`)
  - 30 UI components (Radix UI + cmdk + Lucide + token utilities)
  - 17 backgrounds (Gradients, Grids/Textures, Interactive Lighting, Canvas 2D, WebGL GLSL)
  - 16 motion primitives (Motion springs, gestures, layout transitions, typography reveals)
  - 6 interactive app templates (AI Workspace, Project Tracker, Analytics Dashboard, Desktop Settings, Product Landing, Personal Portfolio)
- **Visual Design Studio (`/studio`)**: Real-time token workbench with live preview across all 6 templates, paired background selector, local preset persistence, and multi-format export modal.
- **AI Export & CLI Pipeline**: `scripts/build-registry.ts` emits `public/r/*.json`, `public/r/registry.json`, `public/r/ai-index.json`, `public/r/themes/*`, and `public/llms.txt`.
- **Browser QA**: Verified across `/`, `/themes`, `/studio`, `/components/button`, `/backgrounds`, `/backgrounds/fluid-waves`, and `/motion/dock` with 0 console/network errors; fixed header wrapping, Analytics bar heights, nested `--color-accent-ink` scope isolation, and Export modal ARIA attributes.

## Key Architecture Decisions
1. **Strict decoupling**: `src/registry/strata/` never imports from `src/site/` or `src/demos/`, so every file can be copied directly into external repos.
2. **OKLCH + `color-mix()` per scope**: Derived tokens (`accent-soft`, `accent-hover`, `hover`, `ring`) recompute inside `[data-theme]` so nested theme previews (like `/themes` and `/studio`) stay isolated.
3. **Fine-grained Shiki core**: Only bundles the 6 languages (`tsx`, `ts`, `css`, `json`, `markdown`, `bash`) and 2 themes used by the site, keeping builds fast (~2.7s).
4. **Reduced motion & offscreen pause**: Canvas/WebGL backgrounds use `IntersectionObserver` + `ResizeObserver` and cap DPR at 2; all Motion primitives check `useReducedMotion()`.

## Next Phase Backlog
- [ ] Add interactive Data Table with sorting, column visibility, and row selection.
- [x] Include a date range calendar with optional date restrictions.
- [ ] Add visual contrast checker badge inside the Studio Colors tab (live WCAG AA/AAA ratio for `fg` on `bg` and `accentFg` on `accent`).
- [ ] Add import-from-JSON button in Studio to reload previously exported `.tokens.json` files.
- [ ] Add optional standalone CLI (`npx strata-ui add <name>`) alongside shadcn registry compatibility.
