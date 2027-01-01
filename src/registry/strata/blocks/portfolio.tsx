import * as React from "react";
import { ArrowUpRight, RotateCcw } from "lucide-react";
import { Button } from "@/registry/strata/ui/button";
import { Badge } from "@/registry/strata/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/registry/strata/ui/card";
import { Separator } from "@/registry/strata/ui/separator";
import { cn } from "@/registry/strata/lib/utils";

const editions = [
  {
    id: "tide", type: "record", title: ["潮汐广播", "Tidal Radio"], paper: "#b8d9ed", ink: "#1645a7", label: "#ff633f",
    note: ["把海浪排成五线谱，红日落在第三行。把唱片抽出来，圆心还是那枚太阳。", "Waves take the place of a musical staff. The same red sun sits at the center of the record."],
    inside: [["风向标", "小港口", "晚潮"], ["Weather vane", "Little harbor", "Evening tide"]],
  },
  {
    id: "orange", type: "book", title: ["橘子熟了", "Orange Season"], paper: "#ffb37b", ink: "#16452b", label: "#ff6319",
    note: ["山路尽头有个小摊。塑料筐倒扣着，秤上压了一张字条。", "A fruit stand at the end of the road. The crates were upside down and the scales held a handwritten note."],
    inside: ["“今天上山摘橘子。要是渴了，门口这筐随便拿。”", "“We’re up the hill picking oranges. If you’re thirsty, help yourself to the basket by the door.”"],
  },
  {
    id: "train", type: "book", title: ["夜行列车", "Night Train"], paper: "#afc9b4", ink: "#252748", label: "#ffce6f",
    note: ["灯一盏盏熄了。车窗慢慢变成镜子，映着一个抱着书睡着的人。", "One by one the lights went out. The window turned into a mirror. Someone was asleep, arms folded around a book."],
    inside: ["快到站时，山那边露出一道细细的橘色。", "As we pulled into the station, a thin line of orange appeared behind the hills."],
  },
  {
    id: "echo", type: "record", title: ["雨后回声", "After the Rain"], paper: "#dfd5ec", ink: "#333151", label: "#c5e776",
    note: ["在一张纸上反复印同一枚圆。每印一次，圆心就朝右挪一点，像雨点交叠的水纹。", "A single circle, printed repeatedly. Each pass shifts slightly to the right, like raindrops landing in a pool."],
    inside: [["玻璃窗", "慢半拍", "雨停以后"], ["Windowpane", "Half a beat", "After the rain"]],
  },
] as const;

type Edition = typeof editions[number];

function Cover({ work }: { work: Edition }) {
  const record = work.type === "record";
  return (
    <span className={record ? "edition-disc" : "edition-book"} aria-hidden="true">
      {record && <span className="edition-vinyl"><i style={{ background: work.label }} /></span>}
      <svg viewBox={record ? "0 0 180 180" : "0 0 138 180"}>
        {work.id === "tide" && <>
          <path fill="#fff6dc" d="M0 0h180v180H0z" />
          <circle fill={work.label} cx="120" cy="93" r="40" />
          {[0, 1, 2, 3, 4].map(i => <path key={i} fill="none" stroke={work.ink} strokeWidth="8"
            transform={"translate(0 " + i * 17 + ")"} d="M-5 102q25 -21 49 0t47 0t47 0t47 0" />)}
          <text x="12" y="35" fontFamily="Georgia,serif" fontStyle="italic" fontSize="29" fill={work.ink}>Tidal Radio</text>
        </>}
        {work.id === "orange" && <>
          <path fill="#fff4ce" d="M0 0h138v180H0z" />
          <circle cx="57" cy="131" r="58" fill={work.label} />
          <path fill={work.ink} d="M67 82q3 -44 61 -35 -4 38 -61 35M61 80Q27 87 17 56q36 -8 44 24" />
          <path d="M18 137q0 -24 22 -34" fill="none" stroke="#ffd473" strokeWidth="7" />
          <text x="69" y="26" textAnchor="middle" fontFamily="Georgia,serif" fontSize="17" fill={work.ink}>Orange Season</text>
        </>}
        {work.id === "train" && <>
          <path fill={work.ink} d="M0 0h138v180H0z" />
          <circle cx="98" cy="68" r="20" fill={work.label} />
          <path fill="#585678" d="M0 112 42 64l41 40 27 -18 28 19v43H0z" />
          <path fill="#151830" d="M0 88l59 27 79 -10v75H0z" />
          <path d="M0 114h138v26H0z" fill="#ef4d32" />
          {[0, 1, 2, 3, 4, 5].map(i => <rect key={i} x={i * 25} y="119" width="16" height="10" rx="2" fill={i === 2 ? work.ink : "#ffda90"} />)}
          <text x="69" y="29" textAnchor="middle" fontFamily="Georgia,serif" fontSize="20" fill="#fffde7">Night Train</text>
        </>}
        {work.id === "echo" && <>
          <path fill={work.ink} d="M0 0h180v180H0z" />
          {Array.from({ length: 13 }, (_, i) => <circle key={i} cx={26 + i * 10} cy={77 + i * 2} r="51"
            fill="none" stroke={work.label} strokeWidth="3" />)}
          <text x="9" y="169" fontSize="20" fill="#f6f3ff" fontFamily="Arial,sans-serif" fontWeight="bold">After the Rain</text>
        </>}
      </svg>
    </span>
  );
}

