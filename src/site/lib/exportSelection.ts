import { zipSync } from "fflate";
import { itemZh } from "../i18n/catalog-zh";
import { createKit, type KitOptions } from "@/registry/manifest/kit";
import { loadSource } from "./catalog";
import pkg from "../../../package.json";
import license from "../../../LICENSE?raw";
import notices from "../../../THIRD_PARTY_NOTICES.md?raw";

const previews = import.meta.glob<string>("/src/demos/shelf/*.tsx", { query:"?raw", import:"default" });

export async function exportSelection(options: KitOptions) {
  const bundle = await createKit(options, {
    source: loadSource,
    titlesZh: itemZh,
    preview: async name => previews["/src/demos/shelf/" + name + ".tsx"]?.(),
    asset: async url => {
      const response = await fetch(url);
      if (!response.ok || response.headers.get("content-type")?.includes("text/html")) throw new Error(url);
      return new Uint8Array(await response.arrayBuffer());
    },
    versions: {...pkg.dependencies,...pkg.devDependencies},
    license, notices,
  });
  const archive = zipSync(bundle, {level:3});
  const blob = new Blob([new Uint8Array(archive)], {type:"application/zip"});
  const href = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = href;
  a.download = "kiln-" + (options.items.length === 1 ? options.items[0].name : "selection-" + options.items.length) + ".zip";
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(href),60_000);
}
