import type { ReactNode } from "react";
import { Reorder } from "motion/react";
import { GripVertical } from "lucide-react";
import { cn } from "@/registry/strata/lib/utils";

export interface DraggableItem {
  id: string;
  label: string;
  icon?: ReactNode;
  meta?: string;
}

export interface DraggableListProps {
  items: DraggableItem[];
  onReorder: (next: DraggableItem[]) => void;
  className?: string;
}

export function DraggableList({ items, onReorder, className }: DraggableListProps) {
  return (
    <Reorder.Group axis="y" values={items} onReorder={onReorder} className={cn("flex flex-col gap-2", className)}>
      {items.map((item, index) => (
        <Reorder.Item
          key={item.id}
          value={item}
          tabIndex={0}
          aria-label={item.label}
          onKeyDown={(event) => {
            if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
            event.preventDefault();
            const target = index + (event.key === "ArrowUp" ? -1 : 1);
            if (target < 0 || target >= items.length) return;
            const next = items.slice();
            [next[index], next[target]] = [next[target], next[index]];
            onReorder(next);
          }}
          className="edge border-border flex cursor-grab items-center gap-3 rounded-lg bg-surface px-3.5 py-2.5 text-sm text-fg shadow-xs active:cursor-grabbing active:shadow-md"
        >
          <GripVertical className="size-4 shrink-0 touch-none text-fg-subtle" />
          {item.icon}
          <span className="flex-1 font-medium">{item.label}</span>
          {item.meta && <span className="font-mono text-2xs text-fg-subtle">{item.meta}</span>}
        </Reorder.Item>
      ))}
    </Reorder.Group>
  );
}
