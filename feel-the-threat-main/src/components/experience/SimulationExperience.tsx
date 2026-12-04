import { lazy, useState, useEffect, useRef } from "react";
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

import { Guide } from "./Guide";
import { Chiku3D } from "@/components/ui/Chiku3D";
import { DebriefSystem } from "./DebriefSystem";
import { safeLocalStorage } from "@/lib/storage";
import { completionKey, isPublicRoom } from "@/lib/release-policy";

// One simulator chunk is requested per room. The route owns the Suspense boundary.
const BrowserBoundarySimulator = lazy(() => import("./simulators/BrowserBoundarySimulator").then(m => ({ default: m.BrowserBoundarySimulator })));
const CeoInvoiceSimulator = lazy(() => import("./simulators/CeoInvoiceSimulator").then(m => ({ default: m.CeoInvoiceSimulator })));
const CreatorCopyrightSimulator = lazy(() => import("./simulators/CreatorCopyrightSimulator").then(m => ({ default: m.CreatorCopyrightSimulator })));
const PhishingSimulator = lazy(() => import("./simulators/PhishingSimulator").then(m => ({ default: m.PhishingSimulator })));
const DeepfakeSimulator = lazy(() => import("./simulators/DeepfakeSimulator").then(m => ({ default: m.DeepfakeSimulator })));
const ScreenBoundarySimulator = lazy(() => import("./simulators/ScreenBoundarySimulator").then(m => ({ default: m.ScreenBoundarySimulator })));
const BankAppBoundarySimulator = lazy(() => import("./simulators/BankAppBoundarySimulator").then(m => ({ default: m.BankAppBoundarySimulator })));
const DocumentTrustSimulator = lazy(() => import("./simulators/DocumentTrustSimulator").then(m => ({ default: m.DocumentTrustSimulator })));
const PeripheralTrustSimulator = lazy(() => import("./simulators/PeripheralTrustSimulator").then(m => ({ default: m.PeripheralTrustSimulator })));
const AirportTrustSimulator = lazy(() => import("./simulators/AirportTrustSimulator").then(m => ({ default: m.AirportTrustSimulator })));
const CafeTransportSimulator = lazy(() => import("./simulators/CafeTransportSimulator").then(m => ({ default: m.CafeTransportSimulator })));
const ChannelSeparationSimulator = lazy(() => import("./simulators/ChannelSeparationSimulator").then(m => ({ default: m.ChannelSeparationSimulator })));
const SessionLifecycleSimulator = lazy(() => import("./simulators/SessionLifecycleSimulator").then(m => ({ default: m.SessionLifecycleSimulator })));
const MarketplaceSimulator = lazy(() => import("./simulators/MarketplaceSimulator").then(m => ({ default: m.MarketplaceSimulator })));
const PrizeClaimSimulator = lazy(() => import("./simulators/PrizeClaimSimulator").then(m => ({ default: m.PrizeClaimSimulator })));
const InvestmentLedgerSimulator = lazy(() => import("./simulators/InvestmentLedgerSimulator").then(m => ({ default: m.InvestmentLedgerSimulator })));
const RefundGhostSimulator = lazy(() => import("./simulators/RefundGhostSimulator").then(m => ({ default: m.RefundGhostSimulator })));
const CustomsDeliverySimulator = lazy(() => import("./simulators/CustomsDeliverySimulator").then(m => ({ default: m.CustomsDeliverySimulator })));
const QrOverlaySimulator = lazy(() => import("./simulators/QrOverlaySimulator").then(m => ({ default: m.QrOverlaySimulator })));
const FakeRecruiterSimulator = lazy(() => import("./simulators/FakeRecruiterSimulator").then(m => ({ default: m.FakeRecruiterSimulator })));
const RecruiterShortcutSimulator = lazy(() => import("./simulators/RecruiterShortcutSimulator").then(m => ({ default: m.RecruiterShortcutSimulator })));
const FamiliarVoiceLab = lazy(() => import("./simulators/FamiliarVoiceLab").then(m => ({ default: m.FamiliarVoiceLab })));
const VideoIdentitySimulator = lazy(() => import("./simulators/VideoIdentitySimulator").then(m => ({ default: m.VideoIdentitySimulator })));
const OtpContextSimulator = lazy(() => import("./simulators/OtpContextSimulator").then(m => ({ default: m.OtpContextSimulator })));
const UtilityPressureSimulator = lazy(() => import("./simulators/UtilityPressureSimulator").then(m => ({ default: m.UtilityPressureSimulator })));
const SupportDeskSimulator = lazy(() => import("./simulators/SupportDeskSimulator").then(m => ({ default: m.SupportDeskSimulator })));
const PackageDeliverySimulator = lazy(() => import("./simulators/PackageDeliverySimulator").then(m => ({ default: m.PackageDeliverySimulator })));
const KycSimulator = lazy(() => import("./simulators/KycSimulator").then(m => ({ default: m.KycSimulator })));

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
  const [cinematicTransition, setCinematicTransition] = useState<string | null>(null);

  const transitionTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const finishing = useRef(false);
  const mounted = useRef(false);
  const stageRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (phase === "debrief" || phase === "replay" || phase === "investigation") {
      stageRef.current?.focus({ preventScroll: true });
      stageRef.current?.scrollIntoView({ block: "start", behavior: "instant" });
    }
  }, [phase]);
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      if (transitionTimer.current !== null) clearTimeout(transitionTimer.current);
    };
  }, []);

  const caught = decision === "legit" || (submitted && decision !== "scam");

  useEffect(() => {
    if ((phase === "replay" || phase === "debrief") && isPublicRoom(attack.slug)) {
      const key = completionKey(attack.slug);
      if (safeLocalStorage.getItem(key) === "true") return;
      safeLocalStorage.setItem(key, "true");
      window.dispatchEvent(new Event("phisplay:progress"));
    }
  }, [phase, attack.slug]);

  // Legacy flow
  const goReveal = (choice: "legit" | "scam") => {
    setDecision(choice);
    setPhase("reveal");
  };

  const reset = () => {
    if (transitionTimer.current !== null) clearTimeout(transitionTimer.current);
    transitionTimer.current = null;
    finishing.current = false;
    setCinematicTransition(null);
    setPhase(isNewArchitecture ? "investigation" : "intro");
    setSubmitted(false);
    setDecision(null);
    setFlagsDiscovered([]);
    setOutcome(null);
    setTimeline([]);
  };

  const triggerInteract = () => setPhase(isNewArchitecture ? "investigation" : "interact");

  // New Architecture Flow
  const handleFlagDiscovered = (flagId: string) => {
    if (!sim.investigation?.flags.some(flag => flag.id === flagId)) return;
    setFlagsDiscovered((prev) => (prev.includes(flagId) ? prev : [...prev, flagId]));
  };

  const handleInvestigationComplete = (finalOutcome: OutcomeType, finalTimeline: ReplayEvent[]) => {
    if (!mounted.current || finishing.current) return;
    finishing.current = true;
    setOutcome(finalOutcome);
    setTimeline(finalTimeline);
    setPhase("consequence");

    // Cinematic transition before debrief
    if (finalOutcome === "Threat Avoided" || finalOutcome === "Mostly Safe") {
      setCinematicTransition("Case recorded.");
    } else {
      setCinematicTransition("Reconstructing your choices...");
    }

    transitionTimer.current = setTimeout(() => {
      transitionTimer.current = null;
      setCinematicTransition(null);
      setPhase("debrief");
    }, window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 550);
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
      case "browser-in-browser":
        return <BrowserBoundarySimulator onFlagDiscovered={handleFlagDiscovered} onComplete={handleInvestigationComplete} />;
      case "ceo-email-spoof":
        return <CeoInvoiceSimulator onFlagDiscovered={handleFlagDiscovered} onComplete={handleInvestigationComplete} />;
      case "instagram-copyright":
        return <CreatorCopyrightSimulator onFlagDiscovered={handleFlagDiscovered} onComplete={handleInvestigationComplete} />;
      case "mirror-login":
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
        return <RefundGhostSimulator onFlagDiscovered={handleFlagDiscovered} onComplete={handleInvestigationComplete} />;
      case "delivery-trap":
        return <CustomsDeliverySimulator onFlagDiscovered={handleFlagDiscovered} onComplete={handleInvestigationComplete} />;
      case "olx-scam":
        return <MarketplaceSimulator onFlagDiscovered={handleFlagDiscovered} onComplete={handleInvestigationComplete} />;
      case "screenshare-support":
        return <ScreenBoundarySimulator onFlagDiscovered={handleFlagDiscovered} onComplete={handleInvestigationComplete} />;
      case "qr-overlay":
        return <QrOverlaySimulator onFlagDiscovered={handleFlagDiscovered} onComplete={handleInvestigationComplete} />;
      case "ai-video-call":
        return <VideoIdentitySimulator onFlagDiscovered={handleFlagDiscovered} onComplete={handleInvestigationComplete} />;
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
        return <BankAppBoundarySimulator onFlagDiscovered={handleFlagDiscovered} onComplete={handleInvestigationComplete} />;
      case "macro-doc":
        return <DocumentTrustSimulator onFlagDiscovered={handleFlagDiscovered} onComplete={handleInvestigationComplete} />;
      case "malicious-usb":
        return <PeripheralTrustSimulator onFlagDiscovered={handleFlagDiscovered} onComplete={handleInvestigationComplete} />;
      case "evil-twin-wifi":
        return <AirportTrustSimulator onFlagDiscovered={handleFlagDiscovered} onComplete={handleInvestigationComplete} />;
      case "mitm-cafe":
        return <CafeTransportSimulator onFlagDiscovered={handleFlagDiscovered} onComplete={handleInvestigationComplete} />;
      case "wifi-otp-intercept":
        return <ChannelSeparationSimulator onFlagDiscovered={handleFlagDiscovered} onComplete={handleInvestigationComplete} />;
      case "session-hijack":
        return <SessionLifecycleSimulator onFlagDiscovered={handleFlagDiscovered} onComplete={handleInvestigationComplete} />;
      case "telegram-investment":
        return <InvestmentLedgerSimulator onFlagDiscovered={handleFlagDiscovered} onComplete={handleInvestigationComplete} />;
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
        return <FamiliarVoiceLab onFlagDiscovered={handleFlagDiscovered} onComplete={handleInvestigationComplete} />;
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
      case "kbc-lottery":
        return <PrizeClaimSimulator onFlagDiscovered={handleFlagDiscovered} onComplete={handleInvestigationComplete} />;
      case "otp-60sec":
        return <OtpContextSimulator onFlagDiscovered={handleFlagDiscovered} onComplete={handleInvestigationComplete} />;
      case "urgency-trap":
        return <UtilityPressureSimulator onFlagDiscovered={handleFlagDiscovered} onComplete={handleInvestigationComplete} />;
      case "fake-support":
        return <SupportDeskSimulator onFlagDiscovered={handleFlagDiscovered} onComplete={handleInvestigationComplete} />;
      default:
        return <p role="alert">This case has no registered environment. Exit the room and return to the archive.</p>;
    }
  };

  const primaryColor = 
    cat.tone === "blue" ? "#3B82F6" : 
    cat.tone === "amber" ? "#F59E0B" : 
    "#EF4444"; // red

  return (
    <div data-testid="room-stage" data-room={attack.slug} data-phase={phase} ref={stageRef} tabIndex={-1} className="space-y-8 relative" style={{ "--primary": primaryColor } as React.CSSProperties}>
      {/* Hide phase progress and floating guide during investigation — the simulator has its own panels */}
      {phase !== "investigation" && <PhaseProgress phase={phase} />}

      {!isNewArchitecture && phase !== "investigation" && (
        <Guide phase={phase} slug={attack.slug} categoryName={cat.name} caught={caught} />
      )}

      {/* ── Cinematic Consequence Transition Overlay ───────────────── */}
      {cinematicTransition && (
        <div role="status" className="qa-consequence-transition">
          <h2 className="font-display text-2xl md:text-4xl text-white tracking-wide">
            {cinematicTransition}
          </h2>
        </div>
      )}

      {/* ── INTRO ─────────────────────────────────────────────────── */}
      {phase === "intro" && (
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
      {phase === "investigation" && (
        <div key="investigation" className="cinematic-stage-enter -mx-4 md:-mx-8 lg:-mx-12">
          <div className="w-full">{renderSimulator(false)}</div>
        </div>
      )}

      {/* ── NEW ARCHITECTURE: DEBRIEF ─────────────────────────────── */}
      {phase === "debrief" && (
        <div key="debrief" className="cinematic-stage-enter space-y-8">
          <div className="qa-guide-note"><Chiku3D size="sm" accent="#F5A623"/><div><strong>Chiku / field guide</strong><p>Compare what the environment claimed with what your actions actually changed. This is a reconstruction, not a score.</p></div></div>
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
      {phase === "interact" && (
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
      {phase === "decide" && (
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
      {phase === "reveal" && (
        <KnowledgeReveal
          key="reveal"
          sim={sim}
          caught={caught}
          onComplete={() => setPhase("replay")}
        />
      )}

      {/* ── LEGACY: REPLAY ────────────────────────────────────────── */}
      {phase === "replay" && (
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
