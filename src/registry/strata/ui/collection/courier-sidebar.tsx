"use client";

import * as React from "react";
import { Archive, ArrowLeft, Inbox, MailOpen, PanelLeftClose, PanelLeftOpen, Send, Star, type LucideIcon } from "lucide-react";

export interface CourierLetter {
  id: string;
  sender: string;
  subject: string;
  time: string;
  body: string;
  folder: "inbox" | "sent" | "archive";
  unread?: boolean;
  starred?: boolean;
}

export interface CourierSidebarProps {
  lang?: string;
  title?: string;
  messages?: CourierLetter[];
  onNavigate?: (folder: CourierLetter["folder"] | "starred") => void;
  onOpen?: (id: string) => void;
  onStar?: (id: string, starred: boolean) => void;
  onCollapse?: (collapsed: boolean) => void;
}

const letters: CourierLetter[] = [
  { id:"1", sender:"Rina Park", subject:"A second set of proofs", body:"The blue finally looks right on the uncoated paper. I left two copies on your desk for tomorrow.", time:"10:32", folder:"inbox", unread:true, starred:true },
  { id:"2", sender:"Studio North", subject:"Re: Friday’s photo call", body:"Let’s aim for 7 AM. We have the courtyard to ourselves until the café opens.", time:"09:14", folder:"inbox", unread:true },
  { id:"3", sender:"Tom Ellis", subject:"Keys for the new space", body:"I picked up both sets. Meet me by the loading door on Mill Lane after lunch.", time:"08:56", folder:"inbox" },
  { id:"4", sender:"To Rina Park", subject:"Cover stock", body:"Can we try the blue on uncoated stock as well? I’d like to compare both in daylight.", time:"Mon", folder:"sent" },
  { id:"5", sender:"To Neil West", subject:"October residency", body:"I’ve reserved the print room for the last two weeks of October.", time:"Fri", folder:"sent", starred:true },
  { id:"6", sender:"Paper Mill", subject:"Delivery receipt", body:"All twelve boxes were signed for at reception. Thanks for your order!", time:"Fri", folder:"archive" },
  { id:"7", sender:"June Tan", subject:"Final page count", body:"We’re at 112 pages including the new index. The spine can stay as drawn.", time:"Thu", folder:"archive" },
];

type Folder = Parameters<NonNullable<CourierSidebarProps["onNavigate"]>>[0];
const folders: [Folder, LucideIcon, string, string][] = [
  ["inbox", Inbox, "Inbox", "收件箱"], ["starred", Star, "Starred", "星标"],
  ["sent", Send, "Sent", "已发送"], ["archive", Archive, "Archive", "归档"],
];

