import { useEffect } from "react";
import { useReducedMotion } from "./use-reduced-motion";

/** Sets --mouse-x / --mouse-y (0–1) on documentElement for CSS parallax. */
export function useMousePosition(enabled = true) {
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!enabled || reduced) {
      document.documentElement.style.removeProperty("--mouse-x");
      document.documentElement.style.removeProperty("--mouse-y");
      return;
    }

    let raf = 0;
    const onMove = (e: MouseEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const x = e.clientX / window.innerWidth;
        const y = e.clientY / window.innerHeight;
        document.documentElement.style.setProperty("--mouse-x", String(x));
        document.documentElement.style.setProperty("--mouse-y", String(y));
      });
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
    };
  }, [enabled, reduced]);
}