export function PortfolioTemplate({ className, lang = "en" }: { className?: string; lang?: "zh" | "en" }) {
  const zh = lang === "zh";
  const l = zh ? 0 : 1;
  const [filter, setFilter] = React.useState("all");
  const [open, setOpen] = React.useState<string>();
  const filters = [["all", zh ? "全部" : "All"], ["record", zh ? "唱片" : "Records"], ["book", zh ? "小书" : "Books"]];
  const works = editions.filter(w => filter === "all" || w.type === filter);
  return (
    <div lang={lang} className={cn("edition-shelf edge border-border rounded-xl bg-bg text-fg", className)}>
      <style>{`
        .edition-shelf { container-type: inline-size; }
        .edition-shelf > div { max-width: 1160px; margin: auto; padding: clamp(18px,4cqw,48px); }
        .edition-shelf header { display: flex; align-items: center; justify-content: space-between; gap: 1rem; flex-wrap: wrap; margin-bottom: 1.4rem; }
        .edition-shelf h1 { display: flex; gap: .28em; align-items: center; font-size: clamp(30px,4.9cqw,60px); line-height: 1.2; font-weight: 720; letter-spacing: -.045em; }
        .edition-shelf h1 svg { width: .9em; height: .9em; rotate: 12deg; }
        .edition-shelf header p { font-size: clamp(14px,1.7cqw,18px); color: var(--color-fg-muted); margin-top: .65em; }
        .edition-shelf .editions { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 2.6cqw; margin-top: 2.6cqw; }
        .edition-shelf article { position: relative; }
        .edition-shelf article button { position: absolute; inset: 0; display: block; width: 100%; cursor: pointer; border-radius: 9px; }
        .edition-shelf .edition-art { container-type: inline-size; display: grid; place-items: center; overflow: hidden; aspect-ratio: 1.63; border-radius: 9px; }
        .edition-shelf .edition-disc, .edition-shelf .edition-book { position: relative; height: 44cqw; rotate: -8deg; filter: drop-shadow(0 2cqw 2cqw #30211938); }
        .edition-shelf .edition-disc { translate: -16% 0; rotate: -6deg; }
        .edition-shelf .edition-art svg { position: relative; height: 100%; width: auto; box-shadow: 0 .25cqw .5cqw #0004; }
        .edition-shelf .edition-book::after { content: ""; position: absolute; inset: 0 auto 0 0; width: 8%; background: linear-gradient(90deg,#0003,#fff3 50%,#0002 80%,transparent); }
        .edition-shelf .edition-book svg { box-shadow: .42cqw .2cqw #ece7dc,.65cqw .44cqw #c6bcac, .83cqw .56cqw #443b33; }
        .edition-shelf .edition-vinyl {
          position: absolute; height: 98%; aspect-ratio: 1; top: 1%; left: 35%; border-radius: 50%; display: grid; place-items: center;
          background: repeating-radial-gradient(#ffffff0d 0 1px, transparent 1px 3px), conic-gradient(#111,#444 18%,#111 24% 58%,#555 66%,#111 72%);
        }
        .edition-shelf .edition-vinyl i { width: 41%; aspect-ratio: 1; border-radius: 50%; }
        .edition-shelf .inside { width: 87%; line-height: 1.65; font-size: clamp(13px,4.25cqw,19px); color: #20232c; }
        .edition-shelf .inside p { margin-top: .66em; }
        .edition-shelf .inside ol { margin-top: .88em; display: flex; flex-wrap: wrap; gap: .38em 1.2em; font-size: .93em; font-weight: 620; }
        .edition-shelf article:hover .edition-vinyl { translate: 13% 0; }
        .edition-shelf article:hover .edition-book { rotate: -3deg; }
        @media (prefers-reduced-motion:no-preference) {
          html:not([data-reduce-motion=true]) .edition-shelf :is(.edition-vinyl,.edition-book) { transition: translate .3s,rotate .3s; }
        }
        @container (max-width: 639px) { .edition-shelf .editions { grid-template-columns: 1fr; } }
        @container (max-width: 300px) { .edition-shelf .edition-art:has(.inside) { aspect-ratio: auto; padding-block: 16px; } }
      `}</style>
      <div>
        <header>
          <div>
            <h1>{zh ? "沿途印刷品" : "Pocket editions"}
              <svg viewBox="0 0 60 60" fill="#ff5d31" aria-hidden="true">
                {Array.from({ length: 8 }, (_, i) => <ellipse key={i} cx="30" cy="16" rx="7" ry="15" transform={"rotate(" + i * 45 + " 30 30)"} />)}
                <circle cx="30" cy="30" r="6" fill="#fff6d6" />
              </svg>
            </h1>
            <p>{zh ? "把旅途中的声音和片段，装进唱片与小书。" : "Stories from the road, in records and little books."}</p>
          </div>
          <div className="flex gap-1" role="group" aria-label={zh ? "作品分类" : "Filter editions"}>
            {filters.map(([value, label]) => <Button key={value} type="button" size="sm" variant={filter === value ? "primary" : "ghost"}
              aria-pressed={filter === value} onClick={() => { setFilter(value); setOpen(undefined); }}>{label}</Button>)}
          </div>
        </header>
        <Separator />
        <section className="editions">
          {works.map(w => {
            const expanded = open === w.id;
            const action = expanded ? (zh ? "返回封面" : "Cover") : w.type === "record" ? (zh ? "看曲目" : "Track list") : (zh ? "读内页" : "Read");
            const detail = w.inside[l];
            return (
              <article key={w.id}>
                <Card className="border-0 bg-transparent shadow-none">
                  <CardContent className="edition-art p-0" style={{ background: w.paper }}>
                    {expanded ? <div className="inside">
                      <strong>{w.title[l]}</strong>
                      <p>{w.note[l]}</p>
                      {typeof detail === "string" ? <p>{detail}</p> :
                        <ol>{detail.map((track, i) => <li key={track}>{i + 1}. {track}</li>)}</ol>}
                    </div> : <Cover work={w} />}
                  </CardContent>
                  <CardHeader className="flex-row items-center gap-2 px-0 py-3">
                    <CardTitle className="text-base">{w.title[l]}</CardTitle>
                    <Badge size="sm" variant="neutral">{w.type === "record" ? (zh ? "封套" : "LP") : (zh ? "装帧" : "Book")}</Badge>
                    <CardDescription className="ml-auto flex items-center gap-1 text-sm">{action}
                      {expanded ? <RotateCcw size={15} /> : <ArrowUpRight size={16} />}
                    </CardDescription>
                  </CardHeader>
                </Card>
                <button type="button" aria-label={w.title[l] + " · " + action} aria-expanded={expanded}
                  onClick={() => setOpen(expanded ? undefined : w.id)} />
              </article>
            );
          })}
        </section>
      </div>
    </div>
  );
}
