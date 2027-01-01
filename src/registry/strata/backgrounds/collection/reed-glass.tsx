"use client";

import * as React from "react";

export interface ReedGlassProps {
  lang?: string;
  ribs?: number;
  src?: string;
}

export function ReedGlass({ ribs = 32, src }: ReedGlassProps) {
  const [split,set]=React.useState(36);
  const count=Math.max(3,Math.min(128,Math.round(ribs)));
  return <section className="reed-glass" aria-hidden="true">
    <style>{`
      .reed-glass { container-type:inline-size; isolation:isolate; position:relative; width:100%; height:100%; aspect-ratio:1.5; overflow:hidden; font:500 1rem/1.2 "Inter Variable",sans-serif; }
      .reed-glass * { box-sizing:border-box; }
      .reed-glass { background:#b6c2b8; }
      .reed-glass b { background:radial-gradient(circle at 25% 70%,#fb420b 0 26%,#fc490c00 26.4%), radial-gradient(ellipse 26% 49% at 63% 33%,#2559ea 0 90%,transparent 91%),#f4dfad; }
      .reed-glass :is(img,b) { width:100%; height:100%; object-fit:cover; position:absolute; inset:0; }
      .reed-glass .reeds { position:absolute; inset:0; display:flex; }
      .reed-glass .reeds i { overflow:hidden; position:relative; flex:1; margin-left:-.25px; }
      .reed-glass .reeds i:after { content:""; position:absolute; inset:0; background:linear-gradient(90deg,#16261f55,transparent 24%,#ecfffb29 60%,#ffffff66 78%,#15201d30); }
      .reed-glass i :is(img,b) { max-width:none; width:100cqw; transform:scale(.52,1.06); filter:saturate(1.25); }
      @media (prefers-reduced-motion:reduce) { .reed-glass * { transition:none!important; animation:none!important; } }
    `}</style>
    <div style={{position:"absolute",inset:0}} onPointerMove={e=>{
      const box=e.currentTarget.getBoundingClientRect();
      set((e.clientX-box.left)*100/box.width);
    }}>
      {src?<img src={src} alt=""/>:<b/>}
      <div className="reeds" style={{clipPath:"inset(0 0 0 "+split+"%)"}}>
        {Array.from({length:count},(_,i)=><i key={i}>
          {React.createElement(src?"img":"b",{
            ...(src ? {src,alt:"",draggable:false} : {}),
            style:{left:-100*i/count+"cqw",transformOrigin:100*(i+.5)/count+"% center"}
          })}
        </i>)}
      </div>
    </div>
  </section>;
}

export default ReedGlass;
