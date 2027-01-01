"use client";

import * as React from "react";
import { Pause, Play, RotateCcw } from "lucide-react";

export interface FocusTimerProps {
  minutes?: number;
  onFinish?: () => void;
  onMinutesChange?: (value: number) => void;
  lang?: string;
}

const segments = ["abcdef", "bc", "abdeg", "abcdg", "bcfg", "acdfg", "acdefg", "abc", "abcdefg", "abcdfg"];
const bars = [
  "3,2 5,0 19,0 21,2 18.5,4.5 5.5,4.5",
  "22,3 24,5 24,17 22,19.5 19.5,17 19.5,5.5",
  "22,20.5 24,23 24,35 22,37 19.5,34.5 19.5,23",
  "3,38 5.5,35.5 18.5,35.5 21,38 19,40 5,40",
  "2,20.5 4.5,23 4.5,34.5 2,37 0,35 0,23",
  "2,3 4.5,5.5 4.5,17 2,19.5 0,17 0,5",
  "3,20 5.5,17.75 18.5,17.75 21,20 18.5,22.25 5.5,22.25",
];

function Display({ seconds, running }: { seconds: number; running: boolean }) {
  const digits = [Math.floor(seconds / 60), seconds % 60].map(n => String(n).padStart(2, "0"));
  return <div className="st-time-lcd" role="timer" aria-label={digits.join(":")}>
    <svg aria-hidden="true" viewBox="0 0 120 42" fill="currentColor">
      {digits.join("").split("").map((n, i) => (
        <g key={i} transform={`translate(${[0,28,68,96][i]} 1)`}>
          {bars.map((points, j) => <polygon key={j} points={points}
            opacity={segments[Number(n)].includes("abcdefg"[j]) ? 1 : 0.046} />)}
        </g>
      ))}
      <g opacity={!running || seconds % 2 ? 1 : .1}><circle cx="60" cy="14" r="2.65"/><circle cx="60" cy="28" r="2.65"/></g>
    </svg>
  </div>;
}

const clamp = (n: number) => Math.max(1, Math.min(Math.round(n), 60));

