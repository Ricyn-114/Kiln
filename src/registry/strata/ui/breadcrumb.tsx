import * as React from "react";
import { ChevronRight } from "lucide-react";
import { cn } from "@/registry/strata/lib/utils";

export interface BreadcrumbItem {
  label: React.ReactNode;
  href?: string;
  onClick?: () => void;
}

export function Breadcrumb({
  items,
  separator,
  className,
}: {
  items: BreadcrumbItem[];
  separator?: React.ReactNode;
  className?: string;
}) {
  return (
    <nav aria-label="Breadcrumb" data-slot="breadcrumb" className={cn("flex items-center", className)}>
      <ol className="flex flex-wrap items-center gap-1.5 text-xs">
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <li key={i} className="inline-flex items-center gap-1.5">
              {last ? (
                <span aria-current="page" className="font-medium text-fg">
                  {item.label}
                </span>
              ) : item.href ? (
                <a href={item.href} onClick={item.onClick} className="text-fg-muted transition-ui hover:text-fg">
                  {item.label}
                </a>
              ) : (
                <button
                  type="button"
                  onClick={item.onClick}
                  className="text-fg-muted transition-ui hover:text-fg focus-ring rounded-xs"
                >
                  {item.label}
                </button>
              )}
              {!last && (
                <span className="text-fg-subtle" aria-hidden>
                  {separator ?? <ChevronRight className="size-3.5" />}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
