import { useState } from "react";
import { Plane, Check } from "lucide-react";
import { TiltCard } from "@/registry/strata/motion/tilt-card";

export default function BoardingPass() {
  const [stamped, setStamped] = useState(false);
  return (
    <div className="ticket-desk">
      <style>{`
        .ticket-desk {
          display: grid; place-items: center; background: #ffdfc4; height: 100%;
          width: 100%; container-type: size; color: #211b19;
        }
        .ticket-desk > div {
          rotate: -7deg; font-size: min(4.65cqw, 7.9cqh); filter: drop-shadow(0 .8em .6em #89330836) drop-shadow(0 .16em .07em #68280626);
        }
        .ticket-desk .ticket-stock {
          width: 16.4em; border: 0; background: #fffaf1; box-shadow: none; border-radius: .62em;
          mask: radial-gradient(circle at 75% 0, transparent .45em, black .48em) top / 100% 51% no-repeat,
            radial-gradient(circle at 75% 100%, transparent .45em, black .48em) bottom / 100% 51% no-repeat;
        }
        .ticket-stock button { width: 100%; display: block; text-align: left; font-family: "Geist Variable", sans-serif; }
        .pass-head {
          padding: 0 1em; display: flex; align-items: center; justify-content: space-between;
          height: 2.8em; background: #ff5a24; color: #fff; font-size: .76em; font-weight: 650;
        }
        .pass-head span:last-child { font-size: .82em; margin-right: .4em; }
        .pass-logo { display: flex; align-items: center; gap: .4em; }
        .pass-logo svg { width: 1.25em; height: 1.25em; }
        .pass-data { height: 6.15em; display: flex; color: #28211e; }
        .pass-data > span:first-child { width: 75%; padding: .57em .9em .73em; }
        .pass-route { display: flex; align-items: center; justify-content: space-between; font-size: 1.92em; line-height: 1.17; font-weight: 740; letter-spacing: -.055em; }
        .pass-route svg { rotate: 45deg; width: .7em; height: .7em; }
        .pass-labels { display: flex; justify-content: space-between; font-size: .67em; line-height: 1.2; color: #685e56; }
        .pass-codes { font: 550 .62em/1 "Geist Mono Variable", monospace; display: flex; justify-content: space-between; margin-top: 1em; }
        .pass-stub { width: 25%; border-left: .09em dashed #ae9b8d; display: grid; place-items: center; }
        .pass-stub i {
          width: 51%; height: 76%; background: repeating-linear-gradient(#1f1915 0 .08em, transparent .08em .17em,
            #1f1915 .17em .39em,transparent .39em .48em,#1f1915 .48em .53em, transparent .53em .65em);
        }
        .pass-stamp {
          position: absolute; width: 3em; height: 3em; right: .52em; top: 3.6em; border: .18em double #eb421d;
          display: grid; place-items: center; background: #fff9edee; color: #eb421d; border-radius: 50%; rotate: 16deg;
        }
        .pass-stamp svg { width: 1.55em; height: 1.55em; stroke-width: 3; }
      `}</style>
      <TiltCard maxTilt={17} className="ticket-stock">
        <button type="button" aria-label="Boarding pass" aria-pressed={stamped} onClick={() => setStamped(!stamped)}>
          <span className="pass-head"><span className="pass-logo"><Plane fill="currentColor" />Kiln Air</span><span>ST 032</span></span>
          <span className="pass-data">
            <span>
              <span className="pass-route">HND <Plane fill="currentColor" /> CTS</span>
              <span className="pass-labels"><span>Tokyo</span><span>Sapporo</span></span>
              <span className="pass-codes"><span>08:30</span><span>GATE 05</span><span>12A</span></span>
            </span>
            <span className="pass-stub"><i /></span>
          </span>
          {stamped && <span className="pass-stamp"><Check /></span>}
        </button>
      </TiltCard>
    </div>
  );
}
