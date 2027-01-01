import { useId, useState } from "react";
import { ArrowDown, ArrowUp, BookOpen, Minus, Plus } from "lucide-react";
import { usePrefs } from "@/site/store";
import { Checkbox, RadioGroup, RadioGroupItem } from "@/registry/strata/ui/checkbox";
import { Field } from "@/registry/strata/ui/label";
import { Input } from "@/registry/strata/ui/input";
import { Button } from "@/registry/strata/ui/button";
import { Avatar, AvatarGroup } from "@/registry/strata/ui/avatar";
import { Badge } from "@/registry/strata/ui/badge";
import { Kbd } from "@/registry/strata/ui/kbd";
import { Separator } from "@/registry/strata/ui/separator";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/registry/strata/ui/table";

export function PackingList() {
  const zh = usePrefs(s => s.lang === "zh");
  const [trip, setTrip] = useState("walk");
  const [packed, setPacked] = useState(["camera", "water"]);
  const options = [
    ["walk", zh ? "散步" : "Walk"],
    ["ride", zh ? "骑行" : "Bike ride"],
  ];
  const items = trip === "walk"
    ? [["camera", zh ? "相机" : "Camera"], ["film", zh ? "胶卷" : "Film"]]
    : [["water", zh ? "水壶" : "Bottle"], ["helmet", zh ? "头盔" : "Helmet"]];
  const count = items.filter(([id]) => packed.includes(id)).length;
  const mixed = count > 0 && count < items.length;
  const update = (ids: string[], checked: boolean) => setPacked(prev => [
    ...prev.filter(id => !ids.includes(id)), ...(checked ? ids : []),
  ]);
  return (
    <div className="flex w-full max-w-[224px] items-center justify-between gap-3 text-xs">
      <RadioGroup aria-label={zh ? "出行方式" : "Activity"} value={trip} onValueChange={setTrip} className="gap-3">
        {options.map(([id, label]) => (
          <label key={id} className="flex cursor-pointer items-center gap-2">
            <RadioGroupItem value={id} />{label}
          </label>
        ))}
      </RadioGroup>
      <Separator orientation="vertical" className="h-20" />
      <div className="grid min-w-[94px] gap-2">
        <label className="flex cursor-pointer items-center gap-2 font-medium">
          <Checkbox checked={mixed ? "indeterminate" : count === items.length}
            onCheckedChange={v => update(items.map(([id]) => id), v === true)} />
          {zh ? "全部带上" : "Pack all"}
        </label>
        {items.map(([id, label]) => (
          <label key={id} className="flex cursor-pointer items-center gap-2">
            <Checkbox checked={packed.includes(id)} onCheckedChange={v => update([id], v === true)} />
            <span className="peer-data-[state=checked]:text-fg-muted peer-data-[state=checked]:line-through">{label}</span>
          </label>
        ))}
      </div>
    </div>
  );
}

export function PostcardField() {
  const zh = usePrefs(s => s.lang === "zh");
  const id = useId();
  const [text, setText] = useState<string>();
  const value = text ?? (zh ? "下次一起去看海吧。" : "See you by the sea.");
  const remaining = 24 - Array.from(value).length;
  const empty = !value.trim();
  const error = empty ? (zh ? "写点什么吧" : "Write a short note")
    : remaining < 0 ? (zh ? `多了 ${-remaining} 个字` : `${-remaining} over the limit`) : null;
  return (
    <Field label={zh ? "明信片留言" : "Postcard message"} htmlFor={id} className="w-full max-w-[236px]"
      hint={<span id={id + "-hint"}>{zh ? `还能写 ${remaining} 个字` : `${remaining} characters left`}</span>}
      error={error && <span id={id + "-hint"}>{error}</span>}>
      <Input id={id} value={value} invalid={!!error} autoComplete="off"
        aria-describedby={id + "-hint"} onChange={e => setText(e.target.value)} />
    </Field>
  );
}

export function ReadingBadges() {
  const zh = usePrefs(s => s.lang === "zh");
  const [status, setStatus] = useState(1);
  const choices = [
    [zh ? "想读" : "Later", "info"],
    [zh ? "在读" : "Reading", "warning"],
    [zh ? "读完" : "Done", "success"],
  ] as const;
  return (
    <div className="space-y-3.5 text-center">
      <p className="flex items-center justify-center gap-2 text-sm font-medium">
        <BookOpen size={16} className="text-fg-muted" />{zh ? "小王子" : "The Little Prince"}
      </p>
      <div className="flex gap-1.5" role="group" aria-label={zh ? "阅读状态" : "Reading status"}>
        {choices.map(([title, tone], index) => (
          <button type="button" key={tone} className="focus-ring rounded-full hover:bg-hover"
            aria-pressed={status === index} onClick={() => setStatus(index)}>
            <Badge className="px-2 py-1.5" variant={status === index ? tone : "outline"} dot={status === index}>
              {title}
            </Badge>
          </button>
        ))}
      </div>
    </div>
  );
}

export function WalkingGroup() {
  const zh = usePrefs(s => s.lang === "zh");
  const [selected, setSelected] = useState(0);
  const people = [
    ["阿澈", "Che", "online", "bg-accent-soft text-accent-ink", "我在东门等。", "I’m by the east gate."],
    ["小夏", "Xia", "away", "bg-warning-soft text-warning", "还有一站就到。", "One stop away."],
    ["禾木", "Mu", "busy", "bg-success-soft text-success", "我去买咖啡。", "Getting coffee."],
  ] as const;
  return (
    <div className="flex flex-col items-center gap-4">
      <AvatarGroup className="-space-x-1">
        {people.map(([name, english, status, color], index) => (
          <button type="button" key={english} onClick={() => setSelected(index)}
            aria-label={zh ? name : english} aria-pressed={selected === index}
            className="focus-ring relative rounded-full ring-2 ring-bg transition-ui hover:z-10 hover:-translate-y-1 aria-pressed:z-10 aria-pressed:-translate-y-1 aria-pressed:ring-accent">
            <Avatar className={color} status={status} fallback={zh ? name.slice(-1) : english[0]} />
          </button>
        ))}
      </AvatarGroup>
      <p className="flex items-center gap-2 text-xs" role="status">
        <strong className="font-medium">{people[selected][zh ? 0 : 1]}</strong>
        <span className="text-fg-muted">{people[selected][zh ? 4 : 5]}</span>
      </p>
    </div>
  );
}

