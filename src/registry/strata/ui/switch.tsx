import * as React from "react";
import { Switch as RadixSwitch } from "radix-ui";
import { cn } from "@/registry/strata/lib/utils";

export interface SwitchProps extends React.ComponentPropsWithoutRef<typeof RadixSwitch.Root> {
  size?: "sm" | "md";
}

export const Switch = React.forwardRef<HTMLButtonElement, SwitchProps>(function Switch(
  { className, size = "md", ...props },
  ref,
) {
  const sm = size === "sm";
  return (
    <RadixSwitch.Root
      ref={ref}
      data-slot="switch"
      className={cn(
        "edge peer inline-flex shrink-0 cursor-pointer items-center rounded-full transition-ui focus-ring",
        "border-border-strong bg-surface-2 data-[state=checked]:border-transparent data-[state=checked]:bg-accent",
        "disabled:cursor-not-allowed disabled:opacity-50",
        sm ? "h-5 w-9 p-0.5" : "h-6 w-11 p-0.5",
        className,
      )}
      {...props}
    >
      <RadixSwitch.Thumb
        className={cn(
          "pointer-events-none block rounded-full bg-white shadow-xs transition-transform duration-(--duration-fast) ease-standard",
          sm
            ? "size-3.5 translate-x-0 data-[state=checked]:translate-x-4"
            : "size-4.5 translate-x-0 data-[state=checked]:translate-x-5",
        )}
      />
    </RadixSwitch.Root>
  );
});
