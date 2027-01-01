import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/registry/strata/lib/utils";

export interface PaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  className?: string;
}

export function Pagination({ page, totalPages, onPageChange, className }: PaginationProps) {
  const pages = React.useMemo(() => {
    const out: (number | "…")[] = [];
    for (let i = 1; i <= totalPages; i++) {
      if (i === 1 || i === totalPages || Math.abs(i - page) <= 1) out.push(i);
      else if (out[out.length - 1] !== "…") out.push("…");
    }
    return out;
  }, [page, totalPages]);

  return (
    <nav aria-label="Pagination" data-slot="pagination" className={cn("inline-flex items-center gap-1", className)}>
      <button
        type="button"
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
        aria-label="Previous page"
        className="edge border-border grid size-8 place-items-center rounded-md bg-surface text-fg-muted transition-ui hover:bg-surface-2 hover:text-fg disabled:pointer-events-none disabled:opacity-40 focus-ring"
      >
        <ChevronLeft className="size-4" />
      </button>

      {pages.map((p, idx) =>
        p === "…" ? (
          <span key={`e-${idx}`} className="px-1.5 text-xs text-fg-subtle">
            …
          </span>
        ) : (
          <button
            key={p}
            type="button"
            aria-current={p === page ? "page" : undefined}
            onClick={() => onPageChange(p)}
            className={cn(
              "edge grid size-8 place-items-center rounded-md text-xs font-medium transition-ui focus-ring",
              p === page
                ? "border-transparent bg-accent text-accent-fg shadow-xs"
                : "border-border bg-surface text-fg-muted hover:bg-surface-2 hover:text-fg",
            )}
          >
            {p}
          </button>
        ),
      )}

      <button
        type="button"
        disabled={page >= totalPages}
        onClick={() => onPageChange(page + 1)}
        aria-label="Next page"
        className="edge border-border grid size-8 place-items-center rounded-md bg-surface text-fg-muted transition-ui hover:bg-surface-2 hover:text-fg disabled:pointer-events-none disabled:opacity-40 focus-ring"
      >
        <ChevronRight className="size-4" />
      </button>
    </nav>
  );
}
