import * as React from "react";
import { cn } from "@/registry/strata/lib/utils";
import { useReducedMotion } from "@/registry/strata/hooks/use-reduced-motion";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*";

export interface TextScrambleProps {
  text: string;
  speed?: number;
  triggerOnHover?: boolean;
  className?: string;
}

export function TextScramble({ text, speed = 28, triggerOnHover = true, className }: TextScrambleProps) {
  const reduced = useReducedMotion();
  const [out, setOut] = React.useState(text);
  const timer = React.useRef<number | null>(null);

  const run = React.useCallback(() => {
    if (reduced) {
      setOut(text);
      return;
    }
    if (timer.current) window.clearInterval(timer.current);
    let step = 0;
    timer.current = window.setInterval(() => {
      setOut(
        text
          .split("")
          .map((ch, idx) => {
            if (ch === " ") return " ";
            if (idx < step) return ch;
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join(""),
      );
      step += 0.5;
      if (step >= text.length) {
        if (timer.current) window.clearInterval(timer.current);
        setOut(text);
      }
    }, speed);
  }, [text, speed, reduced]);

  React.useEffect(() => {
    run();
    return () => {
      if (timer.current) window.clearInterval(timer.current);
    };
  }, [run]);

  return (
    <span
      onPointerEnter={triggerOnHover ? run : undefined}
      className={cn("font-mono", triggerOnHover && "cursor-pointer", className)}
    >
      {out}
    </span>
  );
}
