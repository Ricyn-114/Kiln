import * as React from "react";
import { Bot, Send, Plus, MessageSquare, Images, BookOpen, ListChecks } from "lucide-react";
import { Button } from "@/registry/strata/ui/button";
import { Badge } from "@/registry/strata/ui/badge";
import { Input } from "@/registry/strata/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/registry/strata/ui/select";
import { Switch } from "@/registry/strata/ui/switch";
import { Avatar } from "@/registry/strata/ui/avatar";
import { cn } from "@/registry/strata/lib/utils";

const examples = [
  {
    icon: Images,
    match: /相册|照片|图片|album|photo|image/i,
    title: { zh: "空相册", en: "Empty album" },
    prompt: { zh: "相册里还没照片，放点什么好？", en: "What should an empty album look like?" },
    reply: {
      zh: "把「添加第一张照片」放在中间，下面写一句「也可以把照片拖到这里」。等有了照片，再把添加按钮移到右上角。",
      en: "Center an “Add your first photo” button above a short hint, “Or drop photos here.” Move the button to the top right once the album has photos.",
    },
    classes: "bg-accent text-accent-fg rounded-md px-4 py-2",
  },
  {
    icon: BookOpen,
    match: /夜间|阅读|深色|暗色|night|read|dark/i,
    title: { zh: "夜间阅读", en: "Night reading" },
    prompt: { zh: "夜里看书，页面怎么排舒服些？", en: "How can I make my reading view calmer at night?" },
    reply: {
      zh: "正文用柔和的浅色，行距放宽到 1.8 倍。页码和进度放在底部，点一下正文再显示工具栏。",
      en: "Use a soft light text color and a line height of 1.8. Keep the page number at the bottom and hide the toolbar until the reader taps the text.",
    },
    classes: "bg-bg text-fg leading-[1.8] max-w-prose",
  },
  {
    icon: ListChecks,
    match: /清单|行李|待办|list|pack|todo/i,
    title: { zh: "行李清单", en: "Packing list" },
    prompt: { zh: "清单里已经装好的东西怎么显示？", en: "How should I show items I’ve packed?" },
    reply: {
      zh: "打勾后给物品名加一条删除线，先留在原位。这样能对着行李箱再核对一次，点错了也容易找回来。",
      en: "Cross out packed items but keep them in place. That makes it easy to double-check the bag or undo an accidental tap.",
    },
    classes: "text-fg-muted line-through decoration-current",
  },
];

const models = ["Claude Sonnet", "Gemini Pro", "Codex"];
interface Turn {
  question?: string;
  example: number;
  model: string;
}
interface Thread {
  id: number;
  draft: string;
  turns: Turn[];
}

