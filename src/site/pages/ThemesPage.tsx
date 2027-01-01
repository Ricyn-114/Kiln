import * as React from "react";
import { Link } from "react-router";
import { Check, Moon, SlidersHorizontal, Sun, Trash2, Type } from "lucide-react";
import { fonts, type Mode, type ThemeConfig } from "@/registry/strata/lib/tokens";
import { ThemeMark } from "@/site/components/ThemeMark";
import { useI18n } from "@/site/i18n";
import { useCopyText } from "@/site/lib/useCopyText";
import { useAllThemes, usePrefs } from "@/site/store";
import "@/site/styles/studio-refined.css";

export default function ThemesPage() {
  const allThemes = useAllThemes();
  const activeId = usePrefs(s => s.themeId);
  const customThemes = usePrefs(s => s.customThemes);
  const setTheme = usePrefs(s => s.setTheme);
  const deleteCustom = usePrefs(s => s.deleteCustomTheme);
  const [previewMode, setPreviewMode] = React.useState<Mode | "default">("default");
  const [sample, setSample] = React.useState("");
  const { lang, t, themeText } = useI18n();
  const customIds = new Set(customThemes.map(th => th.id));
  const prompt = lang === "zh" ? "输入文字试排" : "Try your own text";

  return (
    <div className="st-page">
      <div className="st-heading">
        <h1>Themes<small>{allThemes.length}</small></h1>
        <div className="st-actions">
          <label className="st-sample-input">
            <Type size={16} />
            <input type="search" aria-label={prompt} placeholder={prompt} value={sample}
              maxLength={20} onChange={event => setSample(event.currentTarget.value)} />
          </label>
          <div className="st-segment" role="group" aria-label={lang === "zh" ? "预览明暗" : "Preview mode"}>
            {([["default", t.themes.nativeMode], ["light", t.themes.light], ["dark", t.themes.dark]] as const)
              .map(([m, label]) => (
                <button key={m} type="button" onClick={() => setPreviewMode(m)} aria-pressed={m === previewMode}>
                  {m === "light" && <Sun size={15} />}{m === "dark" && <Moon size={15} />}{label}
                </button>
              ))}
          </div>
        </div>
      </div>
      <div className="st-collection">
        {allThemes.map(theme => (
          <ThemeCard key={theme.id} theme={theme} mode={previewMode === "default" ? theme.defaultMode : previewMode}
            sample={sample.trim()} active={theme.id === activeId}
            onApply={() => setTheme(theme.id)}
            onDelete={customIds.has(theme.id) ? () => {
              const name = themeText(theme).name;
              if (window.confirm(lang === "zh" ? `确认删除「${name}」？` : `Delete “${name}”?`)) deleteCustom(theme.id);
            } : undefined}
          />
        ))}
      </div>
    </div>
  );
}

// Keep even wide display fonts on a single line after loading.
function SampleWord({ children }: { children: string }) {
  const line = React.useRef<HTMLSpanElement>(null);
  React.useLayoutEffect(() => {
    const box = line.current!;
    const word = box.firstElementChild as HTMLElement;
    const fit = () => {
      word.style.transform = `scale(${Math.min(1, box.clientWidth / Math.max(1, word.offsetWidth))})`;
    };
    const observer = new ResizeObserver(fit);
    observer.observe(box);
    observer.observe(word);
    fit();
    return () => observer.disconnect();
  }, []);
  return <span ref={line} className="st-word"><span>{children}</span></span>;
}

interface ThemeCardProps {
  theme: ThemeConfig;
  mode: Mode;
  active: boolean;
  sample: string;
  onApply: () => void;
  onDelete?: () => void;
}

function ThemeCard({ theme, mode, active, sample, onApply, onDelete }: ThemeCardProps) {
  const { lang, t, themeText } = useI18n();
  const { copy, result } = useCopyText();
  const zh = lang === "zh";
  const info = themeText(theme);
  const c = theme.colors[mode];
  const face = fonts[theme.typography.display].label;
  const body = fonts[theme.typography.sans].label;
  const action = active ? t.themes.activeBtn : t.themes.applyBtn;
  const colors = [
    [zh ? "主色" : "Accent", c.accent], [zh ? "辅色" : "Secondary", c.accent2],
    [zh ? "文字" : "Text", c.fg], [zh ? "次要文字" : "Muted", c.fgMuted],
    [zh ? "表面" : "Surface", c.surface2], [zh ? "背景" : "Background", c.bg],
  ];
  return (
    <article aria-label={info.name} className="st-print" data-active={active || undefined}>
      <div className="st-sheet" data-theme={theme.id} data-mode={mode}>
        <Link state={{ sample }} to={`/studio?theme=${encodeURIComponent(theme.id)}&mode=${mode}`}
          className="st-design" aria-label={t.themes.openStudio + " " + info.name}>
          <div className="st-face">
            <ThemeMark id={theme.id} />
            <span>{face}{body !== face && <><i>/</i>{body}</>}</span>
          </div>
          <SampleWord>{sample || theme.name}</SampleWord>
          <div className="st-glyphs"><span>Aa Bb Cc Dd Ee Ff Gg</span><span>0123456789</span></div>
        </Link>
        <div className="st-swatches">
          {colors.map(([role, color]) => {
            const label = (zh ? "复制" : "Copy ") + role + " " + color;
            return <button type="button" key={role} onClick={() => copy(color)} aria-label={label}
              style={{ backgroundColor: color }}><span>{role}　{color}</span></button>;
          })}
          <span role="status">{result && (result.ok
            ? (zh ? "已复制 " : "Copied ") + result.text
            : (zh ? "未能复制 " : "Copy failed ") + result.text)}</span>
        </div>
      </div>
      <div className="st-caption">
        <h2 title={info.description}>{info.name}</h2>
        {onDelete && <button type="button" className="st-delete" onClick={onDelete}
          aria-label={(zh ? "删除 " : "Delete ") + info.name}><Trash2 size={15} /></button>}
        <button type="button" aria-label={action + " " + info.name} aria-pressed={active} onClick={onApply}>
          {active && <Check size={15} />}{action}
        </button>
        <Link state={{ sample }} to={`/studio?theme=${encodeURIComponent(theme.id)}&mode=${mode}`}
          title={t.themes.openStudio} aria-label={t.themes.openStudio + " " + info.name}>
          <SlidersHorizontal size={14} />{zh ? "微调" : "Edit"}
        </Link>
      </div>
    </article>
  );
}
