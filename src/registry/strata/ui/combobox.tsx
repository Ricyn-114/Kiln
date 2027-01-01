import * as React from "react";
import { Popover as RadixPopover } from "radix-ui";
import { Command as Cmdk } from "cmdk";
import { Check, ChevronsUpDown, Search } from "lucide-react";
import { cn } from "@/registry/strata/lib/utils";

export interface ComboboxOption {
  value: string;
  label: string;
  description?: string;
  disabled?: boolean;
}

export interface ComboboxProps {
  options: ComboboxOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  placeholder?: string;
  searchPlaceholder?: string;
  emptyText?: string;
  invalid?: boolean;
  disabled?: boolean;
  container?: HTMLElement | null;
  id?: string;
  "aria-label"?: string;
  "aria-describedby"?: string;
  "aria-invalid"?: boolean | "true" | "false";
  "aria-required"?: boolean | "true" | "false";
  className?: string;
  contentClassName?: string;
}

export const Combobox = React.forwardRef<HTMLButtonElement, ComboboxProps>(function Combobox(
  {
    options,
    value,
    defaultValue = "",
    onValueChange,
    placeholder = "Select an option…",
    searchPlaceholder = "Search…",
    emptyText = "No results found.",
    invalid = false,
    disabled = false,
    container,
    id,
    "aria-label": ariaLabel,
    "aria-describedby": ariaDescribedBy,
    "aria-invalid": ariaInvalid,
    "aria-required": ariaRequired,
    className,
    contentClassName,
  },
  ref,
) {
  const [open, setOpen] = React.useState(false);
  const [internalValue, setInternalValue] = React.useState(defaultValue);
  const isControlled = value !== undefined;
  const currentValue = isControlled ? value : internalValue;
  const selected = React.useMemo(
    () => options.find((opt) => opt.value === currentValue),
    [options, currentValue],
  );

  const isInvalid = invalid || ariaInvalid === true || ariaInvalid === "true";

  const handleSelect = (nextValue: string) => {
    if (!isControlled) {
      setInternalValue(nextValue);
    }
    onValueChange?.(nextValue);
    setOpen(false);
  };

  return (
    <RadixPopover.Root open={open} onOpenChange={setOpen}>
      <RadixPopover.Trigger asChild>
        <button
          ref={ref}
          id={id}
          type="button"
          role="combobox"
          aria-expanded={open}
          aria-label={ariaLabel}
          aria-describedby={ariaDescribedBy}
          aria-invalid={isInvalid || undefined}
          aria-required={ariaRequired}
          disabled={disabled}
          data-slot="combobox-trigger"
          data-placeholder={!selected ? "" : undefined}
          className={cn(
            "edge border-border-strong inline-flex h-9 w-full items-center justify-between gap-2 rounded-md bg-surface px-3 text-sm text-fg shadow-xs transition-ui",
            "hover:bg-surface-2 focus-ring disabled:cursor-not-allowed disabled:opacity-50",
            isInvalid && "border-danger",
            className,
          )}
        >
          <span className={cn("truncate", !selected && "text-fg-subtle")}>
            {selected ? selected.label : placeholder}
          </span>
          <ChevronsUpDown className="size-4 shrink-0 text-fg-muted" />
        </button>
      </RadixPopover.Trigger>
      <RadixPopover.Portal container={container}>
        <RadixPopover.Content
          align="start"
          sideOffset={4}
          data-slot="combobox-content"
          className={cn(
            "edge border-border-strong material-overlay z-50 w-(--radix-popover-trigger-width) min-w-48 overflow-hidden rounded-xl p-0 text-fg shadow-lg outline-none animate-fade-in",
            contentClassName,
          )}
        >
          <Cmdk loop className="flex w-full flex-col overflow-hidden">
            <div className="edge-b border-border flex items-center gap-2 px-3">
              <Search className="size-3.5 shrink-0 text-fg-subtle" />
              <Cmdk.Input
                placeholder={searchPlaceholder}
                className="h-9 w-full bg-transparent text-xs text-fg outline-none placeholder:text-fg-subtle"
              />
            </div>
            <Cmdk.List className="max-h-60 overflow-y-auto p-1">
              <Cmdk.Empty className="py-6 text-center text-xs text-fg-muted">{emptyText}</Cmdk.Empty>
              {options.map((opt) => {
                const isSelected = opt.value === currentValue;
                const keywords = [opt.label, opt.value, ...(opt.description ? [opt.description] : [])];
                return (
                  <Cmdk.Item
                    key={opt.value}
                    value={opt.value}
                    keywords={keywords}
                    disabled={opt.disabled}
                    onSelect={() => {
                      if (opt.disabled) return;
                      handleSelect(opt.value);
                    }}
                    className={cn(
                      "flex cursor-pointer select-none items-center justify-between gap-2 rounded-md px-2.5 py-1.5 text-xs text-fg outline-none transition-ui",
                      "aria-selected:bg-accent-soft aria-selected:text-accent-ink",
                      "data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-45",
                    )}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="truncate font-medium">{opt.label}</div>
                      {opt.description && (
                        <div className="truncate text-2xs text-fg-subtle">{opt.description}</div>
                      )}
                    </div>
                    <Check
                      className={cn(
                        "size-3.5 shrink-0 text-accent-ink transition-opacity",
                        isSelected ? "opacity-100" : "opacity-0",
                      )}
                    />
                  </Cmdk.Item>
                );
              })}
            </Cmdk.List>
          </Cmdk>
        </RadixPopover.Content>
      </RadixPopover.Portal>
    </RadixPopover.Root>
  );
});