export function FocusTimer({ minutes = 25, lang = "zh", onFinish, onMinutesChange }: FocusTimerProps) {
  const zh = lang === "zh";
  const [duration, setDuration] = React.useState(clamp(minutes));
  const [seconds, setSeconds] = React.useState(duration * 60);
  const [deadline, setDeadline] = React.useState<number | null>(null);
  const drag = React.useRef<{ y: number; value: number } | null>(null);
  const finish = React.useRef(onFinish);
  const remaining = React.useRef(0);
  const running = deadline !== null;
  React.useEffect(() => { finish.current = onFinish; }, [onFinish]);
  React.useEffect(() => {
    setDeadline(null);
    setDuration(clamp(minutes));
    setSeconds(clamp(minutes) * 60);
    remaining.current = 0;
  }, [minutes]);
  React.useEffect(() => {
    if (deadline === null) return;
    const tick = () => {
      const left = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      setSeconds(left);
      if (!left) {
        window.clearInterval(id);
        setDeadline(null);
        remaining.current = 0;
        finish.current?.();
      }
    };
    const id = window.setInterval(tick, 150);
    return () => window.clearInterval(id);
  }, [deadline]);

  function reset(value: number) {
    setDeadline(null);
    setDuration(value);
    setSeconds(value * 60);
    remaining.current = 0;
    if (value !== duration) onMinutesChange?.(value);
  }
  function toggle() {
    if (deadline !== null) {
      remaining.current = Math.max(0, deadline - Date.now());
      setDeadline(null);
    } else {
      const ms = remaining.current || (seconds || duration * 60) * 1000;
      setSeconds(Math.ceil(ms / 1000));
      setDeadline(Date.now() + ms);
    }
  }
  const toggleText = running ? zh ? "暂停计时" : "Pause timer" : zh ? "开始计时" : "Start timer";
  const dial = zh ? "上下拖动设定分钟数" : "Drag vertically to set minutes";
  return <div className="st-focus" data-active={running}>
    <style>{`
      .st-focus { width:100%; height:100%; aspect-ratio:1.5; display:grid; place-items:center; container-type:inline-size; background:linear-gradient(128deg,#f3f3f1 0%,#e4e4e2 55%,#d7d8d7 100%); color:#343532; user-select:none; font:500 14px "Inter Variable",Arial,sans-serif; }
      .st-timer { width:72%; max-width:464px; font-size:min(1cqw,6.45px); border-radius:6.2em; padding:4.3em 4.6em 4.6em; box-sizing:border-box; background:linear-gradient(145deg,#fafaf9,#e5e5e3); border:.18em solid #eeefee;
        box-shadow:inset .25em .37em .4em #fff, inset -.28em -.34em .3em #cfcfcd, 0 .12em .16em #939390,0 .74em .31em #bdbebc,0 1em .95em -.22em #3d3b3650,1em 3.8em 5.8em -1em #2d2c2c3f,2.7em 6.9em 10em -5em #33333336; }
      .st-timer-top { display:flex; align-items:center; gap:1.7em; padding:0 .8em; margin-bottom:2.6em; }
      .st-timer-top i { width:1.8em; height:1.8em; border-radius:50%; background:#ff581c; box-shadow:inset 0 .27em .5em #7d2c0670, 0 .2em .2em #fff; }
      .st-focus[data-active=true] .st-timer-top i { background:#73c336; box-shadow:0 0 1.9em #61da2890,inset 0 .26em .35em #47821488; }
      .st-timer-top strong { font:740 2.3em/1 "Inter Variable",Arial,sans-serif; letter-spacing:.16em; color:#63635e; }
      .st-timer-grill { margin-left:auto; width:12em; height:2.8em; display:flex; justify-content:space-between; align-items:center; }
      .st-timer-grill b { background:#90908c; width:.66em; height:100%; border-radius:1em; box-shadow:inset 0 .32em .35em #30312f99,.2em .1em .1em #fff; }
      .st-instrument { display:grid; grid-template-columns: 1.7fr 1fr; gap:4em; align-items:center; }
      .st-time-lcd { padding:2.7em 2.8em; border-radius:2.65em; border:.62em solid #3d3e37; box-shadow:inset .3em .8em 1em #24271d62, 0 .32em .34em #fff, 0 -.32em .38em #aaa; background:linear-gradient(150deg,#b4b8a9,#d2d6c3); color:#272920; }
      .st-time-lcd svg { display:block; width:100%; filter:drop-shadow(.1em .24em .1em #393d3530); }
      .st-timer-keys { margin-top:3.25em; display:grid; grid-template-columns:1fr 1.94fr; gap:1.65em; }
      .st-timer-keys button { margin:0; padding:0; border:0; font-size:inherit; color:#494a44; border-radius:2em; height:8.2em; display:grid; place-items:center;
        background:linear-gradient(#fcfcfa,#dfdfdc); box-shadow:inset 0 .3em .24em #ffffffad,0 .47em .14em #b6b5b1,0 .31em 0 .8em #a2a29e,0 .89em .35em .53em #fff,0 1.6em 1.5em .22em #21231d28; cursor:pointer; }
      .st-timer-keys button:last-child { color:white; background:linear-gradient(#ff7639,#fb5013); box-shadow:inset 0 .33em .27em #ff9c71,0 .48em .14em #cd3905,0 .31em 0 .8em #a6a5a0,0 .89em .35em .53em #fff,0 1.6em 1.5em .22em #21231d28; }
      .st-timer-keys button:hover { filter:brightness(1.045); }
      .st-timer-keys button:active { transform:translateY(.4em); filter:brightness(.96); }
      .st-timer-keys svg { width:4.45em; height:4.45em; }
      .st-dial { position:relative; aspect-ratio:1; border-radius:50%; touch-action:none; cursor:ns-resize; display:grid; place-items:center; outline-offset:1em; }
      .st-dial > svg { position:absolute; inset:0; width:100%; height:100%; }
      .st-dial-wheel { width:78%; aspect-ratio:1; border-radius:50%; position:relative; background:repeating-conic-gradient(#c0c0bc 0 2deg,#f9f9f6 2deg 4deg);
        box-shadow:inset .38em .36em .36em #fff, inset -.4em -.7em .45em #7977714d,0 .6em .3em #8b8b85,0 .85em .75em #24241b4f,1em 2.15em 2.8em #27271a3d; }
      .st-dial-wheel:before { content:""; position:absolute; inset:5%; border-radius:50%; background:linear-gradient(135deg,#fafaf8,#e5e4e1); box-shadow:inset .4em .44em .55em #fff, inset -.4em -.38em .42em #bcbcb7; }
      .st-dial-wheel span { position:absolute; inset:10%; transition: transform .1s linear; }
      .st-dial-wheel span:after { content:""; position:absolute; top:3%; left:46%; width:8%; height:30%; background:#454640; border-radius:1em; box-shadow:0 .18em .13em #fff; }
      .st-minutes { text-align:center; font-size:2.15em; color:#6b6b66; letter-spacing:.125em; font-weight:650; margin-top:1.4em; }
    `}</style>
    <section className="st-timer" aria-label={zh ? "专注计时器" : "Focus timer"}>
      <div className="st-timer-top">
        <i /><strong>{!seconds ? "DONE" : running ? "IN FOCUS" : seconds < duration * 60 ? "PAUSED" : "FOCUS"}</strong>
        <div className="st-timer-grill" aria-hidden="true">{Array.from({length:9}, (_,i) => <b key={i} />)}</div>
      </div>
      <div className="st-instrument">
        <div>
          <Display seconds={seconds} running={running} />
          <div className="st-timer-keys">
            <button type="button" aria-label={zh ? "重置计时" : "Reset timer"} onClick={() => reset(duration)}>
              <RotateCcw strokeWidth={2.5} />
            </button>
            <button type="button" aria-label={toggleText} title={toggleText} onClick={toggle}>
              {running ? <Pause fill="currentColor"/> : <Play fill="currentColor"/>}
            </button>
          </div>
        </div>
        <div>
          <div role="slider" tabIndex={0} aria-label={dial} title={dial} aria-valuenow={duration} aria-valuemin={1} aria-valuemax={60}
            className="st-dial" onPointerDown={e => {
              drag.current = { y: e.clientY, value: duration };
              e.currentTarget.setPointerCapture(e.pointerId);
            }}
            onPointerMove={e => {
              if (!drag.current || !e.currentTarget.hasPointerCapture(e.pointerId)) return;
              const value = clamp(drag.current.value + (drag.current.y - e.clientY) / 3);
              if (value !== duration) reset(value);
            }}
            onLostPointerCapture={() => { drag.current = null; }}
            onKeyDown={e => {
              const keys: Record<string, number> = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1, PageUp: 5, PageDown: -5, Home: -60, End: 60 };
              if (e.key in keys) { e.preventDefault(); reset(clamp(duration + keys[e.key])); }
            }}>
            <svg viewBox="0 0 100 100" aria-hidden="true">
              {Array.from({length:31},(_,i)=><path key={i} d={i%5 ? "M50 2v4" : "M50 0v7"} stroke={i%5 ? "#aaa9a4" : "#666661"} strokeWidth={i%5 ? 1.25 : 2} transform={`rotate(${-145 + i*290/30} 50 50)`}/>)}
            </svg>
            <div className="st-dial-wheel"><span style={{transform:`rotate(${-145 + (duration - 1) * 290/59}deg)`}}/></div>
          </div>
          <div className="st-minutes">{duration} MIN</div>
        </div>
      </div>
    </section>
  </div>;
}

export default FocusTimer;
