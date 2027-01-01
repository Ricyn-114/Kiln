import type { RegistryItem } from "./types";

export function targetPath(file: string, kind: RegistryItem["kind"]) {
  const normalized = file.replace(/\\/g, "/");
  const base = normalized.split("/").pop()!;
  if (kind === "ui") return `components/ui/${base}`;
  if (kind === "background") return `components/backgrounds/${base}`;
  if (kind === "motion") return `components/motion/${base}`;
  if (kind === "block") return `components/blocks/${base}`;
  if (kind === "hook") return `hooks/${base}`;
  if (kind === "style") return `styles/${base}`;
  const libPrefix = "src/registry/strata/lib/";
  if (normalized.startsWith(libPrefix)) {
    return `lib/${normalized.slice(libPrefix.length)}`;
  }
  return `lib/${base}`;
}

/** Rewrite monorepo-internal `@/registry/strata/*` imports to standard consumer paths. */
export function rewriteImports(content: string): string {
  return content
    .replaceAll("@/registry/strata/ui/collection/", "@/components/ui/")
    .replaceAll("@/registry/strata/ui/", "@/components/ui/")
    .replaceAll("@/registry/strata/backgrounds/collection/", "@/components/backgrounds/")
    .replaceAll("@/registry/strata/backgrounds/", "@/components/backgrounds/")
    .replaceAll("@/registry/strata/motion/", "@/components/motion/")
    .replaceAll("@/registry/strata/blocks/", "@/components/blocks/")
    .replaceAll("@/registry/strata/hooks/", "@/hooks/")
    .replaceAll("@/registry/strata/styles/", "@/styles/")
    .replaceAll("@/registry/strata/lib/", "@/lib/");
}

export function resolveRegistryDeps(item: RegistryItem): string[] {
  const deps = new Set(item.registryDependencies ?? []);
  if (item.kind === "ui" || item.kind === "background" || item.kind === "motion" || item.kind === "block") {
    deps.add("strata-css");
  }
  return [...deps];
}


export function sampleAssets(item: RegistryItem): string[] {
  return item.assets ?? [];
}

export function dependencyClosure(items: RegistryItem[], lookup: Record<string, RegistryItem>) {
  const result = new Map<string, RegistryItem>();
  const include = (item: RegistryItem) => {
    if (result.has(item.name)) return;
    result.set(item.name, item);
    for (const name of resolveRegistryDeps(item)) {
      if (!Object.hasOwn(lookup, name)) throw new Error("Unknown registry dependency: " + name);
      include(lookup[name]);
    }
  };
  items.forEach(include);
  return Array.from(result.values());
}
