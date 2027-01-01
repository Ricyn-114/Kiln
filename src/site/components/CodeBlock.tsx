import * as React from "react";
import { Check, Copy, ChevronDown, ChevronUp } from "lucide-react";
import { cn } from "@/registry/strata/lib/utils";
import { highlightCode, guessLang, type CodeLang } from "@/site/lib/highlight";
import { useCopyText } from "@/site/lib/useCopyText";
import { useI18n } from "@/site/i18n";

export interface CodeBlockProps {
  code: string;
  filename?: string;
  lang?: CodeLang;
  maxHeight?: number;
  collapsible?: boolean;
  className?: string;
}

export function CodeBlock({
  code,
  filename,
  lang,
  maxHeight = 420,
  collapsible = false,
  className,
}: CodeBlockProps) {
  const [render, setRender] = React.useState<{ source: string; language: CodeLang; html: string } | null>(null);
  const { copy, result } = useCopyText();
  const feedback = result?.text === code ? result : null;
  const [expanded, setExpanded] = React.useState(!collapsible);
  const { t } = useI18n();
  const resolvedLang = lang ?? (filename ? guessLang(filename) : "tsx");

  const html = render?.source === code && render.language === resolvedLang ? render.html : null;

  React.useEffect(() => {
    let alive = true;
    highlightCode(code, resolvedLang).then((out) => {
      if (alive) setRender({ source: code, language: resolvedLang, html: out });
    }).catch(() => { /* Keep plain, selectable code when highlighting is unavailable. */ });
    return () => {
      alive = false;
    };
  }, [code, resolvedLang]);

  const lines = code.split("\n").length;

  return (
    <div className={cn("edge border-border overflow-hidden rounded-lg bg-surface", className)}>
      <div className="edge-b border-border flex items-center justify-between gap-2 bg-surface-2 px-3.5 py-2">
        <div className="flex items-center gap-2 min-w-0">
          {filename && <span className="truncate font-mono text-xs text-fg">{filename}</span>}
          <span className="font-mono text-2xs text-fg-subtle">{t.detail.lines(lines)}</span>
        </div>
        <div className="flex items-center gap-1">
          {collapsible && lines > 22 && (
            <button
              type="button"
              onClick={() => setExpanded((e) => !e)}
              className="inline-flex h-7 items-center gap-1 rounded-sm px-2 text-xs text-fg-muted transition-ui hover:bg-hover hover:text-fg focus-ring"
            >
              {expanded ? <ChevronUp className="size-3.5" /> : <ChevronDown className="size-3.5" />}
              {expanded ? t.detail.collapse : t.detail.expand}
            </button>
          )}
          <button
            type="button"
            onClick={() => copy(code)}
            className="inline-flex h-7 items-center gap-1.5 rounded-sm px-2.5 text-xs font-medium text-fg-muted transition-ui hover:bg-hover hover:text-fg focus-ring"
            aria-label={t.detail.copy}
          >
            {feedback?.ok ? <Check className="size-3.5 text-success" /> : <Copy className="size-3.5" />}
            <span role="status">{!feedback ? t.detail.copy : feedback.ok ? t.detail.copied : t.detail.copyFailed}</span>
          </button>
        </div>
      </div>

      <div
        className="relative overflow-x-auto overflow-y-auto p-4"
        style={{ maxHeight: expanded ? undefined : maxHeight }}
      >
        {html ? (
          <div dangerouslySetInnerHTML={{ __html: html }} />
        ) : (
          <pre className="m-0 font-mono text-[12.5px] leading-[1.7] text-fg-muted">
            <code>{code}</code>
          </pre>
        )}
      </div>
    </div>
  );
}
