import { useState } from "react";
import { DraggableList, type DraggableItem } from "@/registry/strata/motion/draggable-list";

const tracks = [
  { id: "morning", label: "Morning Dew", meta: "3:27" },
  { id: "noon", label: "Tangerine", meta: "4:02" },
  { id: "night", label: "After Hours", meta: "2:48" },
];

export default function Queue() {
  const [items, setItems] = useState<DraggableItem[]>(() => tracks.map(track => ({
    ...track, icon: <i className={"sleeve " + track.id} aria-hidden="true" />,
  })));
  return (
    <div className="queue-paper">
      <style>{`
        .queue-paper {
          height: 100%; width: 100%; display: grid; place-items: center; container-type: size;
          background: #eeedf4; font-family: "Geist Variable", system-ui, sans-serif;
        }
        .queue-paper .queue { width: min(76cqw, 310px); gap: clamp(6px, 3cqh, 11px); }
        .queue-paper .queue li {
          position: relative; display: flex; align-items: center; gap: 11px;
          height: clamp(41px, 21cqh, 58px); border-radius: 10px; padding-inline: 11px 15px;
          color: #28282c; font-size: clamp(13px, 3.8cqw, 16px); background: #fff; border: 1px solid #11152b0c;
          box-shadow: 0 1px 1px #1b14360a, 0 3px 7px -2px #20154312; user-select: none;
        }
        .queue-paper .queue li:active { box-shadow: 0 5px 20px #25154926; }
        .queue-paper .queue li svg { color: #9a9ba3; width: 17px; height: 17px; }
        .queue-paper .queue li > span:last-child { color: #777880; font: 400 12px/1.5 "Geist Variable", system-ui, sans-serif; }
        .queue-paper .sleeve { width: 2.18em; aspect-ratio: 1; border-radius: 5px; flex-shrink: 0; }
        .sleeve.morning { background: repeating-linear-gradient(45deg,#246390 0 2px,#c3eced 2px 4px); }
        .sleeve.noon { background: radial-gradient(ellipse at 50% 100%, #ed4821 38%, #ffab4b 39% 49%, #fdd189 50% 55%, transparent 56%), #ffc5aa; }
        .sleeve.night { background: radial-gradient(circle at 48% 46%, #2b254a 28%, transparent 30%),radial-gradient(circle at 58% 38%, #ecf7ff 28%, transparent 30%),linear-gradient(#121730,#43396e 65%,#8093cf); }
        @container (max-width: 330px) { .queue-paper .queue { width: 85cqw; } }
        @container (min-width: 510px) and (min-height: 320px) {
          .queue-paper .queue { width: min(64cqw, 435px); gap: 13px; }
          .queue-paper .queue li { height: clamp(63px, 17cqh, 82px); padding-inline: 18px 23px; gap: 16px; border-radius: 14px; font-size: 18px; }
          .queue-paper .queue li > span:last-child { font-size: 15px; }
          .queue-paper .queue li svg { width: 21px; height: 21px; }
          .queue-paper .sleeve { width: 2.42em; }
        }
      `}</style>
      <DraggableList className="queue" items={items} onReorder={setItems} />
    </div>
  );
}
