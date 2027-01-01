import { registryMap } from "@/registry/manifest";
import * as React from "react";
import { Link, NavLink, Outlet, useLocation, useSearchParams, ScrollRestoration } from "react-router";
import { Popover } from "radix-ui";
import { Check, Clock3, EyeOff, Heart, Languages, Moon, PanelsTopLeft, Search, SlidersHorizontal, Sun } from "lucide-react";
import { useAllThemes, usePrefs, useResolvedMode, useTheme } from "@/site/store";
import { useI18n } from "@/site/i18n";
import { SearchModal } from "@/site/components/SearchModal";

function Preferences() {
  const all = useAllThemes();
  const active = useTheme();
  const mode = useResolvedMode();
  const setTheme = usePrefs(s => s.setTheme);
  const { lang, setLang, themeText, t } = useI18n();
  const [open, setOpen] = React.useState(false);
  const reduce = usePrefs(s => s.reduceMotion);
  const setReduce = usePrefs(s => s.setReduceMotion);
  const zh = lang === "zh";
  const swatch = (theme: typeof active) => {
    const c = theme.colors[mode];
    return <span aria-hidden="true" className="swatch">
      {[c.accent, c.accent2, c.surface2].map((color, i) => <i key={i} style={{ backgroundColor: color }} />)}
    </span>;
  };
  return (
    <Popover.Root open={open} onOpenChange={setOpen}>
      <Popover.Trigger className="tool options-pick" aria-label={zh ? "预览设置" : "Preview settings"} title={zh ? "预览设置" : "Preview settings"}>
        <SlidersHorizontal />
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Content align="end" sideOffset={10} collisionPadding={14} className="theme-menu">
          <button type="button" onClick={() => setLang(zh ? "en" : "zh")}>
            <Languages size={17} />{zh ? "切换到 English" : "切换为中文"}
          </button>
          <button type="button" role="switch" aria-checked={reduce} className="motion-pref" onClick={() => setReduce(!reduce)}>
            {zh ? "减少动效" : "Reduce motion"}<span />
          </button>
          <Link to="/?hidden=1" onClick={() => setOpen(false)}><EyeOff size={16}/>{zh?"管理已隐藏的作品":"Hidden pieces"}</Link>
          <h2 title={t.header.activeTheme}>{zh ? "预览主题 · 部分作品保留原色" : "Theme · Some demos keep their colors"}</h2>
          {all.map(theme => (
            <button key={theme.id} type="button" aria-pressed={active.id === theme.id}
              onClick={() => { setTheme(theme.id); setOpen(false); }}>
              {swatch(theme)}
              <span>{themeText(theme).name}</span>
              {theme.id === active.id && <Check size={16} />}
            </button>
          ))}
          <Link to="/themes" onClick={() => setOpen(false)}><PanelsTopLeft size={16} />{t.search.themesGallery}</Link>
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}

function LibrarySearch({ open }: { open: () => void }) {
  const { lang, t } = useI18n();
  const { pathname } = useLocation();
  const gallery = /^\/(components|backgrounds|motion|templates|saved|recent)?\/?$/.test(pathname);
  const [params, setParams] = useSearchParams();
  const value = params.get("q") ?? "";
  const full = pathname==="/" && !params.has("source") && !params.has("hidden");
  const hint = lang === "zh" ? (full ? "搜索组件、动效、模板…" : "在当前分类中搜索…") : (full ? "Search the library…" : "Search this collection…");
  const change = (q: string) => {
    const next = new URLSearchParams(params);
    if (q) next.set("q", q); else next.delete("q");
    setParams(next, { replace: true });
  };
  return (
    <div className="library-search" role="search">
      <Search size={18} />
      {gallery ? (
        <input type="search" value={value} onChange={e => change(e.target.value)} placeholder={hint} aria-label={hint} onKeyDown={e => { if (e.key === "Escape" && !e.nativeEvent.isComposing) { change(""); e.currentTarget.blur(); } }} />
      ) : (
        <button type="button" onClick={open}>{t.header.searchPlaceholder}</button>
      )}
      <button type="button" className="search-key" onClick={open} aria-label={lang === "zh" ? "全局搜索" : "Command search"}>
        <kbd>{/Mac|iPhone|iPad/.test(navigator.platform) ? "⌘ K" : "Ctrl K"}</kbd>
      </button>
    </div>
  );
}

export default function AppShell() {
  const [searchOpen, setSearchOpen] = React.useState(false);
  const { lang, t } = useI18n();
  const { pathname } = useLocation();
  const zh = lang === "zh";
  const saved = usePrefs(s => s.favorites.filter(n=>Object.hasOwn(registryMap,n)&&!s.hidden.includes(n)).length);
  const mode = useResolvedMode();
  const setMode = usePrefs(s => s.setMode);
  const changeMode = mode === "dark" ? t.header.switchLight : t.header.switchDark;
  const recent = zh ? "最近浏览" : "Recent";
  const library = /^\/(?:components|motion|backgrounds|templates|$)/.test(pathname);
  return (
    <div className="library" data-area={library ? "library" : pathname.slice(1)}>
      <div className="library-body">
        <header className="library-header">
          <div className="header-row">
            <Link className="brand" to="/" aria-label="Kiln">
              <img src={`/brand/kiln/kiln-mark-${mode}.svg`} width="34" height="34" alt="" />
              <span>Kiln</span>
            </Link>
            <nav className="site-nav" aria-label={zh ? "主导航" : "Navigation"}>
              <Link to="/" aria-current={library ? "page" : undefined}>{zh ? "组件库" : "Library"}</Link>
              <NavLink to="/themes">{zh ? "主题" : "Themes"}</NavLink>
              <NavLink to="/studio">{zh ? "工作台" : "Studio"}</NavLink>
              <NavLink to="/docs">{zh ? "文档" : "Docs"}</NavLink>
            </nav>
            <LibrarySearch open={() => setSearchOpen(true)} />
            <div className="tools">
              <NavLink to="/saved" className="nav-saved" aria-label={(zh ? "收藏" : "Saved") + (saved ? " "+saved : "")}>
                <Heart size={17} fill={pathname === "/saved" ? "currentColor" : "none"} />
                <span>{zh ? "收藏" : "Saved"}</span>{saved > 0 && <small>{saved}</small>}
              </NavLink>
              <NavLink className="tool" to="/recent" title={recent} aria-label={recent}><Clock3 /></NavLink>
              <span className="split" />
              <button className="tool" type="button" onClick={() => setMode(mode === "dark" ? "light" : "dark")} aria-label={changeMode} title={changeMode}>
                {mode === "dark" ? <Sun key="sun"/> : <Moon key="moon"/>}
              </button>
              <Preferences />
            </div>
          </div>
        </header>
        <main><Outlet /></main>
      </div>
      <SearchModal open={searchOpen} onOpenChange={setSearchOpen} />
      <ScrollRestoration />
    </div>
  );
}
