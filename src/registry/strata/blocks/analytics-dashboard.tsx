import * as React from "react";
import { ArrowDownRight, ArrowUpRight, Download } from "lucide-react";
import { Button } from "@/registry/strata/ui/button";
import { Badge } from "@/registry/strata/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/registry/strata/ui/card";
import { Progress } from "@/registry/strata/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/registry/strata/ui/table";
import { Tabs, TabsList, TabsTrigger } from "@/registry/strata/ui/tabs";
import { NumberTicker } from "@/registry/strata/motion/number-ticker";
import { cn } from "@/registry/strata/lib/utils";

const ranges = [7, 30, 90] as const;
type Range = typeof ranges[number];

// A small, repeatable local dataset ending on June 30. Each item is one day.
const visits = Array.from({ length: 180 }, (_, i) => ({
  date: new Date(Date.UTC(2026, 5, i - 149)).toISOString().slice(0, 10),
  installs: 195 + (i * 43) % 177 + Math.round(i * 1.65 + Math.sin(i * .23) * 115),
  exports: 52 + (i * 27) % 41 + Math.round(i * .31 + Math.cos(i * .71) * 26),
  latency: 32 + (i * 13) % 18,
}));

function report(range: Range) {
  const rows = visits.slice(-range);
  const previous = visits.slice(-2 * range, -range);
  const step = range === 90 ? 10 : range === 30 ? 5 : 1;
  const sum = (days: typeof visits, metric: "installs" | "exports") => days.reduce((n, d) => n + d[metric], 0);
  const change = (metric: "installs" | "exports") => (sum(rows, metric) / sum(previous, metric) - 1) * 100;
  const bars = Array.from({ length: range / step }, (_, i) => {
    const days = rows.slice(i * step, (i + 1) * step);
    const from = days[0].date.slice(5).replace("-", "/");
    const to = days[step - 1].date.slice(5).replace("-", "/");
    return { label: step === 1 ? from : from + " – " + to, value: sum(days, "installs") };
  });
  const latencies = rows.map(day => day.latency).sort((a, b) => a - b);
  return {
    bars, step,
    installs: sum(rows, "installs"), delta: change("installs"),
    exports: sum(rows, "exports"), exportsDelta: change("exports"),
    latency: (latencies[Math.floor((range - 1) / 2)] + latencies[Math.floor(range / 2)]) / 2,
    csv: ["date,installs,exports,build_time_ms", ...rows.map(r => [r.date, r.installs, r.exports, r.latency].join(","))].join("\r\n"),
  };
}

function Delta({ value, zh }: { value: number; zh: boolean }) {
  const Icon = value >= 0 ? ArrowUpRight : ArrowDownRight;
  return (
    <span className="flex flex-wrap items-center gap-1.5 text-xs text-fg-muted">
      <span className={cn("inline-flex items-center gap-0.5 font-medium", value >= 0 ? "text-success" : "text-danger")}>
        <Icon className="size-4" />{value.toFixed(1)}%
      </span>
      {zh ? "较上期" : "vs prior"}
    </span>
  );
}

