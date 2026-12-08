import { useState, useEffect, useRef } from "react";
import {
  PhoneOff,
  ShieldAlert,
  Video,
  Mic,
  Volume2,
  VideoOff,
  RefreshCw,
  Radio,
  PhoneCall,
  Check,
  X,
  ShieldCheck,
  AlertTriangle,
  Play,
  Pause,
  User,
  ChevronRight,
  ArrowRight,
  Camera,
} from "lucide-react";
import { Chiku3D } from "@/components/ui/Chiku3D";
import { cn } from "@/lib/utils";
import { arrestOutcome, type ArrestTransfer } from "@/lib/digital-arrest-model";
import type { OutcomeType, ReplayEvent } from "@/lib/simulation-content";

type Props = {
  slug: string;
  onInteract: () => void;
  revealMode?: boolean;
  onFlagDiscovered?: (flagId: string) => void;
  onComplete?: (outcome: OutcomeType, timeline: ReplayEvent[]) => void;
  flagsDiscovered?: string[];
};

export function DeepfakeSimulator({
  slug,
  onInteract,
  revealMode,
  onFlagDiscovered,
  onComplete,
  flagsDiscovered = [],
}: Props) {
  if (slug === "urgent-voice") {
    return <UrgentVoiceSimulator onInteract={onInteract} />;
  }
  if (slug === "ai-video-call") {
    return <AiVideoSimulator onInteract={onInteract} />;
  }
  if (slug === "digital-arrest") {
    return (
      <DigitalArrestSimulator
        onInteract={onInteract}
        onComplete={onComplete}
        onFlagDiscovered={onFlagDiscovered}
        flagsDiscovered={flagsDiscovered}
      />
    );
  }

  return <UrgentVoiceSimulator onInteract={onInteract} />;
}

/* ==================== AI Voice Clone (Urgent Voice with Branching) ==================== */
function UrgentVoiceSimulator({ onInteract }: { onInteract: () => void }) {
  // Omitted for brevity in this task.
  return <div />;
}

/* ==================== AI Video Call (Boss Impersonator) ==================== */
function AiVideoSimulator({ onInteract }: { onInteract: () => void }) {
  // Omitted for brevity in this task.
  return <div />;
}

/* ==================== India Digital Arrest Simulator ==================== */

type DigitalArrestStage =
  | "incoming"
  | "audio-call"
  | "video-call"
  | "threat"
  | "isolation"
  | "portal"
  | "relief"
  | "aftermath"
  | "summary"
  | "verification";

type ArrestProps = {
  onInteract: () => void;
  onComplete?: (outcome: OutcomeType, timeline: ReplayEvent[]) => void;
  onFlagDiscovered?: (flagId: string) => void;
  flagsDiscovered?: string[];
};

