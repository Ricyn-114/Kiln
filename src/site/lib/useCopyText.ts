import { useEffect, useRef, useState } from "react";

/** Avoid stale feedback when copying twice or switching the example mid-copy. */
export function useCopyText() {
  const [result, setResult] = useState<{ text: string; ok: boolean } | null>(null);
  const attempt = useRef(0);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => {
    attempt.current++;
    window.clearTimeout(timer.current);
  }, []);

  async function copy(text: string) {
    const current = ++attempt.current;
    window.clearTimeout(timer.current);
    let ok = false;
    try {
      await navigator.clipboard.writeText(text);
      ok = true;
    } catch {
      // Some browsers block clipboard access on local network origins.
    }
    if (attempt.current !== current) return;
    setResult({ text, ok });
    timer.current = window.setTimeout(() => setResult(null), 2100);
  }
  return { copy, result };
}
