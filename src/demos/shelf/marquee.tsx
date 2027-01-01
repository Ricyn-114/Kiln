import { useState, type KeyboardEvent } from "react";
import { Marquee } from "@/registry/strata/motion/marquee";

const prints = [
  { name: ["橘子", "Orange"], paper: "#ffd6a6", art: <>
    <circle cx="48" cy="61" r="33" fill="#ff631a" />
    <path fill="#187653" d="M48 36q-8 -28 35 -30 -6 33 -35 30" />
    <path fill="none" stroke="#ffd882" strokeWidth="4" d="M25 58q1 -12 12 -17" />
  </> },
  { name: ["远山", "Summit"], paper: "#99cdf1", art: <>
    <circle cx="68" cy="34" r="20" fill="#ff5131" />
    <path fill="#2c5dbe" d="M-2 85 44 29h9l43 54v27H-2z" />
    <path fill="#fffdeb" d="M44 29h9l17 21 -16 -6 -2 7 -6 -6 -15 4z" />
    <path fill="#11448f" d="m-2 67 25 12 36 -9 37 13v27H-2z" />
    <path stroke="#99cdf1" strokeWidth="2" d="M12 88h45m-13 6h39" />
  </> },
  { name: ["樱桃", "Cherries"], paper: "#ffbad4", art: <>
    <path fill="none" stroke="#44522c" strokeWidth="4" d="M24 69Q40 59 48 17q-1 21 18 44" />
    <path fill="#26945d" d="M48 20Q63 3 87 23 63 40 48 20" />
    <circle cx="26" cy="74" r="20" fill="#b61e36" /><circle cx="66" cy="66" r="20" fill="#ed3134" />
    <path stroke="#ffddd2" fill="none" strokeWidth="4" d="M14 72q1 -8 9 -10m30 1q2 -8 9 -9" />
  </> },
  { name: ["海风", "Sail"], paper: "#ffe06b", art: <>
    <path fill="#277fad" d="M-2 70h98v40H-2z" />
    <path fill="#f0522b" d="M49 13v49H13z" /><path fill="#fffde7" d="M54 23v39h26z" />
    <path fill="#1b3e5c" d="M11 66h73L72 78H25z" />
    <path stroke="#d6f7e6" strokeWidth="2" d="M8 88h18m8 -5h34m8 6h16M33 95h23" />
  </> },
  { name: ["郁金香", "Tulip"], paper: "#c5e7b0", art: <>
    <path fill="none" stroke="#23795a" strokeWidth="5" d="M48 35v74" />
    <path fill="#23795a" d="M48 94Q18 95 11 58 45 66 48 94q2 -34 36 -35 -9 33 -36 35" />
    <path fill="#ff5150" d="M23 25l14 9 11 -19 11 19 14 -9q2 37 -25 37T23 25" />
  </> },
  { name: ["灯塔", "Beacon"], paper: "#98e2dd", art: <>
    <path fill="#fffde9" d="M42 32h19l10 56H32z" />
    <path fill="#ed4930" d="M37 22 51 10l15 12zM41 23h21v11H41zm-2 23h25l2 11H37zm-4 22h33l2 11H33z" />
    <path fill="#1d3756" d="M36 32h31v4H36zM0 96l15 -12 20 1 9 -4 21 4 17 -1 14 5v22H0z" />
    <path fill="#ffc647" d="M46 25h11v7H46z" />
  </> },
  { name: ["柠檬", "Lemon"], paper: "#536ac4", art: <>
    <path fill="#ffe34e" d="M16 78q-4 -35 19 -45t31 -5q13 -6 11 8 9 22 -10 41 -16 14 -42 8 -14 8 -9 -7" />
    <path fill="#93d797" d="M67 29Q43 29 38 8 64 8 67 29" />
    <path fill="none" stroke="#fff6be" strokeWidth="4" d="M26 63q3 -18 17 -22" />
  </> },
  { name: ["松林", "Forest"], paper: "#ffb482", art: <>
    <circle cx="61" cy="33" r="20" fill="#fff5b7" />
    <path fill="#296855" d="M-2 90 24 29l20 42 9 -30 17 34 10 -17 16 27v25H-2z" />
    <path fill="#133f37" d="M-2 78 28 93 44 56l19 37 33 -17v32H-2z" />
  </> },
];

