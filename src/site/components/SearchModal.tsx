import * as React from "react";
import { useNavigate } from "react-router";
import { Dialog } from "radix-ui";
import { Command } from "cmdk";
import {
  ArrowUpRight, BookOpen, Boxes, Component, Heart, Layers, LayoutTemplate, Moon,
  PackageOpen, Palette, Search, SlidersHorizontal, Sun, Waves,
} from "lucide-react";
import type { RegistryItem } from "@/registry/manifest";
import { collection, displayTitle, gesture, libraryOf, rankedMatches, searchScore, shelfTitle } from "@/site/lib/shelf";
import { itemHref } from "@/site/lib/catalog";
import { useAllThemes, usePrefs, useResolvedMode } from "@/site/store";
import { useI18n } from "@/site/i18n";
import { CardPreview, SaveButton } from "./QuickLook";

const kindIcon = { ui: Component, background: Layers, motion: Waves, block: LayoutTemplate };

interface SearchProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function SearchModal({open, onOpenChange}: SearchProps) {
  const {lang} = useI18n();
  const label = lang === "zh" ? "全局搜索" : "Search Kiln";
  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.isComposing || e.repeat || (!e.metaKey && !e.ctrlKey) || e.key.toLowerCase() !== "k") return;
      e.preventDefault();
      if (open || !document.querySelector('[role="dialog"]')) onOpenChange(!open);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onOpenChange]);
  if (!open) return null;
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="library-finder-overlay" />
        <Dialog.Content className="library-finder" aria-describedby={undefined}>
          <Dialog.Title className="sr-only">{label}</Dialog.Title>
          <Finder label={label} close={()=>onOpenChange(false)}/>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function Finder({label, close}: {label:string; close:()=>void}) {
  const navigate = useNavigate();
  const {t,lang,themeText,categoryText} = useI18n();
  const zh = lang==="zh";
  const mode = useResolvedMode();
  const allThemes = useAllThemes();
  const recent = usePrefs(s=>s.recent);
  const hidden = usePrefs(s=>s.hidden);
  const setTheme = usePrefs(s=>s.setTheme);
  const setMode = usePrefs(s=>s.setMode);
  const [query, setQuery] = React.useState("");
  const [value, select] = React.useState("");
  const list = React.useRef<HTMLDivElement>(null);
  const go = (to:string) => { close(); navigate(to); };
  const available = React.useMemo(()=>collection.filter(i=>!hidden.includes(i.name)),[hidden]);
  const filtered = rankedMatches(available,query);
  const prior = query.trim() ? [] : recent.flatMap(name=>available.filter(i=>i.name===name)).slice(0,3);
  const results = prior.length ? filtered.filter(i=>!prior.includes(i)) : filtered;
  const actions = [
    {id:"arrivals",name:zh?"新到":"New arrivals", icon:PackageOpen, query:"新到 新增 new arrivals", run:()=>go("/?source=arrivals")},
    {id:"libraries",name:zh?"开源接入":"Libraries",icon:Boxes,query:"开源接入 library libraries",run:()=>go("/?source=library")},
    {id:"saved", name:zh?"我的收藏":"Favorites",icon:Heart,query:"我的收藏 saved favorites",run:()=>go("/saved")},
    {id:"studio",name:t.search.studio,icon:SlidersHorizontal,query:"设计工作台 studio design",run:()=>go("/studio")},
    {id:"themes",name:t.search.themesGallery,icon:Palette,query:"主题 themes gallery",run:()=>go("/themes")},
    {id:"docs",name:t.search.docs,icon:BookOpen,query:"使用文档 指南 docs guide",run:()=>go("/docs")},
    {id:"mode",name:t.search.toggleMode(mode==="dark"),icon:mode==="dark"?Sun:Moon,query:"明暗 外观 mode appearance",run:()=>{
      setMode(mode==="dark"?"light":"dark");close();
    }},
  ].filter(a=>searchScore(a.name+" "+a.query,query)>0);
  const themes = allThemes.filter(th=>{
    const info=themeText(th);
    return searchScore(["theme 主题",th.name,info.name,info.tagline,...th.tags].join(" "),query)>0;
  });
  const actionKey=(id:string)=>"page:"+id;
  const themeKey=(id:string)=>"theme:"+id;
  const choices = [...prior.map(i=>i.name),...results.map(i=>i.name),
    ...actions.map(a=>actionKey(a.id)),...themes.map(th=>themeKey(th.id))];
  const selected = choices.includes(value) ? value : choices[0] ?? "";
  const item = filtered.find(i=>i.name===selected);
  const theme = themes.find(th=>themeKey(th.id)===selected);
  const action = actions.find(a=>actionKey(a.id)===selected);
  const apply=(id:string)=>{ setTheme(id);close(); };

  const row = (item:RegistryItem)=>{
    const Icon=kindIcon[item.kind as keyof typeof kindIcon] ?? Component;
    return <Command.Item key={item.name} value={item.name} onSelect={()=>go(itemHref(item))}>
      <Icon/><strong>{displayTitle(item)}</strong>
      <small>{zh ? shelfTitle(item,lang) : categoryText(item.category)}</small>
    </Command.Item>;
  };

  return <>
    {/* The live specimen sits outside Command, so its keys and text inputs
        cannot trigger a search result or move through the outer list. */}
    <Command className="finder-command" label={label} shouldFilter={false} loop
      value={selected} onValueChange={select}>
      <div className="finder-input">
        <Search size={21}/>
        <Command.Input autoFocus value={query} placeholder={t.search.placeholder}
          onValueChange={next=>{setQuery(next);select("");list.current?.scrollTo({top:0});}}/>
        <Dialog.Close aria-label={zh?"关闭":"Close"}><kbd>Esc</kbd></Dialog.Close>
      </div>
      <Command.List ref={list} className="finder-list">
        {!!prior.length && <Command.Group heading={zh?"最近浏览":"Recent"}>{prior.map(row)}</Command.Group>}
        {!!results.length && <Command.Group heading={query.trim() ? (zh?"搜索结果":"Results") : (zh?"全部作品":"Collection")}>
          {results.map(row)}
        </Command.Group>}
        {!!actions.length && <Command.Group heading={t.search.pages}>
          {actions.map(a=><Command.Item key={a.id} value={actionKey(a.id)} onSelect={a.run}>
            <a.icon/><strong>{a.name}</strong>
          </Command.Item>)}
        </Command.Group>}
        {!!themes.length && <Command.Group heading={t.search.switchTheme}>
          {themes.map(th=><Command.Item key={th.id} value={themeKey(th.id)} onSelect={()=>apply(th.id)}>
            <i style={{background:th.colors[mode].accent}}/>
            <strong>{th.name}</strong>{zh && th.name!==themeText(th).name && <small>{themeText(th).name}</small>}
          </Command.Item>)}
        </Command.Group>}
        {!choices.length && <div className="finder-empty" role="status">{t.search.empty}</div>}
      </Command.List>
    </Command>
    <aside className="finder-preview" aria-label={zh?"搜索预览":"Search preview"}>
      {item ? <div className="finder-live" key={item.name}>
        <div className="piece-window"><div className="piece-try"><CardPreview item={item} stage={null}/></div></div>
        <div className="finder-caption">
          <button type="button" onClick={()=>go(itemHref(item))}>{displayTitle(item)}<ArrowUpRight size={17}/></button>
          <SaveButton item={item} name={displayTitle(item)}/>
        </div>
        <div className="finder-note">
          <span>{gesture(item.name,lang) ?? categoryText(item.category)}</span>
          {libraryOf(item) && <span>{libraryOf(item)?.name}</span>}
        </div>
      </div> : theme ? <button className="finder-theme" type="button" data-theme={theme.id} data-mode={mode}
        onClick={()=>apply(theme.id)}>
        <strong>Aa</strong>
        <b>{theme.name}</b>
        <span>{themeText(theme).tagline}</span>
        <i>{["accent","accent2","fg","fgMuted","borderStrong"].map(k=>
          <i key={k} style={{background:theme.colors[mode][k as keyof typeof theme.colors.light]}}/>
        )}</i>
      </button> : action ? <button type="button" className="finder-shortcut" onClick={action.run}>
        <action.icon/><span>{action.name}</span><ArrowUpRight/>
      </button> : <button className="finder-shortcut" type="button" onClick={()=>go("/?source=arrivals")}>
        <PackageOpen/><span>{zh?"浏览新到":"See new arrivals"}</span><ArrowUpRight/>
      </button>}
    </aside>
    <footer className="finder-footer">
      <span><kbd>↑</kbd><kbd>↓</kbd>{zh?"切换":"Move"}</span>
      <span><kbd>Enter</kbd>{theme ? (zh?"应用":"Apply") : zh?"打开":"Open"}</span>
      <button type="button" onClick={()=>go(query.trim()?"/?q="+encodeURIComponent(query.trim()):"/")}>
        {zh?"在组件库中查看":"Browse in gallery"}<ArrowUpRight size={15}/>
      </button>
    </footer>
  </>;
}
