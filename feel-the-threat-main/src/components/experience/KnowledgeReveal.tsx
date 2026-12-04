import { useState, useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { type Category } from "@/lib/attacks-data";
import type { CategorySlug } from "@/lib/attacks-data";
import type { SimulationContent } from "@/lib/simulation-content";

// ─── Types ────────────────────────────────────────────────────────────────────
interface Props {
  sim: SimulationContent;
  caught: boolean;
  onComplete: () => void;
}

// ─── Micro: Perspective toggle pill ──────────────────────────────────────────
function PerspectivePill({
  view,
  onToggle,
}: {
  view: "victim" | "attacker";
  onToggle: () => void;
}) {
  return (
    <button
      onClick={onToggle}
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-4 py-1.5 font-mono text-[10px] uppercase tracking-widest transition-all duration-300",
        view === "attacker"
          ? "border-primary/50 bg-primary/10 text-primary"
          : "border-accent/50 bg-accent/10 text-accent",
      )}
    >
      <span
        className={cn(
          "size-1.5 rounded-full transition-colors",
          view === "attacker" ? "bg-primary animate-pulse" : "bg-accent",
        )}
      />
      {view === "attacker" ? "Attacker View" : "Victim View"}
      <span className="opacity-50">→ switch</span>
    </button>
  );
}

// ─── Red Flag Card ────────────────────────────────────────────────────────────
function RedFlagCard({
  flag,
  psychology,
  index,
  view,
}: {
  flag: string;
  psychology: string;
  index: number;
  view: "victim" | "attacker";
}) {
  const [revealed, setRevealed] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Auto-reveal on scroll into view with stagger
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setRevealed(true), index * 120);
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [index]);

  return (
    <div
      ref={ref}
      className={cn(
        "group relative overflow-hidden rounded-xl border transition-all duration-500",
        revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4",
        "border-zinc-800/80 bg-zinc-950/60",
      )}
    >
      {/* Left accent bar */}
      <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-primary/60" />

      <div className="p-5 pl-6">
        {/* Flag number badge */}
        <div className="mb-3 flex items-center gap-3">
          <span className="font-mono text-[9px] font-bold uppercase tracking-widest text-primary bg-primary/10 border border-primary/25 rounded-full px-2 py-0.5">
            FLAG {String(index + 1).padStart(2, "0")}
          </span>
          <div className="flex-1 h-px bg-zinc-800/80" />
        </div>

        {/* Perspective-aware content */}
        <div
          className={cn("transition-all duration-300", view === "attacker" ? "block" : "hidden")}
        >
          <p className="font-mono text-xs text-primary font-semibold mb-1">
            What the attacker planted:
          </p>
          <p className="font-hand text-base leading-snug text-zinc-200">{flag}</p>
        </div>

        <div className={cn("transition-all duration-300", view === "victim" ? "block" : "hidden")}>
          <p className="font-mono text-xs text-accent font-semibold mb-1">Why you missed it:</p>
          <p className="font-hand text-base leading-snug text-zinc-200">{flag}</p>
        </div>

        {/* Psychology reveal on hover/tap */}
        <div className="mt-3 overflow-hidden rounded-lg border border-zinc-800 bg-zinc-900/60 px-4 py-3">
          <p className="font-mono text-[9px] uppercase tracking-widest text-zinc-500 mb-1">
            Psychology exploit
          </p>
          <p className="font-hand text-sm text-zinc-300 leading-snug">→ {psychology}</p>
        </div>
      </div>
    </div>
  );
}

