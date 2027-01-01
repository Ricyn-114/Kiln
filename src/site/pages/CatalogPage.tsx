import * as React from "react";
import { Link, useSearchParams } from "react-router";
import { DropdownMenu, Popover } from "radix-ui";
import { motion, MotionConfig } from "motion/react";
import {
  ArrowDown, ArrowUpRight, Boxes, Check, ChevronRight, CodeXml, Compass, Ellipsis, Expand, Eye, EyeOff, GalleryHorizontalEnd,
  PackageOpen, Grid2X2, Grid3X3, Heart, Layers2, ListFilter, ListTree, type LucideIcon, MousePointer2, Palette, PanelLeft, PanelsTopLeft,
  Rows3, Shuffle, SlidersHorizontal, Spline, X,
} from "lucide-react";
import { registryMap, type RegistryItem } from "@/registry/manifest";
import { themes, type Mode, type ThemeConfig } from "@/registry/strata/lib/tokens";
import { Button } from "@/registry/strata/ui/button";
import { itemHref, warmDesigns } from "@/site/lib/catalog";
import { batchAt, batchSize, collection, displayTitle, gesture, libraryOf, rankedMatches, shelfTitle, type ShelfKind } from "@/site/lib/shelf";
import { usePrefs, useResolvedMode, useTheme } from "@/site/store";
import { useI18n } from "@/site/i18n";
import { ThemeMark } from "@/site/components/ThemeMark";
import { UseSelection } from "@/site/components/UseSelection";
import { CardPreview, QuickLook, SaveButton, type OpenItem } from "@/site/components/QuickLook";

const tabs: [string,string,string,string,LucideIcon][] = [
  ["/","精选","Discover","discover",Compass],
  ["/?source=arrivals","新到","New arrivals","arrivals",PackageOpen],
  ["/?source=library","开源接入","Libraries","library",Boxes],
  ["/components","全部组件","Components","ui",Layers2],
  ["/components?category=Navigation","导航","Navigation","Navigation",ListTree],
  ["/components?category=Cards","卡片","Cards","Cards",GalleryHorizontalEnd],
  ["/components?category=Lists","列表","Lists","Lists",Rows3],
  ["/components?category=Inputs","输入与选择","Inputs","Inputs",SlidersHorizontal],
  ["/motion","动效","Motion","motion",Spline],
  ["/backgrounds","背景","Backgrounds","background",MousePointer2],
  ["/templates","整页","Pages","block",PanelsTopLeft],
];

function DiscoverIntro({ theme, mode }: { theme: ThemeConfig; mode: Mode }) {
  const { lang, t, themeText } = useI18n();
  const setTheme = usePrefs(s => s.setTheme);
  const zh = lang === "zh";
  const studio = "/studio?" + new URLSearchParams({ theme: theme.id, mode });
  const custom = !themes.some(preset => preset.id === theme.id);

  return <header className="discover-intro">
    <div className="intro-line">
      <div>
        <h1>Kiln <span data-theme={theme.id} data-mode={mode} className="heading">Library</span></h1>
        <p>{t.catalog.intro(collection.length)}</p>
      </div>
      <div className="intro-links" data-theme={theme.id} data-mode={mode}>
        <Button asChild variant="secondary"><Link to="/themes"><Palette/>{t.nav.themes}</Link></Button>
        <Button asChild><Link to={studio}>{zh ? "进入工作台" : "Open Studio"}<ArrowUpRight/></Link></Button>
      </div>
    </div>
    <div className="theme-strip" role="group" aria-label={t.search.switchTheme}>
      {themes.map(preset => {
        const text = themeText(preset);
        return <button type="button" key={preset.id} aria-pressed={theme.id === preset.id}
          title={text.name + " · " + text.tagline} onClick={() => setTheme(preset.id)}>
          <span data-theme={preset.id} data-mode={mode}><ThemeMark id={preset.id}/></span>
          {preset.name}
        </button>;
      })}
    </div>
    <p className={custom ? "intro-custom" : "sr-only"} role="status">
      {t.header.activeTheme} · {themeText(theme).name}
    </p>
  </header>;
}

