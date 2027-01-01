"use client";

import * as React from "react";
import { ArrowLeft, ArrowUpRight, List, X } from "lucide-react";
import { CoverReel, type CoverSlide } from "@/registry/strata/ui/collection/cover-reel";

export interface PhotoStory extends CoverSlide {
  date: string;
  heading: string;
  intro: string;
  paragraphs: string[];
}

interface PhotoJournalProps {
  title?: string;
  stories?: PhotoStory[];
  lang?: "zh" | "en";
  className?: string;
  onRead?: (story: PhotoStory) => void;
}

function photoStories(zh: boolean): PhotoStory[] {
  const notes = [
    ["a", "#eee4ca", "#272520", "Aperture", "03.18", "开口有多大", "Open counters",
      "把小写 a 缩到 12 像素。先看中间那块白，再看边缘的黑。", "Set a lowercase a at twelve pixels. Look at the space inside it first.",
      "字母里的空白也有重量。把字重向右拖一点，窄的部分会先连起来。选正文字体时，可以从这几个最容易糊掉的地方看起。","At small sizes, tight spaces close up before broad ones. Compare the tiny white spaces when picking a text face."],
    ["g", "#604597", "#f1dae5", "Ear", "04.02", "耳朵朝向哪边", "A tiny ear",
      "小写 g 右上角有一笔叫作耳朵。短短一截，往往能认出整套字。", "A lowercase g has an ear. Its shape can give away a whole typeface.",
      "试着打出一排不同字体的 g。有的圆，有的平，有的几乎成了一滴墨。大字号标题里，这点区别很容易被注意到。","Set a row of different g’s. Some have a flat stroke, others a droplet. Watch the ear at headline size."],
    ["&", "#fae797", "#9d321e", "Ligature", "05.11", "两个字母挤在一起", "Two letters, one sign",
      "在一行店名里，最容易让人记住的有时是中间的连接号。", "A shop sign can turn on a single ampersand between two names.",
      "把同一行字的连接号换成斜体，不改其他字。再退后两步，比较左右两个名字之间的距离。","Try an italic ampersand without changing the names. Step back and compare the space on either side."],
    ["R", "#21363e", "#effaf5", "Leg", "06.09", "最后一笔往哪走", "The last stroke",
      "先把 R 右下角盖住，剩下一个 P。放开手，看看那条斜线怎么落地。","Cover the lower right of an R. Then uncover it and trace the diagonal.",
      "有的字腿从连接处直接伸下去，有的走了一小段弯路。两种收尾给紧随其后的字母留下了不同的空间。","A straight leg and a curved one leave different amounts of space for the next character."],
  ];
  return notes.map(([glyph,paper,ink,title,date,h,hEn,intro,en,p,pEn])=>({
    glyph, paper, ink, title, date, caption:"Anatomy", heading:zh?h:hEn, intro:zh?intro:en, paragraphs:[zh?p:pEn]
  }));
}

