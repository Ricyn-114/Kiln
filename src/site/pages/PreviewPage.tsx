import * as React from "react";
import { useParams, useSearchParams } from "react-router";
import { registryMap } from "@/registry/manifest";
import { controlDefaults, getDemo, getShelfExample } from "@/site/lib/catalog";
import { usePrefs, useResolvedMode } from "@/site/store";

/**
 * Isolated, chrome-less render of a demo: /preview/:kind/:name?theme=&mode=&props=<json>
 * Used for full-screen previews, iframes and visual QA.
 */
export default function PreviewPage() {
  const { kind = "ui", name = "" } = useParams();
  const [params] = useSearchParams();
  const lang = usePrefs(s => s.lang);
  const siteTheme = usePrefs((s) => s.themeId);
  const siteMode = useResolvedMode();
  const theme = params.get("theme") ?? siteTheme;
  const mode = params.get("mode") ?? siteMode;
  const item = registryMap[name];
  if (!item || item.kind!==kind) return <a className="block p-10" href="/">← Kiln</a>;
  const Demo = getDemo(kind, name);
  const Shelf = !params.has("simple") && getShelfExample(name);

  let props: Record<string, unknown> = item ? controlDefaults(item) : {};
  try {
    const raw = params.get("props");
    if (raw) props = { ...props, ...JSON.parse(raw) };
  } catch {
    /* ignore malformed props */
  }

  const fullBleed = kind === "block";

  return (
    <div
      data-theme={theme}
      data-mode={mode}
      className={fullBleed ? "relative min-h-dvh" : "relative grid min-h-dvh place-items-center p-8"}
    >
      <React.Suspense fallback={null}>
        {Shelf ? <div className="design-preview specimen-stage"><Shelf lang={lang}/></div> : item.showcase ? <div className="design-preview"><Demo lang={lang} {...props} /></div> : <Demo {...props} />}
      </React.Suspense>
    </div>
  );
}
