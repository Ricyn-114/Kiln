import * as React from "react";
import { themesToCss } from "@/registry/strata/lib/tokens";
import { useAllThemes, usePrefs, useResolvedMode } from "@/site/store";

/** The theme scopes style live controls and specimens independently of the Kiln shell. */
export function ThemeRoot() {
  const all = useAllThemes();
  const lang = usePrefs((s) => s.lang);
  const reduceMotion = usePrefs((s) => s.reduceMotion);
  const mode = useResolvedMode();

  const css = React.useMemo(() => themesToCss(all), [all]);

  React.useLayoutEffect(() => {
    const root = document.documentElement;
    root.lang = lang === "zh" ? "zh-CN" : "en";
    root.dataset.mode = mode;
    root.dataset.reduceMotion = String(reduceMotion);
    root.style.colorScheme = mode;
  }, [mode, reduceMotion, lang]);

  return <style id="strata-themes">{css}</style>;
}
