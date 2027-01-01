import { useState } from "react";
import { Slider } from "@/registry/strata/ui/slider";

export default function TypeSlider({ lang = "zh" }: { lang?: string }) {
  const [size, setSize] = useState([68]);
  const label = lang === "zh" ? "字号" : "Font size";
  return (
    <div className="type-slider">
      <style>{`
        .type-slider {
          width:100%; height:100%; container-type:inline-size; display:grid; place-items:center;
          background:#f6dd55; color:#191817; --color-accent:#201f18; --color-surface:#242219;
          --color-surface-2:#201f183b; --color-border-strong:#242219;
        }
        .type-slider .type-tool { width:84%; font:530 4cqw/1.25 "Inter Variable",sans-serif; }
        .type-slider .type-sample { position:relative; height:35cqw; display:flex; justify-content:center; align-items:center; margin-bottom:4.5cqw; }
        .type-slider .type-sample::before { content:""; inset:0; position:absolute; background:repeating-linear-gradient(transparent,transparent calc(8.6cqw - 1px),#201f1829 calc(8.6cqw - 1px),#201f1829 8.6cqw); border-top:1px solid #201f1829; }
        .type-slider .type-sample span { position:relative; font-family:"Instrument Serif",Georgia,serif; letter-spacing:-.055em; line-height:1; white-space:nowrap; padding-bottom:.09em; }
        .type-slider output { display:flex; justify-content:space-between; align-items:baseline; font-variant-numeric:tabular-nums; }
        .type-slider output span { font-family:"Geist Mono Variable",monospace; font-size:.95em; }
        .type-slider [data-slot=slider] { cursor:ew-resize; padding-block:2.9cqw; }
        .type-slider [data-slot=slider]>span:first-child { height:1cqw; }
        .type-slider [role=slider] { border-radius:50%; width:5.1cqw; height:5.1cqw; border:none; }
      `}</style>
      <div className="type-tool">
        <div className="type-sample"><span style={{fontSize:size[0]/3.32+"cqw"}}>Edition</span></div>
        <output>Type size<span>{size[0]} pt</span></output>
        <Slider aria-label={label} min={24} max={92} step={1} value={size} onValueChange={setSize} />
      </div>
    </div>
  );
}
