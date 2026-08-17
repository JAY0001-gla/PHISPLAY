import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import type { Attack, Category } from "@/lib/attacks-data";
import { TONE_MAP } from "@/lib/attacks-data";
import {
  getSimulationContent,
  type SimPhase,
  type OutcomeType,
  type ReplayEvent,
} from "@/lib/simulation-content";
import { PhaseProgress } from "./PhaseProgress";
import { KnowledgeReveal } from "./KnowledgeReveal";

import { PhishingSimulator } from "./simulators/PhishingSimulator";
import { PaymentSimulator } from "./simulators/PaymentSimulator";
import { DeepfakeSimulator } from "./simulators/DeepfakeSimulator";
import { MalwareSimulator } from "./simulators/MalwareSimulator";
import { WiFiSimulator } from "./simulators/WiFiSimulator";
import { SocialEngineeringSimulator } from "./simulators/SocialEngineeringSimulator";
import { TelegramSimulator } from "./simulators/TelegramSimulator";
import { QrOverlaySimulator } from "./simulators/QrOverlaySimulator";
import { FakeRecruiterSimulator } from "./simulators/FakeRecruiterSimulator";
import { RecruiterShortcutSimulator } from "./simulators/RecruiterShortcutSimulator";
import { FamiliarVoiceSimulator } from "./simulators/FamiliarVoiceSimulator";
import { PackageDeliverySimulator } from "./simulators/PackageDeliverySimulator";
import { KycSimulator } from "./simulators/KycSimulator";
import { Guide } from "./Guide";
import { DebriefSystem } from "./DebriefSystem";
import { safeLocalStorage } from "@/lib/storage";

type Props = { attack: Attack; cat: Category };

