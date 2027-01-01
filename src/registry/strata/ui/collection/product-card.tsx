"use client";

import * as React from "react";
import { Check, Plus } from "lucide-react";

export interface ProductFinish {
  name: string;
  color: string;
  image?: string;
}
export interface ProductCardProps {
  name?: string;
  price?: string;
  finishes?: ProductFinish[];
  onSelectFinish?: (finish: ProductFinish) => void;
  onAdd?: (finish: ProductFinish) => void;
  lang?: string;
}

export function TableLamp({ color, lit }: { color: string; lit: boolean }) {
  const id = React.useId();
  const paint = (key: string) => "url(#" + id + key + ")";
  return <svg viewBox="0 0 290 225" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" style={{color}}>
    <defs>
      <linearGradient id={id+"neck"}>
        <stop stopColor="#111" stopOpacity=".45"/><stop offset=".13" stopColor="#111" stopOpacity=".12"/>
        <stop offset=".24" stopColor="white" stopOpacity=".26"/><stop offset=".35" stopColor="white" stopOpacity=".04"/>
        <stop offset=".6" stopColor="#111" stopOpacity=".1"/><stop offset=".95" stopColor="#111" stopOpacity=".48"/>
        <stop offset="1" stopColor="#111" stopOpacity=".33"/>
      </linearGradient>
      <radialGradient id={id+"dome"} cx=".325" cy=".235" r=".82">
        <stop stopColor="white" stopOpacity=".4"/><stop offset=".24" stopColor="white" stopOpacity=".09"/>
        <stop offset=".46" stopColor="#420b02" stopOpacity=".03"/><stop offset=".85" stopColor="#1c0b02" stopOpacity=".46"/>
        <stop offset="1" stopColor="#24100b" stopOpacity=".22"/>
      </radialGradient>
      <radialGradient id={id+"shine"}>
        <stop stopColor="white" stopOpacity=".88"/><stop offset="1" stopColor="white" stopOpacity="0"/>
      </radialGradient>
      <radialGradient id={id+"shade"}>
        <stop stopColor="#221510" stopOpacity=".65"/><stop offset="1" stopColor="#351400" stopOpacity="0"/>
      </radialGradient>
      <radialGradient id={id+"light"} cx=".5" cy=".13" r=".76">
        <stop stopColor="#fffbe0"/><stop offset=".5" stopColor="#ffdb88" stopOpacity=".42"/><stop offset="1" stopColor="#ffdf78" stopOpacity="0"/>
      </radialGradient>
      <path id={id+"stand"} d="M114 77 C116 134 113 165 94 192 Q90 198 100 201 Q145 210 190 201 Q200 198 196 192 C177 165 174 134 176 77Z" />
      <path id={id+"cap"} d="M47 99 C48 43 87 8 145 8 S242 43 243 99 Q244 106 239 107 Q146 112 51 107 Q46 106 47 99Z"/>
    </defs>
    <ellipse cx="165" cy="197" rx="120" ry="22" fill={paint("shade")} opacity=".48"/>
    <ellipse cx="148" cy="200" rx="65" ry="9" fill={paint("shade")}/>
    <use href={"#"+id+"stand"} fill="currentColor"/><use href={"#"+id+"stand"} fill={paint("neck")}/>
    {lit && <path d="M52 103h186l47 101H5Z" fill={paint("light")}/>}
    <ellipse cx="145" cy="107" rx="93" ry="4" fill={lit ? "#ffe7b3" : "#201a168c"}/>
    <use href={"#"+id+"cap"} fill="currentColor"/><use href={"#"+id+"cap"} fill={paint("dome")}/>
    <ellipse cx="85" cy="43" rx="31" ry="7" transform="rotate(-45 85 43)" fill={paint("shine")} opacity=".85"/>
    <path d="M55 82 Q72 19 138 11" stroke="#fff" strokeWidth="2.1" strokeOpacity=".36" strokeLinecap="round" fill="none"/>
    <path d="M118 118q0 35-8 61" stroke="white" strokeOpacity=".41" strokeWidth="2.8" fill="none"/>
    <path d="M59 105 Q141 109 231 105" fill="none" stroke="#ffc2a1" strokeOpacity=".3" strokeWidth="1.75"/>
  </svg>;
}

