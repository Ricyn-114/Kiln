import * as React from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router";
import { Dialog } from "radix-ui";
import { ArrowUpRight, ChevronLeft, ChevronRight, Heart, RotateCcw, X } from "lucide-react";
import { CatalogPreview } from "@/demos/preview-cards";
import { registryMap, type RegistryItem } from "@/registry/manifest";
import { usePrefs, useResolvedMode, useTheme } from "@/site/store";
import { useI18n } from "@/site/i18n";
import { getDemo, getShelfExample, itemHref, loadSource } from "@/site/lib/catalog";
import { exampleFor } from "@/registry/manifest/examples";
import { dependencyClosure, rewriteImports, sampleAssets, targetPath } from "@/registry/manifest/transport";
import { UseSelection } from "./UseSelection";
import { CodeBlock } from "./CodeBlock";

const exampleCode = import.meta.glob<string>("/src/demos/shelf/*.tsx", { query: "?raw", import: "default" });
const exampleFile = (item: RegistryItem) => "/src/demos/shelf/" + item.name + ".tsx";

export function SaveButton({ item, name }: { item: RegistryItem; name: string }) {
  const saved = usePrefs(s => s.favorites.includes(item.name));
  const toggle = usePrefs(s => s.toggleFavorite);
  const { lang } = useI18n();
  const text = lang === "zh" ? (saved ? "取消收藏" : "收藏") : (saved ? "Unsave" : "Save");
  return (
    <button type="button" className="tool save-piece" aria-label={text + " " + name}
      title={text} aria-pressed={saved} onClick={() => toggle(item.name)}>
      <Heart fill={saved ? "currentColor" : "none"} />
    </button>
  );
}

interface PreviewProps {
  item: RegistryItem;
  stage: HTMLDivElement | null;
}

// One live specimen per card. Moving its stable portal host preserves form fields,
// the order of a playlist and in-progress animations while changing preview size.
// Use role="status" for preview announcements. An explicit aria-live on a card
// makes the modal hide its neighboring controls before the portal moves.
export const CardPreview = React.memo(function CardPreview({ item, stage }: PreviewProps) {
  const theme = useTheme();
  const mode = useResolvedMode();
  const lang = usePrefs(s => s.lang);
  const home = React.useRef<HTMLDivElement>(null);
  const [host] = React.useState(() => {
    const el = document.createElement("div");
    el.className = "live-example";
    return el;
  });
  const [ready, setReady] = React.useState(false);
  React.useLayoutEffect(() => {
    const target = stage ?? home.current;
    if (!target) return;
    target.appendChild(host);
    setReady(true);
    return () => { host.remove(); };
  }, [host, stage]);
  const Example = item.showcase ? getDemo(item.kind, item.name) : getShelfExample(item.name);
  return (
    <div ref={home} className="example-slot">
      {ready && createPortal(
        <div className="specimen" data-theme={theme.id} data-mode={mode} data-kind={item.kind} data-design={item.showcase}>
          <React.Suspense fallback={null}>
            {Example ? <Example lang={lang} /> : <CatalogPreview item={item} />}
          </React.Suspense>
        </div>,
        host,
      )}
    </div>
  );
});

export interface OpenItem { item: RegistryItem; code: boolean }

interface QuickLookProps {
  current: OpenItem;
  items: RegistryItem[];
  title: (item: RegistryItem) => string;
  change: (item: RegistryItem, code: boolean) => void;
  close: () => void;
  attach: (stage: HTMLDivElement | null) => void;
  restart: () => void;
}