function StampRow({ reverse, zh }: { reverse: boolean; zh: boolean }) {
  const [offset, setOffset] = useState(reverse ? 4 : 0);
  const [marked, setMarked] = useState<number[]>([]);
  const ids = prints.map((_, i) => (i + offset) % prints.length);
  const center = ids[3];
  const toggle = (id: number) => setMarked(prev => prev.includes(id) ? prev.filter(n => n !== id) : [...prev, id]);
  const navigate = (event: KeyboardEvent) => {
    if (event.key === "ArrowLeft") setOffset(n => (n + prints.length - 1) % prints.length);
    else if (event.key === "ArrowRight") setOffset(n => (n + 1) % prints.length);
    else if (event.key === "Enter" || event.key === " ") toggle(center);
    else return;
    event.preventDefault();
  };
  const label = zh ? "左右选邮票，回车盖戳" : "Use arrows to choose and Enter to stamp";
  return (
    <div className="stamp-row" role="button" tabIndex={0} onKeyDown={navigate} aria-pressed={marked.includes(center)}
      aria-label={prints[center].name[zh ? 0 : 1] + " · " + label}
      onClick={event => {
        const target = (event.target as Element).closest<HTMLElement>("[data-stamp]");
        if (target) toggle(Number(target.dataset.stamp));
        else if (!event.detail) toggle(center);
      }}>
      <Marquee reverse={reverse} speed={reverse ? 37 : 32} pauseOnHover={false}>
        {ids.map(id => (
          <span key={id} data-stamp={id} title={zh ? "盖上或擦去邮戳" : "Stamp or erase"}>
            <svg viewBox="0 0 94 102" aria-hidden="true">
              <path fill={prints[id].paper} d="M0 0h94v102H0z" />
              {prints[id].art}
              <text x="5" y="21" fontFamily="Georgia,serif" fontWeight="bold" fontSize="20"
                fill={id === 6 ? "#fff" : "#242e31"}>{id % 2 ? 80 : 60}</text>
              {marked.includes(id) && <g transform="translate(57 59) rotate(-23)" stroke="#252935" fill="none" opacity=".86">
                <circle r="31" strokeWidth="3" /><circle r="26" strokeWidth="1.5" />
                <path d="M-82 -9h112m-112 19h112m-28 -9h-53" strokeWidth="2" />
                <text x="0" y="6" stroke="none" textAnchor="middle" fill="#252935" fontFamily="monospace" fontSize="15" fontWeight="bold">POST</text>
              </g>}
            </svg>
          </span>
        ))}
      </Marquee>
    </div>
  );
}

export default function StampBook({ lang = "zh" }: { lang?: string }) {
  return (
    <div className="stamp-book">
      <style>{`
        .stamp-book {
          width: 100%; height: 100%; display: grid; place-items: center; overflow: hidden;
          position: relative; container-type: size; background: #f3e6cf;
        }
        .stamp-book > div {
          position: absolute; width: 120%; rotate: -7deg; font-size: min(4.4cqw,6.4cqh,36px);
        }
        .stamp-book [data-slot=marquee] { mask-image: none; padding-block: .42em; }
        .stamp-book [data-slot=marquee] > div { gap: 0; }
        .stamp-book [data-slot=marquee] > div > div { gap: .8em; padding-right: .8em; }
        .stamp-book .stamp-row:hover [data-slot=marquee] > div { animation-play-state: paused !important; }
        .stamp-book [data-stamp] {
          --tooth: radial-gradient(circle, #fffef7 66%, transparent 69%);
          display: block; width: 5.6em; height: 6em; padding: .42em; cursor: pointer;
          background: linear-gradient(#fffef7 0 0) center / calc(100% - .4em) calc(100% - .4em) no-repeat,
            var(--tooth) left top / .4em .4em repeat-x, var(--tooth) left bottom / .4em .4em repeat-x,
            var(--tooth) left top / .4em .4em repeat-y, var(--tooth) right top / .4em .4em repeat-y;
          filter: drop-shadow(.04em .12em .1em #6d471c36); user-select: none;
        }
        .stamp-book [data-stamp] svg { display: block; width: 100%; height: 100%; }
        .stamp-book [data-stamp]:hover { rotate: 4deg; scale: 1.05; }
        .stamp-book [data-stamp]:active { scale: .97; }
        .stamp-book .stamp-row:focus-visible { outline: 0; }
        .stamp-book .stamp-row:focus-visible [data-slot=marquee] > div {
          animation: none !important; margin-left: calc(50% - 22em);
        }
        .stamp-book .stamp-row:focus-visible [data-stamp]:nth-child(4) { outline: .13em solid #222a36; outline-offset: .13em; }
        @media (prefers-reduced-motion: no-preference) {
          html:not([data-reduce-motion=true]) .stamp-book [data-stamp] { transition: scale .18s, rotate .18s; }
        }
      `}</style>
      <div>
        <StampRow reverse={false} zh={lang === "zh"} />
        <StampRow reverse zh={lang === "zh"} />
      </div>
    </div>
  );
}