export function ProductCard({ name = "Pico", price = "¥ 429", finishes, lang = "zh", onAdd, onSelectFinish }: ProductCardProps) {
  const zh = lang === "zh";
  const options = finishes ?? [
    {name: zh ? "番茄红" : "Tomato", color:"#f23718"},
    {name: zh ? "柠檬黄" : "Lemon", color:"#ffd541"},
    {name: zh ? "群青蓝" : "Ultramarine", color:"#334ac3"},
    {name: zh ? "象牙白" : "Ivory", color:"#f4ebd3"},
  ];
  const [index, setIndex] = React.useState(0);
  const [lit, light] = React.useState(false);
  const [added, setAdded] = React.useState<number[]>([]);
  const finish: ProductFinish = options[index] ?? options[0];
  if (!finish) return null;
  const count = added.filter(n => n === index).length;
  const addLabel = zh ? "加到购物袋" : "Add to bag";
  return <div className="st-shop" data-lit={lit && !finish.image}>
    <style>{`
      .st-shop { width:100%; height:100%; aspect-ratio:1.5; container-type:inline-size; isolation:isolate; position:relative; overflow:hidden; color:#21201a; background:#f2eee6; font-family:"Inter Variable","Kiln SC",sans-serif; transition:color .4s,background .4s; }
      .st-shop[data-lit=true] { color:#ffedd3; background:#45352d; }
      .st-shop-title { position:absolute; top:8%; left:6%; }
      .st-shop-title strong { font:570 7.8cqw/1.1 "Inter Tight Variable",Arial,sans-serif; letter-spacing:-.05em; }
      .st-shop-title small { display:block; font-size:3.1cqw; font-weight:480; margin-top:.8cqw; opacity:.75; }
      .st-shop-price { position:absolute; top:9%; right:6%; font-size:3.8cqw; letter-spacing:-.025em; font-weight:530; }
      .st-shop button { border:none; padding:0; cursor:pointer; background:transparent; color:inherit; }
      .st-shop .st-product { position:absolute; width:61%; height:75%; inset:10% auto auto 19.5%; transition:transform .45s cubic-bezier(.18,.85,.26,1); }
      .st-shop .st-product:hover { transform:scale(1.055); }
      .st-product svg,.st-product img { width:100%; height:100%; display:block; object-fit:contain; transition:color .25s; }
      .st-shop-colors { position:absolute; bottom:10%; left:6.5%; display:flex; gap:2.1cqw; }
      .st-shop-colors button { width:4.75cqw; aspect-ratio:1; border-radius:50%; outline-offset:.63cqw; box-shadow:inset 0 0 0 .28cqw #0001; transition:transform .18s; }
      .st-shop-colors button:hover { transform:scale(1.12); }
      .st-shop-colors button[aria-pressed=true] { outline:1px solid currentColor; }
      .st-shop .st-shop-add { position:absolute; bottom:7%; right:6%; border-radius:50%; width:10.25cqw; aspect-ratio:1; background:#1e1e1b; color:white; display:flex; justify-content:center; align-items:center; font:500 3.55cqw "Inter Variable",Arial,sans-serif; border:1px solid #ffffff38; transition:transform .18s; }
      .st-shop-add svg { width:55%; height:auto; }
      .st-shop-add:not(:active):hover { transform:scale(1.08); }
      .st-shop-add:active { transform:scale(.91); }
      .st-shop-add[data-count=true] { border-radius:9cqw; width:16cqw; gap:1cqw; }
      .st-shop-add[data-count=true] svg { width:32%; }
    `}</style>
    <div className="st-shop-title"><strong>{name}</strong><small>{finish.name}</small></div>
    <span className="st-shop-price">{price}</span>
    {finish.image ? <div className="st-product"><img src={finish.image} alt={name + " " + finish.name} /></div> :
      <button className="st-product" type="button" aria-label={zh ? "开关台灯" : "Toggle lamp"} aria-pressed={lit}
        title={zh ? "开关台灯" : "Toggle lamp"} onClick={() => light(!lit)}>
        <TableLamp color={finish.color} lit={lit} />
      </button>}
    <div className="st-shop-colors" role="group" aria-label={zh ? "选择颜色" : "Finish"}>
      {options.map((f, i) => <button key={f.name} type="button" aria-label={f.name} title={f.name}
        style={{background:f.color}} aria-pressed={finish === f}
        onClick={() => { setIndex(i); onSelectFinish?.(f); }}/>)}
    </div>
    <button className="st-shop-add" type="button" data-count={count>0} aria-label={addLabel + " · " + count} title={addLabel}
      onClick={() => { onAdd?.(finish); setAdded(prev => [...prev, index]); }}>
      {count ? <><Check />{count}</> : <Plus />}
    </button>
  </div>;
}
export default ProductCard;
