import { useState, useEffect } from "react";
import {
  Phone,
  PhoneOff,
  User,
  MessageCircle,
  Heart,
  Share2,
  Bookmark,
  Image as ImageIcon,
  ShieldAlert,
  Send,
  Mic,
  Smartphone,
} from "lucide-react";
import { Chiku3D } from "@/components/ui/Chiku3D";
import { cn } from "@/lib/utils";

import { OutcomeType, ReplayEvent } from "@/lib/simulation-content";

export type FamiliarVoiceStage =
  | "ordinary-evening"
  | "incoming-call"
  | "confused-voice"
  | "recognition"
  | "distress"
  | "the-story"
  | "proof"
  | "pressure"
  | "isolation"
  | "payment-request-small"
  | "escalation"
  | "the-transfer"
  | "the-silence"
  | "the-truth"
  | "replay"
  | "incident-report";

const STAGE_ORDER: FamiliarVoiceStage[] = [
  "ordinary-evening",
  "incoming-call",
  "confused-voice",
  "recognition",
  "distress",
  "the-story",
  "proof",
  "pressure",
  "isolation",
  "payment-request-small",
  "escalation",
  "the-transfer",
  "the-silence",
  "the-truth",
];

const DIALOGUE_MAP: Partial<
  Record<
    FamiliarVoiceStage,
    { speaker: string; text: string; delay?: number; responseBtn?: string }
  >
> = {
  "confused-voice": {
    speaker: "Familiar Voice",
    text: "...hello? ...can you hear me? ...signal is bad...",
    responseBtn: "Hello? Who is this?",
  },
  recognition: {
    speaker: "Familiar Voice",
    text: "Maa, its me ................ I'm in trouble. Please listen to me.",
    responseBtn: "Oh my god! What's wrong? Are you okay?",
  },
  distress: {
    speaker: "Familiar Voice",
    text: "I don't have much time. I'm so scared. Please don't hang up.",
    responseBtn: "I'm here. Tell me what happened.",
  },
  "the-story": {
    speaker: "Familiar Voice",
    text: "There was an accident... it wasn't my fault but the police are here... they are threatening to arrest me.",
    responseBtn: "Wait, the police? Let me talk to them.",
  },
  proof: {
    speaker: "Familiar Voice",
    text: "Look at the picture I just sent you. It's a mess.",
    responseBtn: "Oh my god...",
  },
  pressure: {
    speaker: "Authority Voice",
    text: "Hello, this is Inspector Sharma. We have your relative in custody for severe property damage.",
    delay: 800,
    responseBtn: "What is going on? Can I speak to them?",
  },
  isolation: {
    speaker: "Authority Voice",
    text: "Do not disconnect this call. If you hang up, we will file a formal FIR immediately.",
    responseBtn: "I understand. What do I do?",
  },
  "payment-request-small": {
    speaker: "Authority Voice",
    text: "We need a security deposit of ₹25,000 to hold off the charges while we investigate.",
    responseBtn: "Okay, how do I pay?",
  },
  escalation: {
    speaker: "Authority Voice",
    text: "The other party is getting violent. Transfer the deposit right now or I'm taking them to the station.",
    responseBtn: "I'll do it right now!",
  },
};

