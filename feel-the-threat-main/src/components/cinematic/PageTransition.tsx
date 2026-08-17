import { useRouterState } from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import { cn } from "@/lib/utils";

export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  // Reset scroll instantly on route change. `html { scroll-behavior: smooth }`
  // (used for in-page anchors) would otherwise animate the jump from the
  // previous page's scroll offset, which reads as a janky slide.
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  return (
    <div key={pathname} className={cn("relative z-[1] animate-page-enter")}>
      {children}
    </div>
  );
}