export function QuickLook({ current: { item, code }, items, title, change, close, attach, restart }: QuickLookProps) {
  const { lang, itemText } = useI18n();
  const zh = lang === "zh";
  const dialog = React.useRef<HTMLDivElement>(null);
  const index = items.indexOf(item);
  const step = (delta: number) => {
    if (items.length) change(items[(index + delta + items.length) % items.length], code);
  };
  const name = title(item);
  const returnTo = React.useRef(document.activeElement);
  const buttons = ([
    [-1, ChevronLeft, zh ? "上一件" : "Previous"],
    [1, ChevronRight, zh ? "下一件" : "Next"],
  ] as const).map(([delta, Icon, label]) =>
    <button type="button" className="tool" disabled={items.length < 2} key={label} aria-label={label} title={label} onClick={() => step(delta)}><Icon /></button>);
  return (
    <Dialog.Root open onOpenChange={value => { if (!value) close(); }}>
      <Dialog.Portal>
        <Dialog.Overlay className="library-shade" />
        <Dialog.Content ref={dialog} className="quick-look" data-fit={!!(item.showcase || item.standalonePage || getShelfExample(item.name))} aria-describedby={undefined}
          onInteractOutside={e => {
            // Portaled specimens sit inside the modal DOM but keep their card's React ancestry.
            if (e.target instanceof Node && dialog.current?.contains(e.target)) e.preventDefault();
          }}
          onCloseAutoFocus={e => {
            e.preventDefault();
            if (returnTo.current instanceof HTMLElement) returnTo.current.focus({ preventScroll: true });
          }}
          onKeyDown={e => {
            if (e.defaultPrevented || (e.target as HTMLElement).closest(".quick-stage")) return;
            if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
              e.preventDefault();
              step(e.key === "ArrowLeft" ? -1 : 1);
            }
          }}>
          <div className="quick-tools">
            <Dialog.Title>{name}</Dialog.Title>
            <div className="quick-tabs">
              <button type="button" aria-pressed={!code} onClick={() => change(item, false)}>{zh ? "预览" : "Preview"}</button>
              <button type="button" aria-pressed={code} onClick={() => change(item, true)}>{zh ? "代码" : "Code"}</button>
            </div>
            <SaveButton item={item} name={name} />
            <Dialog.Close className="tool" aria-label={zh ? "关闭" : "Close"}><X /></Dialog.Close>
          </div>
          <div className="quick-stage">
            {code ? <PieceCode key={item.name} item={item} /> : <div className="quick-preview" ref={attach} />}
          </div>
          <div className="quick-tools">
            {buttons[0]}
            {index >= 0 && <span>{index + 1} / {items.length}</span>}
            {buttons[1]}
            {!code && <button type="button" className="tool" aria-label={zh ? "重置预览" : "Replay"}
              title={zh ? "重置预览" : "Replay"} onClick={restart}><RotateCcw /></button>}
            <UseSelection key={item.name} items={[item]} />
            <Link to={itemHref(item)} title={itemText(item).title}>
              {zh ? (item.controls?.length ? "详情与调参" : "详情") : "Details"} <ArrowUpRight size={16} />
            </Link>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function PieceCode({ item }: { item: RegistryItem }) {
  const { lang, itemText } = useI18n();
  const zh = lang === "zh";
  const { description } = itemText(item);
  const example = exampleFile(item);
  const hasExample = Object.hasOwn(exampleCode, example);
  const [file, setFile] = React.useState("usage");
  const related = dependencyClosure([item],registryMap);
  const usedAssets = [...new Set(related.flatMap(sampleAssets))];
  const packages = [...new Set(related.flatMap(d => d.dependencies ?? []))];
  const [source, setSource] = React.useState<{ file: string; text: string } | null>(null);
  const [retry, reload] = React.useReducer(n => n + 1, 0);
  const isExample = file === example;
  const options = [
    { path: "usage", label: zh ? "使用示例" : "Example" },
    ...(hasExample ? [{ path: example, label: zh ? "卡片示例" : "Card" }] : []),
    ...item.files.map(path => ({
      path, label: item.files.length > 1 ? path.split("/").pop() : zh ? "组件源码" : "Component",
    })),
  ];

  React.useEffect(() => {
    let active = true;
    const request = file === "usage" ? Promise.resolve(exampleFor(item, {}, lang))
      : isExample ? exampleCode[file]().then(rewriteImports) : loadSource(file);
    request.then(
      text => { if (active) setSource({ file, text }); },
      () => { if (active) setSource({ file, text: "" }); },
    );
    return () => { active = false; };
  }, [file, isExample, item, lang, retry]);

  return (
    <div className="piece-code">
      {options.length > 1 && <div className="code-files">
        <div className="quick-tabs">
          {options.map(({ path, label }) => (
            <button key={path} type="button" aria-pressed={path === file} onClick={() => setFile(path)}>
              {label}
            </button>
          ))}
        </div>
        <span>{[...packages, usedAssets.length ? usedAssets.length + (zh ? " 张示例图" : " images") : ""].filter(Boolean).join(" · ")}</span>
      </div>}
      {file === "usage" && <div className="code-intro">
        <p>{description}</p>
        {item.credits?.map(c=><a key={c.url} href={c.url} target="_blank" rel="noreferrer" className="piece-reference">
          {zh ? (c.relation==="uses"?"使用的库":"设计参考") : c.relation==="uses"?"Library":"Reference"} · {c.name} <ArrowUpRight size={14}/>
        </a>)}
        <small>{zh ? "源码包包含示例、依赖清单、当前主题" : "ZIP includes usage, dependencies, theme"}
          {usedAssets.length ? zh ? "和本地图片" : " and images" : ""}</small>
      </div>}
      {source?.file !== file
        ? <p role="status">{zh ? "正在读取源码…" : "Loading source…"}</p>
        : source.text
          ? <CodeBlock key={file} code={source.text} filename={file === "usage" ? "examples/" + item.name + ".tsx" : isExample ? "cards/" + item.name + ".tsx" : targetPath(file,item.kind)} />
          : <button type="button" onClick={() => { setSource(null); reload(); }}>
              {zh ? "源码加载失败，点击重试" : "Source unavailable. Try again"}
            </button>}
    </div>
  );
}