export function AnalyticsDashboardTemplate({ className, lang = "en" }: { className?: string; lang?: "zh" | "en" }) {
  const zh = lang === "zh";
  const [range, setRange] = React.useState<Range>(30);
  const [active, setActive] = React.useState<number | null>(null);
  const data = React.useMemo(() => report(range), [range]);
  const selected = active ?? data.bars.length - 1;
  const highlight = data.bars[selected];
  const max = Math.max(...data.bars.map(b => b.value));
  const modules = [
    ["button", .32], ["dock", .25], ["switch", .16], ["aurora", .12],
  ] as const;
  const download = zh ? "下载示例数据" : "Download example data";

  return (
    <div className={cn("@container edge border-border space-y-5 rounded-xl bg-bg p-5 text-fg shadow-md", className)}>
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <h2 className="heading text-xl">{zh ? "组件使用概览" : "Registry analytics"}</h2>
          <Badge size="sm">{zh ? "示例数据" : "Sample data"}</Badge>
        </div>
        <div className="flex items-center gap-2">
          <Tabs value={String(range)} onValueChange={value => { setRange(Number(value) as Range); setActive(null); }} variant="segmented">
            <TabsList aria-label={zh ? "最近天数" : "Last days"}>
              {ranges.map(days => <TabsTrigger key={days} value={String(days)}>{days}{zh ? " 天" : "d"}</TabsTrigger>)}
            </TabsList>
          </Tabs>
          <Button size="sm" variant="secondary" asChild>
            <a download={`registry-sample-${range}d.csv`} href={`data:text/csv;charset=utf-8,${encodeURIComponent(data.csv)}`} title={download}>
              <Download /> CSV
            </a>
          </Button>
        </div>
      </header>

      <div className="grid grid-cols-3 gap-3">
        {([["installs", zh ? "安装次数" : "Installs", data.delta], ["exports", zh ? "导出次数" : "Exports", data.exportsDelta]] as const)
          .map(([key, label, delta]) => (
            <Card key={key} variant="glass">
              <CardHeader className="p-4 pb-2">
                <CardDescription>{label}</CardDescription>
                <CardTitle className="text-3xl"><NumberTicker value={data[key]} /></CardTitle>
              </CardHeader>
              <CardContent className="p-4 pt-0"><Delta value={delta} zh={zh} /></CardContent>
            </Card>
          ))}
        <Card variant="glass">
          <CardHeader className="p-4 pb-2">
            <CardDescription>{zh ? "构建耗时中位数" : "Median build"}</CardDescription>
            <CardTitle className="text-3xl"><NumberTicker value={data.latency} decimals={Number.isInteger(data.latency) ? 0 : 1} suffix="ms" /></CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-1">
            <Progress aria-label={zh ? "构建耗时（毫秒）" : "Build time in ms"} value={data.latency} tone="success" size="sm" />
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 @min-[565px]:grid-cols-[1.7fr_1fr]">
        <Card variant="glass" className="min-w-0">
          <CardHeader className="p-4 pb-2">
            <CardTitle className="text-base">{zh ? "安装趋势" : "Installs"} · {zh ? (data.step === 1 ? "按天" : `每 ${data.step} 天`) : `${data.step}d`}</CardTitle>
            <CardDescription role="status">{highlight.label}　{highlight.value.toLocaleString()} {zh ? "次" : "installs"}</CardDescription>
          </CardHeader>
          <CardContent className="p-4">
            <div className="flex h-40 items-end gap-1.5">
              {data.bars.map(({ label, value }, i) => (
                <button type="button" key={label} className="focus-ring group flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-2"
                  onPointerEnter={() => setActive(i)} onFocus={() => setActive(i)} onClick={() => setActive(i)}
                  aria-pressed={i === selected} aria-label={label + " · " + value}>
                  <span className="flex w-full flex-1 items-end">
                    <span className="w-full rounded-t-sm transition-all duration-(--duration-base) ease-standard"
                      style={{ height: value / max * 100 + "%", backgroundColor: i === selected ? "var(--color-accent)" : "var(--color-accent-2)", opacity: i === selected ? 1 : .55 }} />
                  </span>
                  <span className="font-mono text-2xs text-fg-muted">{range === 90 && i % 3 === 0 ? label.slice(0, 5) : label.slice(3, 5)}</span>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>
        <Card variant="glass" className="min-w-0">
          <CardHeader className="p-4 pb-2">
            <CardTitle className="text-base">{zh ? "常用组件" : "Top exports"}</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <Table className="rounded-none border-0 bg-transparent">
              <TableHeader>
                <TableRow>
                  <TableHead>{zh ? "名称" : "Item"}</TableHead>
                  <TableHead className="text-right">{zh ? "导出" : "Count"}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {modules.map(([name, ratio]) => (
                  <TableRow key={name}>
                    <TableCell className="font-mono text-xs">{name}</TableCell>
                    <TableCell className="text-right font-mono text-xs">{Math.round(data.exports * ratio).toLocaleString()}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
