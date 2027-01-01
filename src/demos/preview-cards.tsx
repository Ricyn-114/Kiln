import * as React from "react";
import type { RegistryItem } from "@/registry/manifest";
import { usePrefs } from "@/site/store";
import { controlDefaults } from "@/site/lib/catalog";
import { BackgroundLayer } from "@/registry/strata/backgrounds";
import { templateComponents } from "@/registry/strata/blocks";

export function CatalogPreview({ item }: { item: RegistryItem }) {
  const lang = usePrefs(s => s.lang);
  const defaults = React.useMemo(() => controlDefaults(item), [item]);

  if (item.kind === "background") {
    return (
      <div className="relative h-full w-full overflow-hidden bg-bg" data-backdrop={item.name}>
        <BackgroundLayer id={item.name} props={defaults} />
      </div>
    );
  }

  if (item.kind === "block") {
    const Template = templateComponents[item.name];
    if (!Template) {
      return <div className="grid h-full place-items-center text-xs text-fg-subtle">Preview unavailable</div>;
    }
    return <div className="composed-page"><Template lang={lang} /></div>;
  }
  return null;
}
