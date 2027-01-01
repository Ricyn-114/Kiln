import * as React from "react";
import {
  Maximize2,
  RotateCcw,
  SlidersHorizontal,
  Monitor,
  Tablet,
  Smartphone,
  LoaderCircle,
} from "lucide-react";
import type { Mode } from "@/registry/strata/lib/tokens";
import type { Control, RegistryItem } from "@/registry/manifest";
import { cn } from "@/registry/strata/lib/utils";
import { controlDefaults, getDemo, getShelfExample } from "@/site/lib/catalog";
import { useAllThemes, usePrefs, useResolvedMode } from "@/site/store";
import { useI18n } from "@/site/i18n";

type Backdrop = "clean" | "dots" | "checker";
type Viewport = "full" | "tablet" | "mobile";

export interface PlaygroundProps {
  item: RegistryItem;
  className?: string;
  onViewChange?: (view: { themeId:string; mode:Mode }) => void;
  onValuesChange?: (values: Record<string, unknown>) => void;
}

export function Playground({ item, className, onValuesChange, onViewChange }: PlaygroundProps) {
  const globalTheme = usePrefs((s) => s.themeId);
  const globalMode = useResolvedMode();
  const allThemes = useAllThemes();
  const { t, themeText, controlLabel, lang } = useI18n();

  const [values, setValues] = React.useState<Record<string, unknown>>(() => controlDefaults(item));
  const [stageTheme, setStageTheme] = React.useState<string | null>(null);
  const [stageMode, setStageMode] = React.useState<"light" | "dark" | null>(null);
  const [backdrop, setBackdrop] = React.useState<Backdrop>(item.kind === "ui" ? "dots" : "clean");
  const [viewport, setViewport] = React.useState<Viewport>("full");
  const [replayKey, setReplayKey] = React.useState(0);
  const Shelf = getShelfExample(item.name);
  const [simple, setSimple] = React.useState(false);
  const inCard = !!Shelf && !simple;
  const [showControls, setShowControls] = React.useState(Boolean(item.controls?.length));

  React.useEffect(() => {
    setValues(controlDefaults(item));
    setShowControls(Boolean(item.controls?.length));
    setBackdrop(item.kind === "ui" ? "dots" : "clean");
    setReplayKey(0);
  }, [item.name, item.kind]);

  React.useEffect(() => { onValuesChange?.(values); }, [onValuesChange, values]);

  const activeTheme = stageTheme ?? globalTheme;
  const activeMode = stageMode ?? globalMode;
  React.useEffect(() => { onViewChange?.({ themeId:activeTheme, mode:activeMode }); }, [activeTheme, activeMode, onViewChange]);
  const Demo = getDemo(item.kind, item.name);
  const hasOwnPalette = inCard || item.showcase || item.standalonePage;
  const isFullBleed = inCard || item.kind === "background" || item.kind === "block" || item.showcase;

  const previewParams = new URLSearchParams({ theme: activeTheme, mode: activeMode });
  if (Object.keys(values).length) previewParams.set("props", JSON.stringify(values));
  if (simple) previewParams.set("simple","1");
  const previewUrl = `/preview/${item.kind}/${item.name}?${previewParams.toString()}`;

  const setControl = (name: string, value: unknown) => setValues((prev) => ({ ...prev, [name]: value }));
  const resetControls = () => {
    setValues(controlDefaults(item));
    setReplayKey((k) => k + 1);
  };

  return (
    <div className={cn("edge border-border overflow-hidden rounded-xl bg-surface shadow-sm", className)}>
      {/* Toolbar */}
      <div className="edge-b border-border flex flex-wrap items-center justify-between gap-2 bg-surface-2 px-3 py-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {Shelf && <div className="quick-tabs">
            <button type="button" aria-pressed={inCard} onClick={()=>setSimple(false)}>{lang==="zh"?"完整示例":"Example"}</button>
            <button type="button" aria-pressed={!inCard} onClick={()=>setSimple(true)}>{lang==="zh"?"基础组件":"Primitive"}</button>
          </div>}
          {inCard ? null : hasOwnPalette ? <span className="px-1 text-2xs text-fg-muted">
            {lang === "zh" ? "保留作品原色" : "Original palette"}
          </span> : <>
          <select
            aria-label="Preview theme"
            value={stageTheme ?? ""}
            onChange={(e) => setStageTheme(e.target.value || null)}
            className="h-7 rounded-sm border border-border bg-surface px-2 text-xs text-fg focus-ring"
          >
            <option value="">{t.playground.themeGlobal(globalTheme)}</option>
            {allThemes.map((th) => (
              <option key={th.id} value={th.id}>
                {themeText(th).name}
              </option>
            ))}
          </select>

          <select
            aria-label="Preview mode"
            value={stageMode ?? ""}
            onChange={(e) => setStageMode((e.target.value as "light" | "dark") || null)}
            className="h-7 rounded-sm border border-border bg-surface px-2 text-xs text-fg focus-ring"
          >
            <option value="">{t.playground.modeGlobal(globalMode)}</option>
            <option value="light">{t.playground.light}</option>
            <option value="dark">{t.playground.dark}</option>
          </select>

          </>}
          {!isFullBleed && (
            <div className="hidden sm:flex items-center rounded-sm border border-border bg-surface p-0.5">
              {(["clean", "dots", "checker"] as Backdrop[]).map((b) => (
                <button
                  key={b}
                  type="button"
                  onClick={() => setBackdrop(b)}
                  className={cn(
                    "rounded-xs px-2 py-0.5 text-2xs transition-ui",
                    backdrop === b ? "bg-accent text-accent-fg" : "text-fg-muted hover:text-fg",
                  )}
                >
                  {t.playground.backdrops[b]}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex items-center gap-1">
          {item.kind !== "background" && (
            <div className="hidden md:flex items-center rounded-sm border border-border bg-surface p-0.5">
              {(
                [
                  ["full", Monitor, lang === "zh" ? "桌面" : "Desktop"],
                  ["tablet", Tablet, lang === "zh" ? "中等宽度" : "Tablet"],
                  ["mobile", Smartphone, lang === "zh" ? "窄屏" : "Mobile"],
                ] as const
              ).map(([v, Icon, label]) => (
                <button
                  key={v}
                  type="button"
                  title={label}
                  aria-label={label}
                  aria-pressed={viewport===v}
                  onClick={() => setViewport(v)}
                  className={cn(
                    "grid size-6 place-items-center rounded-xs transition-ui",
                    viewport === v ? "bg-accent text-accent-fg" : "text-fg-muted hover:text-fg",
                  )}
                >
                  <Icon className="size-3.5" />
                </button>
              ))}
            </div>
          )}

          <button
            type="button"
            onClick={() => setReplayKey((k) => k + 1)}
            title={t.playground.replay}
            aria-label={t.playground.replay}
            className="grid size-7 place-items-center rounded-sm text-fg-muted transition-ui hover:bg-hover hover:text-fg focus-ring"
          >
            <RotateCcw className="size-3.5" />
          </button>

          {!inCard && Boolean(item.controls?.length) && (
            <button
              type="button"
              aria-expanded={showControls}
              onClick={() => setShowControls((s) => !s)}
              className={cn(
                "inline-flex h-7 items-center gap-1.5 rounded-sm px-2 text-xs transition-ui focus-ring",
                showControls ? "bg-accent-soft text-accent-ink" : "text-fg-muted hover:bg-hover hover:text-fg",
              )}
            >
              <SlidersHorizontal className="size-3.5" />
              <span className="hidden sm:inline">{t.playground.controls}</span>
            </button>
          )}

          <a
            href={previewUrl}
            target="_blank"
            rel="noreferrer"
            title={t.playground.fullscreen}
            aria-label={t.playground.fullscreen}
            className="grid size-7 place-items-center rounded-sm text-fg-muted transition-ui hover:bg-hover hover:text-fg focus-ring"
          >
            <Maximize2 className="size-3.5" />
          </a>
        </div>
      </div>

      {/* Stage + Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_auto]">
        <div
          data-theme={activeTheme}
          data-mode={activeMode}
          className={cn(
            "relative overflow-hidden bg-bg text-fg transition-colors",
            !isFullBleed && backdrop === "dots" && "stage-dots",
            !isFullBleed && backdrop === "checker" && "stage-checker",
            item.kind === "background" && "min-h-[440px]",
            item.kind === "block" && !item.standalonePage && "min-h-[620px]",
            !isFullBleed && "grid min-h-[340px] place-items-center p-6 sm:p-10",
          )}
        >
          <div
            className={cn(
              "w-full transition-[max-width] duration-(--duration-base) ease-standard",
              viewport !== "full" && "edge border-border-strong mx-auto overflow-hidden rounded-xl bg-bg shadow-md",
              viewport === "tablet" && "max-w-[768px]",
              viewport === "mobile" && "max-w-[390px]",
              isFullBleed && viewport === "full" ? "h-full" : viewport === "full" && "flex items-center justify-center",
            )}
          >
            {viewport !== "full" && (
              <div className="edge-b border-border flex items-center justify-between bg-surface-2 px-3 py-1.5 font-mono text-2xs text-fg-subtle">
                <span>{viewport === "tablet" ? "Tablet" : "Mobile"}</span>
                <span>{viewport === "tablet" ? "768px" : "390px"}</span>
              </div>
            )}
            <div className={cn(viewport !== "full" && !isFullBleed && "flex items-center justify-center p-5", isFullBleed && "h-full")}>
              <React.Suspense
                fallback={
                  <div className="flex items-center gap-2 text-xs text-fg-subtle">
                    <LoaderCircle className="size-3.5 animate-spin" /> {t.playground.loading}
                  </div>
                }
              >
                {inCard ? <div className="design-preview specimen-stage"><Shelf key={replayKey} lang={lang}/></div> : item.showcase ? <div className="design-preview"><Demo key={replayKey} lang={lang} {...values} /></div> : <Demo key={replayKey} {...values} />}
              </React.Suspense>
            </div>
          </div>
        </div>

        {!inCard && showControls && item.controls && item.controls.length > 0 && (
          <aside className="edge-t lg:edge-t-0 lg:edge-l border-border flex w-full flex-col gap-4 bg-surface p-4 lg:w-72">
            <div className="flex items-center justify-between">
              <span className="eyebrow">{t.playground.paramsTitle}</span>
              <button
                type="button"
                onClick={resetControls}
                className="text-2xs text-fg-muted hover:text-fg focus-ring rounded-xs px-1"
              >
                {t.playground.reset}
              </button>
            </div>
            <div className="flex flex-col gap-3.5">
              {item.controls.map((c) => (
                <ControlField
                  key={c.name}
                  control={c}
                  label={controlLabel(c.name, c.label)}
                  value={values[c.name]}
                  onChange={(v) => setControl(c.name, v)}
                />
              ))}
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}

function ControlField({
  control,
  label,
  value,
  onChange,
}: {
  control: Control;
  label: string;
  value: unknown;
  onChange: (v: unknown) => void;
}) {

  if (control.type === "boolean") {
    const checked = Boolean(value);
    return (
      <label className="flex cursor-pointer items-center justify-between gap-2 text-xs">
        <span className="text-fg-muted">{label}</span>
        <button
          type="button"
          role="switch"
          aria-checked={checked}
          onClick={() => onChange(!checked)}
          className={cn(
            "relative h-5 w-9 rounded-full border transition-ui focus-ring",
            checked ? "border-transparent bg-accent" : "border-border-strong bg-surface-2",
          )}
        >
          <span
            className={cn(
              "block size-3.5 rounded-full bg-white shadow-xs transition-transform",
              checked ? "translate-x-4.5" : "translate-x-0.5",
            )}
          />
        </button>
      </label>
    );
  }

  if (control.type === "number") {
    const num = Number(value ?? control.default);
    return (
      <label className="flex flex-col gap-1.5 text-xs">
        <div className="flex items-center justify-between">
          <span className="text-fg-muted">{label}</span>
          <span className="font-mono text-2xs text-fg">
            {num}
            {control.unit ?? ""}
          </span>
        </div>
        <input
          type="range"
          aria-label={label}
          min={control.min}
          max={control.max}
          step={control.step ?? 1}
          value={num}
          onChange={(e) => onChange(Number(e.target.value))}
          className="h-1.5 w-full cursor-pointer accent-accent"
        />
      </label>
    );
  }

  if (control.type === "select") {
    return (
      <label className="flex flex-col gap-1.5 text-xs">
        <span className="text-fg-muted">{label}</span>
        <select
          value={String(value ?? control.default)}
          onChange={(e) => onChange(e.target.value)}
          className="h-8 rounded-md border border-border-strong bg-surface-2 px-2.5 text-xs text-fg focus-ring"
        >
          {control.options.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </label>
    );
  }

  if (control.type === "color") {
    const str = String(value ?? control.default);
    return (
      <label className="flex items-center justify-between gap-2 text-xs">
        <span className="text-fg-muted">{label}</span>
        <div className="flex items-center gap-1.5">
          <input
            type="color"
            aria-label={label}
            value={/^#[a-f\d]{6}$/i.test(str) ? str : control.default}
            onChange={(e) => onChange(e.target.value)}
            className="size-6 cursor-pointer rounded-xs border border-border bg-transparent p-0"
          />
          <input
            type="text"
            aria-label={label + " HEX"}
            value={str}
            onChange={(e) => onChange(e.target.value)}
            className="h-7 w-24 rounded-sm border border-border bg-surface-2 px-2 font-mono text-2xs text-fg focus-ring"
          />
        </div>
      </label>
    );
  }

  return (
    <label className="flex flex-col gap-1.5 text-xs">
      <span className="text-fg-muted">{label}</span>
      <input
        type="text"
        value={String(value ?? control.default)}
        onChange={(e) => onChange(e.target.value)}
        className="h-8 rounded-md border border-border-strong bg-surface-2 px-2.5 text-xs text-fg focus-ring"
      />
    </label>
  );
}
