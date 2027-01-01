"use client";

import * as React from "react";
import { HexColorInput, HexColorPicker } from "react-colorful";
import { Check, Copy, RefreshCw, X } from "lucide-react";

export interface PaletteBookProps {
  initialColors?: string[];
  onChange?: (colors: string[]) => void;
  showHex?: boolean;
  lang?: string;
}
const palettes = [
  ["#182128","#466453","#CCD296","#F6EBCE","#E15531"],
  ["#222528","#4463C3","#9CABF9","#E0DFDC","#F1BC46"],
  ["#48231F","#9D3922","#F6784B","#F7D6BA","#B6A2C7"],
  ["#264259","#347A98","#91BCC1","#FDF0CD","#CA9D69"],
];
function ink(hex: string) {
  const [r,g,b] = (hex.slice(1).match(/../g) ?? []).map(ch => parseInt(ch,16));
  return r*.299 + g*.587 + b*.114 > 154 ? "#181818" : "#fff";
}

export function PaletteBook({ initialColors, onChange, showHex = true, lang = "zh" }: PaletteBookProps) {
  const zh = lang === "zh";
  const [page, setPage] = React.useState(0);
  const [colors, setColors] = React.useState(initialColors?.length ? initialColors : palettes[0]);
  const [editing, setEditing] = React.useState<number | null>(null);
  const [result, setResult] = React.useState("");
  const timer = React.useRef(0);
  React.useEffect(() => () => window.clearTimeout(timer.current), []);
  const commit = (next: string[]) => { setColors(next); onChange?.(next); };
  const color = editing === null ? "" : colors[editing];
  const edit = (hex: string) => commit(colors.map((c,i) => i === editing ? hex.toUpperCase() : c));
  const copy = async () => {
    const text = color || colors.join(", ");
    try { await navigator.clipboard.writeText(text); setResult("ok"); }
    catch { setResult(text); }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setResult(""), 2300);
  };
  return <div className="st-palette" onKeyDown={e => {
    if (e.key === "Escape" && editing !== null) { e.stopPropagation(); setEditing(null); }
  }}>
    <style>{`
      .st-palette { width:100%; height:100%; aspect-ratio:1.5; position:relative; overflow:hidden; background:#f6f6f5; color:#1f2422; container-type:inline-size; font:500 14px/1.4 "Inter Variable","Kiln SC",sans-serif; }
      .st-palette-face { position:absolute; inset:0; font-size:1cqw; display:flex; flex-direction:column; }
      .st-palette button { display:grid; place-items:center; padding:0; color:inherit; border:none; background:none; cursor:pointer; font:inherit; }
      .st-palette header { height:27%; flex:none; display:flex; align-items:center; gap:1em; padding:0 5em; }
      .st-palette header strong { font:570 4.6em/1 "Inter Tight Variable",Arial,sans-serif; letter-spacing:-.035em; margin-right:auto; }
      .st-palette header button { height:8.4em; width:8.4em; border-radius:50%; }
      .st-palette header button:hover { background:#0001; }
      .st-palette header svg { width:4.7em; height:4.7em; stroke-width:1.75; }
      .st-palette-row { display:flex; height:73%; }
      .st-palette-row button { flex:1; gap:1em; justify-content:center; padding-bottom:4em; transition:flex .28s,background .18s; }
      .st-palette-row button:hover { flex:1.43; }
      .st-palette-row button small { font:500 2.78em "Geist Mono Variable",monospace; letter-spacing:-.07em; }
      .st-palette-row button b { font:500 3.4em "Geist Mono Variable",monospace; align-self:start; margin-top:1.2em; }
      .st-palette-row button small { align-self:end; }
      .st-palette-row button:focus-visible { outline-offset:-4px !important; }
      .st-palette .react-colorful { width:87%; height:65%; margin:0 auto; }
      .st-palette .react-colorful__saturation { border-radius:2.3em; border:0; }
      .st-palette .react-colorful__hue { margin-top:3.6em; height:3em; border-radius:3em; }
      .st-palette .react-colorful__pointer { height:4.9em; width:4.9em; }
      .st-palette input { font:500 4.25em/1.2 "Geist Mono Variable",monospace; width:7.9ch; margin-right:auto; background:transparent; border:none; padding:0; color:inherit; }
      .st-palette header i { height:4.8em; width:4.8em; border-radius:50%; margin-right:1em; }
      .st-palette output { position:absolute; inset:auto 0 0; font-size:3.2em; user-select:all; background:#232323; color:white; text-align:center; padding:1em 0; }
    `}</style>
    <div className="st-palette-face">
      <header>
        {editing === null ? <>
          <strong>{zh ? "配色手册" : "Colour study"}</strong>
          <button type="button" aria-label={zh ? "换一组配色" : "Next palette"}
            onClick={() => { const next = (page+1) % palettes.length; setPage(next); commit(palettes[next]); }}>
            <RefreshCw />
          </button>
        </> : <>
          <i style={{background:color}}/>
          <HexColorInput aria-label={zh ? "十六进制颜色" : "Hex color"} color={color} onChange={edit} prefixed />
        </>}
        <button type="button" onClick={copy} aria-label={editing === null ? zh ? "复制全组色值" : "Copy palette" : zh ? "复制色值" : "Copy color"}>
          {result === "ok" ? <Check /> : <Copy />}
        </button>
        {editing !== null && <button type="button" onClick={() => setEditing(null)} aria-label={zh ? "结束调色" : "Close picker"}><X/></button>}
      </header>
      {editing === null ? <div className="st-palette-row">
        {colors.map((c,i) => <button key={i} type="button" style={{background:c,color:ink(c)}} onClick={() => setEditing(i)}
          aria-label={(zh ? "编辑 " : "Edit ") + c}>
          <b>{String(i+1).padStart(2,"0")}</b>{showHex && <small>{c.slice(1)}</small>}
        </button>)}
      </div> : <HexColorPicker color={color} onChange={edit}/>}
      {result && result !== "ok" && <output>{result}</output>}
    </div>
  </div>;
}
export default PaletteBook;
