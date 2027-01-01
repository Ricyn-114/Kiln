"use client";

import * as React from "react";
import { ArrowLeft, Check, Copy, Minus, Plus, Power, ShoppingBag } from "lucide-react";
import { TableLamp, type ProductFinish } from "@/registry/strata/ui/collection/product-card";

export interface BagLine extends ProductFinish { quantity: number }
interface LampStoreProps {
  className?: string;
  lang?: "zh" | "en";
  product?: string;
  price?: number;
  finishes?: ProductFinish[];
  onBagChange?: (lines: BagLine[]) => void;
  onCheckout?: (lines: BagLine[]) => void;
}

function variants(zh: boolean): ProductFinish[] {
  return [
    {name: zh ? "番茄红" : "Tomato", color:"#ee3617"},
    {name: zh ? "松针绿" : "Pine", color:"#1b7054"},
    {name: zh ? "奶油白" : "Cream", color:"#f5e5c7"},
    {name: zh ? "钴蓝" : "Cobalt", color:"#3559bb"},
  ];
}

export function LampStoreTemplate({ lang="zh", product="Pico", price=429, finishes, onBagChange, onCheckout, className="" }: LampStoreProps) {
  const zh = lang === "zh";
  const options = finishes ?? variants(zh);
  const [index, select] = React.useState(0);
  const [lit, light] = React.useState(false);
  const [view, show] = React.useState<"product"|"specs"|"bag">("product");
  const [amounts, setAmounts] = React.useState<Record<string, number>>({});
  const [copied, setCopied] = React.useState<"idle"|"done"|"manual">("idle");
  const [quantity, setQuantity] = React.useState(1);
  const current = options[index] ?? options[0];
  const heading = React.useRef<HTMLHeadingElement>(null);
  const previous = React.useRef(view);
  React.useEffect(() => {
    if (previous.current !== view) heading.current?.focus({ preventScroll:true });
    previous.current = view;
    setCopied("idle");
  }, [view]);
  if (!current) return null;
  const lines = (counts: typeof amounts) => options.flatMap(f => counts[f.name] > 0 ? [{...f, quantity:counts[f.name]}] : []);
  const bag = lines(amounts);
  const count = bag.reduce((n, f) => n + f.quantity, 0);
  const format = (v:number) => "¥ " + v.toLocaleString("zh-CN",{maximumFractionDigits:2});
  const change = (f:ProductFinish, delta:number) => {
    const next = {...amounts, [f.name]:Math.max(0, (amounts[f.name] ?? 0) + delta)};
    setAmounts(next);
    onBagChange?.(lines(next));
    setCopied("idle");
  };
  const text = [...bag.map(f => product+" · "+f.name+" × "+f.quantity+"   "+format(f.quantity*price)),
    (zh ? "合计 " : "Total ")+format(count*price)].join("\n");
  const copy = async () => {
    try { await navigator.clipboard.writeText(text); setCopied("done"); }
    catch { setCopied("manual"); }
  };
  const stepper = (name:string, n:number, add:(delta:number)=>void, basket=false) =>
    <div className="lp-qty">
      <button type="button" aria-label={(zh ? "减少 " : "Remove ")+name} disabled={!basket && n===1} onClick={()=>add(-1)}><Minus/></button>
      <span>{n}</span>
      <button type="button" aria-label={(zh ? "增加 " : "Add ")+name} disabled={!basket && n===99} onClick={()=>add(1)}><Plus/></button>
    </div>;
  const bagTitle = zh ? "购物袋" : "Bag";
  const itemTitle = zh ? "桌灯" : "Table lamp";
  const details = zh ? "尺寸与材质" : "Specifications";
  const toggle = zh ? lit ? "关灯" : "开灯" : lit ? "Turn off" : "Turn on";
  return <section className={"lp-store "+className} aria-label={product}
    onKeyDown={event => {
      if (event.key==="Escape" && view!=="product") { event.preventDefault(); show("product"); }
    }}>
    <style>{`
      .lp-store { width:100%; background:#f8f8f6; color:#1f211e; font-family:"Inter Variable","Kiln SC",sans-serif; container-type:inline-size; }
      .lp-store * { box-sizing:border-box; }
      .lp-store button { background:none; border:0; padding:0; color:inherit; cursor:pointer; font:inherit; }
      .lp-store button:disabled { opacity:.32; cursor:default; }
      .lp-store button:focus-visible { outline:2px solid #3260e1; outline-offset:2px; }
      .lp-inner { font-size:clamp(min(1cqw,9px),1.48dvh,min(1cqw,12.6px)); padding-inline:3.5em; width:min(100%,100em); margin-inline:auto; }
      .lp-bar,.lp-brand,.lp-bar button,.lp-store .lp-power,.lp-finish,.lp-row,.lp-qty,.lp-qty button,.lp-buy,.lp-store .lp-cta,.lp-store .lp-back { display:flex; align-items:center; }
      .lp-bar { height:9.7em; justify-content:space-between; }
      .lp-brand { font:710 3.45em/1 "Inter Tight Variable",sans-serif; letter-spacing:-.065em; gap:.3em; }
      .lp-bar .lp-brand svg { width:1em; height:1em; }
      .lp-bar button,.lp-store .lp-back { font-size:1.78em; font-weight:510; gap:.55em; }
      .lp-store svg { width:1.24em; height:1.24em; stroke-width:1.7; }
      .lp-bar button:hover,.lp-back:hover,.lp-store .lp-spec:hover { opacity:.64; }
      .lp-main { height:57em; padding-bottom:3.5em; display:grid; grid-template-columns:55% 45%; }
      .lp-photo { background:#eae7df; position:relative; isolation:isolate; overflow:hidden; border-radius:.9em; color:#363533; transition:background .45s,color .4s; }
      .lp-photo[data-lit=true] { background:#473830; color:white; }
      .lp-store .lp-power { position:absolute; left:2.7em; bottom:2em; gap:.58em; font-size:1.6em; }
      .lp-store .lp-power svg { width:1.24em; }
      .lp-photo .lp-object { display:block; position:absolute; width:99%; height:81%; left:.5%; top:8%; transition:transform .38s cubic-bezier(.18,.8,.32,1); }
      .lp-photo button.lp-object:hover { transform:scale(1.04); }
      .lp-photo .lp-object > :is(svg,img) { width:100%; height:100%; color:inherit; object-fit:contain; transition:color .33s; }
      .lp-info { min-height:0; display:flex; flex-direction:column; padding:2em .9em 2em 5.45em; overflow:auto; overscroll-behavior:contain; scrollbar-width:thin; }
      .lp-info>* { flex:none; }
      .lp-info h2 { font:580 7.55em/1.15 "Inter Tight Variable","Kiln SC",sans-serif; letter-spacing:-.064em; margin:0; overflow-wrap:anywhere; outline:none; }
      .lp-info h2.lp-small { font:570 3.65em/1.25 "Inter Tight Variable","Kiln SC",sans-serif; letter-spacing:-.035em; margin:.82em 0; }
      .lp-row { justify-content:space-between; gap:.65em; }
      .lp-price { font-size:2.1em; color:#32352e; margin:.4em 0 .8em; font-weight:520; }
      .lp-info p { font-size:min(1.78em,20px); line-height:1.8; margin:0; color:#65675e; }
      .lp-option { border-top:1px solid #20221e27; margin:1.5em 0 1.1em; padding-top:1.1em; font-size:1.7em; }
      .lp-option strong { font-weight:520; }
      .lp-finish { gap:2em; padding-left:.5em; }
      .lp-finish button { width:3.55em; aspect-ratio:1; border-radius:50%; outline-offset:.43em; transition:transform .15s; box-shadow:inset 0 0 0 .12em #0001; }
      .lp-finish button:hover { transform:translateY(-.3em); }
      .lp-finish button[aria-pressed=true] { outline:1px solid currentColor; }
      .lp-buy { margin-top:auto; padding-top:2.6em; gap:1.3em; }
      .lp-qty { height:5.6em; min-width:11.2em; border:1px solid #282b2445; border-radius:.8em; }
      .lp-qty span { font-size:1.9em; text-align:center; min-width:1.5em; font-variant-numeric:tabular-nums; }
      .lp-qty button { height:100%; flex:1; font-size:1.6em; justify-content:center; padding:0 .4em; }
      .lp-store .lp-cta { flex:1; justify-content:center; gap:.75em; height:3.12em; border-radius:.45em; background:#21241e; color:white; font-size:1.8em; font-weight:520; transition:background .18s,transform .18s; }
      .lp-store .lp-cta:hover { background:#3c4335; }
      .lp-store .lp-cta:active { transform:scale(.97); }
      .lp-store .lp-spec { font-size:1.64em; color:#55594d; display:flex; justify-content:space-between; margin-top:1.2em; padding:.5em 0; }
      .lp-list { overflow:auto; flex:0 1 auto; min-height:0; }
      .lp-entry { padding-block:1.35em; border-bottom:1px solid #20221e2b; }
      .lp-entry .lp-qty { height:4.6em; }
      .lp-entry b,.lp-entry strong,.lp-entry small { font-size:1.68em; font-weight:480; }
      .lp-entry small { color:#60635c; }
      .lp-entry b { display:flex; align-items:center; gap:.75em; }
      .lp-entry i { width:1.25em; height:1.25em; border-radius:50%; }
      .lp-order { margin-top:auto; }
      .lp-order .lp-total { padding-top:1em; font-size:2.05em; font-weight:570; }
      .lp-info textarea { font:1.55em/1.45 monospace; padding:.5em; border:1px solid #282b2445; resize:vertical; margin-top:1em; }
    `}</style>
    <div className="lp-inner">
      <header className="lp-bar">
        <div className="lp-brand">
          <svg viewBox="0 0 32 32" aria-hidden="true" fill="currentColor">
            <path d="M1 15a15 15 0 0 1 30 0H1zm9 3h12l5 13H5z"/>
          </svg>Lume
        </div>
        <button type="button" onClick={()=>show(view==="bag"?"product":"bag")} aria-expanded={view==="bag"}>
          <ShoppingBag/>{bagTitle} ({count})
        </button>
      </header>
      <div className="lp-main">
        <div className="lp-photo" data-lit={lit && !current.image}>
          {current.image ? <div className="lp-object"><img alt={product+" · "+current.name} src={current.image}/></div> :
            <>
              <button className="lp-object" type="button" aria-label={zh ? "开关台灯" : "Toggle lamp"} aria-pressed={lit} onClick={()=>light(!lit)}>
                <TableLamp color={current.color} lit={lit}/>
              </button>
              <button className="lp-power" type="button" onClick={()=>light(!lit)}><Power/>{toggle}</button>
            </>}
        </div>
        <div className="lp-info">
          {view!=="product" && <button className="lp-back" type="button" onClick={()=>show("product")}><ArrowLeft/>{zh ? "返回商品" : "Back to product"}</button>}
          {view==="product" ? <>
            <h2 tabIndex={-1} ref={heading}>{product}</h2>
            <div className="lp-row lp-price"><span>{itemTitle}</span><span>{format(price)}</span></div>
            <p>{zh ? "圆顶灯罩把光留在桌面。放在床头，照亮翻开的两页书。" : "A low dome keeps a pool of warm light on the open pages of a book."}</p>
            <div className="lp-row lp-option"><span>{zh ? "颜色" : "Finish"}</span><strong>{current.name}</strong></div>
            <div className="lp-finish">
              {options.map((f,i)=><button type="button" key={f.name} style={{background:f.color}} aria-label={f.name}
                title={f.name} aria-pressed={f===current} onClick={()=>select(i)}/>)}
            </div>
            <div className="lp-buy">
              {stepper(current.name, quantity, d=>setQuantity(q=>Math.min(99,Math.max(1,q+d))))}
              <button type="button" className="lp-cta" onClick={()=>{ change(current,quantity); setQuantity(1); show("bag"); }}>
                {zh ? "加入购物袋" : "Add to bag"}<Plus/>
              </button>
            </div>
            <button type="button" className="lp-spec" onClick={()=>show("specs")}>{details}<Plus/></button>
          </> : view==="specs" ? <>
            <h2 className="lp-small" tabIndex={-1} ref={heading}>{details}</h2>
            {[[zh ? "尺寸" : "Size","Ø 23 × 26 cm"],[zh ? "光源" : "Light","LED · 2700 K"],
              [zh ? "材质" : "Material",zh ? "铝合金、磨砂玻璃" : "Aluminium, glass"],
              [zh ? "线长" : "Cord","180 cm"]].map(([label,v])=>
              <div className="lp-row lp-entry" key={label}><small>{label}</small><b>{v}</b></div>)}
          </> : <>
            <h2 className="lp-small" tabIndex={-1} ref={heading}>{bagTitle} ({count})</h2>
            {!bag.length ? <p>{zh ? "购物袋还是空的。" : "Your bag is empty."}</p> : <>
              <div className="lp-list">
                {bag.map(f=><div key={f.name} className="lp-row lp-entry">
                  <b><i style={{background:f.color}}/>{f.name}</b>
                  {stepper(f.name,f.quantity,delta=>change(f,delta),true)}
                </div>)}
              </div>
              <div className="lp-order">
                <div className="lp-row lp-total"><span>{zh ? "合计" : "Total"}</span><span>{format(count*price)}</span></div>
                <div className="lp-buy">
                  <button type="button" className="lp-cta" onClick={()=>onCheckout ? onCheckout(bag) : void copy()}>
                    {onCheckout ? zh ? "去结算" : "Checkout" : copied==="done"
                      ? <><Check/>{zh ? "清单已复制" : "Copied"}</>
                      : <><Copy/>{zh ? "复制购物清单" : "Copy shopping list"}</>}
                  </button>
                </div>
              </div>
              {copied==="manual" && <textarea aria-label={zh ? "购物清单" : "Shopping list"} value={text} readOnly onFocus={e=>e.currentTarget.select()} />}
            </>}
          </>}
        </div>
      </div>
    </div>
  </section>;
}

export default LampStoreTemplate;
