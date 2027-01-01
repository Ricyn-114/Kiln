"use client";

import * as React from "react";
import { Bike, Clock3, Footprints, MountainSnow, Navigation2, Sailboat, Trees, Waves, type LucideIcon } from "lucide-react";

export interface TrailRecord {
  label: string;
  icon: LucideIcon;
  name: string;
  distance: string;
  duration: string;
  /** SVG path in a 200 × 200 viewBox, starting at the activity origin. */
  route: string;
}

export interface TrailTabsProps {
  lang?: string;
  records?: TrailRecord[];
  initialIndex?: number;
  onChange?: (index: number, record: TrailRecord) => void;
}

const outings: TrailRecord[] = [
  { label:"Run", icon:Footprints, name:"Pine Ridge", distance:"8.42", duration:"46:18",
    route:"M51 165 L39 142 54 129 38 99 55 81 51 72 72 65 80 44 96 48 128 20 156 41 154 62 166 72 141 98 148 112 129 131 116 125 98 150 86 145 66 171 51 165" },
  { label:"Cycle", icon:Bike, name:"West Loop", distance:"36.7", duration:"1:52:31",
    route:"M83 176 L29 116 46 97 39 88 84 28 107 42 128 25 156 54 146 70 161 88 171 132 149 145 132 128 102 155 97 149 83 176" },
  { label:"Hike", icon:Trees, name:"Fern Trail", distance:"12.6", duration:"3:12:44",
    route:"M35 158 L69 163 77 146 51 135 100 117 69 97 81 87 126 90 114 65 139 61 147 41 172 30" },
  { label:"Swim", icon:Waves, name:"Cedar Lake", distance:"1.85", duration:"38:12",
    route:"M50 142 Q73 110 128 29 L161 64 Q129 115 74 171 L50 142" },
  { label:"Sail", icon:Sailboat, name:"North Bay", distance:"18.9", duration:"2:28:10",
    route:"M39 143 L121 155 56 83 151 116 90 32 173 78" },
];

// Each ridge is a set of nested contours around a local summit.
const summits = [
  { x:86,y:5,angle:-18 }, { x:229,y:144,angle:24 }, { x:3,y:215,angle:122 },
];

