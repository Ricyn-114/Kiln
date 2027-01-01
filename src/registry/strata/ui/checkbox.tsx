import * as React from "react";
import { Checkbox as RadixCheckbox, RadioGroup as RadixRadio } from "radix-ui";
import { Check, Minus } from "lucide-react";
import { cn } from "@/registry/strata/lib/utils";

export const Checkbox = React.forwardRef<
  HTMLButtonElement,
  React.ComponentPropsWithoutRef<typeof RadixCheckbox.Root>
>(function Checkbox({ className, ...props }, ref) {
  return (
    <RadixCheckbox.Root
      ref={ref}
      data-slot="checkbox"
      className={cn(
        "edge border-border-strong peer grid size-4.5 shrink-0 place-items-center rounded-xs bg-surface text-accent-fg shadow-xs transition-ui focus-ring",
        "data-[state=checked]:border-transparent data-[state=checked]:bg-accent",
        "data-[state=indeterminate]:border-transparent data-[state=indeterminate]:bg-accent",
        "disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    >
      <RadixCheckbox.Indicator className="grid place-items-center">
        {props.checked === "indeterminate" ? <Minus className="size-3" strokeWidth={3} /> : <Check className="size-3" strokeWidth={3} />}
      </RadixCheckbox.Indicator>
    </RadixCheckbox.Root>
  );
});

export const RadioGroup = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<typeof RadixRadio.Root>
>(function RadioGroup({ className, ...props }, ref) {
  return <RadixRadio.Root ref={ref} data-slot="radio-group" className={cn("grid gap-2", className)} {...props} />;
});

export const RadioGroupItem = React.forwardRef<
  HTMLButtonElement,
  React.ComponentPropsWithoutRef<typeof RadixRadio.Item>
>(function RadioGroupItem({ className, ...props }, ref) {
  return (
    <RadixRadio.Item
      ref={ref}
      data-slot="radio-item"
      className={cn(
        "edge border-border-strong grid size-4.5 shrink-0 place-items-center rounded-full bg-surface shadow-xs transition-ui focus-ring",
        "data-[state=checked]:border-accent disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    >
      <RadixRadio.Indicator className="size-2 rounded-full bg-accent" />
    </RadixRadio.Item>
  );
});
