import type { Credit, RegistryItem } from "./types";
import { exampleFor } from "./examples";
import { pieceItems } from "./pieces";
import { libItems } from "./lib";
import { uiItems } from "./ui";
import { motionItems } from "./motion";
import { blockItems } from "./blocks";

export * from "./types";

// The catalog is an explicit selection. Low-level primitives remain in the repository
// for application code and old imports, without publishing their demo tiles.
const kept = (items: RegistryItem[], names: string[]) => items.filter(i=>names.includes(i.name));
const curated = [
  ...pieceItems,
  ...kept(uiItems, ["switch","slider","progress"]),
  ...kept(motionItems, ["tilt-card","spotlight-card","spring-press","layout-tabs",
    "number-ticker","text-reveal","text-scramble","marquee","draggable-list","dock"]),
  ...blockItems.filter(i=>i.standalonePage),
];

// Reconcile the browsing filter with what actually ships in source ZIPs,
// registry JSON and credits. A visual reference never counts as an import.
function creditsFor(item: RegistryItem) {
  const credits: Credit[] = [...item.credits ?? []];
  const integrations: Record<string,Credit> = {
    motion: {name:"Motion",url:"https://motion.dev/docs/react",license:"MIT",relation:"uses"},
    "radix-ui": {name:"Radix UI",url:"https://www.radix-ui.com/primitives",license:"MIT",relation:"uses"},
  };
  for (const pkg of item.dependencies ?? []) {
    const credit = integrations[pkg.replace(/@\d.*$/, "")];
    if (credit && !credits.some(c=>c.relation==="uses" && c.name.startsWith(credit.name.split(" ")[0]))) credits.push(credit);
  }
  return credits;
}

export const registry: RegistryItem[] = [...libItems, ...curated]
  .map(item => {
    const needsMotion = item.kind === "motion" && item.name !== "draggable-list";
    return {
      ...item,
      credits:creditsFor(item),
      usage: exampleFor(item) || undefined,
      registryDependencies: needsMotion ? [...item.registryDependencies ?? [], "use-reduced-motion"] : item.registryDependencies,
    };
  });

export const registryMap: Record<string, RegistryItem> = Object.fromEntries(registry.map((i) => [i.name, i]));

export const byKind = (kind: RegistryItem["kind"]) => registry.filter((i) => i.kind === kind);
