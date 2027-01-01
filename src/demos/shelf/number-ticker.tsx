import { useState } from "react";
import { Footprints, RotateCcw } from "lucide-react";
import { NumberTicker } from "@/registry/strata/motion/number-ticker";

export default function PocketSteps({ lang = "zh" }: { lang?: string }) {
  const zh = lang === "zh";
  const [steps, setSteps] = useState(4623);
  const reset = zh ? "步数归零" : "Reset steps";
  const label = zh ? "步数" : "Steps";
  const add = zh ? "增加 500 步" : "Add 500 steps";
  return (
    <div className="pocket-steps">
      <style>{`
        .pocket-steps {
          display: grid; place-items: center; width: 100%; height: 100%; container-type: size;
          background: #d2ebd0; color: #20352d;
        }
        .pocket-steps .case {
          font-size: min(4.55cqw, 7.5cqh, 34px); position: relative; isolation: isolate;
          display: flex; align-items: center; gap: 1.05em; padding: 1.18em 1.16em 1.24em 1.1em;
          background: linear-gradient(160deg, #405954, #243733 75%); border-radius: 2.1em;
          box-shadow: inset 0 .11em .16em #a8c6b790, inset 0 -.12em .12em #11201d,
            0 .3em .02em #142826, 0 .43em .06em #253833, 0 .56em .32em #0c332c52, .36em 1.18em 1.5em -.2em #2248374f;
        }
        .pocket-steps .case::before {
          content: ""; position: absolute; left: 3.8em; bottom: 100%; width: 7.6em; height: .6em;
          border-radius: .25em .25em 0 0; background: repeating-linear-gradient(90deg,#253a35 0 .13em,#1b2c29 .13em .24em);
          box-shadow: inset 0 .11em .08em #5f766d, inset 0 -.18em .15em #0b1514;
        }
        .pocket-steps .display {
          display: grid; align-content: space-between; width: 10.9em; height: 5.58em; padding: .66em .78em .55em;
          background: #bed0ac; border-radius: 1em; border: .18em solid #122421;
          box-shadow: 0 .09em .08em #b4d4c172, 0 -.06em .06em #0b1412, inset .12em .24em .35em #1f36354f;
        }
        .pocket-steps .display > span:first-child {
          display: flex; align-items: center; gap: .35em; font: 650 max(11px,.83em)/1.1 "Geist Variable",system-ui,sans-serif;
        }
        .pocket-steps .display svg { width: 1.18em; height: 1.18em; stroke-width: 2.6; rotate: 24deg; }
        .pocket-steps output { text-align: right; line-height: 1; }
        .pocket-steps .display .digits {
          font: 620 2.58em/1.06 "Geist Mono Variable",monospace; letter-spacing: -.06em;
          text-shadow: .025em .045em #2f49332b; font-variant-numeric: tabular-nums;
        }
        .pocket-steps .buttons { display: grid; justify-items: center; gap: .8em; }
        .pocket-steps button {
          font: 760 1em/1 "Geist Variable",sans-serif; display: grid; place-items: center; cursor: pointer;
          width: 3.36em; height: 3.36em; color: #432904; border-radius: 50%; background: #ffb637;
          box-shadow: inset .07em .12em .12em #fff8, inset -.08em -.13em .21em #602b0933,
            0 .16em .02em #c5731f, 0 .16em 0 .15em #101e1a, 0 .25em .04em .16em #91aa9b48;
        }
        .pocket-steps button:last-child {
          height: max(24px,1.55em); width: 2.64em; border-radius: 2em; color: #102420; background: #c0cdc1;
          box-shadow: inset 0 .12em .1em #ffffffe0, 0 .13em #78897c, 0 .12em 0 .12em #101e1a;
        }
        .pocket-steps button:last-child svg { width: .94em; height: .94em; stroke-width: 2.7; }
        .pocket-steps button:enabled:hover { filter: brightness(1.1); }
        .pocket-steps button:enabled:active { translate: 0 .13em; box-shadow: 0 0 0 .14em #101e1a, inset 0 .11em .22em #0002; }
        .pocket-steps button:focus-visible { outline: .14em solid white; }
        .pocket-steps button:disabled { opacity: .52; cursor: default; }
      `}</style>
      <div className="case">
        <div className="display">
          <span><Footprints aria-hidden="true" />{label}</span>
          <output aria-label={label}>
            <span aria-hidden="true"><NumberTicker className="digits" value={steps} stiffness={140} damping={24} /></span>
            <span className="sr-only">{steps}</span>
          </output>
        </div>
        <div className="buttons">
          <button type="button" aria-label={add} title={add} disabled={steps === 99999}
            onClick={() => setSteps(n => Math.min(n + 500, 99999))}>+500</button>
          <button type="button" aria-label={reset} title={reset} disabled={steps === 0} onClick={() => setSteps(0)}>
            <RotateCcw aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