// ─── Animated Attack Replay Timeline ─────────────────────────────────────────
function CinematicTimeline({ sim }: { sim: SimulationContent }) {
  const [activeIndex, setActiveIndex] = useState(-1);
  const [playing, setPlaying] = useState(false);

  const events = sim.replay;

  const actorColor = {
    user: {
      dot: "bg-accent",
      ring: "border-accent",
      badge: "bg-accent/10 text-accent border-accent/30",
      line: "border-l-accent/50",
    },
    attacker: {
      dot: "bg-primary",
      ring: "border-primary",
      badge: "bg-primary/10 text-primary border-primary/30",
      line: "border-l-primary/50",
    },
    system: {
      dot: "bg-zinc-500",
      ring: "border-zinc-600",
      badge: "bg-zinc-900 text-zinc-400 border-zinc-700",
      line: "border-l-zinc-700/50",
    },
  };

  const actorEmoji = { user: "👤", attacker: "💀", system: "⚙️" };

  useEffect(() => {
    if (!playing) return;
    if (activeIndex >= events.length - 1) {
      setPlaying(false);
      return;
    }
    const t = setTimeout(() => setActiveIndex((i) => i + 1), 900);
    return () => clearTimeout(t);
  }, [playing, activeIndex, events.length]);

  const start = () => {
    setActiveIndex(-1);
    setPlaying(true);
    setTimeout(() => setActiveIndex(0), 50);
  };

  return (
    <div className="space-y-5">
      {/* Play controls */}
      <div className="flex items-center gap-4">
        <button
          onClick={start}
          disabled={playing}
          className={cn(
            "inline-flex items-center gap-2 rounded-lg border px-5 py-2.5 font-mono text-xs uppercase tracking-widest transition-all",
            playing
              ? "border-zinc-800 text-zinc-600 cursor-not-allowed"
              : "border-primary/50 bg-primary/10 text-primary hover:bg-primary/20",
          )}
        >
          <span
            className={cn(
              "size-2 rounded-full",
              playing ? "bg-primary animate-pulse" : "bg-primary",
            )}
          />
          {playing ? "Replaying…" : activeIndex >= 0 ? "Replay again" : "▶ Start replay"}
        </button>
        {activeIndex >= 0 && !playing && (
          <span className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest">
            {events.length} events · complete
          </span>
        )}
      </div>

      {/* Timeline track */}
      <div className="relative pl-8">
        {/* Vertical line */}
        <div className="absolute left-[13px] top-2 bottom-2 w-px bg-zinc-800" />

        <div className="space-y-3">
          {events.map((e, i) => {
            const colors = actorColor[e.actor];
            const isActive = i <= activeIndex;
            const isCurrent = i === activeIndex && playing;

            return (
              <div
                key={`${e.at}-${i}`}
                className={cn(
                  "relative transition-all duration-500",
                  isActive ? "opacity-100 translate-x-0" : "opacity-0 translate-x-4",
                )}
              >
                {/* Timeline dot */}
                <span
                  className={cn(
                    "absolute -left-8 top-4 size-3.5 rounded-full border-2 bg-zinc-950 transition-all duration-300",
                    colors.ring,
                    isCurrent && "scale-125 shadow-[0_0_8px_currentColor]",
                  )}
                />

                {/* Event card */}
                <div
                  className={cn(
                    "rounded-xl border-l-2 border border-zinc-800/80 bg-zinc-950/70 p-4 transition-all duration-300",
                    colors.line,
                    isCurrent && "border-zinc-700/80 bg-zinc-900/60",
                  )}
                >
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    {/* Timestamp */}
                    <span className="font-mono text-[9px] text-zinc-600 uppercase tracking-widest">
                      {e.at}
                    </span>
                    {/* Actor badge */}
                    <span
                      className={cn(
                        "rounded-full border px-2 py-0.5 font-mono text-[9px] uppercase tracking-widest",
                        colors.badge,
                      )}
                    >
                      {actorEmoji[e.actor]} {e.actor}
                    </span>
                    {isCurrent && (
                      <span className="font-mono text-[8px] text-primary uppercase tracking-widest animate-pulse">
                        ● live
                      </span>
                    )}
                  </div>

                  <p className="font-display text-lg leading-tight text-zinc-100">{e.label}</p>
                  <p className="mt-1 font-hand text-sm text-zinc-400 leading-snug">{e.detail}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ─── Verdict Banner ───────────────────────────────────────────────────────────
function VerdictBanner({ caught, sim }: { caught: boolean; sim: SimulationContent }) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl border p-7",
        caught
          ? "border-primary/40 bg-gradient-to-br from-primary/10 via-primary/5 to-transparent"
          : "border-emerald-500/40 bg-gradient-to-br from-emerald-500/10 via-emerald-500/5 to-transparent",
      )}
    >
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1px)",
          backgroundSize: "16px 16px",
        }}
      />

      <div className="relative flex items-start gap-5">
        {/* Result icon */}
        <div
          className={cn(
            "shrink-0 size-14 rounded-2xl border flex items-center justify-center text-2xl",
            caught ? "border-primary/40 bg-primary/10" : "border-emerald-500/40 bg-emerald-500/10",
          )}
        >
          {caught ? "🎯" : "🛡️"}
        </div>

        <div className="space-y-2">
          <p
            className={cn(
              "font-mono text-[10px] uppercase tracking-widest font-bold",
              caught ? "text-primary" : "text-emerald-400",
            )}
          >
            {caught ? "// Trap closed on you" : "// You held the line"}
          </p>
          <h2 className="font-display text-3xl md:text-4xl leading-tight">
            {caught ? sim.consequence!.caughtTitle : sim.consequence!.safeTitle}
          </h2>
          <p className="font-hand text-lg text-zinc-300 max-w-xl leading-relaxed">
            {caught ? sim.consequence!.caughtLead : sim.consequence!.safeLead}
          </p>
        </div>
      </div>
    </div>
  );
}

