"use client";

import * as React from "react";
import { FolderClosed, Images, Layers3, type LucideIcon } from "lucide-react";

export interface MenuSection {
  label: string;
  icon: LucideIcon;
  color: string;
  covers: string[];
}

export interface ProjectMenuProps {
  sections?: MenuSection[];
  activeIndex?: number;
  onNavigate?: (index: number) => void;
  showPreview?: boolean;
  lang?: string;
}

const folders: MenuSection[] = [
  { label: "Projects", icon: FolderClosed, color:"#1787fb", covers:[] },
  { label: "Assets", icon: Images, color:"#fc6d3c", covers:[] },
  { label: "Archive", icon: Layers3, color:"#46aa79", covers:[] },
];

export function ProjectMenu({ sections, activeIndex, lang = "zh", onNavigate, showPreview = true }: ProjectMenuProps) {
  const zh = lang === "zh";
  const items = sections ?? folders;
  const [internal, setInternal] = React.useState(0);
  const index = activeIndex ?? internal;
  const section = items[index] ?? items[0];
  const nav = React.useRef<HTMLElement>(null);
  if (!section) return null;
  const select = (i: number) => {
    setInternal(i);
    onNavigate?.(i);
  };
  return <div className="st-projects" data-folder={showPreview}>
    <style>{`
      .st-projects { display:flex; flex-direction:column; justify-content:center; align-items:center; width:100%; container-type:inline-size; font-family:"Inter Variable","Kiln SC",system-ui,sans-serif; }
      .st-projects[data-folder=true] { background:linear-gradient(145deg,#edf3ff,#c2d8fc); height:100%; aspect-ratio:1.5; gap:10%; overflow:hidden; }
      .st-folder { position:relative; width:30%; margin-top:6%; aspect-ratio:1.31; border-radius:2cqw; background:color-mix(in srgb,var(--tab-ink),#151e29 16%); box-shadow:0 2cqw 2cqw -1cqw #00245b45; isolation:isolate; transition:background .38s; }
      .st-folder:before { content:""; position:absolute; inset:-12% auto 0 0; width:47%; background:inherit; clip-path:polygon(0 0,78% 0,100% 14%,100% 90%,0 90%); border-radius:1.8cqw; }
      .st-folder:after { content:""; position:absolute; inset:17% 0 0; background:linear-gradient(#ffffff4d,#ffffff08),var(--tab-ink); border-radius:1.8cqw; box-shadow:inset 0 .38cqw .2cqw #ffffff60,inset 0 0 0 .2cqw #ffffff25,inset 0 -.35cqw .4cqw #041b4212; transform-origin:bottom; transform:perspective(120px) rotateX(-5deg); transition:transform .32s,background .32s; }
      .st-folder > span { position:absolute; inset:-9% 17% 28%; transform:rotate(var(--tilt)) translateY(-7%); transform-origin:bottom center; filter:drop-shadow(0 1cqw 1.5cqw #23446535); animation:st-unfold .4s cubic-bezier(.2,.9,.45,1.25); }
      .st-folder > span:nth-child(2) { top:-22%; }
      .st-folder :is(img,i) { width:100%; height:100%; display:block; object-fit:cover; border:.85cqw solid white; border-radius:1cqw; box-sizing:border-box; transition:transform .35s cubic-bezier(.22,.76,.35,1.14); }
      .st-folder i { background:repeating-linear-gradient(0deg,#f3f9ff 0 1.6cqw,#bfdbfe 1.6cqw 1.85cqw); }
      .st-folder > span:nth-child(2) i { background:radial-gradient(circle at 44% 30%,#ff6146 0 22%,transparent 23%),#ffde63; }
      .st-folder > span:nth-child(3) i { background:repeating-linear-gradient(55deg,#333c6a 0 1.1cqw,#91a9fa 1.1cqw 2.2cqw); }
      .st-folder:hover :is(img,i) { transform:translateY(-30%) rotate(calc(var(--tilt) * .23)); }
      .st-folder:hover:after { transform:perspective(130px) rotateX(-14deg); }
      @keyframes st-unfold { from { transform:translateY(48%) scale(.9); } }
      .st-project-nav { display:flex; align-items:center; justify-content:center; padding:.34em; font-size:clamp(13px,3.7cqw,19px); background:white; border-radius:1.05em; gap:.36em; box-shadow:0 1px 3px #00184618,0 .52em 1.1em -.3em #134c8e2e; }
      .st-project-nav button { display:flex; overflow:hidden; align-items:center; margin:0; padding:.7em .86em; border:none; font-size:inherit; font-family:inherit; font-weight:550; line-height:1.35; color:#656d79; background:transparent; cursor:pointer; border-radius:.78em; transition:background .28s,color .28s; }
      .st-project-nav button:hover { background:#eff2f5; }
      .st-project-nav button[aria-current] { color:white; background:#1b1d21; }
      .st-project-nav svg { width:1.34em; height:1.34em; stroke-width:1.8; flex:none; }
      .st-project-nav span { display:grid; grid-template-columns:0fr; opacity:0; transition:grid-template-columns .32s cubic-bezier(.2,.8,.2,1),opacity .2s,margin .28s; white-space:nowrap; }
      .st-project-nav button[aria-current] span { grid-template-columns:1fr; opacity:1; margin-left:.6em; }
      .st-project-nav b { overflow:hidden; font-weight:inherit; }
      @media(prefers-reduced-motion:reduce) { .st-folder > span { animation:none; } .st-project-nav span { transition:none; } }
    `}</style>
    {showPreview && <div className="st-folder" aria-hidden="true" style={{"--tab-ink":section.color} as React.CSSProperties}>
      {(section.covers.length ? section.covers.slice(0,3) : ["","",""]).map((image,i) => <span key={index+"-"+i} style={{ "--tilt": [-23,3,23][i] + "deg" } as React.CSSProperties}>
        {image ? <img alt="" draggable={false} src={image} /> : <i/>}
      </span>)}
    </div>}
    <nav className="st-project-nav" ref={nav} aria-label={zh ? "资料导航" : "Library navigation"}>
      {items.map(({label, icon: Icon},i) => (
        <button type="button" key={label} aria-label={label} title={label} aria-current={section === items[i] ? "page" : undefined}
          onClick={() => select(i)} onKeyDown={e => {
            if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(e.key)) return;
            e.preventDefault();
            const next = e.key === "Home" ? 0 : e.key === "End" ? items.length - 1 : (i + items.length + (e.key === "ArrowRight" ? 1 : -1)) % items.length;
            nav.current?.querySelectorAll("button")[next]?.focus({ preventScroll: true });
            select(next);
          }}><Icon /><span><b>{label}</b></span></button>
      ))}
    </nav>
  </div>;
}
export default ProjectMenu;
