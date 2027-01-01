"use client";

import * as React from "react";
import { Slider } from "radix-ui";
import { RotateCcw } from "lucide-react";

// Each value counts listings in one consecutive price interval.
const rates=[1,2,4,7,13,14,9,14,18,21,17,23,26,18,13,16,19,15,13,7,5,6,9,8,4,3,1,2];

export interface PriceRangeProps {
  bins?: number[];
  step?: number;
  currency?: string;
  accent?: string;
  lang?: string;
  onChange?: (min:number,maxExclusive:number,count:number)=>void;
}

export function PriceRange({bins=rates,step=10,currency="$",accent="#f9aacd",onChange,lang="zh"}:PriceRangeProps){
  const zh=lang==="zh";
  const bars=bins.length ? bins.map(n=>Number.isFinite(n)?Math.max(0,Math.floor(n)):0) : [0];
  const n=bars.length;
  const peak=Math.max(...bars,1);
  const unit=Math.max(1,Math.round(step));
  const [range,select]=React.useState([Math.floor(n*.16),Math.ceil(n*.74)]);
  const lo=Math.min(range[0],n-1),hi=Math.min(range[1],n);
  const total=(a:number,b:number)=>bars.slice(a,b).reduce((sum,c)=>sum+c,0);
  const count=total(lo,hi);
  const price=(i:number)=>currency+(unit*i).toLocaleString("en-US");
  const changed=([a,b]:number[])=>{select([a,b]);onChange?.(a*unit,b*unit,total(a,b));};
  return <section className="pr-root" style={{"--pr-accent":accent} as React.CSSProperties}>
    <style>{`
      .pr-root { width:100%; height:100%; aspect-ratio:1.5; display:grid; place-items:center; container-type:inline-size; background:#351f36; color:#fff2fa; font:500 16px/1.2 "Inter Variable",Arial,sans-serif; font-variant-numeric:tabular-nums; }
      .pr-root * { box-sizing:border-box; }
      .pr-root .pr-body { width:85%; }
      .pr-root header { display:flex; align-items:center; gap:2cqw; font-size:4cqw; font-weight:570; letter-spacing:-.02em; }
      .pr-root header span { margin-left:auto; font-weight:450; color:#dec5dd; font-size:3.6cqw; }
      .pr-root header button { border:none; border-radius:50%; background:none; color:inherit; display:grid; place-items:center; height:7cqw; width:7cqw; padding:0; margin-right:-1cqw; cursor:pointer; }
      .pr-root header button:hover { background:#ffffff26; }
      .pr-root header svg { width:4.1cqw; height:4.1cqw; }
      .pr-root output { display:block; font:590 8.1cqw/1.1 "Inter Tight Variable","Inter Variable",sans-serif; margin:1cqw 0 4cqw; letter-spacing:-.03em; font-variant-numeric:tabular-nums; white-space:nowrap; }
      .pr-root .pr-bars { height:23cqw; display:flex; gap:.57cqw; align-items:flex-end; }
      .pr-root .pr-bars i { flex:1; background:#654765; border-radius:.7cqw .7cqw 0 0; transition:background .12s,height .26s ease-out; }
      .pr-root .pr-bars i[data-on=true] { background:var(--pr-accent); }
      .pr-root .pr-slider { display:flex; position:relative; align-items:center; height:9.25cqw; touch-action:none; user-select:none; margin:-2.7cqw -3.6cqw 0; cursor:ew-resize; }
      .pr-root .pr-track { height:1.1cqw; flex:1; margin:0 3.6cqw; border-radius:2cqw; position:relative; background:#654765; }
      .pr-root .pr-span { position:absolute; height:100%; background:var(--pr-accent); }
      .pr-root .pr-thumb { display:grid; place-items:center; width:7.2cqw; height:7.2cqw; border-radius:50%; background:#fff5fa; box-shadow:0 .4cqw 1.2cqw #1c101f33; cursor:grab; transition:transform .2s; }
      .pr-root .pr-thumb:active { transform:scale(1.14);cursor:grabbing; }
      .pr-root .pr-thumb:before { content:""; height:2.7cqw; width:1.35cqw; border-inline:1px solid #542449; }
      .pr-root :is(button,.pr-thumb):focus-visible { outline:.6cqw solid white; outline-offset:2px; }
      @media(prefers-reduced-motion:reduce){.pr-root .pr-bars i,.pr-root .pr-thumb{transition:none}}
    `}</style>
    <div className="pr-body">
      <header>Nightly rate<span aria-live="polite">{count} {count===1?"stay":"stays"}</span>
        <button type="button" aria-label={zh?"不限价格":"All prices"} onClick={()=>changed([0,n])}><RotateCcw/></button>
      </header>
      <output>{price(lo)} – {price(hi)}</output>
      <div className="pr-bars" aria-hidden="true">{bars.map((value,i)=>
        <i key={i} data-on={lo<=i&&i<hi} style={{height:100*value/peak+"%"}}/>)}</div>
      <Slider.Root className="pr-slider" min={0} max={n} step={1} minStepsBetweenThumbs={1} value={[lo,hi]} onValueChange={changed}>
        <Slider.Track className="pr-track"><Slider.Range className="pr-span"/></Slider.Track>
        <Slider.Thumb className="pr-thumb" aria-label={zh?"最低价格":"Minimum rate"} aria-valuetext={price(lo)}/>
        <Slider.Thumb className="pr-thumb" aria-label={zh?"最高价格":"Maximum rate"} aria-valuetext={price(hi)}/>
      </Slider.Root>
    </div>
  </section>;
}

export default PriceRange;
