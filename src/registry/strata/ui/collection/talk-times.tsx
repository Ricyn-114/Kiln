"use client";

import * as React from "react";
import { Accordion } from "radix-ui";
import { Plus, Check } from "lucide-react";

const talks = [
  ["10:00","Signs of the city","Nora Lane","Studio A"],
  ["11:30","Books in motion","Leo Park","Theatre"],
  ["14:00","Making a typeface","Mia Chen","Studio B"],
  ["16:30","After the screen","Noah Yu","Theatre"],
];

export interface TalkTimesProps {
  lang?: string;
  title?: string;
  sessions?: string[][];
  onSave?: (times:string[])=>void;
}

export function TalkTimes({ title = "Design Week", sessions=talks, onSave }: TalkTimesProps) {
  const [saved,set]=React.useState<string[]>([]);
  const toggle=(time:string)=>{
    const next=saved.includes(time)?saved.filter(t=>t!==time):[...saved,time];
    set(next); onSave?.(next);
  };
  return <section className="talk-times">
    <style>{`
      .talk-times { container-type:inline-size; isolation:isolate; position:relative; width:100%; height:100%; aspect-ratio:1.5; overflow:hidden; font:500 1rem/1.2 "Inter Variable",sans-serif; }
      .talk-times * { box-sizing:border-box; }
      .talk-times :where(button) { background:none; font:inherit; color:inherit; border:0; padding:0; text-align:inherit; cursor:pointer; }
.talk-times button:focus-visible { outline:2px solid currentColor; outline-offset:-3px; }
      .talk-times { background:#ffd348; color:#23211b; }
      .talk-times .talk-panel { width:100%; height:100%; overflow:auto; padding:4cqw 5.8cqw; scrollbar-width:thin; }
      .talk-times header { display:flex; align-items:center; justify-content:space-between; margin-bottom:3.2cqw; font:710 7.3cqw/1 "Inter Tight Variable",sans-serif; letter-spacing:-.045em; }
      .talk-times header small { font:550 3.3cqw "Inter Variable",sans-serif; letter-spacing:-.03em; }
      .talk-times h3 { margin:0; }
      .talk-times h3 button { display:grid; align-items:center; grid-template-columns:16cqw 1fr 4cqw; width:100%; height:9.45cqw; font:580 4.3cqw "Inter Tight Variable",sans-serif; letter-spacing:-.025em; border-top:1px solid #33290a75; }
      .talk-times time { font:500 3.1cqw "Geist Mono Variable",monospace; }
      .talk-times svg { width:4cqw; height:4cqw; transition:transform .25s; }
      .talk-times [aria-expanded=true] svg { transform:rotate(45deg); }
      .talk-times .talk-extra { overflow:hidden; }
      .talk-times .talk-extra[data-state=open] { animation:talk-enter .24s ease-out; }
      .talk-times .talk-extra[data-state=closed] { animation:talk-leave .18s ease-out; }
      .talk-times .talk-extra > div { padding:0 0 2.1cqw 16cqw; display:flex; align-items:center; justify-content:space-between; font-size:3.1cqw; }
      .talk-times .talk-extra button { display:flex; align-items:center; justify-content:center; gap:.8cqw; min-width:16cqw; height:6cqw; background:#252318; color:#ffdf7e; border-radius:5cqw; }
      .talk-times .talk-extra svg { width:3cqw; }
      @keyframes talk-enter { from { height:0; opacity:0; } to { height:var(--radix-accordion-content-height); opacity:1; } }
      @keyframes talk-leave { from { height:var(--radix-accordion-content-height); } to { height:0; opacity:0; } }
      @media (prefers-reduced-motion:reduce) { .talk-times * { transition:none!important; animation:none!important; } }
    `}</style>
    <div className="talk-panel">
      <header>{title}<small>{saved.length} saved</small></header>
      <Accordion.Root type="single" collapsible defaultValue={sessions[1]?.[0]}>
        {sessions.map(([time,name,person,place])=><Accordion.Item value={time} key={time}>
          <Accordion.Header><Accordion.Trigger><time>{time}</time>{name}<Plus/></Accordion.Trigger></Accordion.Header>
          <Accordion.Content className="talk-extra"><div>
            {person} · {place}
            <button type="button" aria-pressed={saved.includes(time)} onClick={()=>toggle(time)}>
              {saved.includes(time)?<><Check/>Saved</>:"Save"}
            </button>
          </div></Accordion.Content>
        </Accordion.Item>)}
      </Accordion.Root>
    </div>
  </section>;
}

export default TalkTimes;
