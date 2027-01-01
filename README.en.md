<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./public/brand/kiln/kiln-icon-dark.svg">
    <img src="./public/brand/kiln/kiln-icon-light.svg" width="88" height="88" alt="Kiln">
  </picture>
</p>

<h1 align="center">Kiln</h1>

<p align="center"><a href="./README.md">简体中文</a> · <strong>English</strong></p>

<p align="center">
  An interactive React component library with a visual theme editor and runnable Vite Starter Kits.
</p>

<p align="center">
  <a href="#quick-start">Quick Start</a> · <a href="#starter-kit">Starter Kit</a> · <a href="#ai-integration">AI Integration</a> · <a href="#scripts">Scripts</a> · <a href="./LICENSE">MIT</a>
</p>

Kiln is a desktop-first React library. Try a component on its card, compare themes and export the pieces you want in one project. The interface supports English and Simplified Chinese. Built with React 19, TypeScript, Tailwind CSS v4, Radix UI and Motion.

## Features

- **44 live examples** covering 27 UI components, 10 motion studies, five interactive backgrounds and two full pages. Enlarge any preview to inspect its source.
- **10 themes** with light and dark modes. Switch between Paper, Graphite, Aurora Glass, Swiss, Brutal, Terminal, Noir, Moss, Clay and Platinum. Shared controls follow the theme. Standalone artwork retains its original colors.
- **Visual Studio** at `/studio` previews changes to color, typography, corners, borders, shadows and materials. Save presets or export DESIGN.md, CSS variables, Tailwind v4 CSS, DTCG tokens or shadcn/ui CSS.
- **Search and organize** with Ctrl+K or ⌘K. Filter by category, new arrivals, integrations or saved items. Undo hiding a piece or restore it from Hidden. Preferences, saved pieces and history stay in your browser.

## Quick Start

Use Node.js 24 and pnpm 10. From the repository root, run

```bash
pnpm install --frozen-lockfile
pnpm dev
```

Open the URL printed by Vite. On Windows, [Kiln.cmd](./Kiln.cmd) starts the gallery on port 5276 after installation. Use the same browser, hostname and port to access existing favorites.

## Starter Kit

Download a configured component from its detail page, or save several pieces and choose **Saved → Select items → Export**. Extract the ZIP, run `pnpm install` and `pnpm dev`, then use `pnpm build` to verify the project.

For an existing project, inspect `selection.json` and `src/examples/`. Merge dependencies, map `@` to `src` and import `src/index.css`. Connect the examples to your own data, authentication, uploads and checkout.

## AI Integration

Give your coding assistant the extracted project. Start with DESIGN.md for the theme and selection.json for source files and dependencies. **Copy for AI** provides a ready-to-use integration brief.

To use the repository directly, run `pnpm registry` and follow these files.

1. Read [llms.txt](./public/llms.txt) and [ai-index.json](./public/r/ai-index.json) to locate items and theme assets.
2. Copy the selected theme's design guide, such as [Paper](./public/r/themes/paper.DESIGN.md), into your project as DESIGN.md alongside its CSS.
3. Use [registry.json](./public/r/registry.json) to browse 44 pieces and four shared dependencies. In each [item record](./public/r/price-range.json), follow registryDependencies recursively, install dependencies, write files to their target paths and consult meta.usage.

## Scripts

The repository locks dependencies with pnpm. The build script also invokes pnpm internally.

| pnpm | npm | Purpose |
| --- | --- | --- |
| `pnpm dev` | `npm run dev` | Start the Vite development server. |
| `pnpm registry` | `npm run registry` | Generate the registry, themes and AI index. |
| `pnpm typecheck` | `npm run typecheck` | Check TypeScript projects. |
| `pnpm build` | `npm run build` | Generate the registry, check types and build the site into `dist/`. |
| `pnpm preview` | `npm run preview` | Preview the production build. |
| `pnpm test` | `npm test` | Verify published files, examples, filters and search. |
| `pnpm test:kit` | `npm run test:kit` | Verify individual exports and build the generated Vite projects. |
| `pnpm export:starter` | `npm run export:starter` | Write the full collection, standalone collection and both page kits as ZIPs. |
| `pnpm export:arrivals` | `npm run export:arrivals` | Write a ZIP of new arrivals. |

Run build, test and test:kit in order. ZIP exports are written to the ignored exports directory.

## Repository layout

- `public/brand/kiln/` contains the original icons and wordmarks. See [brand preview](./public/brand-preview.html).
- `public/r/` contains generated registry items, theme files and the AI index.
- `src/registry/manifest/` defines metadata, usage examples, dependency resolution and kit generation.
- `src/registry/strata/` contains portable components, backgrounds, motion, templates and the theme engine.
- `src/demos/` contains interactive examples. `src/site/` contains the gallery, Studio, search and localization.
- `scripts/` contains build, verification and export tools.

See the [contribution guide](./CONTRIBUTING.md) before adding a piece.

## License

Kiln is licensed under the [MIT License](./LICENSE). See [Third-Party Notices](./THIRD_PARTY_NOTICES.md) and the [font license](./public/fonts/OFL.txt) for dependencies, design references and fonts.
