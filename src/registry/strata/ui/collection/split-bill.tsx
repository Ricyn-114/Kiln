"use client";

import * as React from "react";
import NumberFlow from "@number-flow/react";
import { Minus, Plus, UsersRound } from "lucide-react";

interface SplitBillProps {
  total?: number;
  people?: number;
  lang?: string;
  onChange?: (share: { people:number; each:number; remainder:number })=>void;
}

/** Work in cents. A non-zero remainder is assigned to the first diners. */
export function SplitBill({ total=168, people=4, lang="zh", onChange }: SplitBillProps) {
  const [size,setSize]=React.useState(people);
  const [amount,setAmount]=React.useState(String(total));
  const [tip,setTip]=React.useState(0);
  const zh=lang==="zh";
  React.useEffect(()=>setSize(people),[people]);
  React.useEffect(()=>setAmount(String(total)),[total]);
  const n=Math.max(1,Math.min(24,Math.round(size)));
  const cents=Math.round(Math.max(0,Number(amount)||0)*(100+tip));
  const each=Math.floor(cents/n)/100;
  const remainder=cents%n;
  const report=React.useRef(onChange);
  React.useEffect(()=>{report.current=onChange},[onChange]);
  React.useEffect(()=>{report.current?.({people:n,each,remainder})},[n,each,remainder]);
  const animate=typeof document==="undefined"||document.documentElement.dataset.reduceMotion!=="true";
  return <section className="s-bill" aria-label={zh?"分摊账单":"Split bill"}>
    <style>{`
      .s-bill { width:100%; height:100%; aspect-ratio:1.5; container-type:inline-size; color:#eefcda; background:#124f3a; font:500 16px/1.2 "Inter Variable",sans-serif; }
      .s-bill .sb-panel { margin:auto; width:87%; height:100%; display:flex; flex-direction:column; justify-content:center; gap:3cqw; }
      .s-bill :where(button,input) { color:inherit; background:none; font:inherit; border:0; border-radius:0; margin:0; padding:0; }
      .s-bill button { cursor:pointer; min-width:7cqw; height:7cqw; display:grid; place-items:center; border-radius:50%; transition:background .16s,transform .18s; }
      .s-bill button:hover { background:#ffffff26; }
      .s-bill button:active { transform:scale(.91); }
      .s-bill button:disabled { opacity:.35; cursor:default; }
      .s-bill :focus-visible { outline:.45cqw solid #cdfe84; outline-offset:.6cqw; }
      .s-bill header,.s-bill footer,.s-bill .sb-step,.s-bill .sb-tips { display:flex; align-items:center; justify-content:space-between; font-size:3.65cqw; }
      .s-bill header { padding-bottom:3cqw; border-bottom:1px dashed #cbffd368; }
      .s-bill .sb-step { gap:2.2cqw; font-variant-numeric:tabular-nums; }
      .s-bill .sb-step button { border:1px solid #edffce63; }
      .s-bill svg { width:4.2cqw; height:4.2cqw; }
      .s-bill .sb-step svg:first-child:not(button svg) { width:5cqw; height:5cqw; }
      .s-bill label { display:flex; align-items:baseline; gap:.8cqw; }
      .s-bill input { font-variant-numeric:tabular-nums; width:8ch; text-align:right; border-bottom:1px solid #c1f1c17d; }
      .s-bill .sb-total { display:flex; flex-direction:column; align-items:flex-start; font-size:3.45cqw; font-weight:450; }
      .s-bill number-flow-react { font:520 15.3cqw/1.2 "Inter Tight Variable",sans-serif; color:#d1fc8c; letter-spacing:-.052em; }
      .s-bill .sb-total[data-long=true] number-flow-react { font-size:12cqw; }
      .s-bill .sb-tips { gap:.7cqw; background:#0c3d2c; border-radius:10cqw; padding:.8cqw; }
      .s-bill .sb-tips button { width:13cqw; border-radius:8cqw; font-size:3.25cqw; }
      .s-bill .sb-tips button[aria-pressed=true] { background:#d1fc8c; color:#143d22; }
      @media(prefers-reduced-motion:reduce){.s-bill button{transition:none}}
    `}</style>
    <div className="sb-panel">
      <header>
        <label>Total ¥<input inputMode="decimal" aria-label={zh?"账单金额":"Bill total"} value={amount}
          onChange={e=>{if(/^\d{0,5}(\.\d{0,2})?$/.test(e.target.value)) setAmount(e.target.value)}}
          onBlur={()=>setAmount(String(Number(amount)||0))}/></label>
        <div className="sb-step"><UsersRound/>
          <button type="button" aria-label={zh?"减少人数":"Remove a person"} disabled={n<=1} onClick={()=>setSize(n-1)}><Minus/></button>
          <span>{n}</span>
          <button type="button" aria-label={zh?"增加人数":"Add a person"} disabled={n>=24} onClick={()=>setSize(n+1)}><Plus/></button>
        </div>
      </header>
      <div className="sb-total" data-long={each>=10000} aria-live="polite">
        <NumberFlow value={each} locales="en-US" animated={animate} prefix="¥" format={{minimumFractionDigits:2, maximumFractionDigits:2}}/>
        <span>Per person{remainder>0 && (zh ? " · 前 "+remainder+" 人各多付 1 分" : " · +¥0.01 for the first "+remainder)}</span>
      </div>
      <footer>Service
        <div className="sb-tips" role="group" aria-label={zh?"服务费":"Service charge"}>
          {[0,5,10,15].map(rate=><button type="button" key={rate} onClick={()=>setTip(rate)} aria-pressed={rate===tip}>{rate}%</button>)}
        </div>
      </footer>
    </div>
  </section>;
}
export default SplitBill;
