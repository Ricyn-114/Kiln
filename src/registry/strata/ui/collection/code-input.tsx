"use client";

import * as React from "react";
import { OTPInput, REGEXP_ONLY_DIGITS } from "input-otp";

export interface CodeInputProps {
  length?: 4 | 6;
  onComplete?: (digits: string) => void;
  onChange?: (digits: string) => void;
  error?: string;
  lang?: string;
}
export function CodeInput({ length = 6, onChange, onComplete, error, lang = "zh" }: CodeInputProps) {
  const [value,setValue] = React.useState("");
  const input = React.useRef<HTMLInputElement>(null);
  const zh = lang === "zh";
  const full = value.length === length;
  const update = (next: string) => { setValue(next); onChange?.(next); };
  React.useEffect(() => setValue(""), [length]);
  const label = zh ? "输入 "+length+" 位数字" : "Enter "+length+" digits";
  return <div className="st-pin" data-error={!!error}>
    <style>{`
      .st-pin { width:100%; height:100%; aspect-ratio:1.5; container-type:inline-size; background:#eeeeff; color:#232443; display:grid; place-items:center; font:500 16px/1.3 "Inter Variable","Kiln SC",sans-serif; }
      .st-pin * { box-sizing:border-box; }
      .st-pin-body { display:grid; gap:5.3cqw; width:85%; }
      .st-pin-body header { display:flex; align-items:center; justify-content:space-between; }
      .st-pin-body header svg { width:7.4cqw; height:7.4cqw; }
      .st-pin-body strong { font:610 6.45cqw/1.1 "Inter Tight Variable",sans-serif; letter-spacing:-.035em; }
      .st-pin-row { justify-content:center; align-items:center; gap:1.2cqw; display:flex; }
      .st-pin-slot { position:relative; width:12.1cqw; height:16.4cqw; border:1px solid #cfcfe7; background:#fff; box-shadow:0 1.3cqw 1.8cqw -1.35cqw #33306950,inset 0 -.65cqw #3330690b; border-radius:2.35cqw; display:grid; place-items:center; transition:box-shadow .18s; }
      .st-pin-slot[data-middle=true] { margin-left:5cqw; }
      .st-pin-slot[data-middle=true]:before { position:absolute; right:114%; width:3.2cqw; height:.6cqw; content:""; background:#747499; border-radius:1em; }
      .st-pin-slot[data-active=true] { box-shadow:0 0 0 .57cqw #4a40c9,0 0 0 1.35cqw #4a40c922; border-color:transparent; }
      .st-pin-slot b { font:540 7.45cqw/1 "Geist Mono Variable",monospace; }
      .st-pin-slot b:empty { display:block; width:1.6cqw; height:1.6cqw; border-radius:50%; background:#d3d4eb; }
      .st-pin-slot i { width:.45cqw; height:7cqw; display:block; background:#4a40c9; animation:st-pin-blink 1s infinite steps(2); }
      @keyframes st-pin-blink { 50% { opacity:0; } }
      .st-pin footer { display:flex; align-items:center; font-size:3.85cqw; height:5.8cqw; gap:2cqw; color:#55567a; }
      .st-pin footer span { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
      .st-pin footer button { flex:none; margin-left:auto; font:inherit; color:#38379e; cursor:pointer; border:none; padding:0; background:none; text-decoration:underline; text-underline-offset:.21em; }
      .st-pin[data-error=true] footer { color:#ac311c; }
      .st-pin[data-error=true] .st-pin-slot { border-color:#bc4936; }
      @media(prefers-reduced-motion:reduce){.st-pin-slot i{animation:none}.st-pin-slot{transition:none}}
    `}</style>
    <div className="st-pin-body">
      <header>
        <strong>Passcode</strong>
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round">
          <rect x="4.5" y="10" width="15" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v1.5"/>
        </svg>
      </header>
      <OTPInput ref={input} aria-label={label} containerClassName="st-pin-row" aria-invalid={!!error}
        maxLength={length} inputMode="numeric" autoComplete="one-time-code" pattern={REGEXP_ONLY_DIGITS}
        value={value} onChange={update} onComplete={onComplete} pushPasswordManagerStrategy="none"
        pasteTransformer={s => s.replace(/\D/g,"")}
        render={({slots}) => <>{slots.map(({isActive,hasFakeCaret,char}, i) =>
          <span className="st-pin-slot" key={i} data-active={isActive} data-middle={i === length / 2} aria-hidden="true">
            {hasFakeCaret ? <i/> : <b>{char}</b>}
          </span>)}</>}
      />
      <footer>
        <span role="status">{error || (full ? zh ? "已填完" : "Complete" : zh ? "输入或粘贴 "+length+" 位数字" : "Type or paste "+length+" digits")}</span>
        {value && <button type="button" onClick={() => { update(""); input.current?.focus(); }}>{zh ? "重填" : "Reset"}</button>}
      </footer>
    </div>
  </div>;
}
export default CodeInput;
