import { cn } from "@/lib/utils";
import { SIM_PHASES, type SimPhase } from "@/lib/simulation-content";

export function PhaseProgress({ phase }: { phase: any }) {
  const current = SIM_PHASES.findIndex((p) => p.id === phase);

  return (
    <div className="glass-panel rounded-lg p-4">
      <p className="mb-3 font-mono text-[9px] uppercase tracking-[0.25em] text-muted-foreground">
        Experience flow
      </p>
      <ol className="flex flex-wrap gap-2">
        {SIM_PHASES.map((p, i) => {
          const active = p.id === phase;
          const done = i < current;
          return (
            <li
              key={p.id}
              className={cn(
                "rounded-md border px-2.5 py-1.5 font-mono text-[9px] uppercase tracking-widest transition-colors",
                active && "phase-pill-active border-primary/40 bg-primary/10 text-primary",
                done && !active && "border-border/80 bg-surface text-muted-foreground",
                !active && !done && "border-border/50 text-muted-foreground/60",
              )}
              title={p.purpose}
            >
              {p.label}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