export function SimulationExperience({ attack, cat }: Props) {
  const sim = getSimulationContent(attack.slug);
  const t = TONE_MAP[cat.tone];
  const isNewArchitecture = !!sim.investigation;

  const [phase, setPhase] = useState<SimPhase>(isNewArchitecture ? "investigation" : "intro");

  // Legacy states
  const [submitted, setSubmitted] = useState(false);
  const [decision, setDecision] = useState<"legit" | "scam" | null>(null);

  // New architecture states
  const [flagsDiscovered, setFlagsDiscovered] = useState<string[]>([]);
  const [outcome, setOutcome] = useState<OutcomeType | null>(null);
  const [timeline, setTimeline] = useState<ReplayEvent[]>([]);
  const [loadingRoom, setLoadingRoom] = useState(false);
  const [cinematicTransition, setCinematicTransition] = useState<string | null>(null);

  const caught = decision === "legit" || (submitted && decision !== "scam");

  useEffect(() => {
    if (phase === "replay" || phase === "debrief") {
      safeLocalStorage.setItem(`phisplay_completed_${attack.slug}`, "true");
      window.dispatchEvent(new Event("storage"));
    }
  }, [phase, attack.slug]);

  // Legacy flow
  const goReveal = (choice: "legit" | "scam") => {
    setDecision(choice);
    setPhase("reveal");
  };

  const reset = () => {
    setPhase(isNewArchitecture ? "investigation" : "intro");
    setSubmitted(false);
    setDecision(null);
    setFlagsDiscovered([]);
    setOutcome(null);
    setTimeline([]);
  };

  const triggerInteract = () => {
    setLoadingRoom(true);
    setTimeout(() => {
      setLoadingRoom(false);
      setPhase(isNewArchitecture ? "investigation" : "interact");
    }, 2200);
  };

  // New Architecture Flow
  const handleFlagDiscovered = (flagId: string) => {
    setFlagsDiscovered((prev) => (prev.includes(flagId) ? prev : [...prev, flagId]));
  };

  const handleInvestigationComplete = (finalOutcome: OutcomeType, finalTimeline: ReplayEvent[]) => {
    setOutcome(finalOutcome);
    setTimeline(finalTimeline);
    setPhase("consequence");

    // Cinematic transition before debrief
    if (finalOutcome === "Threat Avoided" || finalOutcome === "Mostly Safe") {
      setCinematicTransition("Threat neutralized.");
    } else {
      setCinematicTransition("15 minutes later...");
    }

    setTimeout(() => {
      setCinematicTransition(null);
      setPhase("debrief");
    }, 4000);
  };

  const renderSimulator = (revealMode: boolean = false) => {
    // Interaction handler
    const handleInteract = () => {
      setSubmitted(true);
      if (!isNewArchitecture) {
        setPhase("decide");
      }
    };

    switch (attack.slug) {
      case "mirror-login":
      case "browser-in-browser":
      case "ceo-email-spoof":
      case "instagram-copyright":
        return (
          <PhishingSimulator
            slug={attack.slug}
            onInteract={handleInteract}
            revealMode={revealMode}
            onFlagDiscovered={handleFlagDiscovered}
            onComplete={handleInvestigationComplete}
            flagsDiscovered={flagsDiscovered}
          />
        );
      case "refund-ghost":
      case "delivery-trap":
      case "screenshare-support":
      case "olx-scam":
        return (
          <PaymentSimulator
            slug={attack.slug}
            onInteract={handleInteract}
            revealMode={revealMode}
          />
        );
      case "qr-overlay":
        return (
          <QrOverlaySimulator
            slug={attack.slug}
            onInteract={handleInteract}
            revealMode={revealMode}
            onComplete={handleInvestigationComplete}
            onFlagDiscovered={handleFlagDiscovered}
            flagsDiscovered={flagsDiscovered}
          />
        );
      case "urgent-voice":
      case "ai-video-call":
      case "digital-arrest":
        return (
          <DeepfakeSimulator
            slug={attack.slug}
            onInteract={handleInteract}
            revealMode={revealMode}
            onComplete={handleInvestigationComplete}
            onFlagDiscovered={handleFlagDiscovered}
            flagsDiscovered={flagsDiscovered}
          />
        );
      case "fake-apk":
      case "macro-doc":
      case "malicious-usb":
        return (
          <MalwareSimulator
            slug={attack.slug}
            onInteract={handleInteract}
            revealMode={revealMode}
          />
        );
      case "evil-twin-wifi":
      case "mitm-cafe":
      case "session-hijack":
      case "wifi-otp-intercept":
        return (
          <WiFiSimulator slug={attack.slug} onInteract={handleInteract} revealMode={revealMode} />
        );
      case "telegram-investment":
        return (
          <TelegramSimulator
            slug={attack.slug}
            onInteract={handleInteract}
            revealMode={revealMode}
            onComplete={handleInvestigationComplete}
            onFlagDiscovered={handleFlagDiscovered}
            flagsDiscovered={flagsDiscovered}
          />
        );
      case "fake-recruiter":
        return (
          <FakeRecruiterSimulator
            slug={attack.slug}
            onInteract={handleInteract}
            revealMode={revealMode}
            onComplete={handleInvestigationComplete}
            onFlagDiscovered={handleFlagDiscovered}
            flagsDiscovered={flagsDiscovered}
          />
        );
      case "recruiter-shortcut":
        return (
          <RecruiterShortcutSimulator
            slug={attack.slug}
            onInteract={handleInteract}
            revealMode={revealMode}
            onComplete={handleInvestigationComplete}
            onFlagDiscovered={handleFlagDiscovered}
            flagsDiscovered={flagsDiscovered}
          />
        );
      case "familiar-voice":
        return (
          <FamiliarVoiceSimulator
            onComplete={handleInvestigationComplete}
          />
        );
      case "awaiting-delivery":
        return (
          <PackageDeliverySimulator
            slug={attack.slug}
            onInteract={handleInteract}
            revealMode={revealMode}
            onComplete={handleInvestigationComplete}
            onFlagDiscovered={handleFlagDiscovered}
            flagsDiscovered={flagsDiscovered}
          />
        );
      case "account-under-review":
        return (
          <KycSimulator
            slug={attack.slug}
            onInteract={handleInteract}
            revealMode={revealMode}
            onComplete={handleInvestigationComplete}
            onFlagDiscovered={handleFlagDiscovered}
            flagsDiscovered={flagsDiscovered}
          />
        );
      case "otp-60sec":
      case "urgency-trap":
      case "kbc-lottery":
      case "fake-support":
        return (
          <SocialEngineeringSimulator
            slug={attack.slug}
            onInteract={handleInteract}
            revealMode={revealMode}
          />
        );
      default:
        return null;
    }
  };

  const primaryColor = 
    cat.tone === "blue" ? "#3B82F6" : 
    cat.tone === "amber" ? "#F59E0B" : 
    "#EF4444"; // red

  return (
    <div className="space-y-8 relative" style={{ "--primary": primaryColor } as React.CSSProperties}>
      {/* Hide phase progress and floating guide during investigation — the simulator has its own panels */}
      {phase !== "investigation" && <PhaseProgress phase={phase} />}

      {phase !== "investigation" && (
        <Guide phase={phase} slug={attack.slug} categoryName={cat.name} caught={caught} />
      )}

      {/* ── Cinematic Loading Overlay ─────────────────────────────── */}
      {loadingRoom && (
        <div className="bg-surface border-[3px] border-black p-10 flex flex-col justify-center items-center text-center space-y-6 select-none min-h-[300px] relative overflow-hidden shadow-[6px_6px_0px_#000]">
          <div
            className="absolute inset-0 opacity-[0.02] pointer-events-none"
            style={{
              backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1px)",
              backgroundSize: "16px 16px",
            }}
          />
          <div className="absolute inset-0 panel-scan opacity-20 pointer-events-none" />

          <div className="size-16 rounded-full border border-primary/45 flex items-center justify-center relative bg-zinc-950 shadow-[0_0_15px_rgba(239,68,68,0.2)]">
            <span className="size-10 rounded-full border-2 border-t-primary border-r-transparent border-b-transparent border-l-transparent animate-spin" />
            <div className="absolute size-6 rounded-full border border-primary/25 animate-ping opacity-35" />
          </div>

          <div className="space-y-2.5 font-mono text-left max-w-sm w-full">
            <p className="text-[10px] text-zinc-400 uppercase tracking-widest mb-1 text-center font-bold">
              DECRYPTING SECTOR TELEMETRY
            </p>
            <div className="text-[9px] text-zinc-400 space-y-1 bg-surface-2 p-4 border-[2px] border-black leading-relaxed font-mono shadow-[2px_2px_0px_#000]">
              <p className="text-primary font-bold flex items-center gap-1.5 animate-pulse text-[10px]">
                <span className="size-1.5 rounded-full bg-primary" />
                STATUS: BOOTING SANDBOX
              </p>
              <p className="text-[9px] text-zinc-500">DISTRICT: {cat.chamberName.toUpperCase()}</p>
              <p className="text-[9px] text-zinc-500">
                EMOTION PROFILE: {cat.emotion.toUpperCase()}
              </p>
              <p className="text-[9px] text-zinc-500">THREAT RISK: {attack.level.toUpperCase()}</p>
            </div>
          </div>
        </div>
      )}

      {/* ── Cinematic Consequence Transition Overlay ───────────────── */}
      {cinematicTransition && (
        <div className="fixed inset-0 z-[100] bg-black flex items-center justify-center animate-fade-in pointer-events-none">
          <h2 className="font-display text-4xl md:text-6xl text-white tracking-widest uppercase animate-pulse">
            {cinematicTransition}
          </h2>
        </div>
      )}

      {/* ── INTRO ─────────────────────────────────────────────────── */}
      {!loadingRoom && phase === "intro" && (
        <div key="intro" className="cinematic-stage-enter bg-surface border-[3px] border-black p-8 md:p-10 shadow-[6px_6px_0px_#000]">
          <div className="flex flex-wrap items-center gap-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
            <span>{sim.intro.location}</span>
            <span className="text-border">·</span>
            <span className={t.text}>{sim.intro.time}</span>
          </div>
          <h2 className="mt-6 font-display text-4xl leading-[0.95] md:text-5xl">
            {sim.intro.emotionalHook}
          </h2>
          <p className="mt-6 max-w-2xl font-hand text-lg leading-relaxed text-muted-foreground">
            {sim.intro.narrative}
          </p>
          <p className="mt-6 inline-flex items-center gap-2 border-[2px] border-black bg-surface-2 px-3 py-2 font-mono text-[10px] uppercase tracking-widest text-muted-foreground shadow-[2px_2px_0px_#000]">
            <span className="size-3.5 text-accent">🔒</span>
            {sim.intro.sandboxNote}
          </p>
          <button
            type="button"
            onClick={triggerInteract}
            className="motion-btn mt-10 inline-flex items-center gap-2 border-[3px] border-black bg-primary px-6 py-3 font-mono text-xs font-semibold uppercase tracking-widest text-primary-foreground shadow-[4px_4px_0px_#000] hover:translate-y-1 hover:shadow-none transition-all"
          >
            Enter simulation →
          </button>
        </div>
      )}

      {/* ── NEW ARCHITECTURE: INVESTIGATION ───────────────────────── */}
      {!loadingRoom && phase === "investigation" && (
        <div key="investigation" className="cinematic-stage-enter -mx-4 md:-mx-8 lg:-mx-12">
          <div className="w-full">{renderSimulator(false)}</div>
        </div>
      )}

      {/* ── NEW ARCHITECTURE: DEBRIEF ─────────────────────────────── */}
      {!loadingRoom && phase === "debrief" && (
        <div key="debrief" className="cinematic-stage-enter space-y-8">
          <DebriefSystem
            sim={sim}
            outcome={outcome!}
            timeline={timeline}
            flagsDiscovered={flagsDiscovered}
            onReset={reset}
          />
        </div>
      )}

      {/* ── LEGACY: INTERACT ──────────────────────────────────────── */}
      {!loadingRoom && phase === "interact" && (
        <div key="interact" className="cinematic-stage-enter space-y-4">
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
            Interact as you would in real life — then judge the trap.
          </p>

          <div className="w-full">{renderSimulator(false)}</div>

          <button
            type="button"
            onClick={() => setPhase("decide")}
            className="motion-link font-mono text-[11px] uppercase tracking-widest text-muted-foreground hover:text-foreground"
          >
            Skip interaction — go to decision →
          </button>
        </div>
      )}

      {/* ── LEGACY: DECIDE ────────────────────────────────────────── */}
      {!loadingRoom && phase === "decide" && (
        <div key="decide" className="cinematic-stage-enter bg-surface border-[3px] border-black p-8 text-center shadow-[6px_6px_0px_#000]">
          <div className="mx-auto size-12 rounded-full border border-accent/40 bg-accent/10 flex items-center justify-center text-2xl mb-4">
            🧠
          </div>
          <h2 className="font-display text-3xl md:text-4xl">{sim.decision?.prompt}</h2>
          {submitted && (
            <p className="mx-auto mt-3 max-w-md font-mono text-[10px] uppercase tracking-widest text-primary">
              You already interacted with the trap in this run
            </p>
          )}
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => goReveal("legit")}
              className="motion-btn rounded-md border border-border bg-surface px-6 py-3 font-mono text-xs font-semibold uppercase tracking-widest hover:bg-surface-2"
            >
              {sim.decision?.legitLabel}
            </button>
            <button
              type="button"
              onClick={() => goReveal("scam")}
              className="motion-btn rounded-md bg-primary px-6 py-3 font-mono text-xs font-semibold uppercase tracking-widest text-primary-foreground"
            >
              {sim.decision?.scamLabel}
            </button>
          </div>
        </div>
      )}

      {/* ── LEGACY: REVEAL ────────────────────────────────────────── */}
      {!loadingRoom && phase === "reveal" && (
        <KnowledgeReveal
          key="reveal"
          sim={sim}
          caught={caught}
          onComplete={() => setPhase("replay")}
        />
      )}

      {/* ── LEGACY: REPLAY ────────────────────────────────────────── */}
      {!loadingRoom && phase === "replay" && (
        <div key="replay" className="cinematic-stage-enter space-y-8">
          <div className="bg-surface border-[3px] border-black p-8 shadow-[6px_6px_0px_#000]">
            <p className="font-mono text-[10px] uppercase tracking-widest text-primary font-bold">
              // Chamber complete
            </p>
            <h2 className="mt-3 font-display text-4xl md:text-5xl leading-tight">
              You survived <span className="text-primary">{attack.name}.</span>
            </h2>
            <p className="mt-4 max-w-xl font-hand text-lg text-zinc-300 leading-relaxed">
              Remember: the attacker does this hundreds of times a day. You now know exactly what to
              look for.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
            {[
              { emoji: "🎯", label: "Trap type", value: cat.name },
              { emoji: "🧠", label: "Emotion exploited", value: cat.emotion },
              { emoji: "⚡", label: "Risk level", value: attack.level },
              {
                emoji: "🚩",
                label: "Red flags",
                value: `${sim.consequence?.redFlags.length} signals`,
              },
              { emoji: "🛡️", label: "Your call", value: caught ? "Fell for it" : "Spotted it" },
              {
                emoji: "📋",
                label: "Prevention tips",
                value: `${sim.consequence?.prevention.length} actions`,
              },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-none border-[2px] border-black bg-surface-2 p-4 text-left shadow-[2px_2px_0px_#000]"
              >
                <div className="text-xl mb-1">{item.emoji}</div>
                <p className="font-mono text-[9px] uppercase tracking-widest text-zinc-500">
                  {item.label}
                </p>
                <p className="font-hand text-base text-zinc-200 font-semibold mt-1">{item.value}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-3 border-t border-zinc-800/80 pt-6">
            <button
              type="button"
              onClick={reset}
              className="motion-btn inline-flex items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900 px-6 py-3 font-mono text-xs font-semibold uppercase tracking-widest text-zinc-200 hover:bg-zinc-800"
            >
              💀 Run again
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