export function FamiliarVoiceSimulator({
  onComplete,
}: {
  onComplete: (outcome: OutcomeType, timeline: ReplayEvent[]) => void;
}) {
  const [stage, setStage] = useState<FamiliarVoiceStage>("ordinary-evening");
  const [dialogue, setDialogue] = useState("");
  const [currentSpeaker, setCurrentSpeaker] = useState("Unknown");
  const [callDuration, setCallDuration] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  const [isGlitching, setIsGlitching] = useState(false);

  // Silence auto-transition
  useEffect(() => {
    if (stage === "the-silence") {
      const timer = setTimeout(() => {
        setStage("the-truth");
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [stage]);

  // Call duration timer
  useEffect(() => {
    if (
      stage !== "ordinary-evening" &&
      stage !== "incoming-call" &&
      stage !== "the-silence" &&
      stage !== "the-truth"
    ) {
      const timer = setInterval(() => {
        setCallDuration((prev) => prev + 1);
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [stage]);

  // Typewriter effect for Dialogue
  useEffect(() => {
    const script = DIALOGUE_MAP[stage];
    if (!script) {
      setDialogue("");
      setIsTyping(false);
      return;
    }

    let i = 0;
    setDialogue("");
    setIsTyping(true);

    // Smooth glitch effect on Authority handoff
    if (stage === "pressure") {
      setIsGlitching(true);
      setTimeout(() => setIsGlitching(false), 800);
    }

    const startDelay = script.delay || 0;
    const startTyping = setTimeout(() => {
      setCurrentSpeaker(script.speaker);
      const interval = setInterval(() => {
        setDialogue((prev) => prev + script.text.charAt(i));
        i++;
        if (i >= script.text.length) {
          clearInterval(interval);
          setIsTyping(false);
        }
      }, 30); // typing speed
      return () => clearInterval(interval);
    }, startDelay);

    return () => clearTimeout(startTyping);
  }, [stage]);

  const advanceStage = () => {
    const currentIndex = STAGE_ORDER.indexOf(stage);
    if (currentIndex < STAGE_ORDER.length - 1) {
      setStage(STAGE_ORDER[currentIndex + 1]);
    }
  };

  const handleDecline = () => {
    const btn = document.getElementById("decline-btn");
    const container = document.getElementById("phone-container");
    if (btn) {
      btn.classList.add("animate-shake");
      setTimeout(() => btn.classList.remove("animate-shake"), 500);
    }
    if (container) {
      container.classList.add("animate-shake");
      setTimeout(() => container.classList.remove("animate-shake"), 500);
    }
  };

  const handleFinish = () => {
    if (onComplete) {
      onComplete("Financial Loss Simulated", [
        {
          at: "T-2 Hours",
          actor: "attacker",
          label: "Voice Scraped",
          detail:
            "Attacker scraped a 3-second audio clip from your relative's public Instagram video.",
        },
        {
          at: "T-5 Mins",
          actor: "attacker",
          label: "Voice Cloned",
          detail: "AI software synthesized the voice model and prepared a script.",
        },
        {
          at: "T+0s",
          actor: "user",
          label: "Call Answered",
          detail: "Target answers spoofed call. Emotional hook bypasses logical reasoning.",
        },
        {
          at: "T+2 Mins",
          actor: "attacker",
          label: "Authority Transfer",
          detail:
            "Attacker switches to 'Police Officer' persona to isolate target and demand funds.",
        },
        {
          at: "T+5 Mins",
          actor: "user",
          label: "Funds Transferred",
          detail: "Target transfers ₹25,000 under extreme emotional distress.",
        },
      ]);
    }
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60)
      .toString()
      .padStart(2, "0");
    const s = (seconds % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  const getGuideText = () => {
    switch (stage) {
      case "ordinary-evening":
        return "Context established. Target is relaxed and guard is down.";
      case "incoming-call":
        return "A sudden intrusion. The unknown number creates curiosity and minor anxiety.";
      case "confused-voice":
        return "The voice is muffled. Your brain works overtime to pattern-match the audio to someone you know.";
      case "recognition":
        return "The trap springs. The synthetic voice is a perfect match. Logic is bypassed by emotional shock.";
      case "distress":
        return "Panic is contagious. The extreme urgency prevents you from hanging up to verify the story.";
      case "the-story":
        return "The narrative hook. It explains the unfamiliar number and introduces a severe threat.";
      case "proof":
        return "Visual corroboration. A generic stock photo of an accident is used to anchor the lie in reality.";
      case "pressure":
        return "The Hand-off. The attacker switches roles to an 'Authority Figure', exploiting obedience to law enforcement.";
      case "isolation":
        return "Control tactic. By threatening immediate consequences if you disconnect, they cut you off from reality-checking.";
      case "payment-request-small":
        return "The financial demand. Framed as a 'security deposit' rather than a fee, making it feel temporary.";
      case "escalation":
        return "Time constraint applied. Artificial panic forces you to make a mistake.";
      case "the-transfer":
        return "The payload. The attacker uses familiar UPI interfaces to steal funds while you are in fight-or-flight mode.";
      case "the-silence":
        return "The transaction completes. The call drops immediately. The illusion shatters.";
      case "the-truth":
        return "The cognitive dissonance hits. The adrenaline fades and the logical brain comes back online.";
      default:
        return "";
    }
  };

  const stageIndex = STAGE_ORDER.indexOf(stage);
  const showAttachment =
    stageIndex >= STAGE_ORDER.indexOf("proof") &&
    stage !== "the-transfer" &&
    stage !== "the-silence" &&
    stage !== "the-truth";
  const showUpi = stage === "the-transfer";
  const isAuthority = currentSpeaker === "Authority Voice";

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[20%_1fr] gap-6 min-h-[700px] w-full max-w-[1400px] mx-auto items-stretch select-none animate-fade-in py-12">
      {/* LEFT COLUMN: GUIDING ENVIRONMENT NARRATIVE */}
      <div className="bg-gradient-to-br from-zinc-900 to-black border-[3px] border-black shadow-[8px_8px_0px_#000] rounded-xl p-8 flex flex-col h-[750px] relative z-10 overflow-hidden">
        {/* Animated background glow */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50" />
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary/20 rounded-full blur-3xl animate-pulse" />

        <div className="flex items-center gap-3 mb-8 text-primary border-b border-white/10 pb-4 relative z-10">
          <div className="p-2 bg-primary/10 rounded-lg border border-primary/20">
            <Chiku3D size="xs" accent="#FF4D4D" />
          </div>
          <span className="font-mono text-xs uppercase tracking-widest font-bold drop-shadow-[0_0_10px_rgba(var(--primary),0.5)]">
            CHIKU // COMPANION
          </span>
        </div>

        <div className="flex-1 flex flex-col justify-center relative z-10">
          <div className="absolute left-0 top-1/2 -translate-y-1/2 h-3/4 w-1.5 bg-gradient-to-b from-primary via-primary to-transparent rounded-full shadow-[0_0_15px_rgba(var(--primary),0.8)]" />
          <p
            className="text-white leading-relaxed font-sans text-xl md:text-2xl pl-8 py-4 animate-fade-in drop-shadow-lg font-medium"
            key={stage}
          >
            {getGuideText()}
          </p>
        </div>

        <div className="pt-6 mt-auto relative z-10 bg-black/40 p-4 rounded-lg border border-white/5 backdrop-blur-sm">
          <div className="flex justify-between items-center text-[10px] font-mono text-zinc-400 uppercase tracking-widest mb-3">
            <span>Analysis Progress</span>
            <span className="text-primary font-bold text-xs">
              {Math.round((Math.min(stageIndex + 1, 14) / 14) * 100)}%
            </span>
          </div>
          <div className="h-2.5 bg-black rounded-full overflow-hidden border border-white/10 p-[1px] shadow-inner">
            <div
              className="h-full bg-gradient-to-r from-primary/60 to-primary rounded-full transition-all duration-700 relative overflow-hidden"
              style={{ width: `${(Math.min(stageIndex + 1, 14) / 14) * 100}%` }}
            >
              <div className="absolute top-0 bottom-0 left-0 w-10 bg-white/30 -skew-x-12 translate-x-[-100%] animate-[shimmer_2s_infinite]" />
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT COLUMN: SIMULATION */}
      <div className="relative h-[750px] w-full bg-[#050505] border-[4px] border-black shadow-[16px_16px_0px_#000] overflow-hidden flex items-center justify-center p-8">
        {/* Dark Ambient Background / Siren Effect */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#2a0808]/20 to-[#2a0808]/90" />
          <div
            className={cn(
              "absolute inset-0 transition-opacity duration-1000",
              stage === "ordinary-evening" || stage === "incoming-call" || stage === "the-truth"
                ? "opacity-0"
                : "opacity-100 bg-black/60",
              stageIndex >= STAGE_ORDER.indexOf("pressure") && stage !== "the-truth"
                ? "bg-red-950/40 animate-[siren_2s_ease-in-out_infinite]"
                : "",
            )}
          />
        </div>

        {/* SCENE 1: Physical Environment (Living Room) - Matches qr-overlay design */}
        {stage === "ordinary-evening" && (
          <div className="absolute inset-0 z-50 w-full h-full bg-[#0a0a0a] bg-[url('https://www.transparenttextures.com/patterns/black-linen.png')] flex flex-col p-0 animate-fade-in">
            {/* Environment Banner */}
            <div className="bg-zinc-900 border-b-[3px] border-black p-4 flex items-center justify-between shadow-[0_4px_20px_rgba(0,0,0,0.5)] z-10">
              <div className="flex items-center gap-3">
                <div className="size-8 bg-zinc-800 border-[2px] border-black rounded-full flex items-center justify-center">
                  <User className="size-4 text-zinc-400" />
                </div>
                <div>
                  <h2 className="font-display text-xl text-white uppercase tracking-wider">
                    Your Living Room
                  </h2>
                  <p className="font-mono text-[10px] text-zinc-400">LOCATION: HOME • 8:42 PM</p>
                </div>
              </div>
              <div className="bg-primary/20 border border-primary text-primary px-3 py-1 font-mono text-[10px] font-bold">
                RELAXED
              </div>
            </div>

            {/* Narrative & Action */}
            <div className="flex-1 flex flex-col justify-center items-center p-8 md:p-12 space-y-12">
              <div className="bg-surface border-[3px] border-black p-6 md:p-8 shadow-[12px_12px_0px_#000] relative max-w-2xl w-full">
                <div className="absolute -top-3 -left-3 bg-primary text-primary-foreground border-[3px] border-black size-8 flex items-center justify-center font-bold rotate-[-10deg]">
                  1
                </div>
                <p className="font-hand text-xl text-foreground md:text-2xl leading-relaxed">
                  It's an ordinary evening. You're relaxing on the couch after a long day. The TV is
                  playing softly in the background. Suddenly, your phone starts vibrating on the
                  coffee table.
                </p>
              </div>

              <div className="pt-6 flex justify-center">
                <button
                  onClick={advanceStage}
                  className="group relative inline-flex items-center gap-3 border-[3px] border-black bg-primary px-8 py-4 font-mono text-sm uppercase tracking-widest text-primary-foreground shadow-[6px_6px_0px_#000] hover:translate-y-1 hover:translate-x-1 hover:shadow-none transition-all"
                >
                  <Smartphone className="size-5 group-hover:scale-110 transition-transform animate-pulse" />
                  <span>Check Phone</span>
                  <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* The Mobile Screen - Enhanced with Physical Details */}
        <div
          id="phone-container"
          className={cn(
            "relative z-10 w-full max-w-[360px] h-[700px] bg-black border-[4px] border-zinc-800 rounded-[44px] shadow-[0_0_80px_rgba(0,0,0,0.9)] overflow-hidden flex flex-col transition-all duration-700 ease-in-out",
            stage === "ordinary-evening"
              ? "translate-y-full opacity-0 scale-95"
              : "translate-y-0 opacity-100 scale-100",
            stage === "incoming-call" ? "animate-[vibrate_0.1s_infinite]" : "",
          )}
        >
          {/* Visual Glitch Overlay (doesn't block clicks) */}
          <div
            className={cn(
              "absolute inset-0 z-50 pointer-events-none mix-blend-overlay bg-white/10 opacity-0",
              isGlitching ? "animate-glitch opacity-100" : "",
            )}
          />

          {/* Hardware Details: Power & Volume Buttons */}
          <div className="absolute top-24 -right-1.5 w-1.5 h-16 bg-zinc-700 rounded-l-md opacity-50" />
          <div className="absolute top-20 -left-1.5 w-1.5 h-12 bg-zinc-700 rounded-r-md opacity-50" />
          <div className="absolute top-36 -left-1.5 w-1.5 h-12 bg-zinc-700 rounded-r-md opacity-50" />

          {/* Screen Glare Overlay */}
          <div className="absolute inset-0 pointer-events-none bg-gradient-to-tr from-white/0 via-white/5 to-white/0 opacity-50 z-50 mix-blend-overlay" />

          {/* Dynamic Island / Notch */}
          <div className="absolute top-3 left-1/2 -translate-x-1/2 w-28 h-7 bg-black rounded-full z-50 flex items-center justify-between px-3 border border-white/5">
            <div className="w-2.5 h-2.5 rounded-full bg-zinc-900 border border-white/10" />
            <div className="w-2.5 h-2.5 rounded-full bg-blue-500/20 shadow-[0_0_4px_rgba(59,130,246,0.5)]" />
          </div>

          {/* Status Bar (Hides in silence) */}
          <div
            className={cn(
              "h-12 w-full flex justify-between items-start pt-3 px-6 text-[11px] font-medium text-white/90 bg-transparent absolute top-0 z-40 transition-opacity",
              stage === "the-silence" ? "opacity-0" : "opacity-100",
            )}
          >
            <span className="font-semibold">8:42</span>
            <div className="flex gap-1.5 items-center">
              <div className="flex gap-0.5 mt-0.5">
                <div className="w-[3px] h-1.5 bg-white rounded-[1px]" />
                <div className="w-[3px] h-2 bg-white rounded-[1px]" />
                <div className="w-[3px] h-2.5 bg-white rounded-[1px]" />
                <div className="w-[3px] h-3 bg-white/40 rounded-[1px]" />
              </div>
              <div className="w-5 h-2.5 border border-white/50 rounded-[3px] relative flex items-center justify-end p-[1px]">
                <div className="w-[70%] h-full bg-white rounded-[1px]" />
                <div className="absolute -left-[2px] top-1/2 -translate-y-1/2 w-[2px] h-1 bg-white/50 rounded-l-[1px]" />
              </div>
            </div>
          </div>

          {/* Scene 1 (The fake phone UI) has been moved outside to act as physical intro */}

          {/* SCENES 2-12: The Call Screen (Stay translated to 0 for silence/truth to prevent mixing) */}
          <div
            className={cn(
              "absolute inset-0 bg-black flex flex-col items-center pt-24 px-6 transition-transform duration-700 delay-100 ease-[cubic-bezier(0.32,0.72,0,1)]",
              stage !== "ordinary-evening" ? "translate-y-0" : "translate-y-full",
            )}
          >
            <div className="text-white/60 text-sm mb-4 uppercase tracking-widest font-mono text-[10px]">
              {stage === "incoming-call" ? "Incoming audio call" : formatTime(callDuration)}
            </div>
            <div
              className={cn(
                "text-3xl font-light tracking-wider mb-2 transition-colors duration-300",
                isAuthority ? "text-danger" : "text-white",
              )}
            >
              {isAuthority ? "Police Department" : "+91 98999 00000"}
            </div>
            <div
              className={cn(
                "text-sm mb-8 transition-colors duration-300",
                isAuthority ? "text-danger/80" : "text-white/50",
              )}
            >
              {isAuthority ? "New Delhi, India" : "New Delhi, India"}
            </div>

            {/* Avatar / Waveform Area */}
            <div
              className={cn(
                "w-36 h-36 rounded-full flex items-center justify-center relative mb-8 transition-colors duration-500",
                isAuthority
                  ? "bg-danger/20 shadow-[0_0_60px_rgba(239,68,68,0.3)]"
                  : "bg-white/5 shadow-[0_0_40px_rgba(255,255,255,0.05)]",
              )}
            >
              {/* Ringing Ripple Effect */}
              {stage === "incoming-call" && (
                <>
                  <div className="absolute inset-0 rounded-full border border-white/20 animate-[ping_2s_cubic-bezier(0,0,0.2,1)_infinite]" />
                  <div className="absolute inset-0 rounded-full border border-white/10 animate-[ping_2s_cubic-bezier(0,0,0.2,1)_infinite_0.5s]" />
                </>
              )}

              {isAuthority ? (
                <ShieldAlert className="size-14 text-danger/80" />
              ) : (
                <User className="size-14 text-white/20" />
              )}

              {stage !== "incoming-call" && !showUpi && (
                <VoiceWaveform isActive={!isTyping} isAuthority={isAuthority} />
              )}
            </div>

            {/* Fake Attachment Overlay */}
            <div
              className={cn(
                "w-full bg-white/5 border border-white/10 rounded-xl p-3 mb-6 flex items-center gap-4 transition-all duration-500 backdrop-blur-md overflow-hidden relative",
                showAttachment
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-4 pointer-events-none absolute",
              )}
            >
              <div className="w-12 h-12 bg-zinc-800 rounded flex items-center justify-center shrink-0 border border-white/10 overflow-hidden relative">
                <div className="absolute inset-0 bg-red-500/20 mix-blend-color" />
                <ImageIcon className="size-6 text-white/40" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium">IMG_8942.jpg</p>
                <p className="text-xs text-white/50">Received just now</p>
              </div>
            </div>

            {/* Subtitles / Dialogue */}
            <div className="w-full flex-1 flex flex-col justify-center px-2 relative z-10">
              <p
                className={cn(
                  "text-center text-lg font-medium leading-snug transition-colors",
                  isAuthority ? "text-danger/90 font-mono" : "text-white/90 italic",
                )}
              >
                {dialogue && `"${dialogue}"`}
                {isTyping && (
                  <span className="inline-block w-1.5 h-4 ml-1 bg-white/50 animate-pulse" />
                )}
              </p>

              {/* Response Button - only shows when typing is done and stage has a response */}
              {!isTyping && DIALOGUE_MAP[stage]?.responseBtn && !showUpi && (
                <div className="flex justify-center mt-6 animate-fade-in">
                  <button
                    onClick={advanceStage}
                    className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 rounded-full text-sm font-medium transition-all shadow-[0_4px_20px_rgba(37,99,235,0.4)] hover:scale-105 active:scale-95"
                  >
                    {DIALOGUE_MAP[stage]?.responseBtn}
                    <Send className="size-4 opacity-90" />
                  </button>
                </div>
              )}
            </div>

            {/* Call Controls (Hidden during transfer or active dialogue) */}
            <div
              className={cn(
                "w-full flex justify-between px-8 pb-12 transition-opacity duration-300",
                showUpi || stageIndex > STAGE_ORDER.indexOf("incoming-call")
                  ? "opacity-0 pointer-events-none absolute"
                  : "opacity-100",
              )}
            >
              <div className="flex flex-col items-center gap-2">
                <button
                  id="decline-btn"
                  onClick={handleDecline}
                  className="size-16 rounded-full bg-[#ff3b30] flex items-center justify-center hover:opacity-90 transition-all shadow-[0_0_30px_rgba(255,59,48,0.4)]"
                >
                  <PhoneOff className="size-7 text-white" />
                </button>
                <span className="text-xs text-white/50">Decline</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <button
                  onClick={advanceStage}
                  className={cn(
                    "size-16 rounded-full bg-[#34c759] flex items-center justify-center transition-all shadow-[0_0_30px_rgba(52,199,89,0.4)]",
                    stage === "incoming-call"
                      ? "hover:opacity-90 animate-pulse"
                      : "opacity-0 scale-50",
                  )}
                >
                  <Phone className="size-7 text-white fill-current" />
                </button>
                <span className="text-xs text-white/50">Accept</span>
              </div>
            </div>

            {/* SCENE 12: UPI Transfer Overlay */}
            <div
              className={cn(
                "absolute bottom-0 left-0 right-0 h-[75%] bg-zinc-900 rounded-t-[40px] border-t border-white/10 p-6 flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] z-20",
                showUpi ? "translate-y-0" : "translate-y-full",
              )}
            >
              <div className="w-12 h-1.5 bg-white/20 rounded-full mx-auto mb-8" />
              <div className="flex items-center justify-between mb-10">
                <div className="flex items-center gap-3">
                  <div className="size-12 rounded-full bg-danger/20 flex items-center justify-center border border-danger/30 shadow-[0_0_20px_rgba(239,68,68,0.2)]">
                    <ShieldAlert className="size-6 text-danger" />
                  </div>
                  <div>
                    <p className="font-semibold text-base">POLICE DEPT_04</p>
                    <p className="text-[10px] text-green-400 font-mono uppercase tracking-widest mt-0.5 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
                      Verified Merchant
                    </p>
                  </div>
                </div>
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/UPI-Logo-vector.svg/1200px-UPI-Logo-vector.svg.png"
                  alt="UPI"
                  className="h-4 opacity-50 grayscale"
                />
              </div>

              <div className="text-center mb-10">
                <p className="text-white/50 text-xs mb-2 uppercase tracking-widest font-mono">
                  Paying
                </p>
                <p className="text-5xl font-light tracking-tight">₹25,000</p>
              </div>

              <button
                onClick={() => setStage("the-silence")}
                className="mt-auto w-full bg-blue-600 text-white font-medium py-4 rounded-xl shadow-[0_0_30px_rgba(37,99,235,0.4)] hover:bg-blue-500 transition-colors animate-pulse text-lg"
              >
                Proceed to Pay
              </button>
              <p className="text-center text-[10px] text-white/30 mt-6 font-mono uppercase">
                Your payment is encrypted and secure
              </p>
              <div className="h-4" />
            </div>
          </div>

          {/* SCENE 13: THE SILENCE */}
          <div
            className={cn(
              "absolute inset-0 bg-black flex flex-col items-center justify-center p-6 transition-opacity duration-1000",
              stage === "the-silence" ? "opacity-100 z-50" : "opacity-0 pointer-events-none",
            )}
          >
            <div className="w-20 h-20 rounded-full bg-green-500/10 flex items-center justify-center mb-8 border border-green-500/20">
              <div className="text-green-500 font-bold text-3xl animate-pulse">✓</div>
            </div>
            <p className="text-white text-xl font-medium mb-3">Payment Successful</p>
            <p className="text-white/50 text-sm font-mono uppercase tracking-widest">
              Call ended automatically
            </p>
          </div>

          {/* SCENE 14: THE TRUTH */}
          <div
            className={cn(
              "absolute inset-0 bg-zinc-950 flex flex-col items-center justify-center p-8 transition-opacity duration-1000",
              stage === "the-truth" ? "opacity-100 z-50" : "opacity-0 pointer-events-none",
            )}
          >
            <p className="text-zinc-500 font-mono text-xs uppercase tracking-widest mb-10 animate-fade-in">
              15 Minutes Later...
            </p>

            <p
              className="text-center text-xl leading-relaxed text-zinc-300 font-serif mb-12 animate-fade-in"
              style={{ animationDelay: "1s" }}
            >
              You call your relative's actual phone number.
              <br />
              <br />
              They pick up immediately. They are safe at home.
              <br />
              <br />
              There was no accident. The voice was a clone.
              <br />
              <span className="text-red-400 block mt-6 font-bold text-2xl drop-shadow-[0_0_10px_rgba(248,113,113,0.3)]">
                The money is gone.
              </span>
            </p>

            <button
              onClick={handleFinish}
              className="mt-8 border-[3px] border-black bg-white text-black px-8 py-4 font-mono text-sm uppercase tracking-widest font-bold shadow-[4px_4px_0px_#000] hover:translate-y-1 hover:translate-x-1 hover:shadow-none transition-all animate-fade-in"
              style={{ animationDelay: "2.5s", animationFillMode: "both" }}
            >
              Analyze the Attack
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function VoiceWaveform({ isActive, isAuthority }: { isActive: boolean; isAuthority?: boolean }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center gap-1.5 mix-blend-screen">
      {[1, 2, 3, 4, 5, 6, 7].map((i) => (
        <div
          key={i}
          className={cn(
            "w-1.5 rounded-full transition-all",
            isActive ? "animate-waveform-panic" : "h-2",
            isAuthority ? "bg-danger" : "bg-[#ff3b30]",
          )}
          style={{
            animationDelay: `${i * 0.05}s`,
            animationDuration: isAuthority ? `${0.2 + (i % 3) * 0.1}s` : `${0.3 + (i % 3) * 0.15}s`,
          }}
        />
      ))}
    </div>
  );
}
