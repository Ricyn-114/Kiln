import { useId, useState } from "react";
import { TextReveal } from "@/registry/strata/motion/text-reveal";
import { useReducedMotion } from "@/registry/strata/hooks/use-reduced-motion";

// Uses the regular italic cut of Instrument Serif.
export default function FlowType() {
  const gradient = useId();
  const quiet = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [offset, setOffset] = useState(0);
  const words = ["Flow", "Ripple", "Drift"];
  const word = words[index % words.length];

  return (
    <button type="button" className="flow-reveal" aria-label={word}
      onClick={() => setIndex(i => i + 1)}
      onPointerMove={event => {
        if (quiet) return;
        const rect = event.currentTarget.getBoundingClientRect();
        setOffset(Math.round(((event.clientY - rect.top) / rect.height - .5) * 85));
      }}
      onPointerLeave={() => setOffset(0)}>
      <style>{`
        .flow-reveal {
          width: 100%; height: 100%; position: relative; display: grid; place-items: center;
          background: #111124; color: #fff; isolation: isolate; container-type: size; overflow: hidden;
        }
        .flow-reveal > svg { width: 100%; height: 100%; position: absolute; inset: 0; z-index: -1; }
        .flow-reveal .flow-word {
          font: italic 400 min(23cqw,38cqh)/1.25 "Instrument Serif", Georgia, serif;
          letter-spacing: 0; gap: 0; padding-right: .06em;
        }
        .flow-word > span { padding-inline: .16em; margin-inline: -.16em; }
        .flow-reveal:focus-visible { outline-offset: -4px; }
        .flow-reveal path { transition: d .42s ease-out; }
      `}</style>
      <svg viewBox="0 0 420 260" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id={gradient} x1="0" y1="0" x2="1" y2=".4">
            <stop stopColor="#6a82ff" />
            <stop offset=".27" stopColor="#d4dcff" />
            <stop offset=".5" stopColor="#7478f1" />
            <stop offset=".74" stopColor="#7162d6" />
            <stop offset="1" stopColor="#e8caf9" />
          </linearGradient>
        </defs>
        <g stroke={"url(#" + gradient + ")"} fill="none" strokeWidth=".86">
          {Array.from({ length: 58 }, (_, i) => (
            <path key={i} opacity={.26 + .64 * (i/58)} d={
              "M-30 " + (155-i*2.2) + " C85 " + (-130+i*2.3+offset) + " 210 " + (135-i*1.3-offset) + " 359 -60"
            } />
          ))}
          {Array.from({ length: 75 }, (_, i) => (
            <path key={i} opacity={.13 + .78 * (i/75)} d={
              "M-20 " + (238+i*1.65) + " C152 " + (125+i*2.65+offset) + " 285 " + (332-i*1.1-offset) + " 446 " + (8+i*2.3)
            } />
          ))}
        </g>
      </svg>
      <TextReveal key={index} className="flow-word" text={word.split("").join(" ")} stagger={.055} duration={.58} />
    </button>
  );
}
