import { useState } from "react";
import { Pause, Play, SkipBack, SkipForward } from "lucide-react";
import { SpringPress } from "@/registry/strata/motion/spring-press";

// A silent transport control. The three LEDs show the selected track.
export default function SpringKeys() {
  const [track, setTrack] = useState(1);
  const [playing, setPlaying] = useState(false);
  const controls = [
    { label: "Previous", icon: SkipBack, action: () => setTrack((track + 2) % 3) },
    { label: playing ? "Pause" : "Play", icon: playing ? Pause : Play, action: () => setPlaying(!playing) },
    { label: "Next", icon: SkipForward, action: () => setTrack((track + 1) % 3) },
  ];
  return (
    <div className="transport-board">
      <style>{`
        .transport-board {
          width: 100%; height: 100%; display: grid; place-items: center; container-type: inline-size;
          background: linear-gradient(135deg, #f5f5f4 0%, #e8e8e6 68%, #e2e2df);
          color: #333331;
        }
        .transport-body {
          font-size: clamp(12px, 4.3cqw, 21px);
          position: relative; display: flex; gap: .7em; padding: .6em .63em .81em;
          border-radius: 1.28em; background: linear-gradient(153deg,#fffefa,#e1e0dc);
          box-shadow: inset 0 1px 1px #fff, 0 1px #cacac7, 0 .22em .12em #aaa9a6,
            0 .36em .18em #22221b2e, 0 .85em 1.1em -.15em #37312038, 0 1.7em 2.1em -.6em #25241f20;
        }
        .transport-body button {
          width: 3.64em; height: 3.5em; border-radius: .79em; display: grid; place-items: center;
          background: linear-gradient(145deg, #e7e6e1, #fafaf9 92%); position: relative;
          color: #3b3b39; box-shadow: inset 0 .12em .16em #fff, inset 0 -.09em .13em #0000000a,
            0 .19em .06em -.01em #cacac7, 0 .31em .08em #b6b5b0, 0 .22em 0 .13em #92918b,
            0 .16em .12em .2em #51504a, 0 .12em .05em .31em #cecdc9;
          transition: translate 90ms;
        }
        .transport-body > div:nth-child(2) button {
          background: linear-gradient(145deg,#ff5416,#ff773f); color: white;
          box-shadow: inset 0 .12em .16em #ff9d6a, inset 0 -.09em .13em #e94404,
            0 .19em .06em -.01em #f34f0c, 0 .31em .08em #c73c04, 0 .23em 0 .14em #b03906,
            0 .16em .12em .2em #672709, 0 .12em .05em .31em #cecdc9;
        }
        .transport-body > div button:active { translate: 0 .21em; box-shadow: 0 .08em 0 .11em #686661, 0 .02em .03em .25em #c7c7c5; }
        .transport-body button svg { width: 1.42em; height: 1.42em; stroke-width: 2.6; }
        .transport-lights { position: absolute; bottom: -1.85em; left: 50%; translate: -50%; display: flex; gap: .36em; }
        .transport-lights i { width: .34em; height: .34em; border-radius: 100%; background: #babab6; box-shadow: inset 0 1px 1px #0002, 0 1px #fffc; }
        .transport-lights i.on { background: #f65c20; box-shadow: 0 0 .32em #f9642557; }
        @media (prefers-reduced-motion:no-preference) {
          .transport-lights.playing i.on { animation: transport-blink 1s ease-in-out infinite alternate; }
        }
        @keyframes transport-blink { to { opacity: .4; } }
      `}</style>
      <div className="transport-body">
        {controls.map(({ label, icon: Icon, action }, i) => (
          <SpringPress key={i} hoverScale={1.02} tapScale={.94}>
            <button type="button" aria-label={label} title={label} onClick={action}><Icon fill="currentColor" /></button>
          </SpringPress>
        ))}
        <output className={"transport-lights" + (playing ? " playing" : "")} aria-label={"Track " + (track+1)}>
          {[0,1,2].map(n => <i key={n} className={track === n ? "on" : ""} />)}
        </output>
      </div>
    </div>
  );
}
