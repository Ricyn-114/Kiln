import * as React from "react";
import { Dialog } from "radix-ui";
import { useLocation, useSearchParams } from "react-router";
import {
  Check,
  Copy,
  Download,
  RotateCcw,
  Save,
  Sun,
  Moon,
  Type,
  Code2,
  X,
  Shuffle,
  Search,
  CaseSensitive,
  Rows3,
} from "lucide-react";
import {
  applyThemeVars,
  fontList,
  fonts,
  themeToCssVariables,
  themeToDesignMd,
  themeToShadcnCss,
  themeToTailwindCss,
  themeToTokens,
  type ElevationStyle,
  type FontId,
  type Mode,
  type ThemeConfig,
} from "@/registry/strata/lib/tokens";
import { BackgroundLayer } from "@/registry/strata/backgrounds";
import { byKind } from "@/registry/manifest";
import { cn } from "@/registry/strata/lib/utils";
import { useCopyText } from "@/site/lib/useCopyText";
import { ThemeMark } from "@/site/components/ThemeMark";
import { Button } from "@/registry/strata/ui/button";
import { Input } from "@/registry/strata/ui/input";
import "@/site/styles/studio-refined.css";
import { CodeBlock } from "@/site/components/CodeBlock";
import { useAllThemes, usePrefs, useResolvedMode } from "@/site/store";
import { useI18n } from "@/site/i18n";

type InspectorTab = "palette" | "type" | "surface" | "backdrop";
type ExportFormat = "design" | "css" | "tailwind" | "tokens" | "shadcn";

function cloneTheme(t: ThemeConfig): ThemeConfig {
  return JSON.parse(JSON.stringify(t));
}

