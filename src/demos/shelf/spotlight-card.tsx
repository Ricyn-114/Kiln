import { SpotlightCard } from "@/registry/strata/motion/spotlight-card";

export default function RecordSleeve() {
  return (
    <div className="record-sleeve">
      <style>{`
        .record-sleeve {
          container-type: size;
          height: 100%; width: 100%;
          background: #ead8b7;
          --color-accent: #d1e3ff;
        }
        .record-sleeve > .record {
          position: relative; padding: 0; border: none; border-radius: 0; height: 100%; width: 100%;
          background: repeating-radial-gradient(circle at 50% 58%, #ffffff0c 0 1px, #11131a16 1px 3px),
            conic-gradient(from 24deg at 50% 58%, #101115, #4c4c55 12%, #101115 19%, #101115 47%, #42424b 62%, #101115 69%);
        }
        .record-sleeve .record-label {
          position: absolute; top: 58cqh; left: 50%; translate: -50% -50%;
          display: grid; text-align: center; grid-template-rows: 1fr auto 1fr; align-items: center;
          height: min(67cqh, 52cqw); aspect-ratio: 1; border-radius: 50%;
          color: #291313; background: #ff692e;
          box-shadow: inset 0 0 0 5px #ff692e, inset 0 0 0 6px #54151099, 0 0 0 5px #101115;
        }
        .record-label em { font: italic 500 min(14cqh, 11cqw)/1 Georgia, serif; letter-spacing: -.06em; margin-top: .55em; }
        .record-label i { height: 4cqh; aspect-ratio: 1; justify-self: center; border-radius: 50%; background: #151418; }
        .record-label span { font: 500 min(4.8cqh, 3.75cqw)/1.2 system-ui, sans-serif; letter-spacing: .09em; margin-top: -.8em; }
      `}</style>
      <SpotlightCard radius={175} intensity={.55} className="record">
        <div className="record-label"><em>Kiln</em><i /><span>SIDE A<br/>33 ⅓ RPM</span></div>
      </SpotlightCard>
    </div>
  );
}