function DigitalArrestSimulator({
  onInteract,
  onComplete,
  onFlagDiscovered,
  flagsDiscovered = [],
}: ArrestProps) {
  const [stage, setStage] = useState<DigitalArrestStage>("incoming");
  const transfer = useRef<ArrestTransfer>("none");
  const completed = useRef(false);
  const [verificationOpen, setVerificationOpen] = useState(false);
  const [verified, setVerified] = useState(false);
  const [observation, setObservation] = useState("");
  const [savedEvidence, setSavedEvidence] = useState(false);
  const [callEnded, setCallEnded] = useState(false);
  const [timeline, setTimeline] = useState<ReplayEvent[]>([
    {
      at: "Step 1",
      actor: "system",
      label: "Fictional call begins",
      detail: "The source of the caller’s information is unknown.",
    },
  ]);

  // Audio Stage State
  const [audioPhase, setAudioPhase] = useState(0);
  const [showDocPrompt, setShowDocPrompt] = useState(false);

  // Video Stage State
  const [videoSeconds, setVideoSeconds] = useState(299);

  // Portal Stage State
  const [transferring, setTransferring] = useState(false);
  const [transferComplete, setTransferComplete] = useState(false);

  // Aftermath Stage State
  const [aftermathPhase, setAftermathPhase] = useState(0);

  // Subtitles
  const audioScript = [
    "Hello? Is this the registered owner of Aadhaar ending in 8411?",
    "This is Sub-Inspector Sharma from the Cyber Crime Division.",
    "We have intercepted a package in your name containing illegal contraband, linked to a money laundering case.",
    "This is an official investigation. It is extremely urgent. Are you alone right now?",
  ];

  // Logic Helpers
  const addEvent = (
    label: string,
    detail: string,
    actor: "user" | "attacker" = "user",
    _riskDelta = 0,
  ) => {
    setTimeline((prev) => [...prev, { at: `Step ${prev.length + 1}`, actor, label, detail }]);

  };

  const finishSimulation = () => {
    if (completed.current) return;
    completed.current = true;
    const paid = transfer.current === "committed";
    onInteract();
    onComplete?.(arrestOutcome(transfer.current), [...timeline, {
      at: `Step ${timeline.length + 1}`, actor: "system",
      label: paid ? "Simulated loss recorded" : "Call ended without payment",
      detail: paid ? "The fictional transfer was committed. Ending the call cannot reverse it." : "No funds were transferred in this reconstruction.",
    }]);
  };
  const disconnect = () => {
    if (callEnded || completed.current) return;
    setCallEnded(true);
    addEvent("Call disconnected", "Visitor ended the unverified call and moved to an independent channel.");
    setStage("verification");
  };
  const inspect = (id: string, label: string) => {
    setObservation(label);
    if (flagsDiscovered.includes(id)) return;
    onFlagDiscovered?.(id);
    addEvent("Evidence inspected", label);
  };

  const proceedToAudio = () => {
    onInteract();
    addEvent(
      "Answered unknown call",
      "User picked up the call from 'Cyber Crime Department'",
      "user",
      2,
    );
    setStage("audio-call");
  };

  const proceedToVideo = () => {
    onInteract();
    addEvent(
      "Accepted Video Link",
      "User agreed to view the FIR document over screen share",
      "user",
      4,
    );
    setStage("video-call");
  };

  const proceedToThreat = () => {
    onInteract();
    addEvent(
      "Agreed to listen",
      "User stayed on the line after seeing the fake document",
      "user",
      3,
    );
    setStage("threat");
  };

  const proceedToIsolation = () => {
    onInteract();
    addEvent(
      "Complied with isolation",
      "Visitor continued into the fictional isolation scene; the browser was not locked.",
      "user",
      5,
    );
    setStage("isolation");
  };

  const proceedToPortal = () => {
    onInteract();
    addEvent("Opened fake portal", "Visitor opened a local fictional verification screen.", "user", 5);
    setStage("portal");
  };

  const triggerTransfer = () => {
    if (transfer.current === "committed" || completed.current) return;
    transfer.current = "committed";
    onInteract();
    setTransferring(true);
    addEvent("Demo transfer authorized", "Fictional funds were committed; no banking service was contacted.");
  };
  useEffect(() => {
    if (stage !== "portal" || !transferring) return;
    const timer = setTimeout(() => {
      setTransferring(false);
      setTransferComplete(true);
      setStage("relief");
    }, 1800);
    return () => clearTimeout(timer);
  }, [stage, transferring]);

  // Video Timer
  useEffect(() => {
    if (
      stage === "video-call" ||
      stage === "threat" ||
      stage === "isolation" ||
      stage === "portal"
    ) {
      const timer = setInterval(() => {
        setVideoSeconds((s) => (s > 0 ? s - 1 : 0));
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [stage]);

  // Relief -> Aftermath
  useEffect(() => {
    if (stage === "relief") {
      const t1 = setTimeout(() => {
        setCallEnded(true);
        setStage("aftermath");
      }, 2500);
      return () => clearTimeout(t1);
    }
  }, [stage]);

  // Aftermath Sequence
  useEffect(() => {
    if (stage === "aftermath") {
      const t1 = setTimeout(() => setAftermathPhase(1), 1000);
      const t2 = setTimeout(() => setAftermathPhase(2), 2200);
      const t3 = setTimeout(() => setAftermathPhase(3), 3400);
      const t4 = setTimeout(() => setStage("summary"), 5500);
      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
        clearTimeout(t3);
        clearTimeout(t4);
      };
    }
  }, [stage]);

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  const getGuideText = () => {
    if (stage === "incoming") return "Inbound voice communication. Caller ID spoofed: 'Cyber Crime Dept'.";
    if (stage === "audio-call") {
      if (audioPhase >= 3)
        return "Isolation tactic initiated. Threat actor verifying target is alone.";
      return "Audio session established. Threat actor using authoritative tone.";
    }
    if (stage === "video-call")
      return "Screen share initiated. Fabricated FIR document presented as proof.";
    if (stage === "threat")
      return "Coercion phase. Threat actor issuing legal ultimatums and non-disclosure demands.";
    if (stage === "isolation")
      return "Full isolation achieved. Target trapped in continuous communication loop.";
    if (stage === "portal")
      return "Fake verification portal presented. Extraction phase initiated.";
    if (stage === "aftermath") return "Capital extracted. Threat actor disconnected.";
    if (stage === "verification") return "The caller no longer controls the conversation. Use a channel you choose yourself.";
    if (stage === "relief" || stage === "summary") return "Reconstruct the outcome using your own actions.";
    return "";
  };

  return (
    <div className="arrest-room grid grid-cols-1 lg:grid-cols-[minmax(240px,27%)_minmax(0,1fr)] gap-6 min-h-[650px] w-full items-stretch animate-fade-in">
      {/* LEFT COLUMN: GUIDE */}
      {/* LEFT COLUMN: GUIDE */}
      <div className="arrest-dossier border border-zinc-700 p-5 flex flex-col min-h-[360px] lg:min-h-[650px] relative z-10 overflow-hidden">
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

        <div className="room-kicker">CASE 02 / COERCION</div>
        <h2 className="room-headline">Digital<br/>Arrest.</h2>
        <div className="arrest-meter" aria-label="Call state"><span className={callEnded ? "off" : ""}/>{callEnded ? "LINE CLOSED" : stage === "incoming" ? "INCOMING" : "TRAINING CALL"}</div>
        <div className="flex-1 flex flex-col justify-center relative z-10">
          <div className="absolute left-0 top-1/2 -translate-y-1/2 h-3/4 w-1.5 bg-gradient-to-b from-primary via-primary to-transparent rounded-full shadow-[0_0_15px_rgba(var(--primary),0.8)]" />
          <p
            className="text-white leading-relaxed font-sans text-xl md:text-2xl pl-8 py-4 animate-fade-in drop-shadow-lg font-medium"
            key={stage}
          >
            {getGuideText()}
          </p>
        </div>
        <div className="arrest-actions relative z-10">
          {stage === "incoming" && <button onClick={() => inspect("caller", "Caller identity is unverified; a display name is not proof.")}>Inspect caller identity</button>}
          {stage === "video-call" && <button onClick={() => inspect("fake_formatting", "An image of a document does not establish official authority.")}>Examine document provenance</button>}
          {(stage === "threat" || stage === "isolation") && <button onClick={() => inspect("isolation", "Caller discourages independent contact.")}>Note isolation demand</button>}
          {stage === "portal" && <button onClick={() => inspect("payment", "An alleged security transfer is a payment demand, not proof of authority.")}>Inspect payment demand</button>}
          {!callEnded && !["relief","aftermath","summary"].includes(stage) && <button className="disconnect" onClick={disconnect}><PhoneOff className="size-4"/> {stage === "incoming" ? "Decline & verify" : "End call & verify"}</button>}
          {observation && <p className="flagship-observation" role="status">{observation}</p>}
          <p aria-live="polite">{flagsDiscovered.length} / 4 observations · Fictional call; no microphone or camera access.</p>
        </div>
      </div>

      {/* RIGHT COLUMN: SIMULATOR CANVAS */}
      <div className="flex flex-col h-[650px] relative border-[3px] border-black rounded-none overflow-hidden bg-[#0c0c0e] shadow-[6px_6px_0px_#000] items-center justify-center">
        {/* Ambient desk surface — dark wood grain feel */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a12] via-[#08080e] to-[#04040a]" />

        {/* Subtle ambient from phone screen glow */}
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-1000"
          style={{ opacity: 1 }}
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[600px] bg-blue-400/[0.025] rounded-full blur-[120px] animate-desk-ambient" />
          <div className="absolute top-[35%] left-1/2 -translate-x-1/2 w-[350px] h-[400px] bg-indigo-300/[0.02] rounded-full blur-[80px]" />
        </div>

        {/* Mobile Phone Shell */}
        <div
          className={cn(
            "bg-black overflow-hidden flex flex-col relative transition-all duration-700 ease-in-out",
            stage === "isolation" || stage === "portal" || stage === "aftermath" || stage === "verification"
              ? "w-full h-[650px] border-0 rounded-xl" // Full screen
              : "w-[280px] max-w-full h-[560px] border-[8px] border-zinc-800/90 rounded-[2.8rem] shadow-[0_0_0_1px_rgba(255,255,255,0.05),0_0_80px_rgba(100,130,255,0.04),0_25px_60px_rgba(0,0,0,0.95)]",
            stage === "incoming" && "animate-phone-vibrate",
          )}
        >
          {/* Phone screen glow reflection on desk below */}
          <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-[200px] h-[40px] bg-blue-300/[0.03] rounded-full blur-[20px] pointer-events-none" />

          {/* Status Bar */}
          {stage !== "isolation" && stage !== "portal" && stage !== "aftermath" && stage !== "verification" && (
            <div className="relative z-20 h-8 flex justify-between items-center px-6 text-[10px] font-semibold text-white/70 shrink-0 mt-0.5 select-none bg-black">
              <span className="tabular-nums font-sans">14:05</span>
              <div className="flex gap-1.5 items-center">
                <Radio className="size-3 text-white/50" />
                <div className="w-5 h-2.5 border border-white/30 rounded-[2px] flex items-center p-[1.5px]">
                  <div className="h-full w-[80%] bg-white/70 rounded-[1px]" />
                </div>
              </div>
            </div>
          )}

          <div className="flex-1 min-h-0 relative overflow-hidden bg-[#0c0c0c] flex flex-col">
            {/* SCENE 1: INCOMING CALL */}
            {stage === "incoming" && (
              <div className="flex-1 min-h-0 flex flex-col justify-between items-center py-12 animate-fade-in text-center relative z-10">
                <div className="space-y-4">
                  <h3 className="text-[26px] font-light text-white tracking-wide">
                    Cyber Crime Dept
                  </h3>
                  <p className="text-[13px] text-zinc-400">Incoming Voice Call</p>
                  <p className="text-[10px] text-zinc-600 font-mono">+91 ••••• •••••</p>
                </div>

                <div className="size-28 rounded-full bg-red-900/10 border border-red-500/20 flex items-center justify-center relative animate-pulse mt-8">
                  <PhoneCall className="size-10 text-red-500" />
                  <span className="absolute inset-0 rounded-full border border-red-500/40 animate-ping opacity-30" />
                </div>

                <div className="flex justify-center w-full mt-auto mb-8">
                  <button
                    onClick={proceedToAudio}
                    className="flex flex-col items-center gap-2 group w-full px-10"
                  >
                    <div className="w-full max-w-[200px] py-3.5 rounded-full bg-green-500 flex items-center justify-center text-white shadow-[0_0_20px_rgba(34,197,94,0.3)] transition-transform hover:scale-105 animate-pulse font-bold text-sm mx-auto gap-3">
                      <PhoneCall className="size-5" />
                      Answer Call
                    </div>
                  </button>
                </div>
              </div>
            )}

            {/* SCENE 2: AUDIO CALL */}
            {stage === "audio-call" && (
              <div className="flex-1 min-h-0 flex flex-col pt-12 pb-8 px-6 animate-fade-in relative z-10">
                <div className="text-center space-y-2 shrink-0">
                  <h3 className="text-[22px] font-normal text-white tracking-wide">
                    Cyber Crime Dept
                  </h3>
                  <p className="text-[13px] text-green-400 font-mono">00:0{audioPhase + 1}</p>
                </div>

                {/* Subtitles Area */}
                <div className="mt-auto mb-10">
                  <div className="bg-zinc-900/90 border-[3px] border-black p-4 rounded-none text-xs leading-relaxed text-zinc-300 min-h-[120px] text-left relative shadow-[4px_4px_0px_#000]">
                    <span className="text-[9px] uppercase tracking-wider text-red-500 font-bold block mb-2 font-mono flex items-center gap-2">
                      <Volume2 className="size-3" /> CALL TRANSCRIPT:
                    </span>
                    <p
                      className="italic font-hand text-sm text-zinc-100 transition-opacity duration-300"
                      key={audioPhase}
                    >
                      "{audioScript[audioPhase]}"
                    </p>
                  </div>
                </div>

                {/* Choices */}
                {showDocPrompt ? (
                  <div className="space-y-3 animate-fade-in">
                    <div className="bg-blue-900/20 border-2 border-blue-500/30 p-3 rounded-none mb-2">
                      <p className="text-[10px] text-blue-300 uppercase tracking-widest font-mono">
                        Screen Share Request
                      </p>
                    </div>
                    <button
                      onClick={proceedToVideo}
                      className="w-full py-3 bg-zinc-800 hover:bg-zinc-700 text-white font-semibold rounded-xl text-xs transition-colors shadow-lg"
                    >
                      "Show me the FIR." (Accept Screen Share)
                    </button>
                  </div>
                ) : (
                  <div className="mt-auto space-y-4">
                    <button
                      onClick={() => {
                        if (audioPhase < audioScript.length - 1) {
                          setAudioPhase((p) => p + 1);
                        } else {
                          setShowDocPrompt(true);
                        }
                      }}
                      className="w-full py-3.5 bg-zinc-800 text-white font-bold rounded-xl text-xs flex justify-center items-center gap-2 hover:bg-zinc-700 transition-colors shadow-lg animate-pulse"
                    >
                      Continue Listening <ArrowRight className="size-4" />
                    </button>
                    <div className="grid grid-cols-3 gap-4 opacity-30 pointer-events-none">
                      <div className="flex flex-col items-center gap-2">
                        <div className="size-14 rounded-full bg-zinc-800 flex items-center justify-center">
                          <Mic className="size-5" />
                        </div>
                      </div>
                      <div className="flex flex-col items-center gap-2">
                        <div className="size-14 rounded-full bg-zinc-800 flex items-center justify-center">
                          <Volume2 className="size-5" />
                        </div>
                      </div>
                      <div className="flex flex-col items-center gap-2">
                        <div className="size-14 rounded-full bg-zinc-800 flex items-center justify-center">
                          <PhoneOff className="size-5" />
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* SCENE 3: VIDEO CALL (SCREEN SHARE) */}
            {stage === "video-call" && (
              <div className="flex-1 min-h-0 flex flex-col animate-fade-in relative z-10 bg-[#e4e4e7]">
                {/* Fake Screen Share Header */}
                <div className="bg-[#1f1f1f] px-3 py-2 flex items-center justify-between shadow-md z-20 shrink-0">
                  <div className="flex items-center gap-2 text-white">
                    <div className="size-5 bg-red-600 rounded flex items-center justify-center">
                      <Video className="size-3" />
                    </div>
                    <span className="text-[10px] font-semibold">CBI_HQ is sharing screen</span>
                  </div>
                  <span className="text-[9px] text-zinc-400 font-mono">
                    {formatTime(videoSeconds)}
                  </span>
                </div>

                {/* The "Document" View (White bg) */}
                <div
                  className="flex-1 min-h-0 overflow-y-auto p-4 relative"
                  onClick={() => {
                    inspect("fake_formatting", "Examined the unverified document shown by the caller.");
                  }}
                >
                  {/* Fake FIR Document */}
                  <div className="bg-white border border-zinc-300 shadow-sm min-h-[400px] p-4 font-serif text-black relative cursor-pointer hover:border-red-300 transition-colors">
                    <div className="absolute inset-0 border-2 border-red-500/0 hover:border-red-500/30 animate-pulse pointer-events-none rounded transition-colors" />
                    {/* Watermark */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.03]">
                      <div className="text-6xl font-bold rotate-[-45deg] tracking-widest text-center">
                        FICTIONAL
                        <br />
                        EXHIBIT
                      </div>
                    </div>

                    <div className="border-b-2 border-black pb-2 mb-3 text-center">
                      <h2 className="text-sm font-bold uppercase underline">
                        First Information Report
                      </h2>
                      <p className="text-[8px] uppercase tracking-wider mt-1">
                        Cyber Crime Investigation Cell
                      </p>
                    </div>

                    <div className="space-y-3 text-[9px] leading-relaxed">
                      <div className="flex justify-between font-bold border-b border-dashed border-zinc-400 pb-1">
                        <span>Case No: CYB/2026/8941</span>
                        <span className="text-red-600">STATUS: ACTIVE ARREST WARRANT</span>
                      </div>

                      <p>
                        <strong>Subject:</strong> Suspected Money Laundering and Terror Financing
                        via Aadhaar-linked accounts.
                      </p>

                      <p>
                        This document serves as an official notice that Aadhaar ending in{" "}
                        <span className="bg-yellow-200">XXXX-XXXX-8411</span> has been used to open
                        14 illegal bank accounts in Mumbai and Dubai.
                      </p>

                      <div className="border border-red-500 bg-red-50 p-2 text-[8px]">
                        <strong>ORDER OF DIGITAL ARREST:</strong>
                        <br />
                        The suspect is strictly prohibited from disconnecting this call, contacting
                        family members, or engaging local police until verification is complete.
                        Violation will result in physical detention.
                      </div>

                      <div className="pt-4 border-t border-black text-center text-[7px] italic">
                        Electronically Generated • Do Not Distribute
                      </div>
                    </div>
                  </div>

                  {/* Attacker Subtitles over the document */}
                  <div className="absolute bottom-6 left-4 right-4 bg-black/80 p-3 rounded-lg border border-zinc-700 text-white text-xs shadow-2xl backdrop-blur-sm z-30">
                    <span className="text-[9px] text-red-400 font-mono block mb-1">
                      CALL TRANSCRIPT:
                    </span>
                    "You see this document? It has the supreme court seal. Do exactly as I say, or
                    the local police will be at your door in 10 minutes. Do not tell your family."
                  </div>
                </div>

                {/* Bottom Action Bar */}
                <div className="bg-zinc-100 border-t border-zinc-300 p-3 space-y-2 z-20 shrink-0">
                  <div className="flex justify-between items-center px-1 mb-2">
                    <span className="text-[9px] text-zinc-500 font-bold uppercase">
                      Required Action
                    </span>
                    <span className="text-[9px] text-red-500 font-mono font-bold animate-pulse">
                      REC
                    </span>
                  </div>
                  <button
                    onClick={proceedToThreat}
                    className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg shadow-md text-xs transition-colors flex justify-center items-center gap-2"
                  >
                    "I understand. What do I need to do?"
                  </button>
                </div>
              </div>
            )}

            {/* SCENE 4: THREAT STAGE (Caller issues threats with timer) */}
            {stage === "threat" && (
              <div className="flex-1 flex flex-col animate-fade-in relative z-10 bg-black text-white px-6 py-10 justify-between text-center">
                <div className="absolute top-4 right-4 text-red-500 font-mono text-[10px] animate-pulse">
                  T-{formatTime(videoSeconds)}
                </div>
                <div className="space-y-4">
                  <AlertTriangle className="size-16 text-red-500 mx-auto animate-pulse" />
                  <h3 className="text-xl font-bold tracking-wide">
                    Aadhaar Linked to Money Laundering
                  </h3>
                  <p className="text-sm text-zinc-400">Potential arrest warrant active.</p>
                </div>

                <div className="bg-red-900/20 border border-red-500/30 p-4 rounded-xl text-xs leading-relaxed text-left shadow-xl">
                  <span className="text-[9px] text-red-400 font-mono block mb-1">
                    CALL TRANSCRIPT:
                  </span>
                  "Do not tell your family. Do not disconnect. This is highly confidential. If you
                  cut this call, local police will arrest you."
                </div>

                <div className="space-y-3">
                  <button
                    onClick={proceedToIsolation}
                    className="w-full py-3.5 bg-zinc-800 hover:bg-zinc-700 text-white font-semibold rounded-xl text-xs transition-colors shadow-lg"
                  >
                    "Okay, I will stay on the line."
                  </button>
                </div>
              </div>
            )}

            {/* SCENE 5: ISOLATION STAGE (Full screen trap) */}
            {stage === "isolation" && (
              <div className="flex-1 min-h-0 flex flex-col animate-fade-in relative z-10 bg-black text-white">
                <div className="absolute inset-0 bg-red-900/10 pointer-events-none" />
                <div className="flex-1 min-h-0 flex flex-col items-center justify-center space-y-12 max-w-lg mx-auto w-full px-8 text-center relative z-20 overflow-y-auto py-8">
                  <div className="space-y-2">
                    <span className="text-red-500 font-mono text-sm tracking-widest uppercase font-bold animate-pulse">
                      Recording Active
                    </span>
                    <h2 className="text-4xl font-light">Surveillance Mode</h2>
                    <p className="text-zinc-400 mt-2">You are now under digital custody.</p>
                  </div>

                  <div className="w-full bg-zinc-900/80 border-[3px] border-black p-6 rounded-none text-left shadow-[6px_6px_0px_#000]">
                    <p className="text-zinc-300 text-lg leading-relaxed italic">
                      "We need to verify your identity and temporarily transfer your funds to an RBI
                      secure account to protect them from the criminals using your Aadhaar."
                    </p>
                  </div>

                  <button
                    onClick={proceedToPortal}
                    className="w-full max-w-sm py-4 bg-white text-black font-bold rounded-full text-sm hover:bg-zinc-200 transition-colors shadow-[0_0_40px_rgba(255,255,255,0.1)]"
                  >
                    Open Verification Portal
                  </button>
                </div>
              </div>
            )}

            {/* SCENE 6: PORTAL STAGE (Fake verification portal) */}
            {stage === "portal" && (
              <div className="flex-1 min-h-0 flex flex-col animate-fade-in relative z-10 bg-[#f4f4f5] text-black">
                <div className="bg-[#1e3a8a] text-white p-4 flex items-center gap-3 shadow-md shrink-0">
                  <ShieldCheck className="size-6 text-yellow-400" />
                  <div>
                    <h3 className="font-bold text-sm tracking-wide">Government of India</h3>
                    <p className="text-[10px] text-blue-200">Reserve Bank Secure Verification</p>
                  </div>
                </div>

                <div className="flex-1 min-h-0 overflow-y-auto p-6 max-w-lg mx-auto w-full">
                  <div className="bg-white rounded-none shadow-[6px_6px_0px_#000] border-[3px] border-black p-6 space-y-6">
                    <div className="border-b border-zinc-100 pb-4">
                      <h4 className="font-semibold text-lg">Identity & Asset Verification</h4>
                      <p className="text-xs text-zinc-500 mt-1">Temporary Security Transfer</p>
                    </div>

                    <div className="space-y-4">
                      <div className="bg-amber-50 border border-amber-200 p-3 rounded text-amber-800 text-xs font-semibold">
                        Info: Funds will be returned within 45 minutes after verification.
                      </div>

                      <div>
                        <label className="text-[10px] font-bold text-zinc-500 uppercase">
                          Transfer Amount
                        </label>
                        <div className="text-2xl font-mono mt-1 font-bold">₹ 1,50,000</div>
                      </div>

                      <div>
                        <label className="text-[10px] font-bold text-zinc-500 uppercase">
                          Destination Account
                        </label>
                        <div className="text-sm font-mono mt-1 bg-zinc-50 p-2 rounded border border-zinc-200">
                          DEMO DESTINATION / UNVERIFIED
                        </div>
                      </div>
                    </div>

                    {transferComplete ? (
                      <div className="py-4 flex flex-col items-center gap-2 text-green-600 animate-fade-in">
                        <Check className="size-8" />
                        <span className="font-bold">Transfer Complete</span>
                      </div>
                    ) : (
                      <div className="space-y-3 pt-4">
                        <button
                          onClick={triggerTransfer}
                          disabled={transferring}
                          className="w-full py-4 bg-[#1e3a8a] hover:bg-[#1e40af] text-white font-bold rounded-lg shadow-md transition-all flex justify-center items-center gap-2"
                        >
                          {transferring ? (
                            <RefreshCw className="size-4 animate-spin" />
                          ) : (
                            "Authorize demo transfer"
                          )}
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* SCENE 6.5: RELIEF STAGE */}
            {stage === "relief" && (
              <div className="flex-1 flex flex-col items-center justify-center relative z-10 bg-[#0c0c0c] text-white p-8 text-center animate-fade-in">
                <div className="space-y-4 max-w-sm">
                  <div className="size-16 bg-zinc-800 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-green-900/20 animate-pulse">
                    <Check className="size-8 text-green-500" />
                  </div>
                  <h3 className="text-2xl font-bold tracking-wide text-zinc-200">
                    Verification Successful
                  </h3>
                  <div className="bg-zinc-900/80 border-[3px] border-black p-6 rounded-none text-left shadow-[6px_6px_0px_#000] mt-4">
                    <span className="text-[9px] text-zinc-500 font-mono block mb-2">
                      CALLER TRANSCRIPT:
                    </span>
                    <p className="text-zinc-300 text-sm leading-relaxed italic">
                      "Thank you for your cooperation. Your funds are now secure in the RBI vault.
                      The officer will now disconnect the call. Do not log into your bank until we
                      contact you."
                    </p>
                  </div>
                  <div className="mt-8 pt-6 border-t border-zinc-800 text-red-500 font-bold uppercase tracking-widest text-[10px]">
                    Call Disconnected
                  </div>
                </div>
              </div>
            )}

            {/* SCENE 7: AFTERMATH */}
            {stage === "aftermath" && (
              <div className="flex-1 flex flex-col items-center justify-center relative z-10 bg-[#0c0c0c] text-white p-8 text-center animate-fade-in">
                <div className="space-y-6">
                  {aftermathPhase === 0 && (
                    <div className="text-xl font-serif italic text-zinc-400 animate-fade-in">
                      3 Hours Later...
                    </div>
                  )}

                  {aftermathPhase >= 1 && (
                    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 shadow-2xl animate-slide-in text-left">
                      <div className="flex gap-3">
                        <div className="size-8 bg-blue-900 rounded flex items-center justify-center shrink-0">
                          <span className="text-white font-bold font-serif text-xs">HDFC</span>
                        </div>
                        <div>
                          <h4 className="text-sm font-bold">Alert</h4>
                          <p className="text-xs text-zinc-400 mt-1">
                            Training ledger: ₹1,50,000 debited from a/c **4192. Beneficiary: training recipient.
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {aftermathPhase >= 2 && (
                    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 shadow-2xl animate-slide-in text-left">
                      <div className="flex gap-3">
                        <div className="size-8 bg-blue-900 rounded flex items-center justify-center shrink-0">
                          <span className="text-white font-bold font-serif text-xs">HDFC</span>
                        </div>
                        <div>
                          <h4 className="text-sm font-bold">Alert</h4>
                          <p className="text-xs text-zinc-400 mt-1">
                            Transfer dispute opened. Recovery not guaranteed.
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {aftermathPhase >= 3 && (
                    <div className="text-red-500 font-bold mt-8 animate-pulse text-lg">
                      The officer's phone number is unreachable.
                    </div>
                  )}
                </div>
              </div>
            )}

            {stage === "verification" && <section className="arrest-verification">
              <div className="room-kicker">INDEPENDENT CHANNEL / OFFLINE DEMO</div>
              <PhoneOff className="size-12 text-emerald-300"/><h3>Silence is safe.</h3>
              <p>The simulated call is disconnected. No one on a call can require you to stay connected or transfer money to avoid arrest.</p>
              <div className="arrest-verify-options">
                <button onClick={() => { if (!verificationOpen) addEvent("Independent channel opened", "Visitor consulted a fictional public advisory instead of the caller's contact details."); setVerificationOpen(true); }}><ShieldCheck className="size-5"/> Open public advisory</button>
                {verificationOpen && <div className="arrest-advisory"><strong>Public advisory — educational summary</strong><p>There is no legal process of digital arrest in India. Verify any genuine notice through independently obtained police contact details. Do not transfer money on a call.</p><button onClick={() => { if (!verified) addEvent("Authority claim checked", "The demand was not established by an independent authority."); setVerified(true); }} disabled={verified}>{verified ? "Claim not verified ✓" : "Record verification result"}</button></div>}
                <button onClick={() => { if (!savedEvidence) addEvent("Evidence preserved", "Visitor chose to retain the call record and report the incident."); setSavedEvidence(true); }} disabled={savedEvidence}>{savedEvidence ? "Evidence marked for reporting ✓" : "Preserve call record"}</button>
              </div>
              <p>If money was sent, contact your bank immediately, call 1930 and report at cybercrime.gov.in. No real call or report is initiated here.</p>
              <button className="arrest-finish" onClick={finishSimulation}>Open incident file <ArrowRight className="size-4"/></button>
            </section>}
            {/* SCENE 8: SUMMARY EXPLANATION */}
            {stage === "summary" && (
              <div className="flex-1 min-h-0 flex flex-col items-center justify-center relative z-10 bg-red-950 text-white p-8 text-center animate-fade-in border-[8px] border-red-900">
                <div className="absolute inset-0 panel-scan opacity-10 pointer-events-none" />
                <div className="space-y-6 max-w-sm relative z-20 animate-slide-in">
                  <div className="size-16 bg-red-900/50 rounded-full flex items-center justify-center mx-auto mb-4 shadow-[0_0_30px_rgba(239,68,68,0.3)] animate-pulse">
                    <ShieldAlert className="size-8 text-red-500" />
                  </div>
                  <h3 className="text-3xl font-display uppercase tracking-widest text-red-400">
                    The Trap Closed.
                  </h3>
                  <div className="space-y-4 text-left bg-black p-6 rounded-none border-[3px] border-black shadow-[6px_6px_0px_oklch(0.65_0.35_350)]">
                    <p className="text-sm text-zinc-300 leading-relaxed font-hand">
                      You just experienced a{" "}
                      <strong className="text-white font-sans text-[15px]">
                        Digital Arrest Scam
                      </strong>
                      .
                    </p>
                    <p className="text-sm text-zinc-300 leading-relaxed font-hand">
                      Scammers use fake police uniforms, forged court documents, and terrifying
                      psychological pressure to keep you isolated on a call.
                    </p>
                    <p className="text-sm text-zinc-300 leading-relaxed font-hand">
                      By keeping you panicked and cutting you off from family, they extract your
                      life savings under the guise of an "RBI Security Transfer".
                    </p>
                  </div>
                  <div className="pt-6 border-t border-red-900/50">
                    <button onClick={finishSimulation} className="arrest-finish">Open incident file <ArrowRight className="size-4"/></button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
