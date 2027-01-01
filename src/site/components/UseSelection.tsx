import * as React from "react";
import { Check, ClipboardCopy, Download, LoaderCircle } from "lucide-react";
import { registryMap, type RegistryItem } from "@/registry/manifest";
import { dependencyClosure, sampleAssets, targetPath } from "@/registry/manifest/transport";
import { exampleFor, type ControlValues } from "@/registry/manifest/examples";
import { useI18n } from "@/site/i18n";
import { useCopyText } from "@/site/lib/useCopyText";
import { useResolvedMode, useTheme } from "@/site/store";
import { themeToCssVariables, type ThemeConfig, type Mode } from "@/registry/strata/lib/tokens";

interface SelectionProps {
  items: RegistryItem[];
  values?: ControlValues;
  previewTheme?: ThemeConfig;
  previewMode?: Mode;
}

export function UseSelection({ items, values, previewTheme, previewMode }: SelectionProps) {
  const [state, setState] = React.useState<"idle" | "working" | "done" | "error">("idle");
  const {lang,itemText} = useI18n();
  const zh = lang === "zh";
  const {copy,result} = useCopyText();
  const active = useTheme();
  const mode = useResolvedMode();
  const theme = previewTheme ?? active;
  const skin = previewMode ?? mode;
  const multiple = items.length > 1;
  React.useEffect(() => {
    if (state !== "done") return;
    const id = window.setTimeout(() => setState("idle"),2100);
    return () => window.clearTimeout(id);
  },[state]);
  if (!items.length) return null;

  async function download() {
    setState("working");
    try {
      const { exportSelection } = await import("@/site/lib/exportSelection");
      await exportSelection({ items, theme, mode:skin, lang, values });
      setState("done");
    } catch (error) {
      console.error("Failed to package selection", error);
      setState("error");
    }
  }

  function instructions() {
    const origin = window.location.origin;
    const dependencies = dependencyClosure(items,registryMap);
    const title = zh ? "请把下面选中的 Kiln 组件接到我的 React 项目里。保留现有页面结构、组件交互和键盘操作，示例数据换成项目数据。" :
      "Integrate these Kiln components into my React app. Keep the page structure, interactions and keyboard behavior. Use my project data.";
    const builtIn = !theme.id.includes("-custom-");
    return [
      title,
      zh ? "优先读取解压的源码包和 selection.json。也可在这台电脑上启动 Kiln 后读取下列本地地址。" :
        "Use the extracted source kit and selection.json, or start Kiln locally and fetch the following URLs.",
      "",
      ...items.map(i => "- " + itemText(i).title + "  ·  " + i.name + "  ·  " + targetPath(i.files[0],i.kind)),
      "",
      zh ? "以下条目已包含依赖。按 files[].target 保存源码，@ 指向 src，并合并 dependencies。项目如果已经有 Tailwind，请沿用项目配置。" :
        "Save files using files[].target with @ pointing to src. Merge dependencies and keep the existing Tailwind configuration.",
      ...dependencies.map(i => origin + "/r/" + i.name + ".json"),
      ...Array.from(new Set(dependencies.flatMap(sampleAssets)),path => origin+path+" → public"+path),
      "Theme · " + theme.name + " / " + skin,
      builtIn ? origin + "/r/themes/" + theme.id + ".css" : themeToCssVariables(theme),
      ...(multiple ? [] : ["", exampleFor(items[0],values,lang)]),
    ].join("\n");
  }
  return <div className="use-selection">
    <button className="kit-action" type="button" onClick={() => copy(instructions())}
      title={zh ? "复制选中组件的用法和依赖路径" : "Copy integration details"}>
      {result?.ok ? <Check/> : <ClipboardCopy/>}
      {result ? result.ok ? zh ? "已复制" : "Copied" : zh ? "复制失败" : "Copy failed" : zh ? "复制给 AI" : "Copy for AI"}
    </button>
    <button type="button" className="kit-action kit-primary" disabled={state === "working"}
      aria-label={multiple ? zh ? "打包 "+items.length+" 件" : "Export "+items.length : zh ? "下载源码包" : "Download ZIP"}
      onClick={download} title={zh ? "含示例、依赖清单和当前主题的 React 项目" : "React project, examples and selected theme"}>
      {state === "working" ? <LoaderCircle className="animate-spin" /> : state === "done" ? <Check/> : <Download/>}
      <span role="status">{state === "working" ? zh ? "打包中…" : "Packing…" : state === "done" ? zh ? "已生成 ZIP" : "ZIP ready"
        : state === "error" ? zh ? "打包失败，重试" : "Retry export"
        : multiple ? zh ? "打包 "+items.length+" 件" : "Export "+items.length : zh ? "下载源码包" : "Download ZIP"}</span>
    </button>
  </div>;
}
