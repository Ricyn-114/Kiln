"use client";

import * as React from "react";
import { area, line, curveMonotoneX } from "d3-shape";
import { Mountain } from "lucide-react";

// Elevations in metres, sampled at a fixed distance along a route.
const trail = [
  416,433,477,457,521,585,601,561,596,618,681,735,718,780,804,856,817,812,747,
  752,716,699,780,810,871,937,892,964,1030,1022,1081,1118,1099,1040,1012,1037,
  1102,1070,1028,786,745,769,739,646,574,590,631,709,668,634,659,558,530,457,461,
];

export type ElevationProps = {
  profile?: number[];
  distance?: number;
  accent?: string;
  lang?: string;
  onSelect?: (metres: number, kilometres: number) => void;
};

export function Elevation({ profile=trail, distance=13.5, accent="#e95121", lang="zh", onSelect }: ElevationProps) {
  const zh=lang==="zh";
  const id=React.useId().replace(/[^A-Za-z0-9_-]/g,"");
  const [imperial,units]=React.useState(false);
  const [pin,select]=React.useState<number|null>(null);
  const [hover,inspect]=React.useState<number|null>(null);
  const graph=React.useMemo(()=>{
    const data=profile.filter(Number.isFinite);
    if (data.length < 2) return null;
    const [low,high]=data.reduce(([a,b],v)=>[Math.min(v,a),Math.max(v,b)],[Infinity,-Infinity]);
    const peak=data.indexOf(high);
    const x=(_:number,i:number)=>360*i/(data.length-1);
    const y=(d:number)=>106-(d-low)/Math.max(1,high-low)*91;
    const outline=line<number>().x(x).y(y).curve(curveMonotoneX)(data) ?? "";
    const fill=area<number>().x(x).y0(122).y1(y).curve(curveMonotoneX)(data) ?? "";
    return { data, peak, x, y, outline, fill };
  },[profile]);
  if (!graph) return <div role="status">{zh?"请提供至少两个高度值":"Provide at least two elevations"}</div>;
  const { data, peak, x, y, outline, fill }=graph;
  const end=data.length-1;
  const fixed=Math.min(pin ?? peak,end);
  const index=Math.min(hover ?? fixed,end);
  const px=x(0,index), py=y(data[index]);
  const km=(i:number)=>i*distance/end;
  const dist=(i:number)=>(km(i)*(imperial ? .621371 : 1)).toFixed(2)+(imperial?" mi":" km");
  const height=(i:number)=>Math.round(data[i]*(imperial?3.28084:1)).toLocaleString("en-US");
  const size=imperial?"ft":"m";
  const commit=(i:number)=>{select(i);inspect(null);onSelect?.(data[i],km(i));};
  return <section className="el-profile" style={{"--el-ink":accent} as React.CSSProperties}>
    <style>{`
      .el-profile { position:relative; width:100%; height:100%; aspect-ratio:1.5; container-type:inline-size; background:#f7f6ef; color:#20201c; overflow:hidden; font:520 16px/1.2 "Inter Variable",Arial,sans-serif; font-variant-numeric:tabular-nums; user-select:none; }
      .el-profile header,.el-profile footer,.el-profile .el-stat { display:flex; position:absolute; left:6%; right:6%; justify-content:space-between; align-items:center; }
      .el-profile header { top:7%; font-size:4.1cqw; letter-spacing:-.03em; }
      .el-profile header span { display:flex; align-items:center; gap:1.6cqw; }
      .el-profile header svg { height:5cqw; width:5cqw; }
      .el-profile header button { font:600 3.3cqw/1 "Inter Variable",sans-serif; color:#716f69; background:none; border:none; cursor:pointer; padding:1cqw 0 1cqw 2cqw; }
      .el-profile header b { color:#181814; font-weight:630; }
      .el-profile .el-stat { top:18.8%; align-items:baseline; }
      .el-profile strong { font:600 10cqw/1.07 "Inter Tight Variable",sans-serif; font-variant-numeric:tabular-nums; letter-spacing:-.054em; }
      .el-profile strong small { font:550 5cqw/1 "Inter Variable",sans-serif; letter-spacing:-.03em; margin-left:.13em; }
      .el-profile output { font-size:4.15cqw; letter-spacing:-.03em; color:#675e54; }
      .el-profile .el-plot { position:absolute; inset:34.5% 6% auto; color:var(--el-ink); }
      .el-profile .el-plot svg { width:100%; height:auto; overflow:visible; display:block; }
      .el-profile .el-plot input { display:block; margin:0; position:absolute; inset:0; width:100%; height:100%; opacity:0; cursor:crosshair; touch-action:pan-y; }
      .el-profile .el-plot:has(:focus-visible),.el-profile button:focus-visible { outline:2px solid var(--el-ink); outline-offset:2px; border-radius:2px; }
      .el-profile footer { bottom:6%; color:#625e57; font-size:3.48cqw; letter-spacing:-.02em; }
    `}</style>
    <header><span><Mountain strokeWidth={1.9}/>Elevation</span>
      <button type="button" aria-pressed={imperial} aria-label={zh?"使用英制单位":"Use imperial units"} onClick={()=>units(!imperial)}>
        {!imperial?<><b>km</b> / mi</>:<>km / <b>mi</b></>}
      </button>
    </header>
    <div className="el-stat"><strong>{height(index)}<small>{size}</small></strong><output>{dist(index)}</output></div>
    <div className="el-plot">
      <svg viewBox="0 0 360 122" aria-hidden="true">
        <defs>
          <clipPath id={"reached"+id}><rect width={px} height="124" y="-1"/></clipPath>
          <pattern id={"shading"+id} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(32)">
            <path d="M0 0 V6" stroke="currentColor" opacity=".45" strokeWidth="2.5"/>
          </pattern>
        </defs>
        <path d="M0 20H360M0 54H360M0 88H360" stroke="#cbc8be" strokeDasharray="2 4" fill="none"/>
        <path d={fill} fill="#e4e1d7"/>
        <path d={outline} stroke="#9a968c" strokeWidth="2" fill="none"/>
        <g clipPath={"url(#reached"+id+")"}>
          <path d={fill} fill="#fff8ed"/>
          <path d={fill} fill={"url(#shading"+id+")"}/>
          <path d={outline} stroke="currentColor" strokeWidth="2.6" fill="none"/>
        </g>
        <path d={"M"+px+" "+py+"V122"} fill="none" stroke="#282720" strokeWidth="1.6"/>
        <circle cx={px} cy={py} r="5.7" stroke="#faf9f2" strokeWidth="3" fill="#262621"/>
      </svg>
      <input type="range" min={0} max={end} step="1" value={fixed} aria-label={zh?"沿途海拔":"Elevation along the trail"}
        aria-valuetext={dist(fixed)+" · "+height(fixed)+" "+size}
        onPointerMove={e=>{
          if (e.pointerType!=="mouse" || e.buttons) return;
          const rect=e.currentTarget.getBoundingClientRect();
          inspect(Math.round(Math.min(1,Math.max(0,(e.clientX-rect.left)/rect.width))*end));
        }}
        onPointerLeave={()=>inspect(null)} onPointerDown={()=>inspect(null)}
        onChange={e=>commit(e.currentTarget.valueAsNumber)}/>
    </div>
    <footer><span>0</span><span>{dist(end)}</span></footer>
  </section>;
}

export default Elevation;
