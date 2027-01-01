import { useState } from "react";
import { Mail, MessageCircle, Music2 } from "lucide-react";
import { Dock } from "@/registry/strata/motion/dock";

export default function SummerDock() {
  const [active, setActive] = useState("");
  const date = new Date();
  const apps = [
    { id: "mail", label: "Mail", icon: <Mail strokeWidth={1.7} /> },
    { id: "calendar", label: "Calendar", icon: <span className="day-icon">{date.getDate()}</span> },
    { id: "music", label: "Music", icon: <Music2 fill="white" /> },
    { id: "photos", label: "Photos", icon: <span className="petals">
      {Array.from({length: 8}, (_, i) => <i key={i} style={{
        transform: "rotate(" + (i * 45) + "deg)", background: "hsl(" + (i * 45 + 23) + " 97% 61% / .86)"
      }} />)}
    </span> },
    { id: "chat", label: "Messages", icon: <MessageCircle fill="white" strokeWidth={0} /> },
  ];

  return (
    <div className="summer-desk" onPointerLeave={() => setActive("")}>
      <style>{`
        .summer-desk {
          height: 100%; width: 100%; position: relative; display: grid; place-items: center;
          background: radial-gradient(ellipse 92% 132% at -14% -30%,#fdd290 12%,#f67545 55%,transparent 55.5%),
            radial-gradient(ellipse 80% 165% at 118% 132%,#cee3ff,#5591df 60%,transparent 60.4%),
            linear-gradient(35deg,#172b5e,#3064a3 56%,#c2e9fb);
          container-type: inline-size;
        }
        .summer-desk .summer-tray {
          position: absolute; top: 60%; left: 50%; transform: translate(-50%, -50%);
          display: inline-flex; height: 62px; padding: 10px 11px; gap: 10px; border-radius: 20px;
          background: linear-gradient(130deg,#ffffff78,#ffffff45);
          backdrop-filter: blur(15px) saturate(1.35); border: 1px solid #ffffff9e;
          box-shadow: 0 12px 29px #0d291e33, inset 0 1px #ffffff4a;
        }
        .summer-tray button {
          position: relative; border: 0; border-radius: 25%; color: white;
          box-shadow: inset 0 1px 1.5px #ffffffa6, 0 1px 1px #0002, 0 3px 5px #19391530;
          background: linear-gradient(#2bbafd,#0863f5); transform-origin: center bottom;
        }
        .summer-tray button:nth-child(2) { background: linear-gradient(#ff5548 0 23%, white 24%, #fafafa); }
        .summer-tray button:nth-child(3) { background: linear-gradient(#ff6b80,#eb1540); }
        .summer-tray button:nth-child(4) { background: #fff; }
        .summer-tray button:nth-child(5) { background: linear-gradient(#7eed61,#12b846); }
        .summer-tray button > span, .summer-tray .petals { display: grid; place-items: center; width: 100%; height: 100%; position: relative; }
        .summer-tray button > span > svg { width: 68%; height: 68%; }
        .summer-tray .petals i { width: 27%; height: 41%; position: absolute; top: 8%; border-radius: 50%; transform-origin: 50% 103%; }
        .summer-tray .day-icon { margin-top: 21%; font: 500 22px/1 "Geist Variable",sans-serif; color: #222; }
        .summer-tray button:active { translate: 0 -5px; }
        .summer-desk output {
          position: absolute; bottom: calc(40% + 69px); padding: 3px 12px;
          border-radius: 8px; color: white; background: #101923ac; font: 500 13px/1.6 system-ui;
        }
        @container (max-width: 332px) { .summer-desk .summer-tray { gap: 7px; scale: .86; transform-origin: 0 0; } }
        @container (min-width: 490px) { .summer-desk .summer-tray { scale: 1.23; transform-origin: 0 0; } }
      `}</style>
      {active && <output>{active}</output>}
      <Dock className="summer-tray" magnification={58} distance={90}
        items={apps.map(a => ({ ...a, onClick: () => setActive(active === a.label ? "" : a.label) }))} />
    </div>
  );
}