// ─── Prevention Checklist ─────────────────────────────────────────────────────
function PreventionChecklist({ items }: { items: string[] }) {
  const [checked, setChecked] = useState<Record<number, boolean>>({});

  return (
    <div className="space-y-2">
      {items.map((item, i) => (
        <button
          key={i}
          onClick={() => setChecked((prev) => ({ ...prev, [i]: !prev[i] }))}
          className={cn(
            "w-full flex items-start gap-3 rounded-xl border p-4 text-left transition-all duration-300",
            checked[i]
              ? "border-emerald-500/40 bg-emerald-500/8"
              : "border-zinc-800/80 bg-zinc-950/60 hover:border-zinc-700",
          )}
        >
          <span
            className={cn(
              "mt-0.5 shrink-0 size-5 rounded-md border-2 flex items-center justify-center transition-all duration-300 text-[10px]",
              checked[i]
                ? "border-emerald-500 bg-emerald-500 text-white"
                : "border-zinc-700 text-transparent",
            )}
          >
            ✓
          </span>
          <span
            className={cn(
              "font-hand text-base leading-snug transition-colors duration-300",
              checked[i] ? "text-zinc-400 line-through" : "text-zinc-200",
            )}
          >
            {item}
          </span>
        </button>
      ))}
    </div>
  );
}

