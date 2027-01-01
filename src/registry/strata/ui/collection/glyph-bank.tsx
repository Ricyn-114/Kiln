"use client";

import * as React from "react";
import { Command } from "cmdk";
import { Check, Copy, Search, X } from "lucide-react";

const marks = [
  ["⌘","Command","命令"],["⌥","Option","选项"],["⇧","Shift","换挡"],["⌃","Control","控制"],
  ["↵","Return","回车"],["⌫","Delete","删除"],["⇥","Tab","制表"],["⎋","Escape","退出"],
  ["←","Left","左"],["↑","Up","上"],["→","Right","右"],["↓","Down","下"],
  ["↗","External","外链"],["↔","Horizontal","水平"],["↕","Vertical","垂直"],["↳","Reply","回复"],
  ["©","Copyright","版权"],["®","Registered","注册"],["™","Trademark","商标"],["§","Section","章节"],
  ["±","Plus minus","正负"],["≈","Approximate","约等于"],["×","Multiply","乘"],["÷","Divide","除"],
  ["…","Ellipsis","省略号"],["—","Em dash","破折号"],["•","Bullet","项目"],["°","Degree","度"],
  ["¼","Quarter","四分之一"],["½","Half","一半"],["‰","Permille","千分"],["∞","Infinity","无穷"],
];
interface GlyphBankProps {
  symbols?: string[][];
  lang?: string;
  accent?: string;
  onPick?: (symbol:string)=>void;
}
export function GlyphBank({symbols=marks,lang="zh",accent="#35334f",onPick}:GlyphBankProps) {
  const zh=lang==="zh";
  const [query,search]=React.useState("");
  // cmdk scrolls its selected option into view on mount, even below the fold.
  // Set the initial controlled value after that layout pass to leave the page in place.
  const [value,choose]=React.useState("__mount__");
  React.useEffect(()=>{choose(v=>v==="__mount__" ? (symbols[0]?.[0]??"") : v);},[symbols]);
  const [feedback,set]=React.useState("");
  const input=React.useRef<HTMLInputElement>(null);
  const id=React.useId();
  const selection=symbols.find(row=>row[0]===value);
  const filtered=symbols.filter(entry=>entry.join(" ").toLowerCase().includes(query.toLowerCase().trim()));
  const pick=async (symbol:string)=>{
    choose(symbol);
    if(onPick){onPick(symbol);return}
    try{await navigator.clipboard.writeText(symbol);set(symbol)}
    catch {set("error")}
  };
  React.useEffect(()=>{
    if(!feedback)return;
    const timer=setTimeout(()=>set(""),1450);
    return ()=>clearTimeout(timer);
  },[feedback]);
  return <div className="gb-root" style={{"--glyph-ink":accent} as React.CSSProperties}>
    <style>{`
      .gb-root { width:100%; height:100%; container-type:inline-size; aspect-ratio:1.5; display:grid; place-items:center; background:#f1f0f7; color:#262333; font:500 16px/1.25 "Inter Variable",sans-serif; }
      .gb-root * { box-sizing:border-box; }
      .gb-root button { border:0; cursor:pointer; background:none; color:inherit; padding:0; }
      .gb-root .gb-box { width:84%; background:white; border:1px solid #dad9e2; border-radius:3cqw; box-shadow:0 1.4cqw 3cqw -1.2cqw #36314b2e; overflow:hidden; }
      .gb-root header,.gb-root footer { display:flex; align-items:center; padding:0 4cqw; gap:2cqw; height:10.7cqw; }
      .gb-root header { border-bottom:1px solid #e9e9f0; }
      .gb-root svg { width:4cqw; height:4cqw; color:#685f7d; }
      .gb-root input { flex:1; min-width:0; outline:none; font:460 3.6cqw "Inter Variable",sans-serif; border:none; }
      .gb-root [cmdk-list] { height:31cqw; overflow:auto; scrollbar-width:none; overscroll-behavior:contain; }
      .gb-root [cmdk-list-sizer] { display:grid; grid-template-columns:repeat(8,1fr); padding:1.5cqw 2cqw; gap:.4cqw; }
      .gb-root [cmdk-item] { display:grid; place-items:center; height:9cqw; font:500 5.15cqw/1 "Inter Variable","Segoe UI Symbol","Apple Symbols",sans-serif; cursor:pointer; border-radius:1.55cqw; transition:background .12s,color .12s; }
      .gb-root [cmdk-item][data-selected=true] { background:var(--glyph-ink); color:white; }
      .gb-root footer { height:9.6cqw; background:#fafafd; border-top:1px solid #ebebef; font-size:3cqw; color:#69637b; }
      .gb-root footer button { display:flex; align-items:center; gap:1.25cqw; margin-left:auto; font-size:3.25cqw; color:var(--glyph-ink); }
      .gb-root [cmdk-empty] { grid-column:1/-1; text-align:center; margin-top:9cqw; font-size:3.6cqw; }
      @media(prefers-reduced-motion:reduce){.gb-root [cmdk-item]{transition:none}}
    `}</style>
    <Command label="Symbols" className="gb-box" value={value} onValueChange={choose} shouldFilter={false}
      onKeyDown={e=>{
        if(e.nativeEvent.isComposing||!filtered.length||e.metaKey||e.ctrlKey||e.altKey)return;
        const delta=({ArrowLeft:-1,ArrowRight:1,ArrowUp:-8,ArrowDown:8} as Record<string,number>)[e.key];
        if(!delta || (query && Math.abs(delta)===1)) return;
        e.preventDefault();
        const next=Math.max(0,Math.min(filtered.length-1,filtered.findIndex(s=>s[0]===value)+delta));
        choose(filtered[next][0]);
        document.getElementById(id+"-"+next)?.scrollIntoView({block:"nearest"});
      }}>
      <header><Search/><Command.Input ref={input} value={query} onValueChange={q=>{search(q);choose(symbols.find(row=>row.join(" ").toLowerCase().includes(q.toLowerCase().trim()))?.[0]??"")}} placeholder="Search symbols" aria-label={zh?"搜索符号":"Search symbols"}/>
        {query&&<button type="button" aria-label={zh?"清除":"Clear"} onClick={()=>{search("");choose(symbols[0]?.[0]??"");input.current?.focus()}}><X/></button>}
      </header>
      <Command.List>
        <Command.Empty>{zh?"没有匹配的符号":"No matching symbols"}</Command.Empty>
        {filtered.map(([char,label,cn],i)=><Command.Item key={char} value={char} onSelect={()=>pick(char)} aria-label={zh?cn:label}>
          <span id={id+"-"+i}>{char}</span>
        </Command.Item>)}
      </Command.List>
      <footer>
        {selection?.[1]} {selection&&" · U+"+value.codePointAt(0)?.toString(16).toUpperCase().padStart(4,"0")}
        {selection && <button type="button" onClick={()=>pick(value)}>
          {feedback===value?<Check/>:<Copy/>}
          {feedback==="error"?(zh?"复制失败":"Try again"):feedback===value?"Copied":onPick?"Select":"Copy"}
        </button>}
      </footer>
    </Command>
  </div>;
}
export default GlyphBank;
