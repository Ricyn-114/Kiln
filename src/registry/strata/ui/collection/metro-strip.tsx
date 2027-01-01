"use client";

import * as React from "react";
import { ArrowLeft, ArrowRight, TrainFront } from "lucide-react";

export interface MetroStation {
  name: string;
  code: string;
  transfers?: { line: string; color: string }[];
}

export interface MetroStripProps {
  lang?: string;
  title?: string;
  initialIndex?: number;
  stations?: MetroStation[];
  onSelect?: (station: MetroStation, index: number) => void;
}

// Fictional stops. Their order controls both travel direction and keyboard navigation.
const line: MetroStation[] = [
  { name:"Quarry", code:"M01" },
  { name:"Hill Park", code:"M02", transfers:[{line:"R",color:"#ffaf81"}] },
  { name:"Market", code:"M03" },
  { name:"Harbour", code:"M04", transfers:[{line:"K",color:"#ffd654"},{line:"S",color:"#f9aaca"}] },
  { name:"Museum", code:"M05" },
  { name:"East Pier", code:"M06", transfers:[{line:"L",color:"#b3e39c"}] },
  { name:"Orchard", code:"M07" },
  { name:"Airport", code:"M08", transfers:[{line:"X",color:"#b9b6ff"}] },
];

const spacing = 22;

