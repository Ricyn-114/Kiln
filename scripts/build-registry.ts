import { dependencyClosure, targetPath, rewriteImports, resolveRegistryDeps, sampleAssets } from "../src/registry/manifest/transport.ts";
import * as fs from "node:fs";
import * as path from "node:path";
import { fileURLToPath } from "node:url";
import { registry, registryMap, type RegistryItem } from "../src/registry/manifest/index.ts";
import {
  themes,
  themeToCssVariables,
  themeToDesignMd,
  themeToTokens,
} from "../src/registry/strata/lib/tokens/index.ts";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, "public", "r");
const themesDir = path.join(outDir, "themes");

fs.mkdirSync(themesDir, { recursive: true });

function registryType(kind: RegistryItem["kind"]) {
  switch (kind) {
    case "ui":
      return "registry:ui";
    case "background":
    case "motion":
      return "registry:component";
    case "block":
      return "registry:block";
    case "hook":
      return "registry:hook";
    case "style":
      return "registry:style";
    default:
      return "registry:lib";
  }
}

const indexItems = [];

for (const item of registry) {
  const files = item.files.map((rel) => {
    const abs = path.join(root, rel);
    const raw = fs.readFileSync(abs, "utf8");
    const content = rel.endsWith(".css") ? raw : rewriteImports(raw);
    return {
      path: rel,
      target: targetPath(rel, item.kind),
      type: registryType(item.kind),
      content,
    };
  });

  const registryDependencies = resolveRegistryDeps(item);
  const assets = [...new Set(dependencyClosure([item],registryMap).flatMap(sampleAssets))];

  const payload = {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: item.name,
    type: registryType(item.kind),
    title: item.title,
    description: item.description,
    dependencies: item.dependencies ?? [],
    registryDependencies,
    files,
    meta: { usage: item.usage, assets, credits: item.credits },
  };

  fs.writeFileSync(path.join(outDir, `${item.name}.json`), JSON.stringify(payload, null, 2));
  indexItems.push({
    name: item.name,
    kind: item.kind,
    type: registryType(item.kind),
    title: item.title,
    category: item.category,
    description: item.description,
    dependencies: item.dependencies ?? [],
    registryDependencies,
    exports: item.exports ?? [],
    tags: item.tags ?? [],
    assets,
    standalone: !!(item.showcase || item.standalonePage),
    credits: item.credits ?? [],
    url: `/r/${item.name}.json`,
  });
}

// Unpublish only the generated endpoints from the last index. Never remove
// the original components, arbitrary user files or unrecognised JSON.
const previousIndex = path.join(outDir, "registry.json");
if (fs.existsSync(previousIndex)) {
  const previous = JSON.parse(fs.readFileSync(previousIndex, "utf8"));
  if ((previous.name === "kiln" || previous.name === "strata") && Array.isArray(previous.items)) {
    for (const { name, url } of previous.items) {
      if (!/^[a-z0-9-]+$/.test(name) || url !== "/r/"+name+".json" || Object.hasOwn(registryMap,name)) continue;
      const file = path.join(outDir, name+".json");
      if (!fs.existsSync(file) || !fs.lstatSync(file).isFile()) continue;
      const payload = JSON.parse(fs.readFileSync(file, "utf8"));
      if (payload.name === name && payload.$schema === "https://ui.shadcn.com/schema/registry-item.json") {
        fs.unlinkSync(file);
      }
    }
  }
}

// 1. shadcn-compatible registry.json
fs.writeFileSync(
  path.join(outDir, "registry.json"),
  JSON.stringify(
    {
      $schema: "https://ui.shadcn.com/schema/registry.json",
      name: "kiln",
      homepage: "http://127.0.0.1:5276",
      items: indexItems,
    },
    null,
    2,
  ),
);

// 2. Per-theme CSS, DTCG JSON and DESIGN.md
for (const theme of themes) {
  fs.writeFileSync(path.join(themesDir, `${theme.id}.css`), themeToCssVariables(theme));
  fs.writeFileSync(path.join(themesDir, `${theme.id}.tokens.json`), JSON.stringify(themeToTokens(theme), null, 2));
  fs.writeFileSync(path.join(themesDir, `${theme.id}.DESIGN.md`), themeToDesignMd(theme));
}

// 3. Compact AI agent index
const aiIndex = {
  name: "Kiln Design System",
  version: "0.1.0",
  license: "MIT",
  generatedAt: new Date().toISOString(),
  themes: themes.map((t) => ({
    id: t.id,
    name: t.name,
    tagline: t.tagline,
    defaultMode: t.defaultMode,
    tags: t.tags,
    elevation: t.elevation.style,
    radius: t.shape.radius,
    css: `/r/themes/${t.id}.css`,
    tokens: `/r/themes/${t.id}.tokens.json`,
    designMd: `/r/themes/${t.id}.DESIGN.md`,
  })),
  items: indexItems,
};
fs.writeFileSync(path.join(outDir, "ai-index.json"), JSON.stringify(aiIndex, null, 2));

// 4. public/llms.txt
const llmsTxt = `# Kiln Design System

> Kiln includes ${themes.length} themes with light and dark modes, ${registry.filter((i) => i.kind === "ui").length} UI components, ${registry.filter((i) => i.kind === "background").length} backgrounds, ${registry.filter((i) => i.kind === "motion").length} motion primitives, and ${registry.filter((i) => i.kind === "block").length} full app templates.

## Machine-Readable Endpoints

- [Registry](/r/registry.json)
- [AI catalog](/r/ai-index.json)
- Individual items are listed at \`/r/<name>.json\`.

## Built-in Themes

${themes.map((t) => `- **${t.name}** (\`${t.id}\`): ${t.tagline} — [DESIGN.md](/r/themes/${t.id}.DESIGN.md) | [CSS](/r/themes/${t.id}.css) | [Tokens](/r/themes/${t.id}.tokens.json)`).join("\n")}

## Rules for Coding Agents

1. Read the selected theme’s \`DESIGN.md\` before editing UI. Use its CSS alongside the base styles provided by \`/r/strata-css.json\`.
2. Always use semantic Tailwind v4 token utilities (\`bg-bg\`, \`bg-surface\`, \`text-fg\`, \`border-border\`, \`bg-accent\`, \`edge\`, \`heading\`, \`eyebrow\`, \`material\`, \`transition-ui\`, \`focus-ring\`).
3. Standalone pieces own their palettes. Pass your own data using their props. Use theme tokens for shared UI.
4. For manual installation, follow registryDependencies recursively in \`/r/<name>.json\`. The gallery can export your selection as a runnable Vite Starter Kit with a file map in \`selection.json\`.
`;
fs.writeFileSync(path.join(root, "public", "llms.txt"), llmsTxt);

console.log(
  `Built Kiln registry: ${indexItems.length} items, ${themes.length} themes -> public/r/ & public/llms.txt`,
);
