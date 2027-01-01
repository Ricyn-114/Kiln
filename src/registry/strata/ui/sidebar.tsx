import * as React from "react";
import { PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { cn } from "@/registry/strata/lib/utils";

const SidebarCtx = React.createContext<{ collapsed: boolean; toggle: () => void }>({
  collapsed: false,
  toggle: () => {},
});

export function Sidebar({
  collapsed: controlled,
  defaultCollapsed = false,
  onCollapsedChange,
  children,
  className,
}: {
  collapsed?: boolean;
  defaultCollapsed?: boolean;
  onCollapsedChange?: (v: boolean) => void;
  children: React.ReactNode;
  className?: string;
}) {
  const [inner, setInner] = React.useState(defaultCollapsed);
  const collapsed = controlled ?? inner;
  const toggle = () => {
    const next = !collapsed;
    setInner(next);
    onCollapsedChange?.(next);
  };

  return (
    <SidebarCtx.Provider value={{ collapsed, toggle }}>
      <aside
        data-slot="sidebar"
        data-collapsed={collapsed || undefined}
        className={cn(
          "edge-r border-border flex shrink-0 flex-col bg-surface transition-[width] duration-(--duration-base) ease-standard",
          collapsed ? "w-14" : "w-60",
          className,
        )}
      >
        {children}
      </aside>
    </SidebarCtx.Provider>
  );
}

export function SidebarHeader({ children, className }: { children?: React.ReactNode; className?: string }) {
  const { collapsed, toggle } = React.useContext(SidebarCtx);
  return (
    <div className={cn("edge-b border-border flex h-12 items-center justify-between gap-2 px-3", className)}>
      {!collapsed && <div className="min-w-0 flex-1 truncate">{children}</div>}
      <button
        type="button"
        onClick={toggle}
        aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        className="grid size-7 shrink-0 place-items-center rounded-md text-fg-muted transition-ui hover:bg-hover hover:text-fg focus-ring"
      >
        {collapsed ? <PanelLeftOpen className="size-4" /> : <PanelLeftClose className="size-4" />}
      </button>
    </div>
  );
}

export function SidebarGroup({
  label,
  children,
  className,
}: {
  label?: string;
  children: React.ReactNode;
  className?: string;
}) {
  const { collapsed } = React.useContext(SidebarCtx);
  return (
    <div className={cn("flex flex-col gap-0.5 px-2 py-2", className)}>
      {label && !collapsed && <div className="eyebrow px-2 pb-1">{label}</div>}
      {children}
    </div>
  );
}

export function SidebarItem({
  icon,
  label,
  badge,
  active,
  onClick,
  className,
}: {
  icon?: React.ReactNode;
  label: string;
  badge?: React.ReactNode;
  active?: boolean;
  onClick?: () => void;
  className?: string;
}) {
  const { collapsed } = React.useContext(SidebarCtx);
  return (
    <button
      type="button"
      onClick={onClick}
      title={collapsed ? label : undefined}
      className={cn(
        "flex w-full items-center gap-2.5 rounded-md px-2.5 py-2 text-xs font-medium transition-ui focus-ring",
        collapsed && "justify-center px-0",
        active ? "bg-accent-soft text-accent-ink" : "text-fg-muted hover:bg-hover hover:text-fg",
        className,
      )}
    >
      {icon && <span className="shrink-0 [&>svg]:size-4">{icon}</span>}
      {!collapsed && <span className="min-w-0 flex-1 truncate text-left">{label}</span>}
      {!collapsed && badge && <span className="font-mono text-2xs text-fg-subtle">{badge}</span>}
    </button>
  );
}