// ─── Impact Stat ──────────────────────────────────────────────────────────────
function ImpactBlock({ text }: { text: string }) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-zinc-800/80 bg-zinc-950/60 p-6">
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
      <p className="font-mono text-[9px] uppercase tracking-widest text-zinc-500 mb-3">
        Real-world impact
      </p>
      <p className="font-hand text-lg text-zinc-200 leading-relaxed">{text}</p>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export function KnowledgeReveal({ sim, caught, onComplete }: Props) {
  // Hooks must run before any conditional return (Rules of Hooks).
  const [view, setView] = useState<"victim" | "attacker">("victim");
  const [activeSection, setActiveSection] = useState<
    "flags" | "impact" | "prevention" | "timeline"
  >("flags");

  if (!sim.consequence) return null;

  const tabs: { id: typeof activeSection; label: string; emoji: string }[] = [
    { id: "flags", label: "Red Flags", emoji: "🚩" },
    { id: "impact", label: "What Happened", emoji: "💥" },
    { id: "prevention", label: "Defend Yourself", emoji: "🛡️" },
    { id: "timeline", label: "Attack Replay", emoji: "📡" },
  ];

  return (
    <div className="space-y-6 cinematic-stage-enter">
      {/* 1 — Verdict Banner */}
      <VerdictBanner caught={caught} sim={sim} />

      {/* 2 — Perspective toggle */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
          Change how you see the attack:
        </p>
        <PerspectivePill
          view={view}
          onToggle={() => setView((v) => (v === "victim" ? "attacker" : "victim"))}
        />
      </div>

      {/* 3 — Tab nav */}
      <div className="flex flex-wrap gap-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveSection(tab.id)}
            className={cn(
              "flex items-center gap-1.5 rounded-lg border px-4 py-2 font-mono text-[10px] uppercase tracking-widest transition-all duration-200",
              activeSection === tab.id
                ? "border-primary/50 bg-primary/10 text-primary"
                : "border-zinc-800 bg-zinc-950/60 text-zinc-500 hover:border-zinc-700 hover:text-zinc-300",
            )}
          >
            <span>{tab.emoji}</span>
            {tab.label}
          </button>
        ))}
      </div>

      {/* 4 — Tab content panels */}
      <div className="min-h-[300px]">
        {/* RED FLAGS */}
        {activeSection === "flags" && (
          <div className="space-y-3 animate-fade-in">
            <p className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest">
              {sim.consequence!.redFlags.length} signals you could have caught — tap each to
              understand the psychology.
            </p>
            {sim.consequence!.redFlags.map((r, i) => (
              <RedFlagCard
                key={r.flag}
                flag={r.flag}
                psychology={r.psychology}
                index={i}
                view={view}
              />
            ))}
          </div>
        )}

        {/* IMPACT */}
        {activeSection === "impact" && (
          <div className="space-y-4 animate-fade-in">
            <div
              className={cn(
                "rounded-xl border p-5",
                view === "attacker"
                  ? "border-primary/20 bg-primary/5"
                  : "border-accent/20 bg-accent/5",
              )}
            >
              <p className="font-mono text-[10px] uppercase tracking-widest mb-3 font-bold text-zinc-400">
                {view === "attacker" ? "💀 From the attacker's side" : "👤 From your side"}
              </p>
              <p className="font-hand text-lg text-zinc-200 leading-relaxed">
                {view === "attacker"
                  ? `The attacker sees a live credential appear in their dashboard. The whole operation cost them less than ₹500 — a domain, a hosting plan. Your account is now a tool.`
                  : caught
                    ? sim.consequence!.caughtLead
                    : sim.consequence!.safeLead}
              </p>
            </div>
            <ImpactBlock text={sim.consequence!.realWorldImpact} />
          </div>
        )}

        {/* PREVENTION */}
        {activeSection === "prevention" && (
          <div className="space-y-4 animate-fade-in">
            <p className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest">
              Tap each to acknowledge — commit these to muscle memory.
            </p>
            <PreventionChecklist items={sim.consequence!.prevention} />
          </div>
        )}

        {/* TIMELINE */}
        {activeSection === "timeline" && (
          <div className="animate-fade-in">
            <p className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest mb-5">
              Watch how this attack unfolded — second by second, event by event.
            </p>
            <CinematicTimeline sim={sim} />
          </div>
        )}
      </div>

      {/* 5 — Complete CTA */}
      <div className="flex items-center gap-4 border-t border-zinc-800/80 pt-6">
        <button
          onClick={onComplete}
          className="motion-btn inline-flex items-center gap-2 rounded-xl bg-primary px-7 py-3.5 font-mono text-xs font-semibold uppercase tracking-widest text-white shadow-lg shadow-primary/20"
        >
          <span>📡</span> Watch full attack timeline
        </button>
        <p className="font-mono text-[9px] text-zinc-600 uppercase tracking-widest">
          Completion unlocks next chamber
        </p>
      </div>
    </div>
  );
}
