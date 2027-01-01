"use client";

import * as React from "react";
import { ArrowUpRight, ChevronDown, List, RefreshCw } from "lucide-react";

export interface FoundryFace {
  name: string;
  family: string;
  designer: string;
}
export interface FoundrySection {
  title: string;
  faces: FoundryFace[];
}
export interface FoundryMenuProps {
  lang?: string;
  accent?: string;
  sections?: FoundrySection[];
  onSelect?: (face: FoundryFace) => void;
}

// Attribution follows the font families' METADATA.pb in https://github.com/google/fonts/tree/main/ofl
const geistDesigners = "Andrés Briganti, Mateo Zaragoza, Guillermo Rauch, Evil Rabbit, José Rago, Facundo Santana";
const library: FoundrySection[] = [
  { title:"Serif", faces:[
    { name:"Fraunces", family:"Fraunces Variable", designer:"Undercase Type, Phaedra Charles, Flavia Zimbardi" },
    { name:"Instrument", family:"Instrument Serif", designer:"Rodrigo Fuenzalida, Jordan Egstad" },
    { name:"Newsreader", family:"Newsreader Variable", designer:"Production Type" },
    { name:"Cormorant", family:"Cormorant Garamond Variable", designer:"Christian Thalmann" },
  ] },
  { title:"Sans", faces:[
    { name:"Geist", family:"Geist Variable", designer:geistDesigners },
    { name:"Space Grotesk", family:"Space Grotesk Variable", designer:"Florian Karsten" },
    { name:"Inter Tight", family:"Inter Tight Variable", designer:"Rasmus Andersson" },
    { name:"DM Sans", family:"DM Sans Variable", designer:"Colophon Foundry" },
  ] },
  { title:"Mono", faces:[
    { name:"JetBrains", family:"JetBrains Mono Variable", designer:"JetBrains, Philipp Nurullin, Konstantin Bulenkov" },
    { name:"Geist Mono", family:"Geist Mono Variable", designer:geistDesigners },
    { name:"IBM Plex", family:"IBM Plex Mono", designer:"Mike Abbink, Bold Monday" },
  ] },
];

const samples = ["Ag","R&","52","Qy"];

