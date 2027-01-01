"use client";

import * as React from "react";

export interface PrintOrbitProps {
  paper?: string;
  ink?: string;
  pitch?: number;
  lang?: string;
}

// Orthographic projection. The dot radius encodes light, with back-facing
// samples removed by testing each normal against the view direction.
export function PrintOrbit({paper="#ff612e",ink="#251815",pitch=42}:PrintOrbitProps){
  const ref=React.useRef<HTMLCanvasElement>(null);
  React.useEffect(()=>{
    const el=ref.current,ctx=el?.getContext("2d");
    if(!el||!ctx)return;
    const reduce=matchMedia("(prefers-reduced-motion: reduce)");
    const rings=Math.min(78,Math.max(16,Math.floor(pitch)));
    let frame=0,w=1,h=1,ax=.86,az=-.57,bx=ax,bz=az;
    const draw=()=>{
      frame=0;
      const rate=reduce.matches?1:.13;
      ax+=(bx-ax)*rate;az+=(bz-az)*rate;
      ctx.clearRect(0,0,w,h);
      const sin=Math.sin(ax),cos=Math.cos(ax),rot=Math.cos(az),tilt=Math.sin(az);
      const unit=Math.min(w,h*1.5)*.325;
      ctx.fillStyle=ink;
      ctx.beginPath();
      for(let j=0;j<rings;j++){
        const a=2*Math.PI*j/rings;
        const r=1+.485*Math.cos(a);
        const dots=Math.round(2*r*rings);
        for(let k=0;k<dots;k++){
          const b=2*Math.PI*(k+.5*(j%2))/dots;
          const nx=Math.cos(a)*Math.cos(b),ny=Math.cos(a)*Math.sin(b),nz=Math.sin(a);
          const depth=ny*sin+nz*cos;
          if(depth<=0)continue;
          const u=r*Math.cos(b),v=r*Math.sin(b)*cos-.485*nz*sin;
          const x=w*.5+unit*(u*rot-v*tilt);
          const y=h*.5+unit*(u*tilt+v*rot);
          const light=nx*-.42+(ny*cos-nz*sin)*-.56+depth*.48;
          const radius=(.38+1.45*Math.pow(Math.max(.015,.85-light),.78))*unit/rings;
          ctx.moveTo(x+radius,y);
          ctx.arc(x,y,radius,0,Math.PI*2);
        }
      }
      ctx.fill();
      if(Math.abs(ax-bx)+Math.abs(az-bz)>.0008)frame=requestAnimationFrame(draw);
    };
    const aim=(x:number,y:number)=>{bx=x;bz=y;if(!frame)frame=requestAnimationFrame(draw);};
    const move=(e:PointerEvent)=>{
      const rect=el.getBoundingClientRect();
      if(rect.width&&rect.height)aim(.28+(e.clientY-rect.top)/rect.height*1.01,-1.41+1.78*(e.clientX-rect.left)/rect.width);
    };
    const reset=()=>aim(.86,-.57);
    const observer=new ResizeObserver(([entry])=>{
      const {width,height}=entry.contentRect;
      if(!width||!height)return;
      const dpr=Math.min(devicePixelRatio||1,2);
      el.width=w=Math.round(width*dpr); el.height=h=Math.round(height*dpr);
      if(!frame)frame=requestAnimationFrame(draw);
    });
    observer.observe(el);el.addEventListener("pointermove",move);el.addEventListener("pointerleave",reset);
    return ()=>{observer.disconnect();cancelAnimationFrame(frame);el.removeEventListener("pointermove",move);el.removeEventListener("pointerleave",reset);};
  },[ink,pitch]);
  return <div aria-hidden="true" style={{width:"100%",height:"100%",aspectRatio:1.5,position:"relative",background:paper}}>
    <canvas ref={ref} style={{position:"absolute",inset:0,width:"100%",height:"100%"}}/>
  </div>;
}

export default PrintOrbit;
