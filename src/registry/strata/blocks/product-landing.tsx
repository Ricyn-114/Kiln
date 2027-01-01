import * as React from "react";
import { BookOpen, Check, Moon, PencilLine, RefreshCw, Sun } from "lucide-react";
import { Button } from "@/registry/strata/ui/button";
import { Badge } from "@/registry/strata/ui/badge";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/registry/strata/ui/card";
import { Switch } from "@/registry/strata/ui/switch";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/registry/strata/ui/accordion";
import { SpotlightCard } from "@/registry/strata/motion/spotlight-card";
import { Magnetic } from "@/registry/strata/motion/magnetic";
import { TextReveal } from "@/registry/strata/motion/text-reveal";
import { cn } from "@/registry/strata/lib/utils";

const samples = {
  zh: [
    ["六月的风", "去海边的路上，\n车窗开了一条缝。\n一路都是橘子汽水的味道。"],
    ["周末清单", "去旧书店找一本岛屿图鉴。\n买柠檬，给相机换一卷胶片。\n赶上最后一班渡轮。"],
    ["收集蓝色", "清晨的车站。\n老唱片的封套。\n刚洗过的床单在阳台上飘。"],
  ],
  en: [
    ["In June", "On the road to the coast,\na window cracked open.\nThe whole way smelled of orange soda."],
    ["Saturday", "Find a book about islands.\nBuy lemons and a roll of film.\nCatch the last ferry."],
    ["Collecting blue", "The station at dawn.\nAn old record sleeve.\nFresh sheets on the line."],
  ],
};

