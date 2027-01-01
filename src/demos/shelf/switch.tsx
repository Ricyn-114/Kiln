import { useState } from "react";
import { Switch } from "@/registry/strata/ui/switch";

export default function DayNight() {
  const [night, setNight] = useState(false);
  return (
    <div className="sky-case" data-night={night}>
      <style>{`
        .sky-case {
          display: grid; place-items: center; width: 100%; height: 100%; container-type: inline-size;
          background: #deebf8; transition: background .55s;
        }
        .sky-case[data-night=true] { background: #21283e; }
        .sky-case .sky-switch {
          font-size: clamp(12px, 4.2cqw, 24px); display: flex; align-items: center; position: relative;
          width: 10.4em; height: 4.9em; border: 0; padding: .42em; overflow: hidden; border-radius: 4em;
          background: linear-gradient(#458acb, #78bcef); isolation: isolate;
          box-shadow: inset 0 .18em .44em #17457279, inset 0 0 .12em .05em #1030564d, 0 .11em .06em #ffffffda, 0 .36em 1em -.6em #476d96a8;
        }
        .sky-switch::before, .sky-switch::after {
          content: ""; position: absolute; inset: 0; z-index: -1; transition: transform .6s, opacity .45s;
        }
        .sky-switch::before {
          background:
            radial-gradient(circle at 93% 79%,#fff 20%,transparent 20.5%),
            radial-gradient(circle at 76% 95%,#fff 16%,transparent 16.5%),
            radial-gradient(circle at 57% 109%,#fff 15%,transparent 15.6%),
            radial-gradient(circle at 38% 116%,#fff 15%,transparent 15.6%),
            radial-gradient(circle at 98% 54%,#d1e5f9 19%,transparent 19.6%),
            radial-gradient(circle at 81% 78%,#d1e5f9 18%,transparent 18.6%),
            radial-gradient(circle at 64% 88%,#d1e5f9 18%,transparent 18.6%),
            radial-gradient(circle at 46% 100%,#d1e5f9 15%,transparent 15.6%);
        }
        .sky-switch::after {
          opacity: 0; transform: translateY(-100%);
          background:
            radial-gradient(circle at 14% 55%,white .07em,transparent .09em),
            radial-gradient(circle at 28% 28%,white .12em,transparent .14em),
            radial-gradient(circle at 43% 68%,white .09em,transparent .11em),
            radial-gradient(circle at 24% 75%,#ccd7ff .055em,transparent .08em),
            radial-gradient(circle at 49% 22%,#ccd7ff .06em,transparent .08em),
            radial-gradient(circle at 36% 47%,white .045em,transparent .07em),
            linear-gradient(#12152c,#2a3659);
        }
        .sky-switch[data-state=checked]::before { transform: translateY(100%); }
        .sky-switch[data-state=checked]::after { transform: translateY(0); opacity: 1; }
        .sky-switch > span {
          display: block; width: 4.06em; height: 4.06em; border-radius: 100%; translate: 0; transition: translate .48s cubic-bezier(.52,0,.19,1.12);
          background: #ffcc42;
          box-shadow: inset .1em .15em .13em #fff9, inset -.08em -.1em .14em #cb8d15a6,
            0 .15em .28em #18395b66, 0 0 0 .8em #ffffff24, 0 0 0 1.62em #ffffff1c, 0 0 0 2.48em #ffffff11;
        }
        .sky-switch > span[data-state=checked] {
          translate: 5.5em;
          background: radial-gradient(circle at 34% 64%,#9ba6bf 13%,transparent 14%),
            radial-gradient(circle at 65% 32%,#a7b1c8 12%,transparent 13%),
            radial-gradient(circle at 74% 69%,#9ba6bf 7%,transparent 8%),#e1e6ef;
          box-shadow: inset .08em .12em .14em #fff, inset -.08em -.13em .13em #969fb7,
            0 .15em .38em #13122873, 0 0 0 .8em #ffffff24, 0 0 0 1.62em #ffffff16, 0 0 0 2.48em #ffffff09;
        }
        @media (prefers-reduced-motion: reduce) { .sky-case, .sky-switch::before, .sky-switch::after, .sky-switch > span { transition: none; } }
      `}</style>
      <Switch aria-label="Night mode" className="sky-switch" checked={night} onCheckedChange={setNight} />
    </div>
  );
}
