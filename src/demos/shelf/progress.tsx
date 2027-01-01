import { useEffect, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { Progress } from "@/registry/strata/ui/progress";
import { useReducedMotion } from "@/registry/strata/hooks/use-reduced-motion";

function Campsite() {
  return (
    <svg viewBox="0 0 160 64" preserveAspectRatio="none" aria-hidden="true">
      <path fill="#35467a" d="M0 0h160v64H0z" />
      <path fill="#ffdf8b" d="M38 9h5v2h-3v3h-1v5h2v2h4v-1h2v-2h2v4h-2v2h-3v1h-7v-1h-2v-2h-2v-3h-1v-5h1v-2h2v-2h3z" />
      <g fill="#f6e9c4">
        <path d="M16 19h1v2h2v1h-2v2h-1v-2h-2v-1h2zM76 10h1v2h2v1h-2v2h-1v-2h-2v-1h2zM117 18h1v2h2v1h-2v2h-1v-2h-2v-1h2z" />
        <path d="M7 8h1v1H7zm23 23h1v1h-1zm25 -25h1v1h-1zm8 18h1v1h-1zm33 -6h1v1h-1zm37 -9h1v1h-1zm15 16h1v1h-1z" />
      </g>
      <path fill="#6579a5" d="M0 39h8v-3h12v3h5v3h22v-4h10v-3h8v-3h7v-3h5v-3h6v4h7v3h6v4h16v-4h7v-3h8v4h8v3h7v3h18v24H0z" />
      <path fill="#90a8c1" d="M65 32h7v-3h5v-3h6v4h7v3h-8v-2h-4v2h-4v2h-9z" />
      <path fill="#295466" d="M0 46h21v3h16v-4h16v-3h14v3h20v-4h15v-4h12v4h9v2h9v-2h28v23H0z" />
      <g fill="#142f3b">
        {[0, 11, 24, 35, 68, 75, 96, 105, 116, 136, 148, 158].map((x, i) =>
          <path key={x} transform={"translate(" + x + " " + (32 + (i * 7) % 18) + ")"}
            d="M-1 0h2v3h2v4h2v3H3v2h2v3h2v3H4v2h2v3h3v4h-18v-4h3v-3h2v-2h-3v-3h2v-3h2v-2h-2V7h2V3h2z" />
        )}
        <path d="M0 54h160v10H0z" />
      </g>
      <path fill="#ffb64f" d="M117 59v-3h2v-3h2v-3h2v-3h10v3h2v3h2v3h2v3z" />
      <path fill="#e46639" d="M117 59v-3h2v-3h2v-3h2v-3h2v3h2v3h2v3h2v3z" />
      <path fill="#482f3c" d="M121 59v-3h2v-3h2v3h2v3z" />
    </svg>
  );
}

function Camper({ km }: { km: number }) {
  return (
    <svg viewBox="0 0 29 18" aria-hidden="true" style={{ left: km + "%" }}>
      <path fill="#141c2b" d="M4 3V1h2V0h9v1h2v2h5v1h2v2h2v4h2v2h1v4H0V5h1V3z" />
      <path fill="#c59060" d="M5 2h11v1H5z" />
      <path fill="#fff4d5" d="M1 5h2V4h18v1h2v2h2v4H1z" />
      <path fill="#327893" d="M3 6h5v4H3zm7 0h5v4h-5zm8 0h4v2h2v2h-6z" />
      <path fill="#8dd5d3" d="M3 6h2v4H3zm7 0h2v4h-2zm8 0h1v4h-1z" />
      <path fill="#ff6240" d="M1 11h25v1h1v3H1z" />
      <path fill="#ffd469" d="M1 11h1v2H1zm23 1h3v2h-3z" />
      {[4, 19].map(x => <g key={x} transform={"translate(" + x + " 13)"}>
        <path fill="#141c2b" d="M0 1h1V0h4v1h1v3H5v1H1V4H0z" />
        <path fill="#eae4d1" d="M2 2h2v2H2z" />
      </g>)}
    </svg>
  );
}

export default function CampingTrip({ lang = "zh" }: { lang?: string }) {
  const zh = lang === "zh";
  const quiet = useReducedMotion();
  const [km, setKm] = useState(36);
  const [driving, setDriving] = useState(false);
  const arrived = km === 100;
  const Icon = arrived ? RotateCcw : driving ? Pause : Play;
  const action = arrived ? (zh ? "再出发" : "Replay") : driving ? (zh ? "暂停" : "Pause") : (zh ? "出发" : "Drive");
  useEffect(() => {
    if (!driving) return;
    const step = quiet ? 10 : 1;
    const timer = window.setTimeout(() => {
      setKm(Math.min(100, km + step));
      if (km + step >= 100) setDriving(false);
    }, 115 * step);
    return () => window.clearTimeout(timer);
  }, [driving, km, quiet]);

  return (
    <div className="camping-trip" data-quiet={quiet}>
      <style>{`
        .camping-trip { width: 100%; height: 100%; position: relative; container-type: size; background: #142f3b; color: #fff5da; }
        .camping-trip > svg { width: 100%; height: 64%; display: block; shape-rendering: crispEdges; }
        .camping-trip .road { position: relative; width: 76%; margin: auto; }
        .camping-trip [data-slot=progress] { height: 3.5cqh; background: #475e63; border-radius: 0; }
        .camping-trip [data-slot=progress] > div { background: #ffcb54; border-radius: 0; transition: width .115s linear; }
        .camping-trip .road > svg {
          width: 23%; shape-rendering: crispEdges; position: absolute; bottom: 100%; translate: -50% 0; transition: left .115s linear;
        }
        .camping-trip .road input {
          display: block; position: absolute; appearance: none; inset: -19cqh 0 auto; width: 100%; height: 27cqh;
          cursor: grab; background: none; margin: 0;
        }
        .camping-trip .road input::-webkit-slider-thumb { appearance: none; width: 1px; height: 1px; }
        .camping-trip .road input::-moz-range-track { background: transparent; }
        .camping-trip .road input::-moz-range-thumb { opacity: 0; width: 1px; height: 1px; }
        .camping-trip .road input:active { cursor: grabbing; }
        .camping-trip .road:has(input:is(:hover, :focus-visible)) [data-slot=progress] { outline: 2px solid white; outline-offset: 2px; }
        .camping-trip .road input:focus-visible { outline: none; }
        .camping-trip .road:has(:active) *, .camping-trip[data-quiet=true] .road * { transition: none; }
        .camping-trip .mileage {
          width: 76%; height: 32.5%; margin: auto; display: flex; align-items: center; justify-content: space-between;
          font: 600 min(4.35cqw, 7cqh, 30px)/1 "Geist Mono Variable",monospace;
        }
        .camping-trip button {
          display: flex; gap: .55em; align-items: center; cursor: pointer; background: #ffcb54; color: #1a2d37;
          font: 700 1em/1 "Geist Variable",system-ui,sans-serif; padding: .55em 1em;
          box-shadow: 0 .18em #c77738; border-radius: .24em;
        }
        .camping-trip button svg { width: 1em; height: 1em; stroke-width: 2.7; }
        .camping-trip button:hover { background: #ffe48a; }
        .camping-trip button:focus-visible { outline: 2px solid white; }
        .camping-trip button:active { translate: 0 .15em; box-shadow: none; }
      `}</style>
      <Campsite />
      <div className="road">
        <Progress value={km} aria-label={zh ? "露营行程进度" : "Trip progress"} />
        <Camper km={km} />
        <input type="range" min={0} max={100} value={km} aria-valuetext={km + " km"}
          aria-label={zh ? "露营车行程" : "Camper distance"} onPointerDown={() => setDriving(false)}
          onChange={event => { setDriving(false); setKm(event.target.valueAsNumber); }} />
      </div>
      <div className="mileage">
        <span>{km} / 100 km</span>
        <button type="button" onClick={() => {
          if (arrived) setKm(0);
          setDriving(!driving);
        }}>
          <Icon aria-hidden="true" fill={arrived ? "none" : "currentColor"} />{action}
        </button>
      </div>
    </div>
  );
}
