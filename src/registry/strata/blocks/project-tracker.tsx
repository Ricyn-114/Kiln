import * as React from "react";
import { CheckCircle2, Circle, CircleDot, Clapperboard, Flag, Inbox, Plus, UserRound } from "lucide-react";
import { Button } from "@/registry/strata/ui/button";
import { Badge } from "@/registry/strata/ui/badge";
import { Input, SearchInput } from "@/registry/strata/ui/input";
import { Avatar } from "@/registry/strata/ui/avatar";
import { Sidebar, SidebarGroup, SidebarHeader, SidebarItem } from "@/registry/strata/ui/sidebar";
import { Tabs, TabsList, TabsTrigger } from "@/registry/strata/ui/tabs";
import { cn } from "@/registry/strata/lib/utils";

type Stage = "todo" | "active" | "done";
interface Issue {
  id: number;
  title: [string, string];
  status: Stage;
  urgent?: boolean;
  owner: "KY" | "YO" | "AL";
}

const seedIssues: Issue[] = [
  { id: 18, title: ["借一台放映机", "Borrow a projector"], status: "done", owner: "KY" },
  { id: 19, title: ["确认露台的开放时间", "Check terrace hours"], status: "active", urgent: true, owner: "AL" },
  { id: 20, title: ["给老海报补一版日期", "Update the poster date"], status: "active", owner: "YO" },
  { id: 21, title: ["测试幕布和音箱", "Test the screen and speakers"], status: "todo", urgent: true, owner: "YO" },
  { id: 22, title: ["准备手写入场券", "Letter the tickets"], status: "todo", owner: "AL" },
  { id: 23, title: ["买柠檬和气泡水", "Pick up lemons and soda"], status: "todo", owner: "KY" },
];

const next: Record<Stage, Stage> = { todo: "active", active: "done", done: "todo" };