function MoreActions({item,zh,hidden,hide,expand}:{item:RegistryItem;zh:boolean;hidden:boolean;hide:()=>void;expand:()=>void}) {
  const [opened,setOpen]=React.useState(false);
  const library=libraryOf(item);
  const references=item.credits?.filter(c=>c.relation!=="uses");
  const name=displayTitle(item);
  return <DropdownMenu.Root open={opened} onOpenChange={setOpen} modal={false}>
    <DropdownMenu.Trigger className="tool more-piece" aria-label={(zh?"更多操作 ":"More actions for ")+name}
      title={zh?"更多操作":"More actions"}><Ellipsis/></DropdownMenu.Trigger>
    <DropdownMenu.Portal>
      <DropdownMenu.Content align="end" sideOffset={6} collisionPadding={12} className="piece-menu">
        <DropdownMenu.Item onSelect={()=>requestAnimationFrame(expand)}><Expand/>{zh?"放大预览":"Enlarge"}</DropdownMenu.Item>
        <DropdownMenu.Item asChild><Link to={itemHref(item)}><SlidersHorizontal/>{zh?"详情与参数":"Open details"}</Link></DropdownMenu.Item>
        {library && <DropdownMenu.Item asChild><a href={library.url} target="_blank" rel="noreferrer">
          <ArrowUpRight/>{zh?"使用库":"Built with"} · {library.name}</a></DropdownMenu.Item>}
        {references?.map(c=><DropdownMenu.Item key={c.url} asChild><a href={c.url} target="_blank" rel="noreferrer">
          <ArrowUpRight/>{zh?"参考":"Reference"} · {c.name}</a></DropdownMenu.Item>)}
        <DropdownMenu.Separator/>
        <DropdownMenu.Item onSelect={hide}>{hidden?<Eye/>:<EyeOff/>}{hidden?zh?"恢复显示":"Unhide":zh?"隐藏这件":"Hide this piece"}</DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu.Portal>
  </DropdownMenu.Root>;
}

