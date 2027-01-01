import * as React from "react";
import { registryMap } from "@/registry/manifest";
import { rewriteImports } from "@/registry/manifest/transport";
import type { RegistryItem } from "@/registry/manifest";
import { uiDemos } from "@/demos/ui-demos";
import { motionDemos } from "@/demos/motion-demos";
import { createBackgroundDemo } from "@/demos/background-demo";
import { usePrefs } from "@/site/store";
import { templateComponents } from "@/registry/strata/blocks";

type Loader = () => Promise<{ default: React.ComponentType<Record<string, unknown>> }>;

// The first two are also used in full pages. Reuse their existing module.
const featured = import.meta.glob("/src/registry/strata/ui/collection/{cover-reel,product-card}.tsx", {
  eager:true, import:"default",
}) as Record<string, React.ComponentType<Record<string,unknown>>>;
const collectionModules = import.meta.glob([
  "/src/registry/strata/ui/collection/*.tsx",
  "/src/registry/strata/backgrounds/collection/*.tsx",
  "!/src/registry/strata/ui/collection/{cover-reel,product-card}.tsx",
]) as Record<string, Loader>;
export function warmDesigns(items: RegistryItem[]) {
  for (const item of items) {
    if (!item.showcase) continue;
    const load = collectionModules["/" + item.files[0]];
    if (load) void load().catch(() => { /* Lazy import will retry on actual use. */ });
  }
}
const shelfModules = import.meta.glob<{default:React.ComponentType<{lang?:string}>}>(
  "/src/demos/shelf/*.tsx", {eager:true},
);
export function getShelfExample(name:string) {
  return shelfModules["/src/demos/shelf/"+name+".tsx"]?.default;
}
const sourceModules = import.meta.glob([
  "/src/registry/strata/{lib,hooks,styles}/**/*.{ts,tsx,css}",
  "/src/registry/strata/{ui,backgrounds}/collection/*.tsx",
  "/src/registry/strata/ui/{slider,switch,progress}.tsx",
  "/src/registry/strata/blocks/{lamp-store,photo-journal}.tsx",
  "/src/registry/strata/motion/{tilt-card,spotlight-card,spring-press,layout-tabs,number-ticker,text-reveal,text-scramble,marquee,draggable-list,dock}.tsx",
], {
  query: "?raw",
  import: "default",
}) as Record<string, () => Promise<string>>;
const demoSourceModules = import.meta.glob("/src/demos/shelf/*.tsx", {
  query: "?raw",
  import: "default",
}) as Record<string, () => Promise<string>>;

const lazyCache = new Map<string, React.LazyExoticComponent<React.ComponentType<Record<string, unknown>>>>();

export const kindSegment: Record<RegistryItem["kind"], string> = {
  ui: "components",
  background: "backgrounds",
  motion: "motion",
  block: "templates",
  lib: "docs",
  hook: "docs",
  style: "docs",
};

export const segmentKind: Record<string, RegistryItem["kind"]> = {
  components: "ui",
  backgrounds: "background",
  motion: "motion",
  templates: "block",
};

export function itemHref(item: Pick<RegistryItem, "kind" | "name">) {
  return `/${kindSegment[item.kind]}/${item.name}`;
}

export function getDemo(kind: string, name: string) {
  const key = `/src/demos/${kind}/${name}.tsx`;
  let comp = lazyCache.get(key);
  if (!comp) {
    const path = "/" + registryMap[name]?.files[0];
    const design = collectionModules[path];
    if (kind === "ui" && featured[path]) {
      comp = React.lazy(async () => ({ default: featured[path] }));
    } else if (design) {
      comp = React.lazy(design);
    } else if (kind === "ui" && uiDemos[name]) {
      const Direct = uiDemos[name];
      comp = React.lazy(async () => ({ default: Direct }));
    } else if (kind === "motion" && motionDemos[name]) {
      const Direct = motionDemos[name];
      comp = React.lazy(async () => ({ default: Direct }));
    } else if (kind === "background") {
      const Bg = createBackgroundDemo(name);
      comp = React.lazy(async () => ({ default: Bg }));
    } else if (kind === "block" && templateComponents[name]) {
      const Block = templateComponents[name];
      comp = React.lazy(async () => ({
        default: function BlockPreview() {
          const lang = usePrefs(s => s.lang);
          return registryMap[name]?.standalonePage ? <Block lang={lang}/> : <div className="p-4 sm:p-6"><Block lang={lang} /></div>;
        },
      }));
    } else {
      comp = React.lazy(async () => ({ default: () => <MissingDemo name={name} /> }));
    }
    lazyCache.set(key, comp);
  }
  return comp;
}

function MissingDemo({ name }: { name: string }) {
  return <p className="text-sm text-fg-muted">No demo for “{name}” yet.</p>;
}

export async function loadSource(path: string): Promise<string> {
  const loader = sourceModules["/" + path];
  if (!loader) return `// Source not found: ${path}`;
  return rewriteImports(await loader());
}

export async function loadDemoSource(name: string): Promise<string | null> {
  const loader = demoSourceModules[`/src/demos/shelf/${name}.tsx`];
  return loader ? rewriteImports(await loader()) : null;
}

export function controlDefaults(item: RegistryItem): Record<string, unknown> {
  return Object.fromEntries((item.controls ?? []).map((c) => [c.name, c.default]));
}
