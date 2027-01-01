import * as React from "react";
import { Link, useSearchParams } from "react-router";
import { ArrowUpRight } from "lucide-react";
import { displayTitle } from "@/site/lib/shelf";
import { registry } from "@/registry/manifest";
import {
  themeToCssVariables,
  themeToDesignMd,
  themeToShadcnCss,
  themeToTokens,
} from "@/registry/strata/lib/tokens";
import { cn } from "@/registry/strata/lib/utils";
import { CodeBlock } from "@/site/components/CodeBlock";
import { useResolvedMode, useTheme } from "@/site/store";
import { useI18n } from "@/site/i18n";

export default function DocsPage() {
  const activeTheme = useTheme();
  const mode = useResolvedMode();
  const { lang, t, themeText } = useI18n();
  const zh = lang === "zh";
  const [exportTab, setExportTab] = React.useState<"design" | "css" | "tokens" | "shadcn">("design");

  const credits = React.useMemo(() => {
    const map = new Map<string, { name: string; url: string; license: string; relation: string; items: string[] }>();
    for (const item of registry) {
      for (const c of item.credits ?? []) {
        const key = `${c.name}:${c.relation}`;
        const existing = map.get(key);
        if (existing) existing.items.push(displayTitle(item));
        else map.set(key, { name: c.name, url: c.url, license: c.license, relation: c.relation, items: [displayTitle(item)] });
      }
    }
    return Array.from(map.values()).sort((a,b)=>Number(b.relation==="uses")-Number(a.relation==="uses") || a.name.localeCompare(b.name));
  }, []);

  const exportCode = React.useMemo(() => {
    switch (exportTab) {
      case "design":
        return themeToDesignMd(activeTheme, { mode, lang, registryOrigin: window.location.origin });
      case "css":
        return themeToCssVariables(activeTheme);
      case "tokens":
        return JSON.stringify(themeToTokens(activeTheme), null, 2);
      case "shadcn":
        return themeToShadcnCss(activeTheme);
    }
  }, [activeTheme, mode, lang, exportTab]);

  const [params, setParams] = useSearchParams();
  const tabs = [
    ["start",zh?"使用组件":"Getting started"],
    ["theme",zh?"主题代码":"Theme files"],
    ["sources",t.docs.creditsTitle],
  ];
  const active = tabs.find(([name])=>name===params.get("tab"))?.[0] ?? "start";

  return (
    <div className="guide">
      <header className="guide-header">
        <h1>Kiln Guide</h1>
        <nav aria-label={zh?"文档章节":"Guide sections"}>
          {tabs.map(([name,label])=><button type="button" key={name} aria-pressed={name===active} onClick={()=>setParams(name==="start"?{}:{tab:name})}>{label}</button>)}
        </nav>
      </header>

      {active==="start" && <section className="guide-section">
        <div className="guide-columns">
          <div>
            <h2>{t.docs.title}</h2>
            <ol>
              {t.docs.steps.map(s => (
                <li key={s.step}>
                  <span>{s.step}</span>
                  <div><h3>{s.title}</h3><p>{s.body}</p></div>
                </li>
              ))}
            </ol>
            <Link to="/" className="guide-jump">{zh?"浏览组件":"Browse the collection"}<ArrowUpRight size={16}/></Link>
          </div>
          <div>
            <h2>{zh?"运行 Kiln Starter Kit":"Run the Kiln Starter Kit"}</h2>
            <p>{t.docs.subtitle}</p>
            <CodeBlock code={"pnpm install\npnpm dev"} filename={zh ? "在解压后的文件夹运行" : "Inside the extracted folder"} lang="bash"/>
            <p>{zh?"打开终端给出的本地地址。接入已有 React 项目时，把 @ 指向 src，合并依赖，并引入 src/index.css。":"Open the local URL in the terminal. For an existing React app, map @ to src, merge the dependencies and import src/index.css."}</p>
            <p>{zh?"在 selection.json 查看文件清单。换成你的数据，再接入回调。购物袋和验证码演示只在当前页面运行。":"Find the files in selection.json. Replace the sample data and wire up callbacks. The bag and passcode examples run locally."}</p>
          </div>
        </div>
        <div className="guide-link">
          <h3>{t.docs.registryTitle}</h3>
          <a className="guide-jump" href="/llms.txt" target="_blank" rel="noreferrer">llms.txt <ArrowUpRight size={15}/></a>
          <a className="guide-jump" href="/r/ai-index.json" target="_blank" rel="noreferrer">ai-index.json <ArrowUpRight size={15}/></a>
        </div>
      </section>}

      {active==="theme" && <section className="guide-section space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="heading text-2xl">{t.docs.liveExportTitle(themeText(activeTheme).name)}</h2>
            <p className="text-xs text-fg-muted">{t.docs.liveExportSub}</p>
          </div>
          <div className="flex items-center gap-1 rounded-lg bg-surface-2 p-1">
            {(
              [
                ["design", t.studio.formats.design],
                ["css", t.studio.formats.css],
                ["tokens", t.studio.formats.tokens],
                ["shadcn", t.studio.formats.shadcn],
              ] as const
            ).map(([tabKey, label]) => (
              <button
                key={tabKey}
                type="button"
                onClick={() => setExportTab(tabKey)}
                className={cn(
                  "rounded-md px-3 py-1 text-xs font-medium transition-ui",
                  exportTab === tabKey ? "bg-surface text-fg shadow-xs" : "text-fg-muted hover:text-fg",
                )}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <CodeBlock
          code={exportCode}
          filename={
            exportTab === "design"
              ? "DESIGN.md"
              : exportTab === "css"
                ? `${activeTheme.id}.css`
                : exportTab === "tokens"
                  ? `${activeTheme.id}.tokens.json`
                  : `${activeTheme.id}-shadcn.css`
          }
          lang={exportTab === "design" ? "markdown" : exportTab === "tokens" ? "json" : "css"}
          collapsible
        />
      </section>}

      {active==="sources" && <section className="guide-section space-y-4">
        <h2 className="heading text-2xl">{t.docs.creditsTitle}</h2>
        <p>{t.docs.creditsSub}</p>
        <Link className="guide-jump" to="/?source=library">{zh?"只看实际接入的组件":"Browse direct integrations"} <ArrowUpRight size={16}/></Link>
        <div className="edge border-border overflow-x-auto rounded-lg bg-surface">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="edge-b border-border bg-surface-2 text-fg-muted">
                <th className="px-4 py-2.5 font-medium">{zh ? "项目" : "Project"}</th>
                <th className="px-4 py-2.5 font-medium">{zh ? "协议" : "License"}</th>
                <th className="px-4 py-2.5 font-medium">{zh ? "关系" : "Use"}</th>
                <th className="px-4 py-2.5 font-medium">{zh ? "说明" : "Details"}</th>
              </tr>
            </thead>
            <tbody>
              <tr className="edge-b border-border">
                <td className="px-4 py-2.5 font-medium text-fg">Lucide</td>
                <td className="px-4 py-2.5 font-mono text-fg-muted">ISC</td>
                <td className="px-4 py-2.5 text-fg-muted">{zh ? "运行时依赖" : "Dependency"}</td>
                <td className="px-4 py-2.5 text-fg-muted">{zh ? "界面图标" : "Interface icons"}</td>
              </tr>
              <tr className="edge-b border-border">
                <td className="px-4 py-2.5 font-medium text-fg">Fontsource / Noto Sans SC</td>
                <td className="px-4 py-2.5 font-mono text-fg-muted">SIL OFL 1.1</td>
                <td className="px-4 py-2.5 text-fg-muted">{zh ? "本地打包" : "Bundled"}</td>
                <td className="px-4 py-2.5 text-fg-muted">{zh ? "主题字体与中文子集" : "Theme fonts and Chinese subset"}</td>
              </tr>
              {credits.map((c) => (
                <tr key={`${c.name}-${c.relation}`} className="edge-b border-border last:border-b-0">
                  <td className="px-4 py-2.5 font-medium">
                    <a href={c.url} target="_blank" rel="noreferrer" className="text-accent-ink hover:underline">
                      {c.name}
                    </a>
                  </td>
                  <td className="px-4 py-2.5 font-mono text-fg-muted">{c.license==="Reference" ? "—" : c.license}</td>
                  <td className="px-4 py-2.5 text-fg-muted">{!zh ? c.relation : c.relation === "uses" ? "交互依赖" : c.relation === "inspired" ? "设计参考" : "改编"}</td>
                  <td className="px-4 py-2.5 text-fg-muted">{c.items.join(", ")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>}
    </div>
  );
}
