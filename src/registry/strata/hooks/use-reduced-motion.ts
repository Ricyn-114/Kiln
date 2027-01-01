import * as React from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

function read() {
  if (typeof window === "undefined") return false;
  return window.matchMedia(QUERY).matches || document.documentElement.dataset.reduceMotion === "true";
}

/**
 * True when the user prefers reduced motion — either via the OS setting or an
 * app-level override (`<html data-reduce-motion="true">`). Re-renders on change.
 */
export function useReducedMotion() {
  const [reduced, setReduced] = React.useState(read);
  React.useEffect(() => {
    const mq = window.matchMedia(QUERY);
    const update = () => setReduced(read());
    mq.addEventListener("change", update);
    const mo = new MutationObserver(update);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-reduce-motion"] });
    return () => {
      mq.removeEventListener("change", update);
      mo.disconnect();
    };
  }, []);
  return reduced;
}
