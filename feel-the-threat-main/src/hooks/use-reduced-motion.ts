import { useEffect, useState } from "react";

function getInitialPrefersReducedMotion(): boolean {
  // Guard for SSR — matchMedia only exists in the browser. Sync read on
  // first render so reduced-motion users never see a motion flash.
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function useReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (!window.matchMedia) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    setReduced(getInitialPrefersReducedMotion());
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return reduced;
}