export function AiWorkspaceTemplate({ className, lang = "en" }: { className?: string; lang?: "zh" | "en" }) {
  const zh = lang === "zh";
  const [threads, setThreads] = React.useState<Thread[]>(() => examples.map((_, index) => ({
    id: index, draft: "", turns: [{ example: index, model: models[0] }],
  })));
  const [activeId, setActiveId] = React.useState(0);
  const [model, setModel] = React.useState(models[0]);
  const [showClasses, setShowClasses] = React.useState(true);
  const input = React.useRef<HTMLInputElement>(null);
  const log = React.useRef<HTMLDivElement>(null);
  const rail = React.useRef<HTMLDivElement>(null);
  const active = threads.find(thread => thread.id === activeId)!;
  const newLabel = zh ? "新建对话" : "New chat";
  const title = (thread: Thread) => {
    const first = thread.turns[0];
    return first?.question ?? examples[first?.example]?.title[lang]
      ?? (zh ? "新对话 " : "New chat ") + (thread.id - examples.length + 1);
  };

  // Scroll the transcript, never the page containing this example.
  React.useLayoutEffect(() => {
    const panel = log.current;
    if (panel) panel.scrollTop = panel.scrollHeight;
  }, [active.id, active.turns.length]);

  function updateActive(changes: Partial<Pick<Thread, "draft" | "turns">>) {
    setThreads(prev => prev.map(thread => thread.id === activeId ? { ...thread, ...changes } : thread));
  }

  function newThread() {
    const id = threads.length;
    setThreads(prev => [{ id, turns: [], draft: "" }, ...prev]);
    setActiveId(id);
    if (rail.current) rail.current.scrollTop = 0;
    input.current?.focus({ preventScroll: true });
  }

  // The picker labels a turn. All replies come from the local examples above.
  function send(example?: number) {
    const question = example === undefined ? active.draft.trim() : undefined;
    if (example === undefined && !question) return;
    const index = example ?? examples.findIndex(item => item.match.test(question!));
    updateActive({
      turns: [...active.turns, { question, example: index, model }],
      draft: example === undefined ? "" : active.draft,
    });
    input.current?.focus({ preventScroll: true });
  }

  return (
    <div lang={lang === "zh" ? "zh-CN" : "en"} className={cn(
      "edge border-border grid h-[548px] w-full grid-cols-[clamp(172px,24%,218px)_minmax(0,1fr)] overflow-hidden rounded-xl bg-bg text-fg shadow-md",
      className,
    )}>
      <aside className="edge-r border-border material flex min-h-0 flex-col p-3">
        <div className="flex items-center justify-between gap-1 px-1">
          <div className="flex items-center gap-2">
            <span className="grid size-7 place-items-center rounded-lg bg-accent text-accent-fg">
              <Bot className="size-4" />
            </span>
            <span className="heading text-sm">Kiln AI</span>
          </div>
          <Button size="icon-xs" variant="secondary" aria-label={newLabel} title={newLabel} onClick={newThread}>
            <Plus />
          </Button>
        </div>

        <p className="mt-6 mb-1.5 px-2 text-xs text-fg-muted">{zh ? "对话记录" : "Conversations"}</p>
        <div ref={rail} className="min-h-0 flex-1 space-y-1 overflow-y-auto overscroll-contain p-1">
          {threads.map(thread => (
            <button key={thread.id} type="button" title={title(thread)}
              onClick={() => setActiveId(thread.id)} aria-current={activeId === thread.id ? "true" : undefined}
              className="focus-ring flex w-full items-center gap-2 rounded-md px-2 py-2 text-left text-xs text-fg-muted transition-ui hover:bg-hover hover:text-fg aria-current:bg-accent-soft aria-current:font-medium aria-current:text-accent-ink">
              <MessageSquare className="size-3.5 shrink-0" />
              <span className="truncate">{title(thread)}</span>
            </button>
          ))}
        </div>

        <div className="edge-t border-border mt-3 space-y-3 px-1 pt-3">
          <label className="flex cursor-pointer items-center justify-between gap-2 text-xs">
            <span>{zh ? "显示样式代码" : "Show classes"}</span>
            <Switch size="sm" checked={showClasses} onCheckedChange={setShowClasses} />
          </label>
          <p className="text-xs leading-relaxed text-fg-muted">
            {zh ? "未连接模型。消息只在本次预览中保留，回复来自预设示例。"
              : "No model is connected. Chats stay in this preview and replies are preset."}
          </p>
        </div>
      </aside>

      <div className="flex min-h-0 min-w-0 flex-col">
        <header className="edge-b border-border material flex items-center gap-3 px-4 py-3">
          <h2 className="heading min-w-0 truncate text-base" title={title(active)}>{title(active)}</h2>
          <Badge variant="neutral" size="sm" className="shrink-0">{zh ? "本地演示" : "Local demo"}</Badge>
          <div className="ml-auto w-41 shrink-0">
            <Select value={model} onValueChange={setModel}>
              <SelectTrigger className="h-8 text-xs" aria-label={zh ? "示例模型" : "Example model"}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {models.map(name => <SelectItem key={name} value={name}>{name}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
        </header>

        <div ref={log} role="log" aria-label={title(active)} tabIndex={0}
          className="focus-ring min-h-0 flex-1 space-y-5 overflow-y-auto overscroll-contain p-5">
          {!active.turns.length && (
            <div className="flex h-full flex-col items-center justify-center gap-3 text-center text-sm text-fg-muted">
              <MessageSquare className="size-6" />
              <p>{zh ? "写下问题，或试试下面三个示例。" : "Type a message or try a sample below."}</p>
            </div>
          )}
          {active.turns.map((turn, index) => {
            const sample = examples[turn.example];
            return (
              <div key={active.id + "-" + index} className="space-y-4">
                <div className="flex items-start justify-end gap-2.5">
                  <p className="max-w-[85%] rounded-xl rounded-tr-sm bg-accent px-3.5 py-2.5 text-sm leading-relaxed text-accent-fg wrap-anywhere">
                    {turn.question ?? sample.prompt[lang]}
                  </p>
                  <Avatar fallback={zh ? "我" : "Me"} size="sm" />
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="grid size-8 shrink-0 place-items-center rounded-full bg-accent-soft text-accent-ink">
                    <Bot className="size-4" />
                  </div>
                  <div className="min-w-0 max-w-[85%]">
                    <div className="mb-1.5 text-xs text-fg-muted">
                      {turn.model} · {zh ? "示例回复" : "Sample reply"}
                    </div>
                    <div className="edge border-border material rounded-xl rounded-tl-sm px-3.5 py-3 text-sm leading-relaxed shadow-xs">
                      <p>{sample?.reply[lang] ?? (zh
                        ? "这条消息没有匹配的示例。可以试试「相册」「阅读」或「清单」。"
                        : "There’s no preset reply for this message. Try “album”, “reading” or “list”.")}</p>
                      {showClasses && sample && (
                        <code className="mt-2.5 block rounded-md bg-surface-2 px-2.5 py-2 text-xs text-fg-muted wrap-anywhere">
                          {sample.classes}
                        </code>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="edge-t border-border material space-y-3 p-4">
          <div className="flex flex-wrap gap-2">
            {examples.map(({ icon: Icon, title, prompt }, index) => (
              <button key={index} type="button" title={prompt[lang]} onClick={() => send(index)}
                className="focus-ring edge border-border inline-flex items-center gap-1.5 rounded-full bg-surface px-2.5 py-1 text-xs text-fg-muted transition-ui hover:border-border-strong hover:text-fg">
                <Icon className="size-3.5" />{title[lang]}
              </button>
            ))}
          </div>
          <form className="flex items-center gap-2" onSubmit={e => { e.preventDefault(); send(); }}>
            <Input ref={input} aria-label={zh ? "消息" : "Message"} autoComplete="off" maxLength={600}
              className="min-w-0" value={active.draft} onChange={e => updateActive({ draft: e.target.value })}
              placeholder={zh ? "输入消息…" : "Type a message…"} />
            <Button type="submit" disabled={!active.draft.trim()}>
              <Send />{zh ? "发送" : "Send"}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
