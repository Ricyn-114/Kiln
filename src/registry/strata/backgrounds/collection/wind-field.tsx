"use client";

import * as React from "react";

export interface WindFieldProps {
  ground?: string;
  ink?: string;
  density?: number;
  lang?: string;
}

// A stationary vector field. The pointer displaces the vortex. The canvas
// redraws only on a resize or while settling, so a gallery of them can idle.
export function WindField({ground="#1733bd",ink="#b1fafa",density=31}:WindFieldProps) {
  const canvas=React.useRef<HTMLCanvasElement>(null);
  React.useEffect(()=>{
    const el=canvas.current, ctx=el?.getContext("2d");
    if(!el || !ctx)return;
    const count=Math.min(80,Math.max(9,Math.round(density)));
    const calm=window.matchMedia("(prefers-reduced-motion: reduce)");
    let w=1,h=1,raf=0, x=.58,y=.46, tx=x,ty=y;
    const render=()=>{
      raf=0;
      const ease=calm.matches?1:.16;
      x+=(tx-x)*ease; y+=(ty-y)*ease;
      ctx.clearRect(0,0,w,h);
      const pitch=w/count;
      ctx.fillStyle=ink;
      for (let row=0;row<h/pitch+1;row++) {
        for(let col=0;col<count;col++) {
          const u=(col+.5)*pitch,v=(row+.45)*pitch;
          const dx=(u-x*w)/w, dy=(v-y*h)/w, radius=Math.hypot(dx,dy);
          const angle=Math.atan2(dy,dx)+Math.PI*.34+Math.sin(8*radius-5*dx)*.75;
          const strength=.5+.5*Math.cos(15*radius+Math.sin(4*dy));
          const along=pitch*(.54+.35*strength), cross=pitch*(.17+.13*strength);
          ctx.globalAlpha=(.33+.67*strength)*Math.min(1,radius*23);
          ctx.save(); ctx.translate(u,v); ctx.rotate(angle);
          ctx.beginPath();
          ctx.roundRect(-along*.5,-cross*.5,along,cross,cross*.5);
          ctx.fill();ctx.restore();
        }
      }
      if(Math.abs(tx-x)+Math.abs(ty-y)>.0004)raf=requestAnimationFrame(render);
    };
    const aim=(a:number,b:number)=>{tx=a;ty=b;if(!raf)raf=requestAnimationFrame(render);};
    const move=(e:PointerEvent)=>{
      const r=el.getBoundingClientRect();
      if (r.width&&r.height) aim((e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height);
    };
    const reset=()=>aim(.58,.46);
    const observer=new ResizeObserver(([entry])=>{
      const {width,height}=entry.contentRect;
      if(!width||!height)return;
      const dpr=Math.min(2,window.devicePixelRatio||1);
      el.width=w=Math.round(width*dpr); el.height=h=Math.round(height*dpr);
      if(!raf)raf=requestAnimationFrame(render);
    });
    observer.observe(el);
    el.addEventListener("pointermove",move); el.addEventListener("pointerleave",reset);
    return ()=>{observer.disconnect();cancelAnimationFrame(raf);el.removeEventListener("pointermove",move);el.removeEventListener("pointerleave",reset);};
  },[ink,density]);
  return <div aria-hidden="true" style={{position:"relative",width:"100%",height:"100%",aspectRatio:"1.5",background:ground}}>
    <canvas ref={canvas} style={{position:"absolute",inset:0,width:"100%",height:"100%"}}/>
  </div>;
}

export default WindField;
