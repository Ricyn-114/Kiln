"use client";

import * as React from "react";

export interface DuskPrintProps {
  lang?: string;
  grain?: number;
  sun?: string;
}

export function DuskPrint({ grain = 26, sun="#ffca73" }: DuskPrintProps) {
  const noiseId=React.useId().replace(/[^a-z0-9]/gi,"");
  const sky=React.useRef<HTMLDivElement>(null);
  return <section className="dusk-print" aria-hidden="true">
    <style>{`
      .dusk-print { container-type:inline-size; isolation:isolate; position:relative; width:100%; height:100%; aspect-ratio:1.5; overflow:hidden; font:500 1rem/1.2 "Inter Variable",sans-serif; }
      .dusk-print * { box-sizing:border-box; }
      .dusk-print { background:#d48262; }
      .dusk-print .dusk-sky { position:absolute; inset:0; background:radial-gradient(ellipse 58% 55% at var(--x,67%) var(--y,66%), var(--sun) 4%,#ff8a4c 39%,transparent 86%),linear-gradient(#343563,#8e7fa3 36%,#eb8670 64%); }
      .dusk-print .dusk-sky:after { position:absolute; inset:0; content:""; background:radial-gradient(ellipse 97% 51% at 2% 112%,#201e39 35%,#44243be8 81%,transparent 82%),radial-gradient(ellipse 115% 36% at 96% 110%,#2c2951 50%,#563953 88%,transparent 89%); }
      .dusk-print .dusk-sky i { position:absolute; left:var(--x,67%); top:var(--y,66%); width:13cqw; height:13cqw; background:#fff3bf; border-radius:100%; transform:translate(-50%,-50%); }
      .dusk-print svg { position:absolute; inset:0; mix-blend-mode:overlay; pointer-events:none; }
      @media (prefers-reduced-motion:reduce) { .dusk-print * { transition:none!important; animation:none!important; } }
    `}</style>
    <div ref={sky} className="dusk-sky" style={{"--sun":sun} as React.CSSProperties} onPointerMove={e=>{
      const box=e.currentTarget.getBoundingClientRect();
      sky.current?.style.setProperty("--x",(e.clientX-box.left)*100/box.width+"%");
      sky.current?.style.setProperty("--y",(e.clientY-box.top)*100/box.height+"%");
    }}><i/></div>
    <svg width="100%" height="100%" style={{opacity:grain/50}}>
      <filter id={noiseId}><feTurbulence type="fractalNoise" baseFrequency=".78" numOctaves="2" stitchTiles="stitch"/>
        <feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncA type="linear" slope="0" intercept="1"/></feComponentTransfer>
      </filter><rect width="100%" height="100%" filter={"url(#"+noiseId+")"}/>
    </svg>
  </section>;
}

export default DuskPrint;
