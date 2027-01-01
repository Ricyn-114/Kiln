import { registryMap, type RegistryItem } from "./index";
import { exampleFor, type ControlValues } from "./examples";
import { dependencyClosure, rewriteImports, sampleAssets, targetPath } from "./transport";
import { fontList, themeToCssVariables, themeToDesignMd, type ThemeConfig } from "../strata/lib/tokens";

export interface KitOptions {
  items: RegistryItem[];
  theme: ThemeConfig;
  lang: "zh" | "en";
  mode: "light" | "dark";
  values?: ControlValues;
}
export interface KitFiles {
  source: (file: string) => Promise<string>;
  preview: (name: string) => Promise<string | undefined>;
  asset: (url: string) => Promise<Uint8Array>;
  versions: Record<string, string>;
  titlesZh: Record<string, { title: string }>;
  license: string;
  notices: string;
}

function entrypoint(
  items: RegistryItem[], hasCard: Set<string>, fonts: string[], lang: "zh" | "en",
  titleFor: (item: RegistryItem) => string, startWithExample: boolean,
) {
  const imports = [
    ...fonts.map(font => `import "${font}";`),
    'import "./index.css";',
    'import { createRoot } from "react-dom/client";',
    'import { useState, type ComponentType } from "react";',
    ...items.flatMap(({name},i) => [
      `import Example${i} from "./examples/${name}";`,
      ...(hasCard.has(name) ? [`import Card${i} from "./cards/${name}";`] : []),
    ]),
  ];
  if (items.length === 1 && items[0].standalonePage) {
    return imports.filter(row => !row.startsWith("import { useState")).join("\n")+
      '\n\ncreateRoot(document.getElementById("root")!).render(<Example0 />);\n';
  }
  const rows = items.map((item,i) => `  { name: "${item.name}", title: ${JSON.stringify(titleFor(item))}, view: Example${i}, card: ${hasCard.has(item.name) ? "Card"+i : "undefined"}, type: "${
    item.showcase ? "art" : item.kind
  }" },`);
  return `${imports.join("\n")}

const items: { name: string; title: string; view: ComponentType; card?: ComponentType; type: string }[] = [
${rows.join("\n")}
];

function App() {
  const [at, select] = useState(0);
  const [simple, setSimple] = useState(${startWithExample});
  const { name, title, view, card, type } = items[at];
  const showCard = !simple && !!card;
  const Component = showCard ? card! : view;
  return (
    <main className="starter">
      <header className="starter-head">
        {items.length > 1 ?
          <select aria-label="${lang==="zh" ? "切换组件" : "Component"}" value={at} onChange={e => { select(Number(e.target.value)); setSimple(false); }}>
            {items.map((item, i) => <option key={item.name} value={i}>{item.title} · {item.name}</option>)}
          </select> : <span>{title} · {name}</span>}
        {card && <button onClick={() => setSimple(!simple)}>
          {showCard ? "${lang==="zh" ? "最小用法" : "Usage"}" : "${lang==="zh" ? "卡片示例" : "Preview"}"}
        </button>}
      </header>
      <div className="starter-body">
        <div className="starter-demo" data-kind={showCard ? "art" : type}>
          <Component key={name} />
        </div>
      </div>
    </main>
  );
}

createRoot(document.getElementById("root")!).render(<App />);
`;
}

const css = `@import "tailwindcss";
@import "./styles/strata.css";
@import "./styles/theme.css";
@source "./";

@font-face {
  font-family: "Kiln SC";
  src: url("/fonts/strata-sc.woff2") format("woff2");
  font-weight: 100 900;
  font-display: swap;
  unicode-range: U+3000-303F,U+3400-9FFF,U+FF00-FFEF;
}
body { margin:0; background:var(--color-bg); color:var(--color-fg); font-family:var(--font-sans); }
button:not(:disabled), select { cursor:pointer; }
.starter { width:min(1260px,94%); margin-inline:auto; }
.starter-head { height:74px; display:flex; align-items:center; gap:16px; justify-content:space-between; font:500 15px var(--font-sans), "Kiln SC", sans-serif; border-bottom:1px solid var(--color-border); }
.starter-head select, .starter-head button { padding:7px 12px; background:var(--color-surface); border:1px solid var(--color-border); border-radius:9px; }
.starter-body { display:grid; min-height:calc(100dvh - 95px); padding-block:32px; place-items:center; }
.starter-demo { width:100%; min-width:0; }
.starter-demo:is([data-kind="ui"],[data-kind="motion"]) { max-width:560px; display:grid; justify-items:center; }
.starter-demo[data-kind="art"] { aspect-ratio:1.495; max-width:680px; overflow:hidden; border-radius:16px; }
`;