export function MetroStrip({ title="Marine Line", lang, initialIndex=3, stations=line, onSelect }: MetroStripProps) {
  const zh = lang==="zh";
  const [at, set] = React.useState(initialIndex);
  const [shift, move] = React.useState<number>();
  const drag = React.useRef<{id:number; x:number; step:number; target:number} | null>(null);
  React.useEffect(()=>{ set(initialIndex); move(undefined); drag.current=null; },[initialIndex,stations.length]);
  const last = stations.length-1;
  const bound = (i:number) => Math.max(0,Math.min(i,last));
  const index = bound(Math.round(at));
  const station = stations[index];
  if (!station) return null;
  const select = (i:number) => {
    const next = bound(i);
    set(next);
    onSelect?.(stations[next],next);
  };
  const position = index+(shift ?? 0);
  return <section className="ms-metro">
    <style>{`
      .ms-metro { --ms-line:#55d4ef; container-type:inline-size; position:relative; width:100%; height:100%; aspect-ratio:1.495; overflow:hidden; color:#f9fafb; background:#171e28; font:550 1rem/1.1 "Inter Variable",system-ui,sans-serif; }
      .ms-metro * { box-sizing:border-box; }
      .ms-metro .ms-top { padding:4.25cqw 5cqw 0; display:flex; align-items:center; justify-content:space-between; font-size:3.7cqw; letter-spacing:-.04em; }
      .ms-metro .ms-top span { display:flex; align-items:center; gap:1.6cqw; white-space:nowrap; }
      .ms-metro .ms-top b { white-space:nowrap; overflow:hidden; text-overflow:ellipsis; font-weight:650; color:var(--ms-line); }
      .ms-metro .ms-top svg { width:5cqw; height:5cqw; flex:none; }
      .ms-metro .ms-top span:first-child { min-width:0; margin-right:2cqw; color:var(--ms-line); }
      .ms-metro .ms-heading { display:flex; align-items:center; height:24.25cqw; padding:0 5cqw; gap:2.75cqw; }
      .ms-metro .ms-heading b { display:grid; place-items:center; width:15cqw; height:15cqw; flex:none; border:1.85cqw solid var(--ms-line); border-radius:50%; font:800 4.75cqw/1 "Inter Tight Variable",system-ui,sans-serif; letter-spacing:-.05em; }
      .ms-metro .ms-heading strong { font:700 13.1cqw/1.18 "Inter Tight Variable",system-ui,sans-serif; letter-spacing:-.055em; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; animation:ms-swap .25s ease-out; }
      @keyframes ms-swap { from { opacity:0; transform:translateY(1.5cqw); } }
      .ms-metro .ms-rail { mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent); position:relative; cursor:grab; height:18cqw; touch-action:pan-y; user-select:none; overflow:hidden; }
      .ms-metro .ms-rail:active { cursor:grabbing; }
      .ms-metro .ms-rail:focus-visible, .ms-metro button:focus-visible { outline:2px solid white; outline-offset:-2px; }
      .ms-metro .ms-track { position:absolute; left:50%; top:5cqw; height:2.5cqw; background:var(--ms-line); transition:transform .36s cubic-bezier(.25,.78,.26,1.12); }
      .ms-metro .ms-track[data-moving=true] { transition:none; }
      .ms-metro .ms-stop { position:absolute; top:-4cqw; height:17cqw; display:flex; flex-direction:column; align-items:center; justify-content:space-between; padding:2.3cqw 0 1.25cqw; color:#bac6d4; font-size:3.35cqw; letter-spacing:-.03em; white-space:nowrap; transform:translateX(-50%); }
      .ms-metro .ms-stop i { width:5.9cqw; height:5.9cqw; border:1.2cqw solid #171e28; box-shadow:0 0 0 .65cqw var(--ms-line); border-radius:50%; background:#fff; transition:transform .22s,background .22s; }
      .ms-metro .ms-stop[data-active=true] { color:white; font-weight:700; }
      .ms-metro .ms-stop[data-active=true] i { transform:scale(1.4); background:var(--ms-line); box-shadow:0 0 0 .7cqw white; }
      .ms-metro .ms-stop[data-active=false]:hover i { transform:scale(1.22); }
      .ms-metro .ms-stop[data-active=false]:hover { color:white; }
      .ms-metro .ms-foot { margin:2cqw 5cqw 0; display:flex; align-items:center; gap:1.6cqw; font-size:3.45cqw; }
      .ms-metro .ms-foot span { margin-right:1cqw; color:#c3cfdc; }
      .ms-metro .ms-foot b { display:grid; place-items:center; width:6.6cqw; height:6.6cqw; border-radius:50%; color:#171e28; font-size:4cqw; font-weight:800; }
      .ms-metro button { display:grid; place-items:center; background:none; color:white; height:9.5cqw; width:12cqw; border:1px solid #828e9b; padding:0; border-radius:1.8cqw; cursor:pointer; transition:color .2s,background .2s; }
      .ms-metro button:first-of-type { margin-left:auto; }
      .ms-metro button svg { width:5.7cqw; height:5.7cqw; }
      .ms-metro button:disabled { opacity:.32; cursor:default; }
      .ms-metro button:hover:enabled { background:white; color:#171e28; }
      @media(prefers-reduced-motion:reduce) { .ms-metro * { transition:none!important; animation:none!important; } }
    `}</style>
    <div className="ms-top">
      <span><TrainFront/><b>{title}</b></span>
      <span><ArrowRight/>{stations[last].name}</span>
    </div>
    <div className="ms-heading" aria-live="polite" aria-atomic="true">
      <b>{station.code}</b>
      <strong key={station.code} style={{fontSize:Math.min(13.1,108/station.name.length)+"cqw"}}>{station.name}</strong>
    </div>
    <div className="ms-rail" tabIndex={0} role="slider" aria-label={zh ? "选择车站" : "Select station"}
      aria-valuemin={1} aria-valuemax={stations.length} aria-valuenow={index+1} aria-valuetext={station.name}
      onKeyDown={e=>{
        if (!["Home","End","ArrowRight","ArrowLeft","ArrowUp","ArrowDown"].includes(e.key)) return;
        e.preventDefault();
        select(e.key==="Home" ? 0 : e.key==="End" ? last : index+(["ArrowRight","ArrowUp"].includes(e.key) ? 1 : -1));
      }}
      onPointerDown={e=>{
        if (!e.isPrimary || e.button!==0) return;
        const rail = e.currentTarget;
        const target = (e.target as HTMLElement).closest<HTMLElement>("[data-station]")?.dataset.station;
        drag.current = { id:e.pointerId, x:e.clientX, step:rail.getBoundingClientRect().width*spacing/100, target:Number(target ?? index) };
        rail.setPointerCapture(e.pointerId);
      }}
      onPointerMove={e=>{
        const start = drag.current;
        if (!start || start.id!==e.pointerId) return;
        move(bound(index+(start.x-e.clientX)/start.step)-index);
      }}
      onPointerUp={e=>{
        const start = drag.current;
        if (!start || start.id!==e.pointerId) return;
        const dx = start.x-e.clientX;
        drag.current=null;
        move(undefined);
        select(Math.abs(dx)<5 ? start.target : index+Math.round(dx/start.step));
      }}
      onLostPointerCapture={()=>{ drag.current=null; move(undefined); }}>
      <div className="ms-track" data-moving={shift!==undefined}
        style={{width:last*spacing+"cqw",transform:"translateX("+(-position*spacing)+"cqw)"}}>
        {stations.map((stop,i)=><div key={stop.code} className="ms-stop" data-station={i}
          style={{left:i*spacing+"cqw",width:spacing+"cqw"}} data-active={i===Math.round(position)}>
          <i/>{stop.name}
        </div>)}
      </div>
    </div>
    <div className="ms-foot">
      <span>{station.transfers?.length ? (zh ? "可换乘" : "Transfer") : (zh ? "本站无换乘" : "No transfers")}</span>
      {station.transfers?.map(({line,color})=><b key={line} style={{background:color}}>{line}</b>)}
      <button type="button" aria-label={zh ? "上一站" : "Previous station"} disabled={!index} onClick={()=>select(index-1)}><ArrowLeft/></button>
      <button type="button" aria-label={zh ? "下一站" : "Next station"} disabled={index===last} onClick={()=>select(index+1)}><ArrowRight/></button>
    </div>
  </section>;
}

export default MetroStrip;
