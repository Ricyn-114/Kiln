"use client";

import * as React from "react";
import { Group, Panel, Separator } from "react-resizable-panels";
import { Columns2, Rows2, RotateCcw, GripVertical } from "lucide-react";

interface SplitViewProps {
  start?: number;
  left?: React.ReactNode;
  right?: React.ReactNode;
  lang?: string;
  onResize?: (percent:number)=>void;
}

export function SplitView({start=38, left, right, lang="zh", onResize}:SplitViewProps) {
  const [vertical,rotate]=React.useState(false);
  const [reset,refresh]=React.useReducer(n=>n+1,0);
  const [percent,resize]=React.useState(start);
  const min=24;
  const size=Math.max(min,Math.min(100-min,start));
  const zh=lang==="zh";
  return <section className="sv-split" data-vertical={vertical}>
    <style>{`
      .sv-split { container-type:inline-size; width:100%; height:100%; aspect-ratio:1.5; color:#1b2123; background:#e4e6e6; font:500 15px/1.2 "Inter Variable",sans-serif; }
      .sv-split .sv-wrap { display:flex; flex-direction:column; height:100%; padding:4cqw 4cqw 3cqw; gap:2.6cqw; box-sizing:border-box; }
      .sv-split .sv-editor { flex:1; overflow:hidden; min-height:0; border-radius:2.2cqw; }
      .sv-split .sv-side { background:#282b2e; position:relative; height:100%; overflow:hidden; }
      .sv-split .sv-side b { color:#e5eeed; font:500 8cqw/1 "Inter Tight Variable",sans-serif; letter-spacing:-.05em; position:absolute; top:3.5cqw; left:3.5cqw; }
      .sv-split .sv-main { background:repeating-linear-gradient(125deg,#ed6136 0 2.35cqw,#feb389 2.4cqw 2.86cqw); }
      .sv-split .sv-main b { color:#211f1e; background:#ffbb99; padding:.4cqw 1.2cqw; left:auto; right:3.5cqw; }
      .sv-split .sv-grip { position:relative; display:grid; place-items:center; background:#fff; outline:none; }
      .sv-split[data-vertical=false] .sv-grip { width:1.15cqw; }
      .sv-split[data-vertical=true] .sv-grip { height:1.15cqw; }
      .sv-split .sv-grip span { position:absolute; display:grid; place-items:center; background:white; width:6cqw; height:10cqw; border-radius:1.8cqw; box-shadow:0 .4cqw 1.4cqw #0002; z-index:1; transition:scale .2s; }
      .sv-split .sv-grip:is(:hover,:focus-visible) span { scale:1.16; }
      .sv-split[data-vertical=true] .sv-grip span { transform:rotate(90deg); }
      .sv-split svg { width:4.4cqw; height:4.4cqw; stroke-width:1.7; }
      .sv-split footer { display:flex; gap:1cqw; font-size:3.7cqw; letter-spacing:-.035em; align-items:center; }
      .sv-split footer strong { font-weight:570; margin-right:auto; }
      .sv-split button { color:inherit; background:none; border:none; padding:1.2cqw; display:grid; place-items:center; cursor:pointer; border-radius:1.5cqw; }
      .sv-split button:hover { background:#0001; }
      .sv-split button[aria-pressed=true] { background:white; }
      @media(prefers-reduced-motion:reduce){.sv-split .sv-grip span{transition:none}}
    `}</style>
    <div className="sv-wrap">
      <div className="sv-editor">
        <Group key={[reset,vertical,size].join("-")} orientation={vertical?"vertical":"horizontal"}>
          <Panel minSize={min+"%"} defaultSize={size+"%"} onResize={s=>{
            const p=Math.round(s.asPercentage);resize(p);onResize?.(p);
          }}>{left??<div className="sv-side"><b>{percent}%</b></div>}</Panel>
          <Separator className="sv-grip" aria-label={zh?"拖动分隔条":"Resize panels"}><span><GripVertical/></span></Separator>
          <Panel minSize={min+"%"} defaultSize={100-size+"%"}>{right??<div className="sv-side sv-main"><b>{100-percent}%</b></div>}</Panel>
        </Group>
      </div>
      <footer><strong>Split view</strong>
        <button type="button" aria-label={zh?"左右并排":"Columns"} aria-pressed={!vertical} onClick={()=>rotate(false)}><Columns2/></button>
        <button type="button" aria-label={zh?"上下排列":"Rows"} aria-pressed={vertical} onClick={()=>rotate(true)}><Rows2/></button>
        <button type="button" aria-label={zh?"还原比例":"Reset split"} onClick={refresh}><RotateCcw/></button>
      </footer>
    </div>
  </section>;
}
export default SplitView;