const vite = `import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";
import { fileURLToPath } from "node:url";
export default defineConfig({
  plugins: [react(), tailwind()],
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
});
`;

const config = {
  compilerOptions: {
    target: "ES2022", module: "ESNext", moduleResolution: "bundler", jsx: "react-jsx", strict: true,
    skipLibCheck: true, noEmit: true, types: ["vite/client"], paths: { "@/*": ["./src/*"] },
  },
  include: ["src"],
};

const json = (value: unknown) => JSON.stringify(value, null, 2) + "\n";

export async function createKit(options: KitOptions, io: KitFiles) {
  const { items, theme, mode, lang } = options;
  if (!items.length) throw new Error("No components selected");
  const kit: Record<string, Uint8Array> = {};
  const encoder = new TextEncoder();
  const write = (key: string, contents: string) => {
    if (Object.hasOwn(kit, key)) throw new Error("Duplicate path: " + key);
    kit[key] = encoder.encode(contents);
  };
  const imports = new Set<string>(["react","react-dom"]);
  const previewNames = new Set<string>();
  const standalone = items.length === 1 && items[0].standalonePage;
  const favicon = "/brand/kiln/kiln-favicon.svg";
  const sampleAssetsNeeded = new Set<string>(["/fonts/strata-sc.woff2", "/fonts/OFL.txt"]);
  if (!standalone) sampleAssetsNeeded.add(favicon);
  const base = [...items];
  const sources: string[] = [];
  for (const item of items) {
    const code = exampleFor(item, items.length === 1 ? options.values : undefined, lang);
    if (!code) throw new Error("Missing example: " + item.name);
    write("src/examples/" + item.name + ".tsx", code);
    sources.push(code);
    const preview = await io.preview(item.name);
    if (preview) {
      write("src/cards/" + item.name + ".tsx", rewriteImports(preview).replaceAll('lang = "zh"', 'lang = "'+lang+'"'));
      sources.push(preview);
      previewNames.add(item.name);
      if (preview.includes("/hooks/use-reduced-motion")) base.push(registryMap["use-reduced-motion"]);
    }
  }
  const closure = dependencyClosure(base, registryMap);
  await Promise.all(closure.map(async item => {
    sampleAssets(item).forEach(path => sampleAssetsNeeded.add(path));
    item.dependencies?.forEach(dep => imports.add(dep.replace(/@\d.*$/, "")));
    for (const file of item.files) {
      const source = rewriteImports(await io.source(file));
      if (!source || source.startsWith("// Source not found")) throw new Error("Missing file: " + file);
      write("src/" + targetPath(file, item.kind), source);
      sources.push(source);
    }
  }));
  const themeCss = themeToCssVariables(theme);
  write("src/styles/theme.css", themeCss);
  const haystack = [themeCss, ...sources].join("\n");
  // The base Tailwind stylesheet declares fallback font families. Only add packages
  // that the selected theme and actual component styles use.
  const usedFonts = [themeCss, ...sources.filter(source => !source.includes("@theme"))].join("\n");
  for (const [,dep] of haystack.matchAll(/\bfrom\s+["']([^"']+)["']/g)) {
    if (dep.startsWith("@/") || dep.startsWith(".")) continue;
    imports.add(dep.split("/").slice(0,dep.startsWith("@") ? 2 : 1).join("/"));
  }
  const fonts: string[] = [];
  for (const font of fontList) {
    if (!font.pkg || !font.import) continue;
    const family = font.stack.split(",")[0].replaceAll('"', "");
    if (!usedFonts.includes(family)) continue;
    imports.add(font.pkg);
    fonts.push(font.import);
    if (font.id==="instrument-serif") fonts.push(font.import + "/400-italic.css");
  }
  await Promise.all(Array.from(sampleAssetsNeeded, async url => {
    if (url !== favicon && !/^\/(gallery|fonts)\/[\w.-]+$/.test(url)) throw new Error("Unknown asset: " + url);
    const file = await io.asset(url);
    if (!file.length) throw new Error("Empty file: " + url);
    kit["public" + url] = file;
  }));
  const versions = (names: string[]) => Object.fromEntries(names.sort().map(dep => {
    const version = io.versions[dep];
    if (!version) throw new Error("Missing package: " + dep);
    return [dep, version];
  }));
  const titleFor = (item: RegistryItem) => (lang === "zh" && io.titlesZh[item.name]?.title) || item.title;
  // A custom preview is a fixed example. After tuning a component, show the edited usage first.
  const tuned = items.length === 1 && !!items[0].controls?.some(control =>
    (options.values?.[control.name] ?? control.default) !== control.default
  );
  write("src/main.tsx", entrypoint(items, previewNames, fonts, lang, titleFor, tuned));
  write("src/index.css", css + (standalone ? "\n#root > section { min-height:100dvh; }\n" : ""));
  write("index.html", `<!doctype html>
<html lang="${lang === "zh" ? "zh-CN" : "en"}" data-mode="${mode}">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    ${standalone ? "" : `<link rel="icon" type="image/svg+xml" href="${favicon}" />`}
    <title>${standalone ? items[0].documentTitle ?? items[0].title : items.length === 1 ? "Kiln / " + items[0].name : "Kiln Starter Kit"}</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
`);
  write("package.json", json({
    name:"kiln-selection", private:true, type:"module", version:"1.0.0",
    scripts:{dev:"vite", build:"tsc --noEmit && vite build", preview:"vite preview"},
    dependencies:versions([...imports]),
    devDependencies:versions(["@tailwindcss/vite","@vitejs/plugin-react","@types/react","@types/react-dom","typescript","vite"]),
  }));
  write("tsconfig.json",json(config));
  write("vite.config.ts",vite);
  write("LICENSE",io.license);
  write("THIRD_PARTY_NOTICES.md",io.notices);
  write("DESIGN.md",themeToDesignMd(theme,{ mode, lang, themeFile: "theme.css" }));
  write("selection.json", json({
    theme:theme.id, mode, lang,
    items:items.map(i=>({ name:i.name, title:titleFor(i), values:items.length === 1 ? options.values : undefined, exports:i.exports, example:"src/examples/"+i.name+".tsx", source:"src/"+targetPath(i.files[0],i.kind), assets:[...new Set(dependencyClosure([i],registryMap).flatMap(sampleAssets))], credits:i.credits })),
    dependencies:closure.map(i=>i.name),
  }));
  write("README.md", [
    items.length === 1 ? "# Kiln / " + titleFor(items[0]) : "# Kiln Starter Kit", "",
    lang === "zh" ? "解压后，在这个目录运行以下命令。开发服务器会打印本地网址。" : "Run these commands in the extracted directory and open the printed local URL.",
    "", "    pnpm install", "    pnpm dev", "",
    lang === "zh" ? "复制到现有 React 项目时，保留 @ 指向 src 的路径别名，合并 package.json 依赖，并引入 src/index.css。组件的回调由你的应用接入，示例数据只在当前页面有效。" :
      "For an existing React app, point @ to src, merge the dependencies and import src/index.css. Connect your own data and callbacks.",
    "",
    ...items.map(i=>"- [" + titleFor(i) + "](src/examples/" + i.name + ".tsx)  ·  " + i.name),
    "",
    lang === "zh" ? "源码与演示分别在 src/components 和 src/examples 里。带定制卡片的条目另附 src/cards。selection.json 列出文件、依赖和素材，DESIGN.md 记录导出时使用的主题。" :
    "See src/components for source, src/examples for usage and src/cards for custom previews. The selection.json file lists the files, dependencies and assets. DESIGN.md describes the selected theme.",
    "",
  ].join("\n"));
  return kit;
}