export function CafeReceipt() {
  const zh = usePrefs(s => s.lang === "zh");
  const [cups, setCups] = useState(2);
  return (
    <div className="w-full max-w-[222px] space-y-3 text-xs tabular-nums">
      <Separator label={zh ? "咖啡小票" : "Coffee receipt"} />
      <div className="flex items-center gap-2.5">
        <span>{zh ? "拿铁" : "Latte"}</span>
        <Separator orientation="vertical" className="h-3.5" />
        <span className="text-fg-muted">¥ 18</span>
        <div className="ml-auto flex items-center gap-2.5">
          <Button size="icon-xs" variant="secondary" aria-label={zh ? "少一杯" : "One less"}
            disabled={cups === 1} onClick={() => setCups(cups - 1)}><Minus /></Button>
          <span>{cups}</span>
          <Button size="icon-xs" variant="secondary" aria-label={zh ? "多一杯" : "One more"}
            disabled={cups === 9} onClick={() => setCups(cups + 1)}><Plus /></Button>
        </div>
      </div>
      <Separator />
      <div className="flex items-center justify-between">
        <span>{zh ? "合计" : "Total"}</span><output className="text-sm font-semibold">¥ {cups * 18}</output>
      </div>
    </div>
  );
}

export function TypeKeys() {
  const zh = usePrefs(s => s.lang === "zh");
  const [styles, setStyles] = useState({ b: false, i: false });
  const toggle = (key: keyof typeof styles) => setStyles(prev => ({ ...prev, [key]: !prev[key] }));
  const modifier = /Mac|iPhone|iPad/.test(navigator.platform) ? "⌘" : "Ctrl";
  return (
    <div className="space-y-3 text-center" onKeyDown={e => {
      const key = e.key.toLowerCase();
      if ((e.ctrlKey || e.metaKey) && !e.altKey && !e.shiftKey && (key === "b" || key === "i")) {
        e.preventDefault();
        if (!e.repeat) toggle(key);
      }
    }}>
      <p className="text-base" style={{ fontWeight: styles.b ? 700 : 400, fontStyle: styles.i ? "italic" : "normal" }}>
        {zh ? "周末散步日记" : "Weekend walks"}
      </p>
      <div className="flex flex-wrap justify-center gap-1">
        {(["b", "i"] as const).map(key => (
          <button type="button" key={key} aria-pressed={styles[key]} onClick={() => toggle(key)}
            aria-keyshortcuts={(modifier === "⌘" ? "Meta+" : "Control+") + key.toUpperCase()}
            className="focus-ring flex items-center gap-1 rounded-md px-1 py-1.5 text-xs transition-ui hover:bg-hover aria-pressed:bg-accent-soft aria-pressed:text-accent-ink">
            {key === "b" ? (zh ? "加粗" : "Bold") : (zh ? "斜体" : "Italic")}
            <Kbd>{modifier}</Kbd><Kbd>{key.toUpperCase()}</Kbd>
          </button>
        ))}
      </div>
    </div>
  );
}

export function ExpensesTable() {
  const zh = usePrefs(s => s.lang === "zh");
  const [sort, setSort] = useState<{ key: "date" | "cost"; asc: boolean }>({ key: "date", asc: true });
  const rows = [
    { date: "06.08", item: zh ? "二手书" : "Used book", cost: 32 },
    { date: "06.10", item: zh ? "咖啡" : "Coffee", cost: 18 },
    { date: "06.13", item: zh ? "胶卷" : "Film", cost: 68 },
  ].sort((a, b) => (sort.asc ? 1 : -1) * (sort.key === "date" ? a.date.localeCompare(b.date) : a.cost - b.cost));
  const column = (key: "date" | "cost", title: string) => {
    const active = sort.key === key;
    const Arrow = active && !sort.asc ? ArrowDown : ArrowUp;
    return (
      <TableHead className="px-2 py-0 last:pr-4 last:text-right" aria-sort={active ? (sort.asc ? "ascending" : "descending") : "none"}>
        <button type="button" onClick={() => setSort({ key, asc: !active || !sort.asc })}
          className="focus-ring inline-flex h-8 items-center gap-1 rounded-xs hover:text-fg">
          {title}<Arrow size={13} className={active ? "text-accent-ink" : "opacity-50"} />
        </button>
      </TableHead>
    );
  };
  return (
    <div className="w-full max-w-[220px]">
      <Table aria-label={zh ? "六月支出" : "June expenses"} className="text-xs tabular-nums">
        <TableHeader>
          <TableRow>
            {column("date", zh ? "日期" : "Date")}
            <TableHead className="px-2 py-1">{zh ? "项目" : "Item"}</TableHead>
            {column("cost", zh ? "金额" : "Cost")}
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map(({ date, item, cost }) => (
            <TableRow key={date}>
              <TableCell className="px-2 py-1.5 text-fg-muted">{date}</TableCell>
              <TableCell className="px-2 py-1.5">{item}</TableCell>
              <TableCell className="py-1.5 pr-4 pl-2 text-right">¥ {cost}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
