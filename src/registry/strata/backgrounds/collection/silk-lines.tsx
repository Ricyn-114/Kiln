"use client";

import * as React from "react";

export interface SilkLinesProps {
  lang?: string;
  lineCount?: number;
  stroke?: string;
}

export function SilkLines({ lineCount = 56, stroke="#ccf3d2" }: SilkLinesProps) {
  const [pos,move]=React.useState([.63,.36]);
  const count=Math.max(3,Math.min(Math.round(lineCount),140));
  return <section className="silk-lines" aria-hidden="true">
    <style>{`
      .silk-lines { container-type:inline-size; isolation:isolate; position:relative; width:100%; height:100%; aspect-ratio:1.5; overflow:hidden; font:500 1rem/1.2 "Inter Variable",sans-serif; }
      .silk-lines * { box-sizing:border-box; }
      .silk-lines { background:#0e2929; }
      .silk-lines svg { display:block; width:100%; height:100%; }
      @media (prefers-reduced-motion:reduce) { .silk-lines * { transition:none!important; animation:none!important; } }
    `}</style>
    <svg viewBox="0 0 900 600" preserveAspectRatio="none" fill="none" stroke={stroke}
      onPointerMove={e=>{
        const b=e.currentTarget.getBoundingClientRect();
        move([(e.clientX-b.left)/b.width,(e.clientY-b.top)/b.height]);
      }}>
      {Array.from({length: count},(_,i)=>{
        const t=i/(count-1), phase=t*5.6;
        const y=t*640-20, dx=pos[0]*560+170;
        const peak=pos[1]*540+30+Math.sin(phase)*78+t*98;
        const bend=Math.cos(phase)*155;
        return <path key={i} strokeWidth={1.5} opacity={.5+.42*Math.sin(t*3.14)}
          d={`M-10 ${y+bend} C ${dx*.55} ${y-bend*.8-180} ${dx-150} ${peak} ${dx} ${peak} S 760 ${y+bend+190} 920 ${y-bend}`}/>;
      })}
    </svg>
  </section>;
}

export default SilkLines;
