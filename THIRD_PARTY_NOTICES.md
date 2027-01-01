# Third-Party Notices & Attributions

Kiln is released under the MIT License. All components, backgrounds, motion primitives, and templates in `src/registry/strata/` are either original implementations or built on permissive open-source packages listed below.

## Runtime Libraries
- **Radix UI (`radix-ui`)** — MIT License (https://www.radix-ui.com)
- **Motion (`motion`)** — MIT License (https://motion.dev)
- **cmdk** — MIT License (https://cmdk.paco.me)
- **Lucide React (`lucide-react`)** — ISC License (https://lucide.dev)
- **Tailwind CSS / clsx / tailwind-merge / class-variance-authority / zustand / shiki** — MIT License

- [Embla Carousel](https://github.com/davidjerleke/embla-carousel) — MIT, gesture and keyboard-controlled cover carousel.
- [React Compare Slider](https://github.com/nerdyman/react-compare-slider) — MIT, image comparison.
- [React DayPicker](https://github.com/gpbl/react-day-picker) — MIT, date grid and range selection.
- [React Colorful](https://github.com/omgovich/react-colorful) — MIT, palette editing.
- [Input OTP](https://github.com/guilhermerodz/input-otp) — MIT, segmented code input.
- [React Dropzone](https://github.com/react-dropzone/react-dropzone) — MIT, file selection and drag-and-drop.
- [TanStack Table](https://github.com/TanStack/table) — MIT, City Index sorting and row model.
- [D3 Shape](https://github.com/d3/d3-shape) — ISC, elevation area and curve generation.
- [NumberFlow](https://github.com/barvian/number-flow) — MIT, animated amounts and totals.
- [React Resizable Panels](https://github.com/bvaughn/react-resizable-panels) — MIT, accessible split panes.
- [fflate](https://github.com/101arrowz/fflate) — MIT, in-browser ZIP generation.

## Bundled Fonts
- [Noto Sans SC](https://github.com/google/fonts/tree/main/ofl/notosanssc), a local variable font subset saved as `public/fonts/strata-sc.woff2`. SIL Open Font License 1.1. See `public/fonts/OFL.txt` for the copyright notice and license.
- Other fonts are loaded via **Fontsource** (`@fontsource/*`, `@fontsource-variable/*`) under the **SIL Open Font License 1.1** (Inter, Inter Tight, Geist, Geist Mono, DM Sans, Nunito, Space Grotesk, Fraunces, Newsreader, Instrument Serif, Cormorant Garamond, JetBrains Mono, IBM Plex Mono, Silkscreen).

## Gallery references

- **Courier** — [shadcn/ui · Sidebar](https://ui.shadcn.com/docs/components/base/sidebar)
- **Trail Tabs** — [Blacknest · Expandable Tabs](https://blacknest.dev/motion/c/navigation/expandable-tabs)
- **Foundry** — [Radix · Navigation Menu](https://www.radix-ui.com/primitives/docs/components/navigation-menu) and [Grilli Type](https://www.grillitype.com/)
- **Metro** — [Tokyo Metro · Station numbering](https://www.tokyometro.jp/en/subwaymap/index.html)

The following pages informed interactions and visual treatments. The implementations in Kiln were written independently. The two imported runtime libraries in this group are Motion and Radix UI.

- **On Stage** — [Radix · Accordion](https://www.radix-ui.com/primitives/docs/components/accordion)
- **Type Case** — [React Bits · Animated List](https://www.reactbits.dev/components/animated-list)
- **Reeded Glass** — [Paper · Fluted Glass](https://shaders.paper.design/fluted-glass)
- **Afterglow** — [Paper · Grain Gradient](https://shaders.paper.design/grain-gradient)
- **Contour** — [Paper · Waves](https://shaders.paper.design/waves)

## Design & API References
- **shadcn/ui** (MIT, https://ui.shadcn.com) — registry JSON schema and composable component API conventions (`asChild`, `cn`, CVA variants).
- **Magic UI** (MIT, https://magicui.design) — conceptual inspiration for dock magnification and marquee micro-interactions; implemented cleanly from scratch in Kiln.
- **React Bits / Aceternity UI** — strictly excluded from source redistribution due to Commons Clause / proprietary terms; no source code from these libraries is included.
