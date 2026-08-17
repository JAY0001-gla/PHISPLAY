import { type CSSProperties } from "react";

import { useReducedMotion } from "@/hooks/use-reduced-motion";

export function CinematicBackground() {
  const reduced = useReducedMotion();

  if (reduced) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden>
      <div
        className="cinematic-bg-gradient absolute inset-0 opacity-80"
      />

      <div
        className="cinematic-orb cinematic-glow-pulse absolute -left-24 top-[12%] size-72 rounded-full border border-primary/10 bg-primary/5 blur-3xl"
        style={{ animationDelay: "0s" } as CSSProperties}
      />
      <div
        className="cinematic-orb-slow absolute right-[8%] top-[28%] size-56 rounded-full border border-accent/15 bg-accent/5 blur-2xl"
        style={{ animationDelay: "-4s" } as CSSProperties}
      />
      <div
        className="cinematic-orb absolute bottom-[18%] left-[35%] size-96 rounded-full border border-border/40 bg-surface/30 blur-3xl"
        style={{ animationDelay: "-8s" } as CSSProperties}
      />

      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />
    </div>
  );
}