export function CourierSidebar({ lang, title="Courier", messages=letters, onNavigate, onOpen, onStar, onCollapse }: CourierSidebarProps) {
  const zh = lang === "zh";
  const [compact, fold] = React.useState(false);
  const [index, setIndex] = React.useState(0);
  const [opened, open] = React.useState<string>();
  const [read, setRead] = React.useState<Set<string>>(() => new Set());
  const [stars, setStars] = React.useState<Map<string, boolean>>(() => new Map());
  const nav = React.useRef<HTMLElement>(null);
  const heading = React.useRef<HTMLButtonElement>(null);
  const list = React.useRef<HTMLDivElement>(null);
  const selected = folders[index];
  const starred = (mail: CourierLetter) => stars.get(mail.id) ?? !!mail.starred;
  const unread = (mail: CourierLetter) => mail.unread && !read.has(mail.id);
  const count = messages.filter(m => m.folder === "inbox" && unread(m)).length;
  const visible = messages.filter(m => selected[0] === "starred" ? starred(m) : m.folder === selected[0]);
  const letter = visible.find(m => m.id === opened);
  const navigate = (i: number) => {
    setIndex(i);
    open(undefined);
    onNavigate?.(folders[i][0]);
  };
  const back = () => {
    const i = visible.findIndex(m => m.id === opened);
    open(undefined);
    requestAnimationFrame(() => list.current?.querySelectorAll<HTMLButtonElement>(".co-open")[i]?.focus({preventScroll:true}));
  };
  const toggleLabel = compact ? (zh ? "展开侧栏" : "Expand sidebar") : (zh ? "折叠侧栏" : "Collapse sidebar");
  return <section className="co-mail" data-compact={compact} onKeyDown={e=>{
    if (letter && e.key === "Escape") { e.stopPropagation(); back(); }
  }}>
    <style>{`
      .co-mail { container-type:inline-size; width:100%; height:100%; aspect-ratio:1.495; overflow:hidden; background:#2345bd; color:white; font:500 1rem/1.25 "Inter Variable",system-ui,sans-serif; }
      .co-mail * { box-sizing:border-box; }
      .co-mail button { border:none; padding:0; text-align:left; color:inherit; background:none; font:inherit; cursor:pointer; border-radius:1.6cqw; }
      .co-mail button:focus-visible { outline:2px solid currentColor; outline-offset:-2px; }
      .co-mail svg { width:4.2cqw; height:4.2cqw; flex:none; stroke-width:1.85; }
      .co-mail .co-wrap { display:flex; width:100%; height:100%; font-size:3.35cqw; letter-spacing:-.03em; }
      .co-mail aside { flex:none; overflow:hidden; padding:0 2.5cqw; width:34cqw; transition:width .44s cubic-bezier(.2,.78,.14,1); }
      .co-mail[data-compact=true] aside { width:14.5cqw; }
      .co-mail .co-brand { height:15cqw; display:flex; align-items:center; gap:1cqw; }
      .co-mail .co-brand strong { flex:1; font:750 4.95cqw/1 "Inter Tight Variable",sans-serif; letter-spacing:-.055em; margin-left:2cqw; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
      .co-mail[data-compact=true] .co-brand strong { display:none; }
      .co-mail .co-brand button { display:grid; place-items:center; flex:none; height:8cqw; width:7cqw; margin:auto; }
      .co-mail nav { position:relative; display:grid; gap:1cqw; isolation:isolate; }
      .co-mail nav button { display:flex; align-items:center; gap:2.2cqw; height:10.5cqw; padding:0 2.65cqw; white-space:nowrap; width:100%; overflow:hidden; transition:color .24s; }
      .co-mail nav span { transition:opacity .2s; }
      .co-mail[data-compact=true] nav span { opacity:0; }
      .co-mail .co-active { position:absolute; z-index:-1; inset:0 0 auto; height:10.5cqw; background:#fff; border-radius:2.1cqw; transition:transform .32s cubic-bezier(.23,.84,.25,1.1); }
      .co-mail aside button:hover { background:#ffffff21; }
      .co-mail nav [aria-current] { color:#183ba9; font-weight:680; }
      .co-mail nav small { font-size:2.9cqw; margin-left:auto; }
      .co-mail .co-pane { flex:1; min-width:0; margin:1.6cqw 1.6cqw 1.6cqw 0; border-radius:3.2cqw; background:#fff; color:#172341; padding:0 2cqw; overflow:hidden; }
      .co-mail .co-heading { display:flex; align-items:center; gap:1.8cqw; height:14cqw; padding:0 2cqw; font-weight:700; font-size:5.6cqw; letter-spacing:-.055em; }
      .co-mail .co-heading button { padding:1cqw; margin-left:-1cqw; }
      .co-mail .co-heading span { color:#71798d; font-size:3.4cqw; font-weight:500; letter-spacing:0; }
      .co-mail .co-rows { overflow-y:auto; height:calc(100% - 14cqw); scrollbar-width:thin; }
      .co-mail .co-row { display:flex; align-items:center; height:16.4cqw; border-top:1px solid #e9ebf3; }
      .co-mail .co-open { flex:1; min-width:0; padding:2.3cqw 1cqw 2.3cqw 2cqw; }
      .co-mail .co-open:hover, .co-mail .co-pane button:hover { background:#f1f5ff; }
      .co-mail .co-open span { display:flex; gap:1cqw; align-items:center; }
      .co-mail .co-open b, .co-mail .co-open em { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
      .co-mail .co-open b { font-weight:660; font-size:3.65cqw; letter-spacing:-.025em; }
      .co-mail .co-dot { width:1.5cqw; height:1.5cqw; flex:none; background:#2a59ed; border-radius:50%; }
      .co-mail .co-open small { margin-left:auto; font-weight:450; color:#69738b; font-size:2.75cqw; }
      .co-mail .co-open em { display:block; font:440 3.17cqw/1.4 "Inter Variable",sans-serif; margin-top:.8cqw; color:#53617b; }
      .co-mail .co-star { display:grid; place-items:center; width:7.5cqw; height:9cqw; color:#99a3b9; }
      .co-mail .co-star svg { width:3.75cqw; transition:transform .22s; }
      .co-mail .co-star:hover svg { transform:rotate(18deg) scale(1.16); }
      .co-mail .co-star[aria-pressed=true] svg { fill:#ffb629; stroke:#e29200; }
      .co-mail article { padding:2cqw; line-height:1.45; overflow-wrap:anywhere; }
      .co-mail article b { font-size:4cqw; }
      .co-mail article p { margin:1.8cqw 0; color:#495672; }
      .co-mail .co-enter { animation:co-in .28s ease-out; }
      @keyframes co-in { from { opacity:0; transform:translateX(3cqw); } }
      @media(prefers-reduced-motion:reduce) { .co-mail * { transition:none!important; animation:none!important; } }
    `}</style>
    <div className="co-wrap">
      <aside>
        <div className="co-brand"><strong>{title}</strong>
          <button type="button" aria-expanded={!compact} aria-label={toggleLabel} title={toggleLabel}
            onClick={()=>{ fold(!compact); onCollapse?.(!compact); }}>
            {compact ? <PanelLeftOpen/> : <PanelLeftClose/>}
          </button>
        </div>
        <nav ref={nav} aria-label={zh ? "邮箱" : "Mailboxes"}>
          <div className="co-active" style={{transform:"translateY("+index*11.5+"cqw)"}}/>
          {folders.map(([id, Icon, en, cn], i) => {
            const label = zh ? cn : en;
            return <button key={id} type="button" aria-label={label} title={compact ? label : undefined}
              aria-current={i===index ? "page" : undefined} onClick={()=>navigate(i)}
              onKeyDown={e=>{
                if (!["ArrowDown","ArrowUp","Home","End"].includes(e.key)) return;
                e.preventDefault();
                const next = e.key==="Home" ? 0 : e.key==="End" ? folders.length-1 :
                  (i+folders.length+(e.key==="ArrowDown" ? 1 : -1))%folders.length;
                nav.current?.querySelectorAll("button")[next]?.focus({preventScroll:true});
                navigate(next);
              }}>
              <Icon/><span>{label}</span>{!compact && i===0 && count>0 && <small>{count}</small>}
            </button>;
          })}
        </nav>
      </aside>
      <div className="co-pane">
        <div className="co-heading">
          {letter && <button type="button" ref={heading} onClick={back} aria-label={zh ? "返回列表" : "Back to list"}><ArrowLeft/></button>}
          {selected[zh ? 3 : 2]} {!letter && <span>{visible.length}</span>}
        </div>
        <div className="co-rows co-enter" key={selected[0]+(letter?.id ?? "")} ref={list}>
          {letter ? <article><b>{letter.subject}</b><p>{letter.sender} · {letter.time}</p>{letter.body}</article>
            : visible.length===0 ? <article><MailOpen/><p>{zh ? "暂无邮件" : "No messages"}</p></article>
            : visible.map(m=><div className="co-row" key={m.id}>
              <button type="button" className="co-open" onClick={()=>{
                setRead(prev=>new Set(prev).add(m.id));
                open(m.id);
                requestAnimationFrame(()=>heading.current?.focus({preventScroll:true}));
                onOpen?.(m.id);
              }}>
                <span>{unread(m) && <i className="co-dot" role="img" aria-label={zh ? "未读" : "Unread"}/>}<b>{m.sender}</b><small>{m.time}</small></span>
                <em>{m.subject}</em>
              </button>
              <button type="button" className="co-star" aria-label={(zh ? "星标 " : "Star ")+m.subject} aria-pressed={starred(m)}
                onClick={()=>{
                  const value = !starred(m);
                  setStars(prev=>new Map(prev).set(m.id,value));
                  onStar?.(m.id,value);
                }}><Star/></button>
            </div>)}
        </div>
      </div>
    </div>
  </section>;
}

export default CourierSidebar;
