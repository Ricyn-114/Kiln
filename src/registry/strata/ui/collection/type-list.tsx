"use client";

import * as React from "react";

const fonts = [
  ["Fraunces","Fraunces Variable"],["Geist","Geist Variable"],
  ["Instrument","Instrument Serif"],["Mono","Geist Mono Variable"],
];

export interface TypeListProps {
  lang?: string;
  sample?: string;
  onChange?: (family:string)=>void;
}

export function TypeList({ sample = "Riviera", onChange }: TypeListProps) {
  const [at,select]=React.useState(0);
  const [text,edit]=React.useState(sample);
  React.useEffect(()=>edit(sample),[sample]);
  const pick=(i:number)=>{select(i);onChange?.(fonts[i][1])};
  const list=React.useRef<HTMLDivElement>(null);
  return <section className="type-list">
    <style>{`
      .type-list { container-type:inline-size; isolation:isolate; position:relative; width:100%; height:100%; aspect-ratio:1.5; overflow:hidden; font:500 1rem/1.2 "Inter Variable",sans-serif; }
      .type-list * { box-sizing:border-box; }
      .type-list :where(button) { background:none; font:inherit; color:inherit; border:0; padding:0; text-align:inherit; cursor:pointer; }
.type-list button:focus-visible { outline:2px solid currentColor; outline-offset:-3px; }
      .type-list { background:#e6dff3; color:#3a214c; }
      .type-list .type-body { height:100%; display:flex; flex-direction:column; justify-content:center; align-items:center; gap:5cqw; }
      .type-list input { display:block; width:94%; border:none; padding:0; line-height:1.35; text-align:center; background:none; letter-spacing:-.05em; color:inherit; font-weight:480; }
      .type-list [role=radiogroup] { display:grid; width:86%; grid-template-columns:1fr 1fr; gap:1.6cqw; }
      .type-list button { background:#ffffff68; padding:2cqw 3cqw; border-radius:1.6cqw; height:10cqw; display:flex; align-items:center; gap:2cqw; font-size:3.3cqw; transition:background .22s; }
      .type-list button:hover { background:#ffffffbc; }
      .type-list button[aria-checked=true] { background:#452653; color:white; }
      .type-list b { width:8cqw; font-weight:470; font-size:4.6cqw; }
      @media (prefers-reduced-motion:reduce) { .type-list * { transition:none!important; animation:none!important; } }
    `}</style>
    <div className="type-body">
      <input aria-label="Specimen" spellCheck={false} maxLength={18} value={text} placeholder="Aa"
        onChange={e=>edit(e.target.value)}
        style={{fontFamily:fonts[at][1],fontSize:Math.min(19,128/Math.max(text.length,1))+"cqw"}}/>
      <div role="radiogroup" aria-label="Typeface" ref={list} onKeyDown={e=>{
        const d=["ArrowDown","ArrowRight"].includes(e.key)?1:["ArrowUp","ArrowLeft"].includes(e.key)?-1:0;
        if(!d)return;
        e.preventDefault();
        const next=(at+d+fonts.length)%fonts.length;
        pick(next);list.current?.querySelectorAll("button")[next]?.focus();
      }}>
        {fonts.map(([name,family],i)=><button type="button" key={family} role="radio" aria-checked={i===at}
          tabIndex={i===at?0:-1} onClick={()=>pick(i)}>
          <b style={{fontFamily:family}}>Aa</b>{name}
        </button>)}
      </div>
    </div>
  </section>;
}

export default TypeList;