export function ProductLandingTemplate({ className, lang = "en" }: { className?: string; lang?: "zh" | "en" }) {
  const zh = lang === "zh";
  const [annual, setAnnual] = React.useState(true);
  const [paper, setPaper] = React.useState("lines");
  const [night, setNight] = React.useState(false);
  const [editing, setEditing] = React.useState(false);
  const [index, setIndex] = React.useState(0);
  const [drafts, setDrafts] = React.useState<Record<string, string>>({});
  const [title, sample] = samples[lang][index];
  const key = lang + index;
  const text = drafts[key] ?? sample;
  const paperTypes = [
    ["lines", zh ? "横线纸" : "Ruled", zh ? "写日记" : "Journal"],
    ["grid", zh ? "方格纸" : "Squared", zh ? "列清单" : "Lists"],
    ["dots", zh ? "点阵纸" : "Dotted", zh ? "记灵感" : "Ideas"],
  ];
  const hero = React.useRef<HTMLElement>(null);
  const editor = React.useRef<HTMLTextAreaElement>(null);
  const papers = React.useRef<HTMLElement>(null);
  const pricing = React.useRef<HTMLElement>(null);
  const faq = React.useRef<HTMLElement>(null);
  const reveal = (element: HTMLElement | null) => {
    element?.focus({ preventScroll: true });
    element?.scrollIntoView({ block: "nearest" });
  };
  React.useEffect(() => {
    if (editing) {
      reveal(editor.current);
      editor.current?.select();
    }
  }, [editing]);

  return (
    <div lang={lang} className={cn("fieldnote edge border-border overflow-hidden rounded-xl bg-bg text-fg", className)}>
      <style>{`
        .fieldnote { container-type: inline-size; }
        .fieldnote > section, .fieldnote > header { padding-inline: clamp(20px,5cqw,68px); }
        .fieldnote > section { scroll-margin-block: 12px; }
        .fieldnote > header { display: flex; align-items: center; justify-content: space-between; padding-block: 1rem; }
        .fieldnote header strong { display: flex; align-items: center; gap: 9px; letter-spacing: -.04em; font-size: 22px; }
        .fieldnote header strong::before { content: ""; width: 20px; height: 25px; background: #ff6731; border-radius: 2px 5px 5px 2px; box-shadow: inset 4px 0 #bd3f1a; rotate: -10deg; }
        .fieldnote .writing-table {
          background: #f4d99e; color: #322619; display: grid; gap: 7cqw; align-items: center;
          grid-template-columns: 1fr 1fr; padding-block: clamp(36px,6cqw,74px); padding-inline: 6cqw 8cqw;
        }
        .fieldnote .writing-table[data-night=true] { color: #fbf1dc; background: #213942; }
        .fieldnote .writing-table h1 { font-size: clamp(30px,5cqw,66px); line-height: 1.15; letter-spacing: -.045em; font-weight: 680; }
        .fieldnote .writing-table h1 > span { column-gap: .2em; }
        .fieldnote:lang(zh) .writing-table h1 > span { column-gap: 0; }
        .fieldnote .writing-table h1 + p { margin-block: 1.1em 1.65em; font-size: clamp(15px,1.8cqw,22px); line-height: 1.6; }
        .fieldnote .writing-table [data-variant=primary] { background: #26251e; color: #fffcef; border-radius: 3em; }
        .fieldnote .writing-table[data-night=true] [data-variant=primary] { background: #fff2d3; color: #242d33; }
        .fieldnote .writing-table [data-variant=ghost] { color: inherit; padding-inline: 10px; }
        .fieldnote .writing-table button:hover { text-decoration: underline; text-underline-offset: 3px; }
        .fieldnote .sheet, .fieldnote .paper-swatch { --rule: #64888c35; --stock: #fffdf5; --step: 1.9em; }
        .fieldnote [data-paper=lines] { background: linear-gradient(transparent calc(100% - 1px),var(--rule) 0) 0 0/100% var(--step) var(--stock); }
        .fieldnote [data-paper=grid] {
          background: linear-gradient(90deg,var(--rule) 1px,transparent 1px),linear-gradient(var(--rule) 1px,transparent 1px);
          background-size: calc(var(--step) / 2) calc(var(--step) / 2); background-color: var(--stock);
        }
        .fieldnote [data-paper=dots] { background: radial-gradient(circle,#526d7770 1px,transparent 1.3px) 0 0 / .83em .83em var(--stock); }
        .fieldnote .sheet {
          position: relative; rotate: 4deg; color: #30434a; padding: 1.15em 1.45em 1.55em; background: var(--stock);
          box-shadow: 0 1px 2px #3d220d24, .25em .34em #fcf8ef, .25em .4em #46321f26, .6em 1em 1.8em -.65em #30250a50;
          font: 500 clamp(14px,1.83cqw,21px)/1.9 Georgia,"Songti SC",SimSun,serif;
        }
        .fieldnote [data-night=true] .sheet { --stock: #304d56; --rule: #a9bec348; color: #fff9e7; box-shadow: .28em .42em #15313b, .65em .9em 1.5em #0b182354; }
        .fieldnote .sheet::before { content: ""; position: absolute; top: -.58em; left: 30%; width: 40%; height: 1.3em; background: #fc7541dc; rotate: -9deg; }
        .fieldnote .sheet h2 { display: flex; align-items: center; justify-content: space-between; font-weight: 700; font-size: 1.38em; margin-bottom: .32em; }
        .fieldnote .sheet h2 svg { width: 1.24em; height: 1.24em; color: #f87936; }
        .fieldnote .paper-text {
          display: block; width: 100%; height: 9.5em; resize: none; overflow: auto; border: 0; font: inherit;
          padding: 0; color: inherit; white-space: pre-wrap; overflow-wrap: anywhere;
        }
        .fieldnote .sheet:has(textarea) { rotate: 0deg; }
        .fieldnote .sheet textarea:focus { outline: 2px solid #dc622f; outline-offset: 4px; }
        .fieldnote .paper-swatch { display: block; width: 46px; height: 50px; border-radius: 2px; border: 1px solid #14110019; box-shadow: .12em .2em .3em #4024001a; rotate: -7deg; --step: 9px; font-size: 10px; }
        .fieldnote .paper-choice { display: flex; width: 100%; align-items: center; cursor: pointer; gap: 13px; padding: 17px; text-align: left; }
        .fieldnote .paper-choice:hover .paper-swatch { rotate: 0deg; }
        .fieldnote .papers, .fieldnote .plans { display: grid; grid-template-columns: repeat(3,minmax(0,1fr)); gap: clamp(10px,2cqw,25px); }
        .fieldnote .plans { grid-template-columns: 1fr 1fr; }
        @container (max-width: 645px) {
          .fieldnote .writing-table, .fieldnote .plans { grid-template-columns: 1fr; }
          .fieldnote .sheet { margin: 1em 4%; }
          .fieldnote .paper-choice { flex-direction: column; padding: 13px 5px; text-align: center; gap: 8px; }
          .fieldnote .paper-choice small { display: none; }
          .fieldnote .paper-choice > svg { position: absolute; right: 5px; top: 5px; }
          .fieldnote header { flex-wrap: wrap; gap: 6px; }
        }
      `}</style>
      <header>
        <strong>Fieldnote</strong>
        <nav aria-label={zh ? "便笺介绍" : "Fieldnote"}>
          <Button type="button" variant="ghost" size="sm" onClick={() => reveal(papers.current)}>{zh ? "纸张" : "Paper"}</Button>
          <Button type="button" variant="ghost" size="sm" onClick={() => reveal(pricing.current)}>{zh ? "价格" : "Plans"}</Button>
          <Button type="button" variant="ghost" size="sm" onClick={() => reveal(faq.current)}>{zh ? "问答" : "FAQ"}</Button>
        </nav>
      </header>
      <section ref={hero} tabIndex={-1} className="writing-table" data-night={night}>
        <div>
          <h1><TextReveal text={zh ? "写张 便笺吧" : "A note for later."} /></h1>
          <p>{zh ? "给明天的自己留句话。挑一张纸，写写今天在路上看见的事。" : "A small sheet of paper for the things you noticed on your way home."}</p>
          <div className="flex flex-wrap items-center gap-2">
            <Magnetic strength={.14}>
              <Button type="button" onClick={() => setEditing(!editing)}>
                {editing ? <><BookOpen />{zh ? "看效果" : "Preview"}</> : <><PencilLine />{zh ? "改写便笺" : "Edit note"}</>}
              </Button>
            </Magnetic>
            <Button type="button" variant="ghost" onClick={() => { setIndex(i => (i + 1) % samples[lang].length); setEditing(false); }}>
              <RefreshCw />{zh ? "换一张" : "Next note"}
            </Button>
          </div>
        </div>
        <div className="sheet">
          <h2>{title}{night ? <Moon /> : <Sun />}</h2>
          {editing ? <textarea ref={editor} className="paper-text" data-paper={paper} aria-label={zh ? "正文" : "Note text"}
            value={text} onChange={event => setDrafts({ ...drafts, [key]: event.target.value })} /> :
            <p className="paper-text" data-paper={paper} role="status">{text || (zh ? "一张空白便笺" : "An empty note")}</p>}
        </div>
      </section>
      <section className="papers py-6" ref={papers} tabIndex={-1} aria-label={zh ? "切换纸张" : "Choose paper"}>
        {paperTypes.map(([type, name, purpose]) => (
          <SpotlightCard key={type} className={cn("p-0", paper === type && "border-accent")} intensity={.17}>
            <button type="button" className="paper-choice" aria-pressed={paper === type}
              onClick={() => { setPaper(type); reveal(hero.current); }}>
              <span className="paper-swatch" data-paper={type} />
              <span className="flex flex-col"><strong>{name}</strong><small className="text-fg-muted">{purpose}</small></span>
              {paper === type && <Check className="ml-auto size-4 text-accent-ink" />}
            </button>
          </SpotlightCard>
        ))}
      </section>
      <section className="edge-y border-border py-8" ref={pricing} tabIndex={-1}>
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5">
          <h2 className="heading text-2xl">{zh ? "方案预览" : "Sample plans"}</h2>
          <label className="flex cursor-pointer items-center gap-2 text-sm">
            {zh ? "月付" : "Monthly"}
            <Switch checked={annual} onCheckedChange={setAnnual} aria-label={zh ? "年付" : "Annual billing"} />
            {zh ? "年付八折" : "Yearly, 20% off"}
          </label>
        </div>
        <div className="plans">
          {[false, true].map(dark => (
            <Card key={String(dark)} className="flex flex-col" variant={night === dark ? "elevated" : "default"}>
              <CardHeader>
                <div className="flex items-center justify-between gap-2">
                  <CardTitle>{dark ? (zh ? "晚安版" : "Evening") : (zh ? "日光版" : "Daylight")}</CardTitle>
                  {dark === night && <Badge variant="accent"><Check size={12} />{zh ? "预览中" : "In use"}</Badge>}
                </div>
                <CardDescription>{dark ? (zh ? "加一套夜间纸色，留给睡前随笔。" : "Adds dark paper for late-night entries.") :
                  (zh ? "日光纸色，三种纸纹可换。" : "Three textures on light paper.")}</CardDescription>
              </CardHeader>
              <CardContent className="mt-auto">
                <strong className="heading text-3xl">${dark ? (annual ? 8 : 10) : 0}</strong>
                <span className="ml-2 text-sm text-fg-muted">{zh ? "/ 月" : "/ mo"}</span>
                {dark && annual && <span className="ml-2 text-sm text-fg-muted">{zh ? "全年 $96" : "$96 yearly"}</span>}
              </CardContent>
              <CardFooter>
                <Button type="button" className="w-full" variant={dark ? "primary" : "secondary"}
                  onClick={() => { setNight(dark); reveal(hero.current); }}>
                  {dark ? <Moon /> : <Sun />}{dark ? (zh ? "预览夜色" : "Preview evening") : (zh ? "预览日光" : "Preview daylight")}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>
      <section className="py-6" ref={faq} tabIndex={-1}>
        <h2 className="heading mb-2 text-xl">{zh ? "常见问题" : "Questions"}</h2>
        <Accordion type="single" collapsible>
          <AccordionItem value="notes">
            <AccordionTrigger>{zh ? "换一张后，刚写的字还在吗？" : "Does changing notes lose my edits?"}</AccordionTrigger>
            <AccordionContent>{zh ? "在。三张便笺各自保留改稿，循环切换就能找回。刷新或离开这个示例后，改稿会清空。" :
              "Each of the three notes keeps its own draft. Refreshing or leaving this example clears the drafts."}</AccordionContent>
          </AccordionItem>
          <AccordionItem value="billing">
            <AccordionTrigger>{zh ? "切换方案会扣费吗？" : "Will I be charged?"}</AccordionTrigger>
            <AccordionContent>{zh ? "不会。方案按钮只切换便笺配色，月付和年付只用来演示价格变化。" :
              "No. These controls only preview paper colors and sample pricing."}</AccordionContent>
          </AccordionItem>
        </Accordion>
      </section>
    </div>
  );
}