export function PhotoJournalTemplate({ title="Offprint", stories, lang="zh", className="", onRead }: PhotoJournalProps) {
  const zh = lang === "zh";
  const defaults = React.useMemo(() => photoStories(zh), [zh]);
  const list = stories ?? defaults;
  const [at, setAt] = React.useState(0);
  const [panel, open] = React.useState<"story" | "index" | "read">("story");
  const i = Math.min(at, list.length - 1);
  const story = list[i];
  const head = React.useRef<HTMLDivElement>(null);
  const previous = React.useRef(panel);
  React.useEffect(() => {
    if (panel !== previous.current) head.current?.focus({preventScroll:true});
    previous.current = panel;
    if (head.current) head.current.scrollTop = 0;
  }, [panel, i]);
  if (!story) return null;
  const choose = (index: number) => { setAt(index); open("story"); };
  return <section className={"nb-page "+className} aria-label={title}
    onKeyDown={event => {
      if (event.key==="Escape" && panel!=="story") { event.preventDefault(); open("story"); }
    }}>
    <style>{`
      .nb-page { width:100%; background:#f9f7ef; color:#222c23; container-type:inline-size; font-family:"Inter Variable","Kiln SC",sans-serif; }
      .nb-page * { box-sizing:border-box; }
      .nb-page :where(button) { font:inherit; color:inherit; padding:0; background:none; border:0; cursor:pointer; text-align:left; }
      .nb-wrap { font-size:clamp(min(1cqw,9px),1.48dvh,min(1cqw,12.6px)); padding:0 4em; width:min(100%,100em); margin-inline:auto; }
      .nb-head,.nb-foot,.nb-action,.nb-contents,.nb-page .nb-row { display:flex; align-items:center; }
      .nb-head { height:10.1em; gap:2em; }
      .nb-head b { font:400 5.7em/.97 "Instrument Serif",Georgia,serif; letter-spacing:-.035em; }
      .nb-head small { font-weight:540; font-size:1.54em; padding-left:1.35em; border-left:1px solid #1e2f2338; color:#566151; }
      .nb-head .nb-contents { margin-left:auto; gap:.6em; font-size:1.7em; font-weight:550; }
      .nb-head svg,.nb-copy svg,.nb-row svg { width:1.12em; height:1.12em; stroke-width:1.6; }
      .nb-main { display:grid; grid-template-columns:55% 45%; height:48.3em; border-block:1px solid #1c2e2336; }
      .nb-image { min-width:0; min-height:0; height:100%; padding-block:1.7em; }
      .nb-page .sr-cover { aspect-ratio:auto; }
      .nb-page .sr-cover-name strong { font-size:13cqw; }
      .nb-page .sr-cover .sr-type-art { right:0; }
      .nb-page .sr-cover-top { font-size:3cqw; }
      .nb-page .sr-cover-top span:last-child { font-size:2.6cqw; }
      .nb-page .sr-cover-name small { font-size:2.5cqw; }
      .nb-copy { align-self:center; margin-left:4em; display:flex; flex-direction:column; max-height:43em; overflow:auto; scrollbar-width:thin; overscroll-behavior:contain; outline:none; padding-right:.5em; }
      .nb-copy:focus-visible { outline:1px dotted #2435227a; outline-offset:.45em; }
      .nb-tag { display:flex; justify-content:space-between; color:#596450; font:470 1.5em/1.4 "Geist Mono Variable","Kiln SC",monospace; }
      .nb-copy h2 { font:600 min(4.05em,47px)/1.32 "Newsreader Variable","Kiln SC",Georgia,serif; letter-spacing:-.036em; margin:.72em 0 .48em; overflow-wrap:anywhere; }
      .nb-copy p { font:420 min(1.85em,20px)/1.88 "Inter Variable","Kiln SC",sans-serif; margin:.12em 0 .8em; color:#495044; }
      .nb-copy .nb-action { align-self:flex-start; padding:.4em 0; margin-top:.55em; gap:.9em; border-bottom:1px solid; font-size:1.75em; font-weight:560; }
      .nb-action svg { transition:transform .2s; }
      .nb-action:hover svg { transform:translate(.17em,-.17em); }
      .nb-page button:hover { color:#8c4517; }
      .nb-page .sr-cover button:hover { color:white; }
      .nb-copy .nb-return { display:flex; align-items:center; gap:.5em; padding-block:.25em; font-size:1.65em; }
      .nb-page .nb-row { flex:none; padding:1.12em 0; border-bottom:1px solid #1c2e2326; gap:1em; font-size:1.76em; font-weight:540; }
      .nb-row time { color:#646c5e; font:450 .85em "Geist Mono Variable",monospace; }
      .nb-row svg { margin-left:auto; }
      .nb-foot { height:8.2em; justify-content:space-between; gap:1.5em; }
      .nb-foot span { font:italic 2.25em/1.1 "Instrument Serif",Georgia,serif; }
      .nb-strip { display:flex; gap:1em; max-width:61%; overflow:auto; scrollbar-width:none; padding:.55em; }
      .nb-strip button { flex:none; width:7.3em; height:4.4em; position:relative; opacity:.58; transition:opacity .15s; }
      .nb-strip img { width:100%; height:100%; object-fit:cover; display:block; }
      .nb-strip button[aria-pressed=true] { outline:1px solid #142918; outline-offset:.28em; opacity:1; }
      .nb-strip button:hover { opacity:1; }
    `}</style>
    <div className="nb-wrap">
      <header className="nb-head">
        <b>{title}</b><small>{zh ? "字体手记" : "Type journal"}</small>
        <button type="button" className="nb-contents" aria-expanded={panel==="index"}
          onClick={() => open(panel==="index" ? "story" : "index")}>
          {panel==="index" ? <X/> : <List/>}{zh ? "全部手记" : "All stories"}
        </button>
      </header>
      <div className="nb-main">
        <div className="nb-image">
          <CoverReel label="Offprint" slides={list} lang={lang}
            activeIndex={i} onSlideChange={next => { if (next!==i) choose(next); }} />
        </div>
        <div ref={head} className="nb-copy" tabIndex={-1}>
          {panel==="index" ? list.map((s,j)=>
            <button key={j} className="nb-row" type="button" onClick={() => choose(j)}>
              <time>{s.date}</time>{s.heading}<ArrowUpRight />
            </button>) : <>
            {panel==="read" ?
              <button className="nb-return" type="button" onClick={() => open("story")}><ArrowLeft/>{zh ? "收起手记" : "Back"}</button>
              : <div className="nb-tag"><span>{zh ? "手记" : "Note"} &nbsp;{String(i+1).padStart(2,"0")}</span><time>{story.date}</time></div>}
            <h2>{story.heading}</h2>
            <p>{story.intro}</p>
            {panel==="read" ? story.paragraphs.map((t,j)=><p key={j}>{t}</p>) :
              <button type="button" className="nb-action" onClick={() => { open("read"); onRead?.(story); }}>
                {zh ? "阅读全文" : "Read the story"} <ArrowUpRight/>
              </button>}
          </>}
        </div>
      </div>
      <footer className="nb-foot"><span>Letters in detail</span>
        <div className="nb-strip">
          {list.map((s,j)=><button type="button" key={j} aria-label={s.heading} aria-pressed={i===j} onClick={() => choose(j)}>
            {s.image?<img src={s.image} alt="" loading="lazy" />:<b style={{display:"grid",placeItems:"center",height:"100%",background:s.paper,color:s.ink,fontSize:"2.6em"}}>{s.glyph}</b>}
          </button>)}
        </div>
      </footer>
    </div>
  </section>;
}
export default PhotoJournalTemplate;
