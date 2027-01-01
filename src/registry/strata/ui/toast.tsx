import * as React from "react";
import { CheckCircle2, Info, AlertTriangle, XCircle, X } from "lucide-react";
import { cn } from "@/registry/strata/lib/utils";

export type ToastTone = "neutral" | "success" | "warning" | "danger" | "info";

export interface ToastItem {
  id: string;
  title: string;
  description?: string;
  tone?: ToastTone;
  duration?: number;
  action?: { label: string; onClick: () => void };
}

type Listener = (items: ToastItem[]) => void;
type ToastInput = Omit<ToastItem, "id"> | string;

export interface ToastPromiseMessages<T> {
  loading: ToastInput;
  success: ToastInput | ((value: T) => ToastInput);
  error: ToastInput | ((error: unknown) => ToastInput);
}

interface TimerMeta {
  remaining: number;
  startedAt: number;
  paused: boolean;
}

let queue: ToastItem[] = [];
const listeners = new Set<Listener>();
const timers = new Map<string, ReturnType<typeof setTimeout>>();
const timerMeta = new Map<string, TimerMeta>();

function emit() {
  for (const l of listeners) l(queue);
}

function normalizeInput(input: ToastInput): Omit<ToastItem, "id"> {
  return typeof input === "string" ? { title: input } : input;
}

function clearTimer(id: string) {
  const timer = timers.get(id);
  if (timer !== undefined) {
    clearTimeout(timer);
    timers.delete(id);
  }
}

function scheduleDismiss(id: string, duration: number) {
  clearTimer(id);
  if (duration > 0) {
    timerMeta.set(id, { remaining: duration, startedAt: Date.now(), paused: false });
    timers.set(id, setTimeout(() => dismissToast(id), duration));
  } else {
    timerMeta.delete(id);
  }
}

function pauseToast(id: string) {
  const meta = timerMeta.get(id);
  if (!meta || meta.paused) return;
  clearTimer(id);
  meta.remaining = Math.max(0, meta.remaining - (Date.now() - meta.startedAt));
  meta.paused = true;
}

function resumeToast(id: string) {
  const meta = timerMeta.get(id);
  if (!meta || !meta.paused) return;
  if (meta.remaining <= 0) {
    dismissToast(id);
    return;
  }
  meta.startedAt = Date.now();
  meta.paused = false;
  timers.set(id, setTimeout(() => dismissToast(id), meta.remaining));
}

function createToast(input: ToastInput) {
  const data = normalizeInput(input);
  const id = Math.random().toString(36).slice(2, 9);
  const item: ToastItem = { tone: "neutral", duration: 4000, ...data, id };
  const next = [...queue, item];
  if (next.length > 5) {
    for (const dropped of next.slice(0, next.length - 5)) {
      clearTimer(dropped.id);
      timerMeta.delete(dropped.id);
    }
  }
  queue = next.slice(-5);
  emit();
  if (item.duration && item.duration > 0) {
    scheduleDismiss(id, item.duration);
  }
  return id;
}

export function updateToast(id: string, patch: Partial<Omit<ToastItem, "id">> | string) {
  const data = typeof patch === "string" ? { title: patch } : patch;
  if (!queue.some((t) => t.id === id)) return;
  queue = queue.map((t) => (t.id === id ? { ...t, ...data } : t));
  emit();
  if (data.duration !== undefined) {
    if (data.duration > 0) {
      const meta = timerMeta.get(id);
      if (meta?.paused) {
        timerMeta.set(id, { remaining: data.duration, startedAt: Date.now(), paused: true });
      } else {
        scheduleDismiss(id, data.duration);
      }
    } else {
      clearTimer(id);
      timerMeta.delete(id);
    }
  }
}

export function dismissToast(id: string) {
  clearTimer(id);
  timerMeta.delete(id);
  queue = queue.filter((t) => t.id !== id);
  emit();
}

export function dismissAllToasts() {
  for (const timer of timers.values()) {
    clearTimeout(timer);
  }
  timers.clear();
  timerMeta.clear();
  queue = [];
  emit();
}

function toastPromise<T>(
  promise: Promise<T> | (() => Promise<T>),
  messages: ToastPromiseMessages<T>,
): Promise<T> {
  const loadingData = normalizeInput(messages.loading);
  const id = createToast({
    tone: "info",
    ...loadingData,
    duration: 0,
  });

  const target = typeof promise === "function" ? promise() : promise;

  target.then(
    (value) => {
      const resolved = typeof messages.success === "function" ? messages.success(value) : messages.success;
      const data = normalizeInput(resolved);
      updateToast(id, {
        tone: "success",
        duration: 4000,
        ...data,
      });
    },
    (error) => {
      const resolved = typeof messages.error === "function" ? messages.error(error) : messages.error;
      const data = normalizeInput(resolved);
      updateToast(id, {
        tone: "danger",
        duration: 4000,
        ...data,
      });
    },
  );

  return target;
}

export const toast = Object.assign(createToast, {
  promise: toastPromise,
});

const toneIcon = {
  neutral: Info,
  info: Info,
  success: CheckCircle2,
  warning: AlertTriangle,
  danger: XCircle,
};

const toneColor = {
  neutral: "text-fg-muted",
  info: "text-info",
  success: "text-success",
  warning: "text-warning",
  danger: "text-danger",
};

export function Toaster({
  position = "bottom-right",
  className,
}: {
  position?: "bottom-right" | "top-right" | "bottom-center";
  className?: string;
}) {
  const [items, setItems] = React.useState<ToastItem[]>(queue);

  React.useEffect(() => {
    listeners.add(setItems);
    return () => {
      listeners.delete(setItems);
    };
  }, []);

  if (items.length === 0) return null;

  return (
    <div
      aria-live="polite"
      data-slot="toaster"
      className={cn(
        "pointer-events-none fixed z-50 flex w-full max-w-sm flex-col gap-2 p-4",
        position === "bottom-right" && "right-0 bottom-0",
        position === "top-right" && "top-0 right-0",
        position === "bottom-center" && "bottom-0 left-1/2 -translate-x-1/2",
        className,
      )}
    >
      {items.map((item) => {
        const Icon = toneIcon[item.tone ?? "neutral"];
        return (
          <div
            key={item.id}
            role="status"
            onMouseEnter={() => pauseToast(item.id)}
            onMouseLeave={() => resumeToast(item.id)}
            className="edge border-border-strong material-overlay animate-rise-in pointer-events-auto flex items-start gap-3 rounded-lg p-3.5 text-sm shadow-lg"
          >
            <Icon className={cn("mt-0.5 size-4 shrink-0", toneColor[item.tone ?? "neutral"])} />
            <div className="min-w-0 flex-1">
              <div className="font-medium leading-snug text-fg">{item.title}</div>
              {item.description && <div className="mt-0.5 text-xs text-fg-muted">{item.description}</div>}
              {item.action && (
                <button
                  type="button"
                  onClick={() => {
                    item.action?.onClick();
                    dismissToast(item.id);
                  }}
                  className="mt-2 text-xs font-medium text-accent-ink hover:underline"
                >
                  {item.action.label}
                </button>
              )}
            </div>
            <button
              type="button"
              onClick={() => dismissToast(item.id)}
              aria-label="Dismiss notification"
              className="grid size-6 shrink-0 place-items-center rounded-xs text-fg-subtle hover:bg-hover hover:text-fg"
            >
              <X className="size-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