export default function CatalogPage({ kind }: { kind: ShelfKind }) {
  const theme = useTheme();
  const mode = useResolvedMode();
  const favorites = usePrefs(s => s.favorites);
  const recent = usePrefs(s => s.recent);
  const pushRecent = usePrefs(s => s.pushRecent);
  const wide = usePrefs(s => s.wideCards);
  const setWide = usePrefs(s => s.setWideCards);
  const hidden = usePrefs(s=>s.hidden);
  const setHidden = usePrefs(s=>s.setHidden);
  const compact = usePrefs(s=>s.compactNav);
  const setCompact = usePrefs(s=>s.setCompactNav);
  const reduce = usePrefs(s=>s.reduceMotion);
  const { t, lang, categoryText, itemText } = useI18n();
  const zh = lang === "zh";
  const [params, setParams] = useSearchParams();
  const [open, setOpen] = React.useState<OpenItem | null>(null);
  const [filterOpen, setFilterOpen] = React.useState(false);
  const [selected, select] = React.useState<Set<string> | null>(null);
  const [stage, setStage] = React.useState<HTMLDivElement | null>(null);
  const [resets, setResets] = React.useState<Record<string, number>>({});
  const [undo,setUndo]=React.useState<RegistryItem|null>(null);
  React.useEffect(()=>{
    if(!undo)return;
    const id=window.setTimeout(()=>setUndo(null),4600);
    return ()=>clearTimeout(id);
  },[undo]);
  React.useEffect(() => { select(null); }, [kind]);
  const query = params.get("q")?.trim() ?? "";
  const personal = kind === "recent" || kind === "saved";
  const category = params.get("category") ?? "";
  const onlySaved = params.has("saved");
  const showHidden = kind==="discover" && params.has("hidden");
  const source = kind==="discover" && !showHidden ? params.get("source") : null;
  const libraries = source==="library";
  const arrivals = source==="arrivals";
  const browse = kind==="discover" && !query && !category && !onlySaved && !showHidden && !source;
  const available=React.useMemo(()=>collection.filter(i=>!hidden.includes(i.name)),[hidden]);
  const group=batchAt(Number(params.get("batch")),available);
  const byKey=(id:string)=>{
    if(id==="discover")return available;
    if(id==="library")return available.filter(libraryOf);
    if(id==="arrivals")return available.filter(i=>i.tags?.includes("new arrivals"));
    return available.filter(i=>i.kind===id||i.category===id);
  };
  const catalog= showHidden?hidden.map(n=>registryMap[n]).filter(Boolean)
    : personal ? (kind==="saved"?favorites:recent).map(n=>registryMap[n]).filter(i=>i&&available.includes(i))
    : libraries?byKey("library"):arrivals?byKey("arrivals"):browse?group.items:byKey(kind);
  const categories = [...new Set(catalog.map(item => item.category))];
  const filtered = rankedMatches(catalog.filter(item => (!category || item.category === category)
    && (!onlySaved || favorites.includes(item.name))), query);
  const amount = Math.max(browse ? group.size : batchSize, Math.floor(Number(params.get("take"))) || 0);
  const visible = !personal && !query && !showHidden && !arrivals ? filtered.slice(0, amount) : filtered;
  const pagePair = visible.findIndex((item,index)=>item.standalonePage && visible[index+1]?.standalonePage);
  const picking = kind==="saved" && !!selected;
  const chosen = picking ? catalog.filter(i=>selected.has(i.name)) : visible;
  const allChecked = picking && visible.length>0 && visible.every(item=>selected.has(item.name));
  const mark = (entries: RegistryItem[], yes: boolean) => {
    const next = new Set(selected);
    entries.forEach(item => yes ? next.add(item.name) : next.delete(item.name));
    select(next);
  };
  const toggleHidden=(item:RegistryItem)=>{
    setHidden(item.name,!showHidden);
    setUndo(showHidden?null:item);
  };
  React.useEffect(() => {
    if (open && !visible.includes(open.item)) setOpen(null);
  }, [open, visible]);
  React.useEffect(() => {
    if (!browse) return;
    const prepare = () => warmDesigns(batchAt(group.batch + 1,available).items.slice(0,batchSize));
    if (!window.requestIdleCallback) {
      const id = window.setTimeout(prepare, 600);
      return () => window.clearTimeout(id);
    }
    const id = window.requestIdleCallback(prepare,{timeout:1400});
    return () => window.cancelIdleCallback(id);
  }, [browse,group.batch,available]);

  const update = (key: string, value = "", keepScroll = false) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value); else next.delete(key);
    if (key !== "take") next.delete("take");
    setParams(next, { preventScrollReset: keepScroll });
  };
  const look = (item: RegistryItem, code = false) => {
    if (kind !== "recent") pushRecent(item.name);
    setOpen({ item, code });
  };
  const current = showHidden?"hidden":libraries?"library":arrivals?"arrivals": kind==="ui"&&tabs.some(tab=>tab[3]===category)?category:kind;
  const extraFilter = category && current!==category;
  const heading=showHidden?"Hidden":kind==="recent"?"Recent":kind==="saved"?"Saved":tabs.find(t=>t[3]===current)?.[2]??"Discover";
  const modeTitle = [zh ? "标准网格" : "Standard grid", zh ? "大图网格" : "Large grid"];
  const allHidden=collection.filter(i=>hidden.includes(i.name)).length;
  const collapseLabel=compact?zh?"展开分类":"Expand navigation":zh?"收起分类":"Collapse navigation";
  return <MotionConfig reducedMotion={reduce?"always":"user"}>
    <div className="catalog" data-compact={compact}>
      <aside className="catalog-rail">
        <nav className="shelf-tabs" aria-label={zh?"按用途浏览":"Browse by use"}>
          {tabs.map(([path,cn,en,key,Icon])=>{
            const active=key===current;
            const label=zh?cn:en;
            return <React.Fragment key={key}>
              {(key==="ui"||key==="motion")&&<hr/>}
              <Link to={path} aria-current={active?"page":undefined} aria-label={label} title={label}>
                {active && <motion.i layoutId="active-category" transition={{type:"spring",bounce:.08,duration:.34}}/>}
                <Icon/><span>{label}</span><small>{byKey(key).length}</small>
              </Link>
            </React.Fragment>;
          })}
          {!!allHidden && <><hr/><Link to="/?hidden=1" aria-current={showHidden?"page":undefined} aria-label={zh?"已隐藏":"Hidden"} title={zh?"已隐藏":"Hidden"}>
            {showHidden&&<motion.i layoutId="active-category"/>}<EyeOff/><span>{zh?"已隐藏":"Hidden"}</span><small>{allHidden}</small>
          </Link></>}
        </nav>
      </aside>
      <div className="catalog-main">
        {browse && <DiscoverIntro theme={theme} mode={mode}/>}
        <div className="catalog-head">
          <div className="catalog-heading">
            <button type="button" className="tool nav-collapse" onClick={()=>setCompact(!compact)} title={collapseLabel} aria-label={collapseLabel}
              aria-expanded={!compact}><PanelLeft/></button>
            {browse ? <h2>{heading}</h2> : <h1 key={heading}>{heading}</h1>}
            {extraFilter&&<span className="catalog-trail"><ChevronRight/>{categoryText(category)}</span>}
          </div>
          <div className="shelf-tools" data-theme={theme.id} data-mode={mode}>
            {kind==="saved" && catalog.length>0&&<>
              {picking?<><span className="selection-count">{zh?"已选 "+chosen.length+" 件":chosen.length+" selected"}</span>
                <button type="button" className="shuffle" disabled={!visible.length} onClick={()=>mark(visible,!allChecked)}>
                  {allChecked?zh?"取消全选":"Deselect all":zh?"全选":"Select all"}</button>
                <button type="button" className="shuffle" onClick={()=>select(null)}>{zh?"退出":"Done"}</button>
              </>:catalog.length>1 && <button type="button" className="shuffle" onClick={()=>select(new Set())}>{zh?"挑选打包":"Select items"}</button>}
              <UseSelection key={chosen.map(i=>i.name).join(",")} items={chosen}/>
            </>}
            {browse && group.count>1 && <button type="button" className="shuffle shuffle-next" onClick={()=>update("batch",String((group.batch+1)%group.count))}>
              <Shuffle key={group.batch} size={16}/>{zh?"换一批":"Shuffle"}</button>}
            {!personal&&!showHidden&&(!browse||onlySaved)&&<Popover.Root open={filterOpen} onOpenChange={setFilterOpen}>
              <Popover.Trigger className="shuffle" data-filter={!!extraFilter||onlySaved}><ListFilter size={17}/>{zh?"筛选":"Filter"}</Popover.Trigger>
              <Popover.Portal>
                <Popover.Content className="theme-menu shelf-menu" sideOffset={8} align="end">
                  <button type="button" aria-pressed={onlySaved} onClick={()=>update("saved",onlySaved?"":"1")}>
                    <Heart size={16} fill={onlySaved?"currentColor":"none"}/>{t.catalog.savedOnly}</button>
                  <h2>{zh?"按类别":"Category"}</h2>
                  {["",...categories].map(cat=><button key={cat} type="button" aria-pressed={cat===category}
                    onClick={()=>{update("category",cat);setFilterOpen(false)}}>{categoryText(cat||"All")}{cat===category&&<Check size={15}/>}</button>)}
                </Popover.Content>
              </Popover.Portal>
            </Popover.Root>}
            <div className="grid-size" role="group" aria-label={zh?"预览大小":"Preview size"}>
              {[Grid3X3,Grid2X2].map((Icon,i)=><button key={i} type="button" aria-pressed={Number(wide)===i} title={modeTitle[i]}
                aria-label={modeTitle[i]} onClick={()=>setWide(!!i)}><Icon size={17}/></button>)}
            </div>
          </div>
        </div>
        {(query || onlySaved) && <div className="search-summary">
          <span>{query&&<strong>“{query}”</strong>} {onlySaved&&t.catalog.savedOnly} {zh?filtered.length+" 项结果":filtered.length+" results"}</span>
          <button type="button" onClick={()=>{const next=new URLSearchParams(params);next.delete("q");next.delete("saved");setParams(next)}}>{t.catalog.clearFilters}</button>
        </div>}
        <div className="shelf" data-wide={wide} data-templates={kind==="block"} data-paired={pagePair>=0&&pagePair%3===0}>
          {visible.map((item,position)=>{
            const name=displayTitle(item);
            const metadata=itemText(item);
            const record=()=>{if(kind!=="recent"&&usePrefs.getState().recent[0]!==item.name)pushRecent(item.name)};
            const hint=gesture(item.name,lang);
            const src=libraryOf(item);
            const description=zh?shelfTitle(item,"zh"):metadata.category;
            return <article key={item.name} className="piece" data-page={item.standalonePage} aria-label={name} data-selected={picking&&selected.has(item.name)}
              style={{"--enter-delay":Math.min(position%batchSize,5)*24+"ms"} as React.CSSProperties}>
              <div className="piece-window">
                <div className="piece-try" onPointerDownCapture={record}
                  onKeyDownCapture={e=>{if(!e.repeat&&!["Tab","Escape"].includes(e.key))record()}}>
                  <CardPreview key={resets[item.name]||0} item={item} stage={open?.item===item&&!open.code?stage:null}/>
                </div>
              </div>
              <div className="piece-summary">
                {picking&&<button className="select-piece" type="button" role="checkbox"
                  aria-label={(zh?"勾选 ":"Select ")+name} aria-checked={selected.has(item.name)}
                  onClick={()=>mark([item],!selected.has(item.name))}>{selected.has(item.name)&&<Check size={15}/>}</button>}
                <div className="piece-caption">
                  <h2><Link to={itemHref(item)} title={metadata.description}>{name}</Link></h2>
                  <div className="piece-byline" data-hint={!!hint}>
                    {libraries&&src?<a target="_blank" rel="noreferrer" href={src.url}>{src.name}<ArrowUpRight/></a>:
                      <><span>{description}</span>{hint&&<span>{hint}</span>}</>}
                  </div>
                </div>
                <div className="piece-actions" data-theme={theme.id} data-mode={mode}>
                  {showHidden?<button type="button" className="shuffle" onClick={()=>toggleHidden(item)}><Eye size={17}/>{zh?"恢复":"Unhide"}</button>:<>
                    <button type="button" className="tool zoom-piece" onClick={()=>look(item)}
                      aria-label={(zh?"放大预览 ":"Enlarge ")+name} title={zh?"放大预览":"Enlarge preview"}><Expand/></button>
                    <button className="tool" type="button" title={zh?"查看代码":"View code"}
                      aria-label={(zh?"查看代码 ":"View code for ")+name} onClick={()=>look(item,true)}><CodeXml/></button>
                    <SaveButton item={item} name={name}/>
                    <MoreActions item={item} zh={zh} hidden={showHidden} hide={()=>toggleHidden(item)} expand={()=>look(item)}/>
                  </>}
                </div>
              </div>
            </article>;
          })}
        </div>
        {visible.length<filtered.length&&<button type="button" className="shelf-more" onClick={()=>update("take",String(amount+batchSize),true)}>
          <ArrowDown size={16}/>{zh?"继续逛逛":"Show more"}</button>}
        {!visible.length&&<div className="shelf-empty">
          <p>{query||category||onlySaved?t.catalog.empty:showHidden?(zh?"这里没有隐藏的作品。":"Nothing hidden."):kind==="recent"?(zh?"试过的组件会出现在这里。":"Your history will appear here."):kind==="saved"?(zh?"点预览下方的爱心，把喜欢的作品放到这里。":"Tap a heart to save a piece."):(zh?"暂时没有作品。":"No pieces to display.")}</p>
          {query||category||onlySaved?<button onClick={()=>setParams({})}>{t.catalog.clearFilters}</button>:<Link to={allHidden&&!available.length?"/?hidden=1":"/"}>{allHidden&&!available.length?(zh?"管理隐藏":"Manage hidden"):(zh?"逛逛精选":"Discover")}</Link>}
        </div>}
      </div>
      {undo&&hidden.includes(undo.name)&&<div className="shelf-undo" role="status">
        <EyeOff size={16}/>{zh?"已隐藏 ":"Hidden "}{displayTitle(undo)}
        <button type="button" onClick={()=>{setHidden(undo.name,false);setUndo(null)}}>{zh?"撤销":"Undo"}</button>
        <button type="button" aria-label={zh?"关闭提示":"Dismiss"} onClick={()=>setUndo(null)}><X size={15}/></button>
      </div>}
      {open&&visible.includes(open.item)&&<QuickLook current={open} items={visible} title={displayTitle} change={look} close={()=>setOpen(null)}
        attach={setStage} restart={()=>setResets(s=>({...s,[open.item.name]:(s[open.item.name]||0)+1}))}/>}
    </div>
  </MotionConfig>;
}
