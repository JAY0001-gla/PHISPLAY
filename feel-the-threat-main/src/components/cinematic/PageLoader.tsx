import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";

export function PageLoader() {
  const [done, setDone] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const finish = () => setDone(true);
    if (document.readyState === "complete") {
      const t = setTimeout(finish, 160);
      return () => clearTimeout(t);
    }
    window.addEventListener("load", finish, { once: true });
    const fallback = setTimeout(finish, 900);
    return () => {
      window.removeEventListener("load", finish);
      clearTimeout(fallback);
    };
  }, []);

  useEffect(() => {
    if (!done) return;
    // Match the CSS fade-out duration so the overlay never sits fully
    // transparent before unmounting.
    const t = setTimeout(() => setHidden(true), 600);
    return () => clearTimeout(t);
  }, [done]);

  if (hidden) return null;

  return (
    <div className={cn("cinematic-loader", done && "is-done")} role="status" aria-label="Loading">
      <div className="flex flex-col items-center gap-6 px-6">
        <div className="flex items-center gap-2.5">
          <span className="alert-dot size-2.5 rounded-full bg-primary cinematic-glow-pulse" />
          <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-foreground">
            PhisPlay
          </span>
        </div>
        <div className="cinematic-loader-bar-track">
          <div className="cinematic-loader-bar-fill" />
        </div>
        <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
          Initializing sandbox
        </p>
      </div>
    </div>
  );
}
