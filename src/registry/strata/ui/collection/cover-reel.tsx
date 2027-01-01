"use client";

import * as React from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight } from "lucide-react";

export interface CoverSlide {
  image?: string;
  paper?: string;
  ink?: string;
  glyph?: string;
  title: string;
  caption?: string;
  alt?: string;
  position?: string;
}

export interface CoverReelProps {
  slides?: readonly CoverSlide[];
  label?: string;
  initialIndex?: number;
  activeIndex?: number;
  onSlideChange?: (index: number) => void;
  lang?: string;
}

const posters: CoverSlide[] = [
  { title: "Orbit", caption: "Geometric sans", paper:"#173dd8", ink:"#eef8f1", glyph:"O" },
  { title: "Folio", caption: "Old style", paper:"#ed582b", ink:"#250f0c", glyph:"f" },
  { title: "Loop", caption: "Display", paper:"#f1cadd", ink:"#4f1536", glyph:"&" },
  { title: "System", caption: "Monospace", paper:"#142c29", ink:"#c5edba", glyph:"S" },
];

export function CoverReel({ slides = posters, label = "Type Studies", initialIndex = 0, activeIndex, onSlideChange, lang = "zh" }: CoverReelProps) {
  const zh = lang === "zh";
  const [viewport, api] = useEmblaCarousel({
    loop: slides.length > 1, startIndex: Math.max(0, Math.min(initialIndex, slides.length - 1)),
    duration: 27, watchDrag: slides.length > 1,
  });
  const [index, setIndex] = React.useState(initialIndex);
  React.useEffect(() => {
    if (!api || activeIndex == null || api.selectedScrollSnap() === activeIndex) return;
    const jump = matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.dataset.reduceMotion === "true";
    api.scrollTo(activeIndex, jump);
  }, [activeIndex, api]);
  React.useEffect(() => {
    if (activeIndex == null && api) api.scrollTo(Math.min(initialIndex,slides.length-1), true);
  },[initialIndex,api,slides.length,activeIndex == null]);
  const callback = React.useRef(onSlideChange);
  React.useEffect(() => { callback.current = onSlideChange; }, [onSlideChange]);
  React.useEffect(() => {
    if (!api) return;
    const sync = () => setIndex(api.selectedScrollSnap());
    const select = () => { sync(); callback.current?.(api.selectedScrollSnap()); };
    sync();
    api.on("select", select).on("reInit", sync);
    return () => { api.off("select", select).off("reInit", sync); };
  }, [api]);
  if (!slides.length) return null;
  const scroll = (n: number) => {
    const jump = matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.dataset.reduceMotion === "true";
    api?.scrollTo((n + slides.length) % slides.length, jump);
  };
  return (
    <section aria-label={label} aria-roledescription={zh ? "轮播" : "carousel"} className="sr-cover" style={{color:slides[index]?.ink??"white"}}
      onKeyDown={e => {
        if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
        e.preventDefault();
        scroll(index + (e.key === "ArrowRight" ? 1 : -1));
      }}>
      <style>{`
        .sr-cover { position:relative; width:100%; aspect-ratio:1.5; height:100%; overflow:hidden; isolation:isolate; background:#243549; color:white; container-type:inline-size; font-family:"Inter Variable",Arial,sans-serif; user-select:none; }
        .sr-cover-viewport { position:absolute; inset:0; cursor:grab; }
        .sr-cover-viewport:active { cursor:grabbing; }
        .sr-cover-track { display:flex; height:100%; touch-action:pan-y pinch-zoom; }
        .sr-cover-slide { position:relative; flex:0 0 100%; min-width:0; height:100%; overflow:hidden; }
        .sr-cover-slide img { pointer-events:none; width:100%; height:100%; object-fit:cover; }
        .sr-cover-slide:has(img):after { content:""; position:absolute; inset:0; pointer-events:none; background:linear-gradient(180deg,#16202b36,transparent 28%,#111c2510 42%,#09141f83 85%,#09141f8c); }
        .sr-cover .sr-type-art { position:absolute; right:-6%; top:50%; transform:translateY(-54%) rotate(-13deg); font:650 73cqw/1 "Inter Tight Variable",sans-serif; letter-spacing:-.085em; }
        .sr-cover-slide:nth-child(2n) .sr-type-art { font:italic 400 97cqw/1 "Instrument Serif",serif; right:10%; }
        .sr-cover-slide:nth-child(3n) .sr-type-art { font-family:"Fraunces Variable",serif; font-weight:420; right:-2%; }
        .sr-cover-slide:not(:has(img)) .sr-cover-name strong { font:600 10.5cqw/1.2 "Inter Tight Variable",sans-serif; letter-spacing:-.055em; }
        .sr-cover-slide:not(:has(img)) .sr-cover-name small { text-transform:none; font-size:3cqw; letter-spacing:-.02em; }
        .sr-cover-top, .sr-cover-bottom { position:absolute; inset-inline:6%; display:flex; align-items:center; justify-content:space-between; pointer-events:none; }
        .sr-cover-top { top:8%; font-size:clamp(11px,3.4cqw,19px); letter-spacing:-.03em; text-shadow:0 1px 4px #0003; font-weight:550; }
        .sr-cover-top span:first-child { display:flex; align-items:center; gap:.56em; }
        .sr-cover-top span:last-child { border-radius:99px; color:white; background:#1012189e; padding:.32em .65em; font:500 clamp(10px,2.8cqw,16px) "Geist Mono Variable",monospace; font-variant-numeric:tabular-nums; }
        .sr-cover-name { position:absolute; z-index:1; left:6%; bottom:21%; pointer-events:none; }
        .sr-cover-name small { display:block; font-size:clamp(9px,2.5cqw,14px); text-transform:uppercase; letter-spacing:.17em; font-weight:520; margin-bottom:.18em; }
        .sr-cover-name strong { display:block; font:400 clamp(34px,13.5cqw,107px)/1.04 "Instrument Serif",Georgia,serif; letter-spacing:-.035em; }
        .sr-cover-bottom { bottom:6%; }
        .sr-cover-bottom > div { display:flex; align-items:center; gap:1.7cqw; }
        .sr-cover-bottom button { background:none; padding:0; margin:0; border:0; color:inherit; cursor:pointer; pointer-events:auto; }
        .sr-cover-bars { gap:.9cqw !important; }
        .sr-cover-bars button { height:28px; width:4.6cqw; transition:width .28s ease; }
        .sr-cover-bars button:after { content:""; display:block; height:2.5px; background:currentColor; opacity:.45; border-radius:3px; }
        .sr-cover-bars button[aria-current=true] { width:9.2cqw; }
        .sr-cover-bars button[aria-current=true]:after, .sr-cover-bars button:hover:after { opacity:1; }
        .sr-cover-controls button { display:grid; place-items:center; width:clamp(30px,8.6cqw,50px); aspect-ratio:1; background:#101218a8; color:white; border:1px solid color-mix(in srgb,currentColor 60%,transparent); border-radius:50%; backdrop-filter:blur(8px); transition:background .2s,transform .2s; }
        .sr-cover-controls button:hover { background:#101218eb; }
        .sr-cover-controls button:active { transform:scale(.9); }
        .sr-cover-controls svg { width:52%; height:auto; }
      `}</style>
      <div ref={viewport} className="sr-cover-viewport">
        <div className="sr-cover-track">
          {slides.map((slide, i) =>
            <div className="sr-cover-slide" key={i} style={{backgroundColor:slide.paper,color:slide.ink??'white'}} aria-hidden={i !== index}>
              {slide.image ? <img src={slide.image} alt={slide.alt ?? ""} style={{ objectPosition: slide.position }} draggable={false} loading={i === index ? "eager" : "lazy"} /> : <span className="sr-type-art" aria-hidden="true">{slide.glyph ?? slide.title[0]}</span>}
              <div className="sr-cover-name"><small>{slide.caption}</small><strong>{slide.title}</strong></div>
            </div>)}
        </div>
      </div>
      <div className="sr-cover-top">
        <span>
          <svg width="2em" height="1.24em" viewBox="0 0 32 20" fill="none" aria-hidden="true">
            <path d="M1 18 11 2l2 3-8 13zm7 0L18 1l2 3-8 14zm7 0 8-13 8 13h-5l-3-6-4 6z" fill="currentColor" />
          </svg>{label}
        </span>
        <span>{String(index+1).padStart(2,"0")} / {String(slides.length).padStart(2,"0")}</span>
      </div>
      {slides.length > 1 && <div className="sr-cover-bottom">
        <div className="sr-cover-bars">
          {slides.map((slide, i) => <button key={i} type="button" aria-label={slide.title}
            aria-current={i === index} onClick={() => scroll(i)} />)}
        </div>
        <div className="sr-cover-controls">
          <button type="button" aria-label={zh ? "上一张" : "Previous slide"} onClick={() => scroll(index - 1)}><ArrowLeft /></button>
          <button type="button" aria-label={zh ? "下一张" : "Next slide"} onClick={() => scroll(index + 1)}><ArrowRight /></button>
        </div>
      </div>}
    </section>
  );
}

export default CoverReel;
