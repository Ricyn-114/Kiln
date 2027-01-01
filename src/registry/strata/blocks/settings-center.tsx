import * as React from "react";
import { Bell, Cpu, Keyboard, Palette, Shield, Check, FileText, Folder, EyeOff } from "lucide-react";
import { Button } from "@/registry/strata/ui/button";
import { Input } from "@/registry/strata/ui/input";
import { Field } from "@/registry/strata/ui/label";
import { Switch } from "@/registry/strata/ui/switch";
import { Slider } from "@/registry/strata/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/registry/strata/ui/select";
import { Kbd } from "@/registry/strata/ui/kbd";
import { Separator } from "@/registry/strata/ui/separator";
import { cn } from "@/registry/strata/lib/utils";

const sections = [
  { id: "general", zh: "通用", en: "General", icon: Cpu },
  { id: "appearance", zh: "外观", en: "Appearance", icon: Palette },
  { id: "notifications", zh: "通知", en: "Notifications", icon: Bell },
  { id: "shortcuts", zh: "快捷键", en: "Shortcuts", icon: Keyboard },
  { id: "privacy", zh: "隐私", en: "Privacy", icon: Shield },
] as const;

const defaults = {
  name: null as string | null,
  format: "md",
  extensions: true,
  zoom: 100,
  compact: false,
  reduced: false,
  notifications: true,
  side: "right",
  shortcuts: true,
  hideName: false,
  hideText: false,
};

function Option({ label, checked, change }: { label: string; checked: boolean; change: (value: boolean) => void }) {
  return (
    <label className="flex min-h-8 cursor-pointer items-center justify-between gap-4 text-sm">
      {label}
      <Switch checked={checked} onCheckedChange={change} />
    </label>
  );
}