function cssColorToHex(value: string): string {
  if (/^#[0-9a-f]{6}$/i.test(value.trim())) return value.trim();
  if (typeof document === "undefined") return "#888888";
  const canvas = document.createElement("canvas");
  canvas.width = 1;
  canvas.height = 1;
  const ctx = canvas.getContext("2d");
  if (!ctx) return "#888888";
  ctx.fillStyle = "#888888";
  ctx.fillStyle = value;
  ctx.fillRect(0, 0, 1, 1);
  const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
  return `#${[r, g, b].map((n) => n.toString(16).padStart(2, "0")).join("")}`;
}

export default function StudioPage() {
  const [params] = useSearchParams();
  const allThemes = useAllThemes();
  const globalThemeId = usePrefs((s) => s.themeId);
  const globalMode = useResolvedMode();
  const saveCustomTheme = usePrefs((s) => s.saveCustomTheme);
  const setGlobalTheme = usePrefs((s) => s.setTheme);
  const { lang, t, themeText, itemText } = useI18n();

  const initialBase = React.useMemo(() => {
    const requested = params.get("theme") ?? globalThemeId;
    return allThemes.find((th) => th.id === requested) ?? allThemes[0];
  }, []);

  const [draft, setDraft] = React.useState<ThemeConfig>(() => cloneTheme(initialBase));
  const [mode, setMode] = React.useState<Mode>(() => {
    const requested = params.get("mode");
    return requested === "dark" || requested === "light" ? requested : initialBase.defaultMode ?? globalMode;
  });
  const { state } = useLocation();
  const [sample, setSample] = React.useState<string>(() => typeof state?.sample === "string" ? state.sample : "");
  const [preview, setPreview] = React.useState<"specimen" | "fonts">("specimen");
  const [wordIndex, setWordIndex] = React.useState(0);
  const [tab, setTab] = React.useState<InspectorTab>("palette");
  const [exportOpen, setExportOpen] = React.useState(false);
  const [exportFmt, setExportFmt] = React.useState<ExportFormat>("design");
  const [savedFeedback, setSavedFeedback] = React.useState(false);
  const { copy, result: copyResult } = useCopyText();
  const savedTimer = React.useRef<number | undefined>(undefined);
  React.useEffect(() => () => window.clearTimeout(savedTimer.current), []);
  const canvasRef = React.useRef<HTMLDivElement>(null);

  React.useLayoutEffect(() => {
    if (canvasRef.current) {
      applyThemeVars(canvasRef.current, draft, mode);
    }
  }, [draft, mode]);

  const selectBaseTheme = (id: string) => {
    const found = allThemes.find((th) => th.id === id);
    if (!found) return;
    setDraft(cloneTheme(found));
    setMode(found.defaultMode);
  };

  const updateColor = (key: keyof ThemeConfig["colors"]["light"], val: string) => {
    setDraft((prev) => ({
      ...prev,
      colors: {
        ...prev.colors,
        [mode]: { ...prev.colors[mode], [key]: val },
      },
    }));
  };

  const updateType = <K extends keyof ThemeConfig["typography"]>(key: K, val: ThemeConfig["typography"][K]) => {
    setDraft((prev) => ({ ...prev, typography: { ...prev.typography, [key]: val } }));
  };

  const updateShape = <K extends keyof ThemeConfig["shape"]>(key: K, val: ThemeConfig["shape"][K]) => {
    setDraft((prev) => ({ ...prev, shape: { ...prev.shape, [key]: val } }));
  };

  const updateMaterial = <K extends keyof ThemeConfig["material"]>(key: K, val: ThemeConfig["material"][K]) => {
    setDraft((prev) => ({ ...prev, material: { ...prev.material, [key]: val } }));
  };

  const updateElevation = <K extends keyof ThemeConfig["elevation"]>(key: K, val: ThemeConfig["elevation"][K]) => {
    setDraft((prev) => ({ ...prev, elevation: { ...prev.elevation, [key]: val } }));
  };

  const handleSavePreset = () => {
    const slug = `${draft.id.replace(/-custom-.*$/, "")}-custom-${Date.now().toString(36)}`;
    const custom: ThemeConfig = {
      ...cloneTheme(draft),
      id: slug,
      name: draft.name.endsWith(" Custom") ? draft.name : `${draft.name} Custom`,
      defaultMode: mode,
    };
    saveCustomTheme(custom);
    setGlobalTheme(custom.id);
    setDraft(custom);
    setSavedFeedback(true);
    window.clearTimeout(savedTimer.current);
    savedTimer.current = window.setTimeout(() => setSavedFeedback(false), 2000);
  };

  const exportOutput = React.useMemo(() => {
    switch (exportFmt) {
      case "design":
        return {
          filename: "DESIGN.md",
          lang: "markdown" as const,
          code: themeToDesignMd(draft, { mode, lang, registryOrigin: window.location.origin, background: draft.background ?? null }),
        };
      case "css":
        return { filename: `${draft.id}.css`, lang: "css" as const, code: themeToCssVariables(draft) };
      case "tailwind":
        return { filename: `${draft.id}-tailwind.css`, lang: "css" as const, code: themeToTailwindCss(draft) };
      case "tokens":
        return {
          filename: `${draft.id}.tokens.json`,
          lang: "json" as const,
          code: JSON.stringify(themeToTokens(draft), null, 2),
        };
      case "shadcn":
        return { filename: `${draft.id}-shadcn.css`, lang: "css" as const, code: themeToShadcnCss(draft) };
    }
  }, [draft, mode, lang, exportFmt]);

  const downloadFile = () => {
    const blob = new Blob([exportOutput.code], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = exportOutput.filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const quickCopyDesignMd = () => copy(themeToDesignMd(draft, { mode, lang, registryOrigin: window.location.origin, background: draft.background ?? null }));

  const zh = lang === "zh";
  const samplePrompt = zh ? "输入标题试排" : "Try a title";
  const activeColors = draft.colors[mode];
  const draftInfo = themeText(draft);
  const words = ["Offset", "Edition", "Studio", "Forma", "Index"];
  const word = sample.trim() || words[wordIndex];
  const nextWord = () => {
    setSample("");
    setWordIndex(i => (i + 1) % words.length);
  };
  const compareFonts = () => {
    setTab("type");
    setPreview("fonts");
  };
  const tabs = [
    ["palette", t.studio.tabs.palette],
    ["type", t.studio.tabs.type],
    ["surface", zh ? "外观" : "Surface"],
    ["backdrop", zh ? "背景" : "Backdrop"],
  ] as const;

  return (
    <div className="st-page">
      <div className="st-heading">
        <h1>Studio</h1>
        <div className="st-actions">
          <button type="button" className="st-action" onClick={handleSavePreset}>
            {savedFeedback ? <Check /> : <Save />}
            <span role="status">{savedFeedback ? t.studio.savedApplied : t.studio.savePreset}</span>
          </button>
          <button type="button" className="st-action" onClick={quickCopyDesignMd}>
            {copyResult?.ok ? <Check /> : <Copy />}
            <span role="status">{!copyResult ? t.studio.copyDesignMd : copyResult.ok ? t.studio.copiedDesignMd : t.detail.copyFailed}</span>
          </button>
          <button type="button" className="st-action st-primary" onClick={() => setExportOpen(true)}>
            <Code2 />{t.studio.exportAll}
          </button>
        </div>
      </div>

      <div className="st-workspace">
        <section className="st-view">
          <div className="st-toolbar">
            <div className="st-segment" role="group" aria-label={zh ? "预览内容" : "Preview content"}>
              <button type="button" aria-pressed={preview === "specimen"} onClick={() => setPreview("specimen")}>
                <CaseSensitive size={18} />{zh ? "排印样张" : "Specimen"}
              </button>
              <button type="button" aria-pressed={preview === "fonts"} onClick={compareFonts}>
                <Rows3 size={15} />{zh ? "字体对比" : "Compare fonts"}
              </button>
            </div>
            <label className="st-sample-input">
              <Type size={16} />
              <input type="search" value={sample} maxLength={40} onChange={e => setSample(e.target.value)}
                placeholder={samplePrompt} aria-label={samplePrompt} />
            </label>
            <button type="button" className="st-icon" onClick={() => setMode(m => m === "dark" ? "light" : "dark")}
              title={mode === "dark" ? t.studio.lightPreview : t.studio.darkPreview}
              aria-label={mode === "dark" ? t.studio.lightPreview : t.studio.darkPreview}>
              {mode === "dark" ? <Sun size={17} /> : <Moon size={17} />}
            </button>
          </div>
          <div ref={canvasRef} data-theme={draft.id} data-mode={mode} className="st-canvas">
            <BackgroundLayer id={draft.background?.id} props={draft.background?.props} />
            {preview === "specimen"
              ? <Specimen draft={draft} word={word} onShuffle={nextWord} onCompare={compareFonts} />
              : <FontBrowser draft={draft} word={word} onSelect={font => updateType("display", font)} />}
          </div>
        </section>

        <aside className="st-inspector" aria-label={zh ? "主题设置" : "Theme settings"}>
          <div className="st-base">
            <label>
              <span>{t.studio.baseTheme}</span>
              <select value={draft.id} onChange={e => selectBaseTheme(e.target.value)}>
                {allThemes.map(th => <option key={th.id} value={th.id}>{themeText(th).name}</option>)}
              </select>
            </label>
            <button type="button" onClick={() => selectBaseTheme(draft.id)} title={t.studio.reset}>
              <RotateCcw size={14} />{t.studio.reset}
            </button>
          </div>
          <div className="st-tabs" style={{ "--index": tabs.findIndex(([id]) => id === tab) } as React.CSSProperties}>
            {tabs.map(([id, label]) => (
              <button key={id} type="button" onClick={() => setTab(id)} aria-pressed={tab === id}>{label}</button>
            ))}
          </div>
          <div key={tab} className="st-controls">
            {tab === "palette" && (
              <>
                <div className="st-color-title">
                  {zh ? "颜色" : "Colors"}
                  <button type="button" onClick={() => setMode(m => m === "dark" ? "light" : "dark")}>
                    {mode === "dark" ? <Moon size={14} /> : <Sun size={14} />}
                    {mode === "dark" ? t.themes.dark : t.themes.light}
                  </button>
                </div>
                <div className="st-color-list">
                  {(["accent", "accent2", "bg", "surface", "fg", "border"] as const).map(key => (
                    <ColorRow key={key} label={t.studio.colorNames[key]} value={activeColors[key]}
                      onChange={val => updateColor(key, val)} />
                  ))}
                </div>
                <div className="st-presets">
                  <h2>{zh ? "快速换主色" : "Accent presets"}</h2>
                  <div>
                    {[
                      ["朱红", "Vermilion", "#e6492a"], ["琥珀", "Amber", "#e19326"],
                      ["翠绿", "Jade", "#23975b"], ["青蓝", "Cyan", "#109ba8"],
                      ["靛蓝", "Indigo", "#5461dc"], ["紫罗兰", "Violet", "#9254d1"],
                      ["玫瑰", "Rose", "#cf4486"], ["石墨", "Graphite", "#32353b"],
                    ].map(([name, en, val]) => (
                      <button key={val} type="button" onClick={() => updateColor("accent", val)}
                        title={zh ? name : en} aria-label={zh ? name : en}
                        aria-pressed={activeColors.accent === val} style={{ backgroundColor: val }} />
                    ))}
                  </div>
                </div>
              </>
            )}

            {tab === "type" && (
              <>
                {([
                  ["display", t.studio.displayFont],
                  ["sans", t.studio.sansFont],
                  ["mono", t.studio.monoFont],
                ] as const).map(([field, label]) => (
                  <label key={field} className="st-select-row">
                    <span>{label}</span>
                    <select value={draft.typography[field]} onChange={e => updateType(field, e.target.value as FontId)}>
                      {fontList.map(f => <option key={f.id} value={f.id}>{f.label}</option>)}
                    </select>
                  </label>
                ))}
                <RangeRow label={t.studio.baseSize} value={draft.typography.baseSize} min={13} max={17} step={0.5} unit="px" onChange={v => updateType("baseSize", v)} />
                <RangeRow label={t.studio.typeScale} value={draft.typography.scale} min={1.15} max={1.4} step={0.01} onChange={v => updateType("scale", v)} />
                <RangeRow label={t.studio.displayTracking} value={draft.typography.displayTracking} min={-0.05} max={0.04} step={0.005} unit="em" onChange={v => updateType("displayTracking", v)} />
                <RangeRow label={t.studio.density} value={draft.density} min={0.85} max={1.15} step={0.05} onChange={v => setDraft(p => ({ ...p, density: v }))} />
              </>
            )}
            {tab === "surface" && (
              <>
                <RangeRow label={t.studio.radius} value={draft.shape.radius} min={0} max={28} step={1} unit="px" onChange={v => updateShape("radius", v)} />
                <RangeRow label={t.studio.borderWidth} value={draft.shape.borderWidth} min={0} max={3} step={0.5} unit="px" onChange={v => updateShape("borderWidth", v)} />
                <label className="st-select-row">
                  <span>{t.studio.elevationStyle}</span>
                  <select value={draft.elevation.style} onChange={e => updateElevation("style", e.target.value as ElevationStyle)}>
                    {[["none", "无"], ["soft", "柔和"], ["crisp", "清晰"], ["hard", "硬边"], ["bevel", "斜面"], ["clay", "黏土"]].map(([st, name]) => (
                      <option key={st} value={st}>{zh ? name : st}</option>
                    ))}
                  </select>
                </label>
                <RangeRow label={t.studio.shadowStrength} value={draft.elevation.strength} min={0} max={1.8} step={0.1} onChange={v => updateElevation("strength", v)} />
                <RangeRow label={t.studio.materialAlpha} value={draft.material.alpha} min={0.35} max={1} step={0.01} onChange={v => updateMaterial("alpha", v)} />
                <RangeRow label={t.studio.backdropBlur} value={draft.material.blur} min={0} max={36} step={2} unit="px" onChange={v => updateMaterial("blur", v)} />
                <RangeRow label={t.studio.motionDuration} value={draft.motion.duration} min={80} max={480} step={10} unit="ms" onChange={v => setDraft(p => ({ ...p, motion: { ...p.motion, duration: v } }))} />
              </>
            )}
            {tab === "backdrop" && (
              <div className="st-backgrounds">
                {[{ id: "", label: t.studio.bgNone }, ...byKind("background").map(bg => ({ id: bg.name, label: itemText(bg).title }))].map(({ id, label }) => {
                  const active = (draft.background?.id ?? "") === id;
                  return (
                    <button key={id} type="button" aria-pressed={active}
                      onClick={() => !active && setDraft(p => ({ ...p, background: id ? { id } : undefined }))}>
                      {label}{active && <Check size={13} />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </aside>
      </div>

      <Dialog.Root open={exportOpen} onOpenChange={setExportOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="st-export fixed inset-0 z-50 bg-scrim backdrop-blur-xs data-[state=open]:animate-fade-in data-[state=closed]:animate-fade-out" />
          <Dialog.Content
            className="st-export edge border-border-strong material-overlay fixed inset-0 z-50 m-auto flex h-fit max-h-[86dvh] w-[94vw] max-w-3xl flex-col overflow-hidden rounded-2xl shadow-2xl data-[state=open]:animate-rise-in data-[state=closed]:animate-rise-out"
          >
            <div className="edge-b border-border flex items-center justify-between px-5 py-3.5">
              <div>
                <Dialog.Title className="heading text-lg">{t.studio.exportTitle(draftInfo.name)}</Dialog.Title>
                <Dialog.Description className="text-xs text-fg-muted">{zh ? "选择格式，复制内容或下载文件。" : "Choose a format to copy or download."}</Dialog.Description>
              </div>
              <button
                type="button"
                onClick={() => setExportOpen(false)}
                aria-label={lang === "zh" ? "关闭" : "Close"}
                className="grid size-8 place-items-center rounded-md text-fg-muted hover:bg-hover hover:text-fg"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="edge-b border-border flex flex-wrap items-center justify-between gap-2 bg-surface-2 px-5 py-2.5">
              <div className="flex flex-wrap gap-1">
                {(
                  [
                    ["design", t.studio.formats.design],
                    ["css", t.studio.formats.css],
                    ["tailwind", t.studio.formats.tailwind],
                    ["tokens", t.studio.formats.tokens],
                    ["shadcn", t.studio.formats.shadcn],
                  ] as const
                ).map(([fmt, label]) => (
                  <button
                    key={fmt}
                    type="button"
                    onClick={() => setExportFmt(fmt)}
                    className={cn(
                      "rounded-md px-2.5 py-1 text-xs font-medium transition-ui",
                      exportFmt === fmt ? "bg-surface text-fg shadow-xs" : "text-fg-muted hover:text-fg",
                    )}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={downloadFile}
                className="edge border-border-strong inline-flex h-7 items-center gap-1.5 rounded-md bg-surface px-2.5 text-xs font-medium text-fg hover:bg-hover"
              >
                <Download className="size-3.5" />
                {t.studio.download(exportOutput.filename)}
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4">
              <CodeBlock code={exportOutput.code} filename={exportOutput.filename} lang={exportOutput.lang} maxHeight={520} />
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}

function RangeRow({
  label,
  value,
  min,
  max,
  step,
  unit = "",
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  unit?: string;
  onChange: (v: number) => void;
}) {
  return (
    <label className="st-range">
      <div className="flex items-center justify-between">
        <span className="text-fg-muted">{label}</span>
        <span className="font-mono text-2xs tabular-nums text-fg">
          {value}
          {unit}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{ "--fill": `${100 * (value - min) / (max - min)}%` } as React.CSSProperties}
      />
    </label>
  );
}

// Color text is editable as CSS, including OKLCH. Only commit valid colors to
// the draft so an incomplete value never breaks the preview or saved CSS.
function ColorRow({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  const { lang } = useI18n();
  const [editing, setEditing] = React.useState<string | null>(null);
  const picker = lang === "zh" ? `拾取${label}` : `Pick ${label}`;
  const hex = React.useMemo(() => cssColorToHex(value), [value]);
  return (
    <div className="st-color-row">
      <span>{label}</span>
      <div>
        <label style={{ backgroundColor: value }} title={picker}>
          <input type="color" aria-label={picker} value={hex} onChange={e => onChange(e.target.value)} />
        </label>
        <input type="text" aria-label={label} spellCheck={false} value={editing ?? value}
          aria-invalid={editing !== null && !CSS.supports("color", editing)}
          onChange={e => {
            const next = e.target.value;
            setEditing(next);
            if (CSS.supports("color", next)) onChange(next.trim());
          }}
          onBlur={() => setEditing(null)}
          onKeyDown={e => { if (e.key === "Enter") e.currentTarget.blur(); }}
        />
      </div>
    </div>
  );
}

function Specimen({ draft, word, onShuffle, onCompare }: {
  draft: ThemeConfig; word: string; onShuffle: () => void; onCompare: () => void;
}) {
  const { lang } = useI18n();
  const zh = lang === "zh";
  const type = draft.typography;
  const title = React.useRef<HTMLHeadingElement>(null);
  React.useLayoutEffect(() => {
    const box = title.current!;
    const text = box.firstElementChild as HTMLElement;
    const fit = () => {
      text.style.transform = `scale(${Math.min(1, box.clientWidth / Math.max(1, text.offsetWidth))})`;
    };
    const observer = new ResizeObserver(fit);
    observer.observe(box);
    observer.observe(text);
    fit();
    return () => observer.disconnect();
  }, []);
  return (
    <article className="st-proof">
      <header>
        <ThemeMark id={draft.id} />
        <strong>{fonts[type.display].label}</strong>
        <span>{type.displayWeight}</span>
        <span>{type.displayTracking}em</span>
      </header>
      <div className="st-broadside">
        <h2 ref={title}><span>{word}</span></h2>
        <svg aria-hidden="true" viewBox="0 0 240 240" fill="none" strokeWidth="2.5">
          {Array.from({ length: 29 }, (_, i) => (
            <ellipse key={i} cx="120" cy="120" rx={111 - i * 1.5} ry={45 - i * 0.8}
              transform={`rotate(${i * 5.3 - 55} 120 120)`}
              stroke={`color-mix(in oklch, var(--color-accent) ${100 - i * 3.5}%, var(--color-accent-2))`} />
          ))}
        </svg>
      </div>
      <div className="st-character-set">
        <span>ABCDEFGHIJKLMNOPQRSTUVWXYZ</span>
        <span>abcdefghijklmnopqrstuvwxyz</span>
        <span>0123456789</span>
      </div>
      <div className="st-proof-foot material">
        <div>
          <h3>{zh ? "字里行间" : "Between the lines"}</h3>
          <p>{zh ? "看清 1、I 和 l 的区别，再试试 0 和 O。" : "Compare 1, I and l, then look at 0 and O."}</p>
          <small>{fonts[type.sans].label}　{type.baseSize}px / {type.lineHeight}</small>
        </div>
        <div>
          <Button variant="outline" onClick={onShuffle}><Shuffle />{zh ? "换个词" : "Shuffle"}</Button>
          <Button onClick={onCompare}><Rows3 />{zh ? "对比字体" : "Compare fonts"}</Button>
        </div>
      </div>
    </article>
  );
}

function FontBrowser({ draft, word, onSelect }: {
  draft: ThemeConfig; word: string; onSelect: (font: FontId) => void;
}) {
  const { lang } = useI18n();
  const zh = lang === "zh";
  const [query, setQuery] = React.useState("");
  const matches = fontList.filter(f => f.label.toLowerCase().includes(query.trim().toLowerCase()));
  const prompt = zh ? "搜索字体" : "Search fonts";
  return (
    <section className="st-browser material">
      <div className="st-filter">
        <Input type="search" value={query} onChange={e => setQuery(e.target.value)}
          leadingIcon={<Search size={15} />} placeholder={prompt} aria-label={prompt} />
        <span>{zh ? "标题" : "Display"}　{fonts[draft.typography.display].label}</span>
      </div>
      <div className="st-results">
        {matches.length === 0 && (
          <div className="st-empty">
            {zh ? "没有匹配的字体" : "No matching fonts"}
            <Button variant="outline" onClick={() => setQuery("")}>{zh ? "清空搜索" : "Clear search"}</Button>
          </div>
        )}
        {matches.map(f => {
          const active = f.id === draft.typography.display;
          return (
            <div className="st-font-row" key={f.id}>
              <span>{f.label}</span>
              <strong style={{ fontFamily: f.stack }}>{word}</strong>
              <Button size="sm" variant={active ? "primary" : "outline"} aria-pressed={active}
                aria-label={(zh ? "标题使用 " : "Use for display ") + f.label} onClick={() => onSelect(f.id)}>
                {active && <Check />}{active ? (zh ? "使用中" : "In use") : (zh ? "用于标题" : "Apply")}
              </Button>
            </div>
          );
        })}
      </div>
    </section>
  );
}
