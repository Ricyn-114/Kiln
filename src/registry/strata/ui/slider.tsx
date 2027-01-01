import * as React from "react";
import { Slider as RadixSlider } from "radix-ui";
import { cn } from "@/registry/strata/lib/utils";

export const Slider = React.forwardRef<
  HTMLSpanElement,
  React.ComponentPropsWithoutRef<typeof RadixSlider.Root>
>(function Slider({ className, defaultValue, value, ...props }, ref) {
  const thumbCount = Array.isArray(value) ? value.length : Array.isArray(defaultValue) ? defaultValue.length : 1;
  return (
    <RadixSlider.Root
      ref={ref}
      value={value}
      defaultValue={defaultValue}
      data-slot="slider"
      className={cn(
        "relative flex w-full touch-none select-none items-center py-2 data-disabled:opacity-50",
        className,
      )}
      {...props}
    >
      <RadixSlider.Track className="relative h-1.5 w-full grow overflow-hidden rounded-full bg-surface-2">
        <RadixSlider.Range className="absolute h-full bg-accent" />
      </RadixSlider.Track>
      {Array.from({ length: thumbCount }).map((_, i) => (
        <RadixSlider.Thumb
          key={i}
          aria-label={thumbCount === 1 ? props["aria-label"] : undefined}
          aria-labelledby={thumbCount === 1 ? props["aria-labelledby"] : undefined}
          className="edge border-border-strong block size-4 cursor-pointer rounded-full bg-surface shadow-sm transition-ui hover:scale-110 focus-ring"
        />
      ))}
    </RadixSlider.Root>
  );
});