export function SettingsCenterTemplate({ className, lang = "en" }: { className?: string; lang?: "zh" | "en" }) {
  const zh = lang === "zh";
  const [section, setSection] = React.useState<(typeof sections)[number]["id"]>("general");
  const [saved, setSaved] = React.useState(defaults);
  const [draft, setDraft] = React.useState(defaults);
  const [notice, setNotice] = React.useState(true);
  const [sample, setSample] = React.useState(false);
  const id = React.useId();
  const activeIndex = sections.findIndex(item => item.id === section);
  const name = draft.name ?? (zh ? "我的手账" : "My journal");
  const invalid = !name.trim();
  const dirty = JSON.stringify(draft) !== JSON.stringify(saved);
  const masked = zh ? "已隐藏" : "Hidden";
  const title = draft.hideName ? masked : name.trim() || (zh ? "未命名" : "Untitled");
  const file = (zh ? "周末散步" : "Weekend walk") + (draft.extensions ? "." + draft.format : "");
  const applyLabel = zh ? "应用修改" : "Apply changes";
  const update = (changes: Partial<typeof defaults>) => setDraft(prev => ({ ...prev, ...changes }));

  // Both snapshots are in component memory, independent of the host application.
  function apply() {
    if (invalid || !dirty) return;
    const next = { ...draft, name: draft.name?.trim() ?? null };
    setSaved(next);
    setDraft(next);
  }

  function handleShortcut(event: React.KeyboardEvent<HTMLDivElement>) {
    if (!draft.shortcuts || event.defaultPrevented || event.nativeEvent.isComposing || event.shiftKey) return;
    if (event.ctrlKey && !event.altKey && event.key === "Enter") {
      event.preventDefault();
      apply();
    } else if (event.altKey && !event.ctrlKey && (event.key === "ArrowUp" || event.key === "ArrowDown")) {
      event.preventDefault();
      const step = event.key === "ArrowUp" ? -1 : 1;
      setSection(sections[(activeIndex + step + sections.length) % sections.length].id);
    }
  }

  const preview = (
    <div className="edge border-border flex min-w-0 items-center gap-3 rounded-lg bg-surface p-4 text-sm">
      <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-accent-soft text-accent-ink">
        {draft.hideName ? <EyeOff className="size-5" /> : <Folder className="size-5" />}
      </span>
      <div className="min-w-0">
        <p className="truncate font-medium">{title}</p>
        <p className="truncate text-xs text-fg-muted">{file}</p>
      </div>
    </div>
  );

  return (
    <div lang={zh ? "zh-CN" : "en"} onKeyDown={handleShortcut} className={cn(
      "edge border-border flex min-h-[532px] w-full flex-col overflow-hidden rounded-xl bg-bg text-fg shadow-lg",
      className,
    )}>
      <div className="edge-b border-border flex h-11 items-center justify-between gap-4 bg-surface-2 px-4">
        <div aria-hidden className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-full bg-danger/80" />
          <span className="size-2.5 rounded-full bg-warning/80" />
          <span className="size-2.5 rounded-full bg-success/80" />
        </div>
        <span className="heading truncate text-xs">{zh ? "偏好设置" : "Preferences"} · {title}</span>
        <span className="shrink-0 text-xs text-fg-muted">{zh ? "本地演示" : "Local demo"}</span>
      </div>

      <div className="grid flex-1 grid-cols-[clamp(164px,23%,210px)_minmax(0,1fr)]">
        <aside className="edge-r border-border material flex flex-col gap-1 p-3">
          {sections.map(({ id: key, icon: Icon, ...label }) => (
            <button key={key} type="button" onClick={() => setSection(key)}
              aria-current={section === key ? "true" : undefined}
              className={cn(
                "focus-ring flex items-center gap-2.5 rounded-md px-3 py-2.5 text-sm transition-ui",
                section === key ? "bg-accent-soft font-medium text-accent-ink" : "text-fg-muted hover:bg-hover hover:text-fg",
              )}>
              <Icon className="size-4 shrink-0" />{label[lang]}
            </button>
          ))}
          <p className="mt-auto px-2 pt-6 text-xs leading-relaxed text-fg-muted">
            {zh ? "设置只在这次预览中生效，刷新后恢复默认。" : "Changes apply to this preview only. Reload to reset."}
          </p>
        </aside>

        <div className="flex min-w-0 flex-col justify-between gap-6 px-6 py-5">
          <div className="space-y-4">
            <h2 className="heading text-xl">{sections[activeIndex][lang]}</h2>
            {section === "general" && (
              <>
                <Field label={zh ? "工作区名称" : "Workspace name"} htmlFor={id}
                  error={invalid && (zh ? "请填写名称" : "Enter a name")}>
                  <Input id={id} autoComplete="off" value={name} invalid={invalid} maxLength={32}
                    onChange={e => update({ name: e.target.value })} />
                </Field>
                <Field label={zh ? "默认导出格式" : "Default export format"} htmlFor={id + "-format"}>
                  <Select value={draft.format} onValueChange={format => update({ format })}>
                    <SelectTrigger id={id + "-format"}><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="md">Markdown (.md)</SelectItem>
                      <SelectItem value="txt">{zh ? "纯文本" : "Plain text"} (.txt)</SelectItem>
                      <SelectItem value="json">JSON (.json)</SelectItem>
                    </SelectContent>
                  </Select>
                </Field>
                <Option label={zh ? "显示文件扩展名" : "Show file extensions"} checked={draft.extensions}
                  change={extensions => update({ extensions })} />
                {preview}
              </>
            )}

            {section === "appearance" && (
              <>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>{zh ? "文字大小" : "Text size"}</span>
                    <output className="tabular-nums">{draft.zoom}%</output>
                  </div>
                  <Slider value={[draft.zoom]} min={85} max={125} step={5}
                    aria-label={zh ? "文字大小" : "Text size"} onValueChange={([zoom]) => update({ zoom })} />
                </div>
                <Option label={zh ? "紧凑列表" : "Compact rows"} checked={draft.compact}
                  change={compact => update({ compact })} />
                <Option label={zh ? "减少动效" : "Reduce motion"} checked={draft.reduced}
                  change={reduced => update({ reduced })} />
                <Separator />
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs text-fg-muted">{zh ? "列表预览" : "List preview"}</span>
                  <Button variant="ghost" size="xs" onClick={() => setSample(!sample)}>
                    {zh ? "换一组" : "Switch list"}
                  </Button>
                </div>
                <div className="edge border-border divide-y divide-border rounded-lg bg-surface"
                  style={{ fontSize: 14 * draft.zoom / 100 }}>
                  {(sample
                    ? (zh ? ["小樽的明信片", "山间的旧书店"] : ["Postcards from Otaru", "A hillside bookshop"])
                    : (zh ? ["周末散步", "六月的旅行"] : ["Weekend walk", "June travels"])
                  ).map(text => (
                    <p key={text} className={cn("flex items-center gap-2 px-3",
                      draft.compact ? "py-1" : "py-2.5", !draft.reduced && "animate-rise-in motion-reduce:animate-none")}>
                      <FileText className="size-4 text-fg-muted" />{text}
                    </p>
                  ))}
                </div>
              </>
            )}

            {section === "notifications" && (
              <>
                <Option label={zh ? "接收示例提醒" : "Show sample reminders"} checked={draft.notifications}
                  change={notifications => update({ notifications })} />
                <Field label={zh ? "提醒位置" : "Reminder position"} htmlFor={id + "-side"}>
                  <Select value={draft.side} disabled={!draft.notifications} onValueChange={side => update({ side })}>
                    <SelectTrigger id={id + "-side"}><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="left">{zh ? "左侧" : "Left"}</SelectItem>
                      <SelectItem value="right">{zh ? "右侧" : "Right"}</SelectItem>
                    </SelectContent>
                  </Select>
                </Field>
                <div role="status" className={cn("edge border-border flex h-32 items-center rounded-lg bg-surface-2 p-4",
                  draft.side === "left" ? "justify-start" : "justify-end")}>
                  {draft.notifications && notice ? (
                    <div className="edge border-border material flex w-64 min-w-0 items-start gap-3 rounded-lg p-3 shadow-sm">
                      <Bell className="mt-0.5 size-4 shrink-0 text-accent-ink" />
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium">{title}</p>
                        <p className="text-xs text-fg-muted">{draft.hideText
                          ? (zh ? "有一条新提醒" : "New reminder")
                          : (zh ? "明天上午九点，公园东门见。" : "Meet at the east gate at 9 am.")}</p>
                      </div>
                    </div>
                  ) : (
                    <p className="w-full text-center text-xs text-fg-muted">{draft.notifications
                      ? (zh ? "暂无提醒" : "No reminders")
                      : (zh ? "提醒已关闭" : "Reminders off")}</p>
                  )}
                </div>
                <Button variant="secondary" size="sm" disabled={!draft.notifications} onClick={() => setNotice(!notice)}>
                  {notice ? (zh ? "收起提醒" : "Dismiss reminder") : (zh ? "预览提醒" : "Show reminder")}
                </Button>
              </>
            )}

            {section === "shortcuts" && (
              <>
                <Option label={zh ? "启用窗口快捷键" : "Enable shortcuts"} checked={draft.shortcuts}
                  change={shortcuts => update({ shortcuts })} />
                <div className={cn("edge border-border divide-y divide-border rounded-lg bg-surface",
                  !draft.shortcuts && "opacity-60")}>
                  {[
                    { label: zh ? "上一分类" : "Previous section", keys: ["Alt", "↑"] },
                    { label: zh ? "下一分类" : "Next section", keys: ["Alt", "↓"] },
                    { label: applyLabel, keys: ["Ctrl", "Enter"] },
                  ].map(({ label, keys }) => (
                    <div key={label} className="flex items-center justify-between px-4 py-3 text-sm">
                      {label}
                      <span className="flex items-center gap-1">
                        {keys.map(key => <Kbd key={key}>{key}</Kbd>)}
                      </span>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-fg-muted">
                  {zh ? "焦点在这个设置窗口内时生效。" : "Shortcuts work while focus is inside this window."}
                </p>
              </>
            )}

            {section === "privacy" && (
              <>
                <Option label={zh ? "隐藏标题和提醒里的工作区名" : "Hide workspace name in titles and alerts"}
                  checked={draft.hideName} change={hideName => update({ hideName })} />
                <Option label={zh ? "隐藏提醒正文" : "Hide reminder details"} checked={draft.hideText}
                  change={hideText => update({ hideText })} />
                <Separator />
                <p className="text-xs text-fg-muted">{zh ? "提醒预览" : "Reminder preview"}</p>
                <div className="edge border-border flex items-center gap-3 rounded-lg bg-surface p-4">
                  <Shield className="size-5 shrink-0 text-accent-ink" />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium">{title}</p>
                    <p className="text-xs text-fg-muted">{draft.hideText
                      ? (zh ? "有一条新提醒" : "New reminder")
                      : (zh ? "明天上午九点，公园东门见。" : "Meet at the east gate at 9 am.")}</p>
                  </div>
                </div>
              </>
            )}
          </div>

          <div className="edge-t border-border flex items-center justify-between gap-3 pt-4">
            <span role="status" className="flex items-center gap-1.5 text-xs text-fg-muted">
              {invalid ? (zh ? "请在通用里填写名称" : "Enter a name in General")
                : dirty ? (zh ? "有未应用的修改" : "Unsaved changes")
                : saved !== defaults ? <><Check className="size-4 text-success" />{zh ? "已应用" : "Applied"}</>
                : (zh ? "默认设置" : "Default settings")}
            </span>
            <div className="flex gap-2">
              <Button variant="ghost" size="sm" disabled={!dirty} onClick={() => setDraft(saved)}>
                {zh ? "撤销" : "Discard"}
              </Button>
              <Button size="sm" disabled={invalid || !dirty} onClick={apply}>{applyLabel}</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
