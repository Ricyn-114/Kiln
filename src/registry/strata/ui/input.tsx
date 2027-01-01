import * as React from "react";
import { Search, X } from "lucide-react";
import { cn } from "@/registry/strata/lib/utils";

export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  size?: "sm" | "md" | "lg";
  invalid?: boolean;
  leadingIcon?: React.ReactNode;
  trailingIcon?: React.ReactNode;
}

const sizeClasses = {
  sm: "h-8 text-xs px-2.5",
  md: "h-9 text-sm px-3",
  lg: "h-11 text-base px-3.5",
};

export const Input = React.forwardRef<HTMLInputElement, InputProps>(function Input(
  { className, size = "md", invalid, leadingIcon, trailingIcon, type = "text", ...props },
  ref,
) {
  if (leadingIcon || trailingIcon) {
    return (
      <div
        data-slot="input-group"
        className={cn(
          "edge relative flex items-center rounded-md bg-surface text-fg shadow-inset transition-ui",
          "focus-within:border-accent focus-within:ring-2 focus-within:ring-ring",
          invalid ? "border-danger" : "border-border-strong",
          props.disabled && "opacity-50",
          className,
        )}
      >
        {leadingIcon && <span className="pointer-events-none pl-3 text-fg-subtle">{leadingIcon}</span>}
        <input
          ref={ref}
          type={type}
          aria-invalid={invalid || undefined}
          className={cn(
            "w-full bg-transparent text-fg outline-none placeholder:text-fg-subtle disabled:cursor-not-allowed",
            sizeClasses[size],
            leadingIcon && "pl-2",
            trailingIcon && "pr-2",
          )}
          {...props}
        />
        {trailingIcon && <span className="pr-3 text-fg-subtle">{trailingIcon}</span>}
      </div>
    );
  }

  return (
    <input
      ref={ref}
      type={type}
      data-slot="input"
      aria-invalid={invalid || undefined}
      className={cn(
        "edge w-full rounded-md bg-surface text-fg shadow-inset transition-ui",
        "placeholder:text-fg-subtle focus-ring focus:border-accent",
        "disabled:cursor-not-allowed disabled:opacity-50",
        invalid ? "border-danger" : "border-border-strong",
        sizeClasses[size],
        className,
      )}
      {...props}
    />
  );
});

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  invalid?: boolean;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { className, invalid, rows = 3, ...props },
  ref,
) {
  return (
    <textarea
      ref={ref}
      rows={rows}
      data-slot="textarea"
      aria-invalid={invalid || undefined}
      className={cn(
        "edge w-full rounded-md bg-surface px-3 py-2 text-sm text-fg shadow-inset transition-ui",
        "placeholder:text-fg-subtle focus-ring focus:border-accent",
        "disabled:cursor-not-allowed disabled:opacity-50",
        invalid ? "border-danger" : "border-border-strong",
        className,
      )}
      {...props}
    />
  );
});

export interface SearchInputProps extends Omit<InputProps, "type" | "leadingIcon"> {
  onClear?: () => void;
  shortcut?: string;
}

export const SearchInput = React.forwardRef<HTMLInputElement, SearchInputProps>(function SearchInput(
  { value, onClear, shortcut, className, ...props },
  ref,
) {
  const hasValue = typeof value === "string" && value.length > 0;
  return (
    <Input
      ref={ref}
      type="search"
      value={value}
      leadingIcon={<Search className="size-4" />}
      trailingIcon={
        hasValue && onClear ? (
          <button
            type="button"
            onClick={onClear}
            aria-label="Clear search"
            className="grid size-5 place-items-center rounded-xs text-fg-muted hover:bg-hover hover:text-fg"
          >
            <X className="size-3.5" />
          </button>
        ) : shortcut ? (
          <kbd className="rounded-xs border border-border bg-surface-2 px-1.5 py-0.5 font-mono text-2xs text-fg-subtle">
            {shortcut}
          </kbd>
        ) : undefined
      }
      className={className}
      {...props}
    />
  );
});
