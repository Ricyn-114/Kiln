"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export interface ShelfBook {
  title: string;
  author: string;
  color: string;
  ink: string;
  cover?: string;
}
export interface BookShelfProps {
  books?: ShelfBook[];
  onSelect?: (book: ShelfBook) => void;
  initialIndex?: number;
  lang?: string;
}

const editions = [
  { title:"Type Studies", author:"C. Laurent", color:"#3d4b80", ink:"#f5e8c9" },
  { title:"Small Hours", author:"Y. Mori", color:"#e9ce6b", ink:"#302118" },
  { title:"Forma", author:"No. 3  /  Spatial Studies", color:"#e95030", ink:"#201f1a" },
  { title:"Land Art", author:"M. Tan", color:"#ede5d0", ink:"#554b3c" },
  { title:"Archive", author:"S. Anders", color:"#2a483e", ink:"#ffdf91" },
  { title:"Soft Light", author:"R. Lin", color:"#e19eac", ink:"#412c32" },
];

export function BookShelf({ books = editions, initialIndex = 2, onSelect, lang = "zh" }: BookShelfProps) {
  const [page, setPage] = React.useState(initialIndex);
  React.useEffect(() => setPage(initialIndex), [initialIndex]);
  const zh = lang === "zh";
  const at = Math.max(0, Math.min(Math.trunc(page), books.length-1));
  const rail = React.useRef<HTMLDivElement>(null);
  const choose = (i: number) => {
    const next = (i + books.length) % books.length;
    setPage(next);
    onSelect?.(books[next]);
    const row = rail.current;
    const book = row?.children[next] as HTMLElement | undefined;
    if (row && book) row.scrollLeft = Math.max(0, book.offsetLeft - row.offsetWidth / 3);
  };
  if (!books.length) return null;
  return <section className="st-editions" aria-label={zh ? "书架" : "Book shelf"}>
    <style>{`
      .st-editions { display:grid; place-items:center; width:100%; height:100%; aspect-ratio:1.5; container-type:inline-size; position:relative; background:linear-gradient(#dedad1,#eae7de 79%,#d8d3c9 79.4%,#f2efe6 87%); }
      .st-books { width:82%; position:relative; height:100%; font:500 1cqw/1 "Inter Variable",Arial,sans-serif; display:flex; overflow:auto hidden; scrollbar-width:none; align-items:center; justify-content:safe center; padding-bottom:2.4em; box-sizing:border-box; }
      .st-editions button { color:inherit; cursor:pointer; display:block; padding:0; margin:0; font-size:inherit; border:0; background:none; }
      .st-editions .st-volume { position:relative; height:41em; width:7.6em; flex:none; border-radius:.7em; background:var(--binding); box-shadow: .4em 1.2em 1.6em -.3em #342e2959,.06em .18em .2em #31231180; transition:width .45s cubic-bezier(.16,.87,.27,1),transform .22s; }
      .st-volume + .st-volume { margin-left:.8em; }
      .st-volume .spine { position:absolute; inset:0; display:flex; align-items:center; justify-content:center; writing-mode:vertical-rl; font:500 3.45em/1 Georgia,serif; background:linear-gradient(90deg,#0004,transparent 8%,#ffffff37 23%,transparent 63%,#0002 88%,#0004 100%); border-radius:inherit; }
      .st-editions .st-volume[aria-pressed=true] { width:29.5em; transform:translateY(.8em); z-index:1; }
      .st-volume[aria-pressed=false]:hover { transform:translateY(-2em); }
      .st-volume[aria-pressed=true] .spine { opacity:0; }
      .st-volume-front { position:absolute; inset:0; opacity:0; overflow:hidden; border-radius:inherit; }
      .st-volume[aria-pressed=true] .st-volume-front { opacity:1; transition:opacity .28s .12s; }
      .st-volume-front:after { content:""; position:absolute; inset:0; background:linear-gradient(90deg,#0005,transparent 3%,#fff2 4%,#0003 6%,#fff2 7%,transparent 12%,#00000008 96%,#0001); border:1px solid #0001; }
      .st-volume-front :is(img,svg) { position:absolute; width:100%; left:0; bottom:0; height:58%; object-fit:cover; }
      .st-volume-front img { height:100%; }
      .st-volume-front strong { position:absolute; top:.46em; left:.44em; max-width:86%; font:650 5.7em/.92 "Inter Tight Variable",Arial,sans-serif; text-align:left; letter-spacing:-.065em; }
      .st-volume-front small { position:absolute; top:38%; left:10%; white-space:nowrap; font:500 1.76em "Inter Variable",sans-serif; }
      .st-editions .st-book-turn { font-size:1cqw; position:absolute; left:1.4em; top:44%; width:7em; height:7em; display:grid; place-items:center; border-radius:50%; color:#363329; }
      .st-editions .st-book-turn:last-child { right:1.4em; left:auto; }
      .st-editions .st-book-turn:hover { background:#fffa; }
      .st-book-turn svg { width:4.5em; height:4.5em; }
    `}</style>
    <button type="button" className="st-book-turn" aria-label={zh ? "上一本" : "Previous book"} onClick={() => choose(at-1)}><ChevronLeft /></button>
    <div className="st-books" ref={rail}>
      {books.map(({title,author,color,ink,cover},i) => (
        <button type="button" key={title+i} className="st-volume" aria-label={title} aria-pressed={i===at}
          style={{"--binding":color,color:ink} as React.CSSProperties} onClick={() => choose(i)}>
          <span className="spine">{title}</span>
          <span className="st-volume-front" aria-hidden="true">
            {cover ? <img alt="" src={cover} /> : <>
              <strong>{title}</strong><small>{author}</small>
              <svg viewBox="0 0 90 74" fill="currentColor" preserveAspectRatio="none">
                {Array.from({length:10}, (_,k) => <path key={k}
                  d={`M ${k*10} 78 v-${Math.round(35+26*Math.sin(i+k/3))} l8 -12 V78Z`}/>)}
              </svg>
            </>}
          </span>
        </button>
      ))}
    </div>
    <button type="button" className="st-book-turn" aria-label={zh ? "下一本" : "Next book"} onClick={() => choose(at+1)}><ChevronRight /></button>
  </section>;
}
export default BookShelf;