function inkFor(accent:string) {
  if (!/^#[a-f0-9]{6}$/i.test(accent)) return "#191913";
  const [r,g,b] = [1,3,5].map(i=>{
    const c = parseInt(accent.slice(i,i+2),16)/255;
    return c<=.04045 ? c/12.92 : ((c+.055)/1.055)**2.4;
  });
  return .2126*r+.7152*g+.0722*b<.18 ? "#fff" : "#070705";
}

export function FoundryMenu({ accent="#ff663c", lang, sections=library, onSelect }: FoundryMenuProps) {
  const zh = lang==="zh";
  const [category, setCategory] = React.useState(0);
  const [item, setItem] = React.useState(0);
  const [expanded, expand] = React.useState(true);
  const [sample, setSample] = React.useState(0);
  const top = React.useRef<HTMLElement>(null);
  const panel = React.useRef<HTMLDivElement>(null);
  const panelId = React.useId();
  const groups = sections.filter(section=>section.faces.length);
  const group = groups[category] ?? groups[0];
  if (!group) return null;
  const face = group.faces[item] ?? group.faces[0];
  const show = (index:number) => {
    expand(true);
    if (index!==category) { setCategory(index); setItem(0); }
  };
  const close = () => {
    expand(false);
    top.current?.querySelectorAll("button")[category]?.focus({ preventScroll:true });
  };
  const focusRow = (i:number) => {
    requestAnimationFrame(()=>panel.current?.querySelectorAll("button")[i]?.focus({preventScroll:true}));
  };
  const changeGroup = (i:number, delta:number) => {
    const next = (i+groups.length+delta)%groups.length;
    top.current?.querySelectorAll("button")[next]?.focus({preventScroll:true});
    show(next);
  };
  return <section className="fm-foundry" style={{"--fm-accent":accent} as React.CSSProperties}
    onKeyDown={e=>{
      if (e.key==="Escape" && expanded) { e.stopPropagation(); close(); }
    }}>
    <style>{`
      .fm-foundry { container-type:inline-size; width:100%; height:100%; aspect-ratio:1.495; overflow:hidden; background:#f6f5f0; color:#191913; font:500 1rem/1 "Geist Variable",Arial,sans-serif; }
      .fm-foundry * { box-sizing:border-box; }
      .fm-foundry button { display:flex; align-items:center; color:inherit; font:inherit; text-align:left; border:0; background:none; padding:0; cursor:pointer; }
      .fm-foundry button:focus-visible { outline:2px solid currentColor; outline-offset:-2px; }
      .fm-foundry svg { width:3.8cqw; height:3.8cqw; flex:none; stroke-width:1.8; transition:transform .24s; }
      .fm-foundry header { display:flex; align-items:center; justify-content:space-between; padding:0 4.5cqw; height:15cqw; border-bottom:1px solid #191913; }
      .fm-foundry header strong { display:flex; align-items:center; font:790 6.8cqw/1 "Inter Tight Variable",sans-serif; letter-spacing:-.065em; }
      .fm-foundry header strong svg { width:6.2cqw; height:6.2cqw; margin-right:1.2cqw; }
      .fm-foundry nav { display:flex; font-size:3.6cqw; letter-spacing:-.04em; gap:3cqw; height:100%; overflow:auto; scrollbar-width:none; }
      .fm-foundry nav button { position:relative; gap:.55cqw; }
      .fm-foundry nav button[aria-expanded=true] svg { transform:rotate(180deg); }
      .fm-foundry nav button[aria-expanded=true]:after { content:""; position:absolute; bottom:0; inset-inline:0; height:1cqw; background:currentColor; }
      .fm-foundry nav button:hover { text-decoration:underline; text-underline-offset:.8cqw; }
      .fm-foundry .fm-display { height:calc(100% - 15cqw); display:flex; }
      .fm-foundry .fm-list { flex:none; width:51cqw; padding:2.8cqw 3.5cqw; overflow-y:auto; scrollbar-width:thin; }
      .fm-foundry .fm-list button { width:100%; height:11.4cqw; font-size:5.25cqw; font-weight:485; letter-spacing:-.055em; justify-content:space-between; border-bottom:1px solid #201d152e; white-space:nowrap; gap:.7cqw; padding-inline:.7cqw; }
      .fm-foundry .fm-list button:last-child { border:0; }
      .fm-foundry .fm-list span { overflow:hidden; text-overflow:ellipsis; }
      .fm-foundry .fm-list svg { width:5cqw; height:5cqw; opacity:0; transform:translate(-1cqw,1cqw); }
      .fm-foundry .fm-list [data-current=true] svg { opacity:1; transform:none; }
      .fm-foundry .fm-list [data-current=true] { font-weight:690; }
      .fm-foundry .fm-preview { display:flex; min-width:0; flex:1; flex-direction:column; padding:3.25cqw; background:var(--fm-accent); color:#191913; justify-content:space-between; transition:background .18s; }
      .fm-foundry .fm-toolbar { display:flex; align-items:center; justify-content:space-between; font-size:3.2cqw; letter-spacing:-.03em; }
      .fm-foundry .fm-toolbar button { gap:1cqw; padding:.6cqw; }
      .fm-foundry .fm-toolbar button:hover svg { transform:rotate(50deg); }
      .fm-foundry .fm-toolbar button:first-child:hover svg { transform:translateX(-.5cqw); }
      .fm-foundry .fm-specimen { width:100%; justify-content:center; font-size:26cqw; height:31cqw; font-weight:400; line-height:1; letter-spacing:-.08em; padding:0 1.8cqw 3cqw 0; }
      .fm-foundry .fm-specimen span { animation:fm-lift .28s ease-out; }
      .fm-foundry .fm-enter { animation:fm-lift .25s ease-out; }
      .fm-foundry .fm-by { font-size:3.2cqw; line-height:1.2; letter-spacing:-.03em; }
      .fm-foundry .fm-by b { font-weight:700; }
      @keyframes fm-lift { from { opacity:0; transform:translateY(2.8cqw); } }
      @media(prefers-reduced-motion:reduce) { .fm-foundry * { transition:none!important; animation:none!important; } }
    `}</style>
    <header>
      <strong><svg aria-hidden="true" viewBox="0 0 32 32" fill="currentColor">
        <path d="M1 1H31L26 9H1ZM1 12H24L19 20H1ZM1 23H17L12 31H1Z"/>
      </svg>Form</strong>
      <nav ref={top} aria-label={zh ? "字体类别" : "Type categories"}>
        {groups.map((g,i)=><button type="button" key={g.title} aria-expanded={expanded && g===group}
          aria-controls={panelId} onPointerEnter={e=>{ if (expanded && e.pointerType==="mouse") show(i); }}
          onClick={()=>{ show(i); focusRow(i===category ? item : 0); }}
          onKeyDown={e=>{
            if (e.key==="ArrowLeft" || e.key==="ArrowRight") {
              e.preventDefault(); changeGroup(i,e.key==="ArrowLeft" ? -1 : 1);
            } else if (e.key==="ArrowDown" || e.key==="ArrowUp") {
              e.preventDefault(); show(i); focusRow(e.key==="ArrowUp" ? g.faces.length-1 : 0);
            }
          }}>{g.title}<ChevronDown/></button>)}
      </nav>
    </header>
    <div className="fm-display">
      <div id={panelId} hidden={!expanded} className="fm-list" ref={panel}>
        {expanded && group.faces.map((entry,i)=><button key={entry.family} className="fm-enter" type="button"
          data-current={face===entry} onFocus={()=>setItem(i)} onPointerEnter={()=>setItem(i)}
          onClick={()=>{ setItem(i); close(); onSelect?.(entry); }}
          onKeyDown={e=>{
            if (e.key==="ArrowLeft" || e.key==="ArrowRight") {
              e.preventDefault(); changeGroup(category,e.key==="ArrowLeft" ? -1 : 1); focusRow(0);
            } else if (["Home","End","ArrowUp","ArrowDown"].includes(e.key)) {
              e.preventDefault();
              const n = group.faces.length;
              focusRow(e.key==="Home" ? 0 : e.key==="End" ? n-1 : (i+n+(e.key==="ArrowUp" ? -1 : 1))%n);
            }
          }}><span>{entry.name}</span><ArrowUpRight/></button>)}
      </div>
      <div className="fm-preview" style={{color:inkFor(accent)}}>
        <div className="fm-toolbar">
          {expanded ? <span>{face.name}</span> : <button type="button" onClick={()=>{ expand(true); focusRow(item); }}><List/>{zh ? "字体目录" : "Typefaces"}</button>}
          <button type="button" aria-label={zh ? "切换字样" : "Change specimen"} onClick={()=>setSample((sample+1)%samples.length)}><RefreshCw/></button>
        </div>
        <button type="button" className="fm-specimen" style={{fontFamily:face.family}}
          aria-label={zh ? "换一组字样" : "Next glyph pair"} onClick={()=>setSample((sample+1)%samples.length)}>
          <span key={face.family+sample}>{samples[sample]}</span>
        </button>
        <div className="fm-by" title={face.designer}>
          {!expanded && <b>{face.name} · </b>}{expanded ? face.designer.split(",")[0] : face.designer}
        </div>
      </div>
    </div>
  </section>;
}

export default FoundryMenu;
