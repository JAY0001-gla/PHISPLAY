import { type CSSProperties } from "react";

import { cn } from "@/lib/utils";
import type { ReplayEvent } from "@/lib/simulation-content";

const ACTOR_STYLE: Record<ReplayEvent["actor"], string> = {
  user: "border-accent/40 bg-accent/10 text-accent",
  attacker: "border-primary/40 bg-primary/10 text-primary",
  system: "border-border bg-surface text-muted-foreground",
};

export function ReplayTimeline({ events }: { events: ReplayEvent[] }) {
  return (
    <div className="relative pl-6">
      <div className="replay-line absolute bottom-2 left-[7px] top-2 w-px" aria-hidden />
      <ul className="space-y-5">
        {events.map((e, i) => (
          <li
            key={`${e.at}-${e.label}`}
            className="replay-event relative"
            style={{ "--replay-i": i } as CSSProperties}
          >
            <span
              className={cn(
                "absolute -left-6 top-1 grid size-3.5 place-items-center rounded-full border bg-background",
                e.actor === "attacker" && "border-primary",
                e.actor === "user" && "border-accent",
                e.actor === "system" && "border-border",
              )}
              aria-hidden
            />
            <div className="glass-panel rounded-lg p-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                  {e.at}
                </span>
                <span
                  className={cn(
                    "rounded px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-widest",
                    ACTOR_STYLE[e.actor],
                  )}
                >
                  {e.actor}
                </span>
              </div>
              <p className="mt-2 font-display text-xl leading-tight">{e.label}</p>
              <p className="mt-1 font-hand text-base text-muted-foreground">{e.detail}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
