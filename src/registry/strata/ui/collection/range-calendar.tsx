"use client";

import * as React from "react";
import { DayPicker, type DateRange } from "react-day-picker";
import { zhCN } from "react-day-picker/locale";
import { RotateCcw } from "lucide-react";

export interface RangeCalendarProps {
  initial?: DateRange | null;
  onChange?: (range: DateRange | undefined) => void;
  mondayFirst?: boolean;
  lang?: string;
  earliest?: Date;
}

export function RangeCalendar({ initial, earliest, mondayFirst = true, onChange, lang = "zh" }: RangeCalendarProps) {
  const zh = lang === "zh";
  const [value, setValue] = React.useState<DateRange | undefined>(() => {
    if (initial !== undefined || earliest) return initial ?? undefined;
    const now = new Date();
    const day = (d: number) => new Date(now.getFullYear(), now.getMonth(), d);
    return { from: day(11), to: day(15) };
  });
  const [month, setMonth] = React.useState(() => value?.from ?? earliest ?? new Date());
  const update = (next: DateRange | undefined) => { setValue(next); onChange?.(next); };
  const fmt = (date: Date) => date.toLocaleDateString(zh ? "zh-CN" : "en", {month:"short", day:"numeric"});
  const summary = !value?.from ? (zh ? "选择开始日期" : "Pick a start date")
    : fmt(value.from) + " – " + (value.to ? fmt(value.to) : zh ? "选择结束日期" : "Pick end date");
  return <div className="st-dates">
    <style>{`
      .st-dates { width:100%; aspect-ratio:1.5; height:100%; container-type:inline-size; background:#eceef2; display:grid; place-items:center; font:500 14px/1.3 "Inter Variable","Kiln SC",sans-serif; color:#21252a; font-variant-numeric:tabular-nums; }
      .st-date-card { background:white; width:67cqw; font-size:1cqw; box-shadow:0 .2em .55em #13181e12,0 2.6em 5em -2.2em #13181e32; border-radius:4em; padding:2.3em 3.8em; box-sizing:border-box; }
      .st-dates button { display:grid; align-items:center; justify-items:center; border:0; border-radius:1.9em; background:none; color:inherit; padding:0; cursor:pointer; font:inherit; }
      .st-dates button:disabled { opacity:.24; cursor:default; }
      .st-date-card .rdp-root { position:relative; }
      .st-dates .rdp-month_caption { height:6.6em; display:flex; align-items:center; padding-left:1.6em; }
      .st-dates .rdp-caption_label { font-size:3.95em; font-weight:630; letter-spacing:-.03em; }
      .st-dates .rdp-nav { position:absolute; right:0; top:0; display:flex; align-items:center; gap:1em; }
      .st-dates .rdp-nav button { width:6.5em; height:6.5em; }
      .st-dates .rdp-nav button svg { width:3.3em; height:3.3em; fill:#434855; }
      .st-dates .rdp-month_grid { width:100%; margin:1em 0; font-size:inherit; table-layout:fixed; border-spacing:0 .3em; border-collapse:separate; }
      .st-dates .rdp-weekday { height:1.9em; font-size:2.75em; font-weight:500; color:#767b86; text-align:center; }
      .st-dates .rdp-day { padding:0; text-align:center; height:5.55em; }
      .st-dates .rdp-day_button { font-size:3.15em; width:100%; height:100%; border-radius:.5em; }
      .st-dates button:not(:disabled):hover { background:#eaeef6; }
      .st-dates .rdp-outside { color:#a5a9b1; }
      .st-dates .rdp-today .rdp-day_button { text-decoration:underline; text-underline-offset:.18em; }
      .st-dates .rdp-range_middle { background:#e1e7fd; color:#22387d; }
      .st-dates .rdp-range_start { background:linear-gradient(to right,transparent 50%,#e1e7fd 50%); }
      .st-dates .rdp-range_end { background:linear-gradient(to left,transparent 50%,#e1e7fd 50%); }
      .st-dates .rdp-range_start.rdp-range_end { background:none; }
      .st-dates :is(.rdp-range_start,.rdp-range_end) button:not(:disabled) { background:#3654c7; color:white; }
      .st-dates footer { display:flex; align-items:center; gap:1.6em; margin:1.3em 1.2em 0; padding-top:1.2em; border-top:1px solid #e7e8ec; }
      .st-dates footer span { font-size:3.05em; font-weight:550; }
      .st-dates footer button { margin-left:auto; width:4.9em; height:4.9em; }
      .st-dates footer svg { width:3.75em; height:3.75em; }
    `}</style>
    <div className="st-date-card">
      <DayPicker mode="range" locale={zh ? zhCN : undefined} selected={value}
        month={month} onMonthChange={setMonth} weekStartsOn={mondayFirst ? 1 : 0} showOutsideDays fixedWeeks
        disabled={earliest ? {before:earliest} : undefined}
        onSelect={(range, day) => update(value?.to ? { from:day, to:undefined } : range)} />
      <footer>
        <span role="status">{summary}</span>
        <button type="button" aria-label={zh ? "清空日期" : "Clear dates"} disabled={!value}
          onClick={() => update(undefined)}><RotateCcw /></button>
      </footer>
    </div>
  </div>;
}

export default RangeCalendar;