export function ProjectTrackerTemplate({ className, lang = "en" }: { className?: string; lang?: "zh" | "en" }) {
  const zh = lang === "zh";
  const [issues, setIssues] = React.useState(seedIssues);
  const [filter, setFilter] = React.useState("all");
  const [query, setQuery] = React.useState("");
  const [nav, setNav] = React.useState("issues");
  const [draft, setDraft] = React.useState<string | null>(null);
  const titleRef = React.useRef<HTMLInputElement>(null);
  const entryButton = React.useRef<HTMLButtonElement>(null);
  const adding = draft !== null;
  React.useLayoutEffect(() => {
    if (adding) titleRef.current?.focus({ preventScroll: true });
  }, [adding]);

  const statuses = { all: zh ? "全部" : "All", todo: zh ? "待办" : "To do", active: zh ? "进行中" : "In progress", done: zh ? "完成" : "Done" };
  const owner = { YO: zh ? "我" : "Me", KY: zh ? "小叶" : "Kai", AL: zh ? "阿鹿" : "Ali" };
  const sections = [
    { id: "issues", label: zh ? "所有任务" : "All tasks", icon: Inbox, rows: issues },
    { id: "mine", label: zh ? "分给我的" : "Assigned to me", icon: UserRound, rows: issues.filter(i => i.owner === "YO") },
    { id: "urgent", label: zh ? "优先处理" : "Priority", icon: Flag, rows: issues.filter(i => i.urgent) },
  ];
  const rows = sections.find(s => s.id === nav)!.rows;
  const needle = query.trim().toLowerCase();
  const visible = rows.filter(i => (filter === "all" || i.status === filter) &&
    [i.id, ...i.title, owner[i.owner], i.owner].join(" ").toLowerCase().includes(needle));
  const done = rows.filter(i => i.status === "done").length;

  function switchSection(id: string) {
    setNav(id);
    setQuery("");
    setFilter("all");
  }
  function finish() {
    setDraft(null);
    entryButton.current?.focus({ preventScroll: true });
  }
  function create(event: React.FormEvent) {
    event.preventDefault();
    const title = draft?.trim();
    if (!title) return;
    setIssues(prev => [{
      id: Math.max(...prev.map(i => i.id)) + 1, title: [title, title],
      status: "todo", owner: "YO", urgent: nav === "urgent",
    }, ...prev]);
    switchSection(nav);
    finish();
  }
  const search = zh ? "搜索任务或成员" : "Find tasks or people";
  const field = zh ? "任务名称" : "Task title";
  return (
    <div className={cn("@container edge border-border flex min-h-[495px] w-full overflow-hidden rounded-xl bg-bg text-fg shadow-md", className)}>
      <Sidebar className="hidden w-44 data-[collapsed]:w-14 @min-[590px]:flex">
        <SidebarHeader className="h-16">
          <span className="heading flex items-center gap-2 text-sm">
            <Clapperboard className="size-5 text-accent-ink" />{zh ? "银幕小组" : "Film club"}
          </span>
        </SidebarHeader>
        <SidebarGroup label={zh ? "任务清单" : "Lists"} className="pt-5">
          {sections.map(({ id, label, icon: Icon, rows }) => (
            <SidebarItem key={id} icon={<Icon />} label={label} badge={String(rows.length)}
              active={nav === id} onClick={() => switchSection(id)} />
          ))}
        </SidebarGroup>
      </Sidebar>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="material edge-b border-border space-y-4 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="heading text-xl">{zh ? "周末放映会" : "Weekend screening"}</h2>
              <div className="mt-2 flex items-center gap-2 text-xs text-fg-muted">
                <span className="flex gap-1" aria-hidden="true">
                  {rows.slice(0, 10).map((row, i) => <span key={row.id}
                    className={cn("h-2 w-3 rounded-xs", i < Math.round(done / rows.length * Math.min(10, rows.length)) ? "bg-success" : "bg-border-strong")} />)}
                </span>
                <span role="status">{done} / {rows.length} {zh ? "已完成" : "done"}</span>
              </div>
            </div>
            <Button ref={entryButton} type="button" size="sm" aria-expanded={adding}
              onClick={() => adding ? finish() : setDraft("")}>
              <Plus />{zh ? "新建任务" : "New task"}
            </Button>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Tabs value={filter} onValueChange={setFilter} variant="pill">
              <TabsList aria-label={zh ? "任务状态" : "Status"}>
                {Object.entries(statuses).map(([key, label]) => <TabsTrigger key={key} value={key}>{label}</TabsTrigger>)}
              </TabsList>
            </Tabs>
            <SearchInput size="sm" value={query} onChange={e => setQuery(e.target.value)}
              onClear={() => setQuery("")} aria-label={search} placeholder={search} className="w-44" />
          </div>
        </header>
        {adding && (
          <form onSubmit={create} className="edge-b border-border flex items-center gap-2 bg-surface-2 px-4 py-3">
            <Input ref={titleRef} size="sm" maxLength={70} value={draft} onChange={e => setDraft(e.target.value)}
              onKeyDown={e => {
                if (e.key === "Escape" && !e.nativeEvent.isComposing) {
                  e.preventDefault();
                  e.stopPropagation();
                  finish();
                }
              }} aria-label={field} placeholder={field} className="min-w-0 flex-1" />
            <Button size="sm" type="submit" disabled={!draft.trim()}>{zh ? "添加" : "Add"}</Button>
            <Button size="sm" type="button" variant="ghost" onClick={finish}>{zh ? "取消" : "Cancel"}</Button>
          </form>
        )}
        <div className="flex-1 divide-y divide-border">
          {visible.map(issue => {
            const name = issue.title[zh ? 0 : 1];
            const action = name + " · " + statuses[issue.status] + " → " + statuses[next[issue.status]];
            return (
              <div key={issue.id} className="flex items-center gap-3 px-4 py-3.5 text-sm transition-ui hover:bg-hover">
                <button type="button" title={action} aria-label={action}
                  onClick={() => setIssues(prev => prev.map(i => i.id === issue.id ? { ...i, status: next[i.status] } : i))}
                  className="focus-ring grid size-7 shrink-0 place-items-center rounded-full hover:bg-surface-2">
                  {issue.status === "done" ? <CheckCircle2 className="size-5 text-success" /> :
                    issue.status === "active" ? <CircleDot className="size-5 text-accent-ink" /> :
                    <Circle className="size-5 text-fg-subtle" />}
                </button>
                <span className="hidden font-mono text-xs text-fg-subtle @min-[680px]:inline">#{issue.id}</span>
                <span className={cn("min-w-0 flex-1 font-medium [overflow-wrap:anywhere]", issue.status === "done" && "text-fg-muted line-through")}>
                  {name}
                </span>
                {issue.urgent && <Badge size="sm" variant="warning">{zh ? "优先" : "Priority"}</Badge>}
                <span title={owner[issue.owner]}><Avatar fallback={issue.owner} size="sm" alt={owner[issue.owner]} /></span>
              </div>
            );
          })}
          {!visible.length && <p className="p-8 text-center text-sm text-fg-muted">{zh ? "没有符合条件的任务" : "No matching tasks"}</p>}
        </div>
        <p className="edge-t border-border px-5 py-3 text-xs text-fg-muted">{zh ? "点击圆圈切换任务状态" : "Click a circle to change its status"}</p>
      </div>
    </div>
  );
}
