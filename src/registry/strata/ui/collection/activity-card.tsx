"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export interface ActivityWeek { label: string; minutes: number[] }
export interface ActivityCardProps {
  weeks?: ActivityWeek[];
  title?: string;
  onSelect?: (week: number, day: number) => void;
  barColor?: string;
  lang?: string;
}

const samples = [
  {label:"05.04 — 05.10", minutes:[34,64,100,45,85,118,70]},
  {label:"05.11 — 05.17", minutes:[84,49,124,25,88,60,129]},
  {label:"05.18 — 05.24", minutes:[62,114,85,144,126,38,76]},
];

export function ActivityCard({weeks = samples, title, barColor = "#b2d69c", lang = "zh", onSelect}: ActivityCardProps) {
  const zh = lang === "zh";
  const [at,setAt] = React.useState(weeks.length-1);
  const [selected,pick] = React.useState<number | null>(null);
  const [hover,setHover] = React.useState<number | null>(null);
  const day = hover ?? selected;
  const labels = zh ? ["一","二","三","四","五","六","日"] : ["M","T","W","T","F","S","S"];
  const names = zh ? labels.map(s => "周"+s) : ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"];
  const idx = Math.max(0,Math.min(at, weeks.length-1));
  const week = weeks[idx];
  if (!week) return null;
  const max = Math.max(...week.minutes,1);
  const total = week.minutes.reduce((n,v)=>n+v,0);
  const value = day == null ? total : week.minutes[day] ?? 0;
  const move = (n:number) => {setAt(n); pick(null); setHover(null);};
  return <div className="st-week" style={{ "--bar-ink": barColor } as React.CSSProperties}>
    <style>{`
      .st-week { width:100%; height:100%; position:relative; container-type:inline-size; aspect-ratio:1.5; color:#f7f8e7; background:#153d36; font:480 14px/1.3 "Inter Variable","Kiln SC",sans-serif; }
      .st-week-body { position:absolute; inset:9% 8% 7%; display:grid; grid-template-rows:auto auto 1fr; font-size:1cqw; }
      .st-week header { display:flex; gap:1.5em; align-items:center; }
      .st-week header span { margin-right:auto; font-size:3.7em; }
      .st-week header small { font:400 2.85em "Geist Mono Variable",monospace; color:#c1d4ca; }
      .st-week button { border:none; margin:0; padding:0; color:inherit; background:none; font:inherit; cursor:pointer; }
      .st-week header button { width:5.6em; height:5.6em; border-radius:50%; display:grid; place-items:center; }
      .st-week header svg { width:4em; height:4em; }
      .st-week header button:disabled { opacity:.3; cursor:default; }
      .st-week header button:not(:disabled):hover { background:#fff2; }
      .st-week output { display:flex; align-items:baseline; gap:1.1em; margin:1.2em 0 3em; }
      .st-week output b { font:490 8em/1.16 "Inter Tight Variable",sans-serif; letter-spacing:-.04em; font-variant-numeric:tabular-nums; }
      .st-week output span { font-size:3.4em; margin-right:.5em; }
      .st-week-bars { display:flex; gap:3.5em; min-height:0; }
      .st-week-bars button { flex:1; display:grid; gap:1.5em; grid-template-rows:minmax(0,1fr) auto; }
      .st-week-bars small { font:500 3em "Inter Variable","Kiln SC",sans-serif; color:#d1e3d8; }
      .st-week-bars span { position:relative; width:100%; height:100%; background:#285047; border-radius:1.25em; overflow:hidden; mask:repeating-linear-gradient(to top,#000 0 calc(8.333% - .42em),transparent calc(8.333% - .42em) 8.333%); }
      .st-week-bars i { position:absolute; inset:auto 0 0; background:var(--bar-ink); transition:height .36s cubic-bezier(.26,.74,.24,1),background .16s; }
      .st-week-bars [data-hot=true] i { background:#e2fd78; }
      .st-week-bars [data-hot=true] small { color:#edff9b; }
    `}</style>
    <div className="st-week-body">
      <header>
        <span>{day != null ? names[day] : title ?? (zh ? "本周阅读" : "Weekly reading")}</span>
        <small>{week.label}</small>
        <button type="button" disabled={idx === 0} aria-label={zh ? "上一周" : "Previous week"} onClick={() => move(idx-1)}><ChevronLeft /></button>
        <button type="button" disabled={idx === weeks.length-1} aria-label={zh ? "下一周" : "Next week"} onClick={() => move(idx+1)}><ChevronRight /></button>
      </header>
      <output><b>{Math.floor(value/60)}</b><span>{zh ? "小时" : "hr"}</span><b>{value%60}</b><span>{zh ? "分钟" : "min"}</span></output>
      <div className="st-week-bars" onPointerLeave={() => setHover(null)}>
        {week.minutes.map((v,i)=>
          <button type="button" key={i} data-hot={day == null ? v === max : day === i} aria-pressed={selected===i}
            aria-label={names[i]+" "+v+(zh ? " 分钟" : " min")}
            onFocus={() => setHover(i)} onBlur={() => setHover(null)} onPointerEnter={() => setHover(i)}
            onClick={() => { setHover(null); pick(i===selected ? null : i); onSelect?.(idx,i); }}>
            <span><i style={{height:Math.ceil(v/max*12)*100/12+"%"}}/></span><small>{labels[i]}</small>
          </button>)}
      </div>
    </div>
  </div>;
}
export default ActivityCard;
