import * as React from "react";
import { cn } from "@/registry/strata/lib/utils";

export interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  src?: string;
  alt?: string;
  fallback?: string;
  size?: "xs" | "sm" | "md" | "lg";
  status?: "online" | "busy" | "away" | "offline";
}

const sizes = {
  xs: "size-6 text-2xs",
  sm: "size-8 text-xs",
  md: "size-10 text-sm",
  lg: "size-12 text-base",
};

const statusColors = {
  online: "bg-success",
  busy: "bg-danger",
  away: "bg-warning",
  offline: "bg-fg-subtle",
};

export function Avatar({ src, alt = "", fallback, size = "md", status, className, ...props }: AvatarProps) {
  const [failed, setFailed] = React.useState(false);
  const initials =
    fallback ??
    alt
      .split(/\s+/)
      .map((s) => s[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();

  return (
    <div
      data-slot="avatar"
      className={cn(
        "edge border-border relative inline-flex shrink-0 select-none items-center justify-center rounded-full bg-surface-2 font-medium text-fg",
        sizes[size],
        className,
      )}
      {...props}
    >
      {src && !failed ? (
        <img
          src={src}
          alt={alt}
          onError={() => setFailed(true)}
          className="size-full rounded-full object-cover"
        />
      ) : (
        <span>{initials || "?"}</span>
      )}
      {status && (
        <span
          aria-label={status}
          className={cn(
            "absolute right-0 bottom-0 size-2.5 rounded-full ring-2 ring-surface",
            statusColors[status],
          )}
        />
      )}
    </div>
  );
}

export function AvatarGroup({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("flex -space-x-2 [&>[data-slot=avatar]]:ring-2 [&>[data-slot=avatar]]:ring-bg", className)}>{children}</div>;
}
