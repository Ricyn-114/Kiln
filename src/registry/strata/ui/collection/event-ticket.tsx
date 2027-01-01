"use client";

import * as React from "react";

export interface EventTicketProps {
  title?: string;
  date?: string;
  time?: string;
  venue?: string;
  saved?: boolean;
  onSave?: (saved: boolean) => void;
  lang?: string;
}

/** A local RSVP toggle. Connect onSave to the application's own calendar or API. */
export function EventTicket({ title = "Forms in Motion", date = "08.24", time = "19:30", venue = "Studio 04", saved, onSave, lang = "zh" }: EventTicketProps) {
  const [starred, setStarred] = React.useState(false);
  const added = saved ?? starred;
  const zh = lang === "zh";
  return <div className="st-event">
    <style>{`
      .st-event { width:100%; height:100%; aspect-ratio:1.5; overflow:hidden; container-type:inline-size; display:grid; place-items:center; background:#242322; color:#21221f; }
      .st-ticket { position:relative; display:flex; width:84%; aspect-ratio:1.96; background:#f3eddb; border-radius:.7em; font:500 1cqw/1.1 "Inter Tight Variable","Kiln SC",Arial,sans-serif; transform:rotate(-5deg); box-shadow:0 .5em 1em #0003,0 4em 6em -1.6em #000a; transition:transform .38s; }
      .st-ticket:hover { transform:rotate(-1deg) translateY(-1em); }
      .st-ticket-info { display:flex; flex-direction:column; justify-content:space-between; position:relative; flex:1; overflow:hidden; isolation:isolate; background:#ff5933; padding:3.5em 3.85em; border-radius:.7em 0 0 .7em; }
      .st-ticket-info strong { font-size:7.15em; line-height:.91; font-weight:690; letter-spacing:-.06em; max-width:64%; overflow-wrap:anywhere; }
      .st-ticket-info time { font-weight:600; font-size:4em; letter-spacing:-.035em; }
      .st-ticket-info footer { display:flex; gap:2.5em; align-items:center; }
      .st-ticket-info footer span { font-size:3em; font-weight:540; }
      .st-ticket-info svg { position:absolute; width:48%; right:-11%; top:2%; z-index:-1; }
      .st-ticket-stub { width:26%; display:flex; flex-direction:column; align-items:center; justify-content:space-around; position:relative; border-left:.35em dashed #39302b9c; }
      .st-ticket-stub:before,.st-ticket-stub:after { content:""; position:absolute; width:4em; height:4em; left:-2.17em; background:#242322; border-radius:50%; }
      .st-ticket-stub:before { top:-2em; }
      .st-ticket-stub:after { bottom:-2em; }
      .st-ticket-stub svg { width:62%; height:46%; }
      .st-ticket-stub button { position:relative; cursor:pointer; border:.38em solid; padding:0; color:inherit; background:none; width:78%; height:8.5em; border-radius:6em; font-size:inherit; font-family:inherit; margin:0; transition:transform .28s,background .2s; }
      .st-ticket-stub button span { white-space:nowrap; font-weight:650; font-size:3.05em; letter-spacing:-.02em; }
      .st-ticket-stub button:hover { background:#282420; color:#f3eddb; border-color:#282420; }
      .st-ticket-stub button[aria-pressed=true] { color:#b8351b; background:none; border:.65em double currentColor; transform:rotate(-12deg) scale(1.1); }
      .st-ticket:hover .st-ticket-info svg { transform:rotate(-9deg); }
      .st-ticket-info svg { transition:transform .44s; }
    `}</style>
    <article className="st-ticket">
      <div className="st-ticket-info">
        <time>{date}</time>
        <strong>{title}</strong>
        <svg viewBox="-40 -45 80 100" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
          {Array.from({length:19}, (_,i) => <ellipse key={i} rx="17" ry="39" transform={"rotate("+(i*8)+") translate(0 -4)"}/>)}
        </svg>
        <footer><span>{time}</span><span>{venue}</span></footer>
      </div>
      <div className="st-ticket-stub">
        <svg viewBox="0 0 50 75" fill="currentColor" aria-hidden="true" preserveAspectRatio="none">
          {Array.from({length:25}, (_,i) => <rect key={i} y={i*3} height={[1,1.5,2.25,1,.8,1.7][i%6]} width="50"/>)}
        </svg>
        <button type="button" aria-pressed={added} onClick={() => { setStarred(!added); onSave?.(!added); }}>
          <span>{added ? zh ? "已标记" : "Saved" : zh ? "想参加" : "Save"}</span>
        </button>
      </div>
    </article>
  </div>;
}
export default EventTicket;
