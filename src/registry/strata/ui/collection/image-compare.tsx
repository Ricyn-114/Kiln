"use client";

import * as React from "react";
import { ReactCompareSlider, ReactCompareSliderHandle, ReactCompareSliderImage } from "react-compare-slider";

export interface ImageCompareProps {
  before?: string;
  after?: string;
  beforeLabel?: string;
  afterLabel?: string;
  initialPosition?: number;
  onSlide?: (percent: number) => void;
  lang?: string;
}

function Dial({ drawing }: { drawing:boolean }) {
  const id = "case" + React.useId().replace(/[^a-z0-9]/gi,"");
  const line = drawing ? "#e0f5ff" : "#191d1c";
  return <svg width="100%" height="100%" viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>
      <linearGradient id={id} x1=".1" y1="0" x2=".82" y2="1">
        {["#343635","#f7f7f5","#939589","#fcfcfc","#60635f","#d9d9dc","#545550"].map((t,i)=>
          <stop key={i} offset={i/6} stopColor={t}/>)}
      </linearGradient>
      <pattern id={id+"grid"} width={20} height={20} patternUnits="userSpaceOnUse">
        <path d="M0 20V0H20" stroke="#cde4ff" strokeWidth="1" opacity=".31" fill="none"/>
      </pattern>
      <pattern id={id+"band"} width={8} height={6} patternUnits="userSpaceOnUse">
        <rect width={8} height={6} fill="#242928"/><path d="M0 0L8 6M0 6L8 0" stroke="#70746c" strokeWidth=".5"/>
      </pattern>
    </defs>
    <rect width="600" height="400" fill={drawing?"#164fbe":"#e8e8e3"}/>
    {drawing && <g fill="none" stroke="#bfd8ff" strokeWidth="1">
      <rect width="600" height="400" fill={"url(#"+id+"grid)"} stroke="none"/>
      <path d="M8 200h590M300 0v400M147 5v390M453 5v390M35 47h450M35 353h450" strokeDasharray="8 3 2 3"/>
      <path d="M59 47V353m-8-296 8-10 8 10m-16 286 8 10 8-10"/>
      <text x="48" y="183" stroke="none" fill="white" fontSize="16" transform="rotate(-90 48 183)">Ø 38 mm</text>
    </g>}
    <g transform="translate(300,200)" stroke={line} fill="none" strokeWidth={drawing?1.3:.75}>
      {!drawing && <ellipse cx={10} cy={13} rx={159} ry={156} fill="#232826" opacity=".18" stroke="none" style={{filter:"blur(9px)"}}/>}
      <rect x="-79" y="-223" width="158" height="446" fill={drawing?"none":"url(#"+id+"band)"}/>
      {[-72,72].map(x=><path key={x} d={"M"+x+" -210v420"} strokeDasharray="4 3" stroke="#ddd" opacity=".5"/>)}
      <rect x="-90" y="-175" width="180" height="350" rx="14" fill={drawing?"none":"url(#"+id+")"}/>
      <rect x="145" y="-19" width="28" height="38" rx="4" fill={drawing?"none":"url(#"+id+")"}/>
      {Array.from({length:8},(_,i)=><path key={i} d={"M151 "+(4*i-14)+"h21"}/>)}
      <circle r="153" fill={drawing?"none":"url(#"+id+")"}/>
      <circle r="144" strokeWidth={drawing?1.2:4.8}/>
      <circle r="139" fill={drawing?"none":"#fbf8ef"}/>
      {drawing && <><circle r="103" strokeDasharray="2 3"/><circle r="56"/><path d="M-106 -106L106 106M106 -106L-106 106"/></>}
      {Array.from({length:60},(_,i)=><path key={i} d={i%5?"M0 -132v7":"M0 -132v16"} transform={"rotate("+i*6+")"} strokeWidth={i%5?1.6:5}/>)}
      <g textAnchor="middle" fill={line} stroke="none" fontFamily="Inter Variable,sans-serif">
        {[12,3,6,9].map((h,i)=><text key={h} x={[0,98,0,-98][i]} y={[-90,9,107,9][i]} fontSize="26" fontWeight="600">{h}</text>)}
        <text y="-50" fontSize="14" letterSpacing=".9" fontWeight="650">HALO</text>
        <text y="58" fontSize="10" letterSpacing="1.6">M38</text>
      </g>
      <g fill={drawing?"#2157c5":"#191d1c"}>
        <path d="M-6 12v-86l6-9 6 9v86Z" transform="rotate(-56)"/>
        <path d="M-4 12v-114l4-12 4 12v114Z" transform="rotate(55)"/>
        <circle r="8"/>
      </g>
      <g transform="rotate(147)" stroke={drawing?"white":"#f0471b"} strokeWidth="2.5">
        <path d="M0 -122V30"/><circle r="4" fill={drawing?"white":"#f0471b"}/>
      </g>
    </g>
  </svg>;
}

/** Pass two equally sized sources. A single source compares monochrome with the original. */
export function ImageCompare({ before, after, beforeLabel, afterLabel, initialPosition = 46, onSlide, lang = "zh" }: ImageCompareProps) {
  const zh = lang === "zh";
  const media=after??before;
  const left = beforeLabel ?? (!media ? "Plan" : before ? zh ? "之前" : "Before" : zh ? "黑白" : "Mono");
  const right = afterLabel ?? (!media ? "Finish" : before ? zh ? "之后" : "After" : zh ? "原色" : "Color");
  return <div className="st-compare">
    <style>{`
      .st-compare { width:100%; height:100%; aspect-ratio:1.5; position:relative; overflow:hidden; container-type:inline-size; isolation:isolate; color:white; background:#283241; }
      .st-compare button { cursor:ew-resize; }
      .st-compare button:focus-visible { outline:3px solid #004acd; }
      .st-compare-label { position:absolute; color:white; left:5%; bottom:7%; font:500 clamp(11px,3.2cqw,18px)/1.55 "Inter Variable","Kiln SC",sans-serif; padding:.18em .78em; background:#17181399; backdrop-filter:blur(9px); border:1px solid #ffffff2a; border-radius:.5em; pointer-events:none; user-select:none; }
      .st-compare-label:last-child { left:auto; right:5%; }
    `}</style>
    <ReactCompareSlider position={initialPosition} onPositionChange={onSlide}
      style={{ height:"100%", width:"100%", cursor:"ew-resize" }}
      keyboardIncrement="2%"
      aria-label={left + " / " + right}
      itemOne={media ? <ReactCompareSliderImage src={before ?? media} alt={left} draggable={false}
        style={{filter:before ? "none" : "grayscale(1) contrast(1.02)"}} /> : <Dial drawing/>}
      itemTwo={media ? <ReactCompareSliderImage src={media} alt={right} draggable={false} /> : <Dial drawing={false}/>}
      handle={<ReactCompareSliderHandle
        buttonStyle={{width:"clamp(35px, 10cqw, 56px)",height:"clamp(35px, 10cqw, 56px)",color:"#24211c", background:"white",border:"none",boxShadow:"0 1px 9px #0004"}}
        linesStyle={{width:2,background:"white", boxShadow:"0 0 3px #0003"}} />}
    />
    {media && <span className="st-compare-label">{left}</span>}{media && <span className="st-compare-label">{right}</span>}
  </div>;
}
export default ImageCompare;
