import { useState } from "react";
import { ArrowRight, TrainFront } from "lucide-react";
import { TextScramble } from "@/registry/strata/motion/text-scramble";

const trains = [
  { town: "札幌", code: "SAPPORO", time: "08:32", platform: 2 },
  { town: "盛冈", code: "MORIOKA", time: "09:05", platform: 4 },
  { town: "小田原", code: "ODAWARA", time: "09:17", platform: 1 },
  { town: "钏路", code: "KUSHIRO", time: "10:21", platform: 6 },
];

export default function Departures({ lang = "zh" }: { lang?: string }) {
  const zh = lang === "zh";
  const [index, setIndex] = useState(0);
  const { town, code, time, platform } = trains[index];
  const next = zh ? "下一班" : "Next train";
  return (
    <div className="flap-board">
      <style>{`
        .flap-board { width: 100%; height: 100%; overflow: hidden; container-type: size; display: grid; place-items: center; background: #ffcd43; }
        .flap-board button {
          position: relative; isolation: isolate; cursor: pointer; color: #fffdf1; background: #212222; text-align: left;
          font: 550 min(4.85cqw, 7.55cqh, 35px)/1.2 "Geist Variable",system-ui,sans-serif;
          padding: .82em .95em .73em; border-radius: .48em;
          box-shadow: inset 0 .07em .06em #ffffff47, 0 .23em #100f0f, 0 .72em .82em -.35em #68340066;
        }
        .flap-board button::before, .flap-board button::after {
          content: ""; position: absolute; width: .5em; height: 50cqh; bottom: 100%; left: 2em;
          background: linear-gradient(90deg,#191919,#575655 55%,#242321 87%); border-bottom: .25em solid #191919;
        }
        .flap-board button::after { left: auto; right: 2em; }
        .flap-board button:focus-visible { outline: .17em solid #8a330a; outline-offset: .32em; }
        .flap-board .board-row, .flap-board .board-row > span { display: flex; align-items: center; gap: .52em; }
        .flap-board .board-row { justify-content: space-between; padding-inline: .18em; font-size: max(.89em,12px); }
        .flap-board .board-row svg { width: 1.25em; height: 1.25em; }
        .flap-board .board-row time { color: #ffcf42; font: 650 1.23em/1 "Geist Mono Variable",monospace; }
        .flap-board .flaps {
          position: relative; display: grid; grid-auto-flow: column; grid-auto-columns: 1em; height: 1.29em;
          background: #101111; padding-block: .07em; margin-block: .31em; font-size: 2.1em; border-radius: .1em;
        }
        .flap-board .flaps i {
          margin: 0 .045em; border-radius: .085em; background: linear-gradient(#404042 50%,#333336 50%);
          box-shadow: inset 0 .035em .025em #ffffff1a, 0 .035em #080808;
        }
        .flap-board .station {
          position: absolute; inset: 0; white-space: nowrap; font: 660 1em/1.29 "Geist Mono Variable",monospace;
          letter-spacing: calc(1em - 1ch); text-indent: calc((1em - 1ch) / 2); text-shadow: 0 .035em .06em #0005;
        }
        .flap-board .flaps::after {
          content: ""; position: absolute; left: 0; right: 0; top: 50%; height: .04em; background: #0c0c0cce; pointer-events: none;
        }
        .flap-board .board-row b {
          display: grid; place-items: center; background: #ffcf42; color: #212222;
          border-radius: .16em; width: 1.4em; height: 1.4em; font-weight: 760;
        }
        .flap-board .board-row .next { color: #ffcf42; }
        .flap-board button:hover .next { color: white; }
        .flap-board button:active .next svg { translate: .22em 0; }
        @media (prefers-reduced-motion: no-preference) {
          html:not([data-reduce-motion=true]) .flap-board button:hover .next svg { translate: .18em 0; transition: translate .15s; }
        }
      `}</style>
      <button type="button" onClick={() => setIndex(i => (i + 1) % trains.length)} aria-label={next}>
        <span className="board-row">
          <span><TrainFront aria-hidden="true" />{zh ? town : "Departures"}</span>
          <time>{time}</time>
        </span>
        <span className="flaps" aria-hidden="true">
          {Array.from(code, (_, i) => <i key={i} />)}
          <TextScramble className="station" text={code} speed={36} />
        </span>
        <span className="board-row">
          <span>{!zh && "Platform"}<b>{platform}</b>{zh && "号站台"}</span>
          <span className="next">{next}<ArrowRight aria-hidden="true" /></span>
        </span>
      </button>
      <output className="sr-only">{time} {zh ? town + " " + platform + " 号站台" : code + " Platform " + platform}</output>
    </div>
  );
}