export function TrailTabs({ lang, records=outings, initialIndex=0, onChange }: TrailTabsProps) {
  const [selected, select] = React.useState(initialIndex);
  React.useEffect(()=>select(initialIndex),[initialIndex]);
  const tabs = React.useRef<HTMLDivElement>(null);
  const id = React.useId();
  const zh = lang==="zh";
  const index = records[selected] ? selected : 0;
  const trail = records[index];
  const change = (i: number) => {
    select(i);
    onChange?.(i,records[i]);
  };
  const path = React.useRef<SVGPathElement>(null);
  const [origin, setOrigin] = React.useState<{x:number;y:number}>();
  React.useLayoutEffect(()=>{
    if (path.current && trail?.route) setOrigin(path.current.getPointAtLength(0));
    else setOrigin(undefined);
  },[trail?.route]);
  if (!trail) return null;
  return <section className="trail-tabs">
    <style>{`
      .trail-tabs { container-type:inline-size; width:100%; height:100%; aspect-ratio:1.495; overflow:hidden; position:relative; isolation:isolate; background:#e6eddb; color:#193d30; font:550 1rem/1 "DM Sans Variable",system-ui,sans-serif; }
      .trail-tabs * { box-sizing:border-box; }
      .trail-tabs .tt-topo { position:absolute; z-index:-1; width:54cqw; height:54cqw; top:-1.4cqw; right:-1.8cqw; overflow:visible; }
      .trail-tabs .tt-route { animation:tt-draw .68s cubic-bezier(.26,.66,.32,1); }
      @keyframes tt-draw { from { stroke-dashoffset:1; } }
      .trail-tabs .tt-name { display:flex; align-items:center; gap:1.6cqw; font-size:4.5cqw; font-weight:740; letter-spacing:-.045em; white-space:nowrap; }
      .trail-tabs .tt-name svg { width:5.8cqw; height:5.8cqw; stroke-width:2.2; }
      .trail-tabs .tt-stats { position:absolute; left:6.2cqw; top:7.1cqw; animation:tt-pop .28s ease-out; }
      @keyframes tt-pop { from { opacity:0; transform:translateY(2cqw); } }
      .trail-tabs .tt-stats strong { display:inline-block; font:720 16.5cqw/1.25 "Inter Tight Variable",sans-serif; letter-spacing:-.08em; margin-right:1.6cqw; }
      .trail-tabs .tt-stats small { font-size:5.2cqw; letter-spacing:-.05em; }
      .trail-tabs .tt-time { display:flex; align-items:center; gap:1.6cqw; font-size:4.5cqw; letter-spacing:-.03em; }
      .trail-tabs .tt-time svg { width:4.6cqw; height:4.6cqw; }
      .trail-tabs .tt-bearing { position:absolute; right:5.6cqw; top:4.8cqw; width:4cqw; height:4cqw; transform:rotate(18deg); }
      .trail-tabs [role=tablist] { position:absolute; display:flex; gap:1cqw; inset:auto 4.5cqw 4cqw; background:#183b30; color:white; border-radius:10cqw; padding:1.4cqw; overflow:auto; scrollbar-width:none; }
      .trail-tabs button { position:relative; flex:1 0 11cqw; min-width:0; height:13.3cqw; color:#edf7ee; background:none; border:none; padding:0; display:flex; justify-content:center; align-items:center; border-radius:8cqw; font:670 4.2cqw/1 "DM Sans Variable",system-ui,sans-serif; cursor:pointer; transition:flex-basis .45s cubic-bezier(.22,.8,.24,1),background .24s,color .24s; }
      .trail-tabs button:focus-visible { outline:2px solid currentColor; outline-offset:-1cqw; }
      .trail-tabs button svg { width:6.1cqw; height:6.1cqw; stroke-width:1.85; flex:none; transition:transform .26s; }
      .trail-tabs button:hover { background:#ffffff1c; }
      .trail-tabs button:hover svg { transform:translateY(-.65cqw); }
      .trail-tabs button[aria-selected=true] { flex-basis:31cqw; background:#dcf78c; color:#183b30; }
      .trail-tabs button span { overflow:hidden; white-space:nowrap; text-overflow:ellipsis; max-width:0; opacity:0; transition:max-width .4s cubic-bezier(.22,.8,.24,1),opacity .2s,margin .4s; }
      .trail-tabs [aria-selected=true] span { opacity:1; margin-left:2cqw; max-width:20cqw; }
      @media(prefers-reduced-motion:reduce) { .trail-tabs * { animation:none!important; transition:none!important; } }
    `}</style>
    <div role="tabpanel" id={id} aria-labelledby={id+index}>
      <svg className="tt-topo" viewBox="0 0 200 200" aria-hidden="true" fill="none">
        {summits.map(({x,y,angle})=><g key={x} transform={`translate(${x} ${y}) rotate(${angle})`}>
          {Array.from({length:14},(_,i)=>
            <path key={i} transform={"scale("+(1.34-i*.087)+")"} vectorEffect="non-scaling-stroke"
              stroke={i%5===0 ? "#aec3a5" : "#c6d6bb"} strokeWidth=".85"
              d="M-30 -66 C18 -84 56 -61 58 -26 S97 4 83 31 S34 37 18 65 S-33 92 -53 51 S-92 16 -72 -13 S-60 -47 -30 -66Z"/>
          )}
        </g>)}
        <path d={trail.route} stroke="#f7ffed" strokeWidth="8" strokeLinejoin="round" strokeLinecap="round"/>
        <path key={index} className="tt-route" ref={path} d={trail.route} pathLength="1" strokeDasharray="1 1"
          stroke="#16805a" strokeWidth="4.6" strokeLinejoin="round" strokeLinecap="round"/>
        {origin && <circle cx={origin.x} cy={origin.y} r="6.5" fill="#ddf78c" stroke="#194333" strokeWidth="3.5"/>}
      </svg>
      <Navigation2 className="tt-bearing" fill="currentColor" aria-hidden="true"/>
      <div key={index} className="tt-stats">
        <div className="tt-name"><MountainSnow/>{trail.name}</div>
        <strong>{trail.distance}</strong><small>km</small>
        <div className="tt-time"><Clock3/>{trail.duration}</div>
      </div>
    </div>
    <div ref={tabs} role="tablist" aria-label={zh ? "运动记录" : "Activities"}>
      {records.map(({icon:Icon,label},i)=><button type="button" key={i} id={id+i} role="tab"
        aria-label={label} aria-selected={index===i} aria-controls={id} tabIndex={index===i ? 0 : -1}
        onClick={()=>change(i)} onKeyDown={e=>{
          if (!["Home","End","ArrowLeft","ArrowRight"].includes(e.key)) return;
          e.preventDefault();
          const next = e.key==="Home" ? 0 : e.key==="End" ? records.length-1 :
            (i+records.length+(e.key==="ArrowLeft" ? -1 : 1))%records.length;
          tabs.current?.querySelectorAll("button")[next]?.focus();
          change(next);
        }}><Icon/><span>{label}</span></button>)}
    </div>
  </section>;
}

export default TrailTabs;
