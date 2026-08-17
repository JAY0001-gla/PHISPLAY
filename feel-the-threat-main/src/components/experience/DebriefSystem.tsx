import {
  type SimulationContent,
  type OutcomeType,
  type ReplayEvent,
} from "@/lib/simulation-content";
import { cn } from "@/lib/utils";
import {
  CheckCircle2,
  AlertTriangle,
  ShieldAlert,
  XCircle,
  Brain,
  Eye,
  ShieldCheck,
  Clock,
} from "lucide-react";

type Props = {
  sim: SimulationContent;
  outcome: OutcomeType;
  timeline: ReplayEvent[];
  flagsDiscovered: string[];
  onReset: () => void;
};

export function DebriefSystem({ sim, outcome, timeline, flagsDiscovered, onReset }: Props) {
  const isSafe = outcome === "Threat Avoided" || outcome === "Mostly Safe";

  return (
    <div className="space-y-8 animate-fade-in pb-12">
      {/* ── OUTCOME HEADER ── */}
      <div
        className={cn(
          "rounded-xl p-8 md:p-16 text-center border-[3px] border-black shadow-[12px_12px_0px_#000] relative overflow-hidden",
          isSafe
            ? "bg-gradient-to-br from-zinc-900 to-black text-foreground"
            : "bg-gradient-to-br from-[#1a0505] to-black text-red-50 border-red-900/50",
        )}
      >
        {/* Animated background glow */}
        <div className={cn(
          "absolute top-0 left-0 w-full h-1 opacity-50",
          isSafe ? "bg-gradient-to-r from-transparent via-info to-transparent" : "bg-gradient-to-r from-transparent via-danger to-transparent"
        )} />
        <div className={cn(
          "absolute -top-32 -right-32 w-64 h-64 rounded-full blur-[80px] animate-pulse",
          isSafe ? "bg-info/20" : "bg-danger/20"
        )} />
        
        <div className="absolute inset-0 panel-scan opacity-10 pointer-events-none" />
        
        {/* Investigative Top Bar */}
        <div className="absolute top-0 left-0 right-0 border-b border-white/5 bg-black/40 backdrop-blur-sm px-6 py-3 flex justify-between items-center z-20">
            <span className="font-mono text-xs uppercase tracking-widest text-zinc-400 font-bold">CASE CLASSIFICATION</span>
            <span className={cn("font-mono text-[10px] uppercase tracking-widest font-black px-3 py-1 rounded-full border", isSafe ? "bg-info/10 text-info border-info/30" : "bg-danger/10 text-danger border-danger/30 animate-pulse")}>
              {isSafe ? "SECURED" : "CRITICAL INCIDENT"}
            </span>
        </div>
        
        <div className="relative z-10 pt-8">
          <div
            className={cn(
              "mx-auto size-24 rounded-2xl flex items-center justify-center border border-white/10 shadow-[0_0_30px_rgba(0,0,0,0.5)] mb-8 rotate-[-2deg] backdrop-blur-md",
              isSafe
                ? "bg-info/10 text-info"
                : "bg-danger/10 text-danger",
            )}
          >
            {isSafe ? <ShieldCheck className="size-10" /> : <AlertTriangle className="size-10" />}
          </div>

          <p
            className={cn(
              "font-mono text-sm uppercase tracking-[0.3em] font-black mb-4 drop-shadow-md",
              isSafe ? "text-info" : "text-danger",
            )}
          >
            // FINAL DETERMINATION //
          </p>
          <h2 className={cn(
            "font-sans font-bold text-5xl md:text-7xl lg:text-8xl leading-none uppercase tracking-widest drop-shadow-[0_0_20px_rgba(0,0,0,0.5)]",
            !isSafe && "text-danger"
          )}>
            {outcome}
          </h2>
          <div className={cn(
            "mt-8 mx-auto max-w-2xl bg-black/60 rounded-xl p-8 text-left backdrop-blur-md relative overflow-hidden border",
            isSafe ? "border-info/20" : "border-danger/20"
          )}>
            <div className={cn(
              "absolute left-0 top-0 bottom-0 w-1.5",
              isSafe ? "bg-info shadow-[0_0_10px_rgba(var(--info),0.8)]" : "bg-danger shadow-[0_0_10px_rgba(var(--danger),0.8)]"
            )} />
            <p className="font-mono text-xs text-zinc-400 uppercase tracking-widest mb-4 font-bold">Investigator's Summary</p>
            <p className="font-sans font-medium text-xl text-white leading-relaxed">
              {isSafe
                ? "You correctly identified the threats and avoided the trap. Real attackers rely on you ignoring the details you just spotted."
                : "The trap worked exactly as designed. Let's look at how the attacker manipulated the environment to trick you."}
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* ── MISSED CLUES ── */}
        <div className="bg-surface border-[3px] border-black rounded-none p-8 shadow-[6px_6px_0px_#000]">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-display text-2xl flex items-center gap-2">
              <Eye className="size-5 text-accent" />
              Observation Report
            </h3>
            <div className="font-mono text-[10px] font-bold bg-surface-2 px-3 py-1 border-[2px] border-black text-foreground shadow-[2px_2px_0px_#000]">
              FOUND: {flagsDiscovered.length}/{sim.investigation?.totalFlags}
            </div>
          </div>

          <div className="space-y-4">
            {sim.investigation?.flags.map((flag) => {
              const found = flagsDiscovered.includes(flag.id);
              return (
                <div
                  key={flag.id}
                  className={cn(
                    "p-4 rounded-none border-[2px] border-black relative shadow-[2px_2px_0px_#000]",
                    found
                      ? "bg-info/10 text-info"
                      : "bg-danger/10 text-danger",
                  )}
                >
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5">
                      {found ? (
                        <CheckCircle2 className="size-4 text-info" />
                      ) : (
                        <XCircle className="size-4 text-danger" />
                      )}
                    </div>
                    <div>
                      <p
                        className={cn(
                          "text-sm font-semibold font-mono",
                          found ? "text-foreground" : "text-foreground",
                        )}
                      >
                        {flag.description}
                      </p>
                      {!found && (
                        <p className="text-xs text-red-400 mt-1 font-mono">You missed this clue.</p>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ── PSYCHOLOGY REPORT ── */}
        <div className="bg-surface border-[3px] border-black rounded-none p-8 shadow-[6px_6px_0px_#000]">
          <div className="mb-6">
            <h3 className="font-display text-2xl flex items-center gap-2">
              <Brain className="size-5 text-primary" />
              Behavioral Analysis
            </h3>
            <p className="text-xs text-muted-foreground mt-2 font-mono">
              How the attacker tried to bypass your logical thinking.
            </p>
          </div>

          <div className="space-y-6">
            <div>
              <h4 className="text-[10px] uppercase font-bold text-red-400 mb-3 font-mono tracking-widest border-b border-red-900/30 pb-2">
                Exploited Vulnerabilities
              </h4>
              <div className="flex flex-wrap gap-2">
                {sim.psychology?.exploited.map((trait) => (
                  <span
                    key={trait}
                    className="bg-danger/20 border-2 border-danger text-danger px-3 py-1.5 rounded-none text-xs font-semibold font-mono"
                  >
                    {trait}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-[10px] uppercase font-bold text-emerald-400 mb-3 font-mono tracking-widest border-b border-emerald-900/30 pb-2">
                Resisted Triggers
              </h4>
              <div className="flex flex-wrap gap-2">
                {sim.psychology?.resisted.map((trait) => (
                  <span
                    key={trait}
                    className="bg-info/20 border-2 border-info text-info px-3 py-1.5 rounded-none text-xs font-semibold font-mono"
                  >
                    {trait}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-surface-2 p-4 rounded-none border-[2px] border-black mt-4 shadow-[2px_2px_0px_#000]">
              <p className="text-xs text-zinc-300 italic font-serif">
                "Attackers don't hack systems, they hack human stress responses. The moment you feel
                urgency is the moment you must stop."
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ── ATTACK REPLAY ── */}
      <div className="bg-surface border-[3px] border-black rounded-none p-8 shadow-[6px_6px_0px_#000]">
        <div className="mb-8">
          <h3 className="font-display text-2xl flex items-center gap-2">
            <Clock className="size-5 text-accent" />
            Attack Timeline
          </h3>
          <p className="text-xs text-muted-foreground mt-2 font-mono">
            Chronological reconstruction of the incident.
          </p>
        </div>

        <div className="relative pl-6 border-l border-border space-y-8">
          {(timeline.length > 0 ? timeline : sim.replay).map((event, i) => (
            <div key={i} className="relative">
              <div
                className={cn(
                  "absolute -left-[30px] size-3 rounded-full border-2 border-background",
                  event.actor === "attacker"
                    ? "bg-primary"
                    : event.actor === "user"
                      ? "bg-accent"
                      : "bg-muted-foreground",
                )}
              />
              <div className="flex items-start gap-4">
                <span className="font-mono text-[10px] text-muted-foreground min-w-[40px] pt-1">
                  {event.at}
                </span>
                <div>
                  <p className="text-sm font-bold text-foreground">{event.label}</p>
                  <p className="text-xs text-muted-foreground mt-1">{event.detail}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── ACTIONS ── */}
      <div className="flex flex-wrap justify-center gap-3 pt-6">
        <button
          type="button"
          onClick={onReset}
          className="motion-btn inline-flex items-center gap-2 rounded-none border-[3px] border-black bg-surface px-8 py-4 font-mono text-xs font-semibold uppercase tracking-widest text-foreground shadow-[4px_4px_0px_#000] hover:translate-y-1 hover:shadow-[0px_0px_0px_#000] transition-all"
        >
          💀 Run Another Scenario
        </button>
      </div>
    </div>
  );
}
