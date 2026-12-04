import { useState, useEffect } from "react";
import {
  QrCode,
  AlertTriangle,
  Smartphone,
} from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  slug: string;
  onInteract: () => void;
  revealMode?: boolean;
};

export function PaymentSimulator({ slug, onInteract, revealMode }: Props) {
  if (slug === "screenshare-support") {
    return <ScreenShareSimulator onInteract={onInteract} revealMode={revealMode} />;
  }
  if (slug === "olx-scam") {
    return <OlxScam onInteract={onInteract} revealMode={revealMode} />;
  }

  return null;
}

/* ==================== Screen Share Support Scam ==================== */
function ScreenShareSimulator({
  onInteract,
  revealMode,
}: {
  onInteract: () => void;
  revealMode?: boolean;
}) {
  const [step, setStep] = useState<"call" | "store" | "config" | "mirroring">("call");
  const [downloading, setDownloading] = useState(false);
  const [cursorPos, setCursorPos] = useState({ x: 50, y: 80 });
  const [showPinInput, setShowPinInput] = useState(false);
  const [pinStars, setPinStars] = useState("");

  useEffect(() => {
    if (revealMode) {
      setStep("mirroring");
      setShowPinInput(true);
      setPinStars("****");
    }
  }, [revealMode]);

  // Attacker remote control cursor simulation steps
  useEffect(() => {
    if (step === "mirroring") {
      // Step 3a: Move cursor to notification bar or banking icon
      const t1 = setTimeout(() => {
        setCursorPos({ x: 30, y: 35 });
      }, 1000);

      // Step 3b: Double tap to open Banking App
      const t2 = setTimeout(() => {
        setCursorPos({ x: 30, y: 35 });
        setShowPinInput(true);
      }, 2500);

      // Step 3c: Typing PIN
      const t3 = setTimeout(() => setPinStars("*"), 3500);
      const t4 = setTimeout(() => setPinStars("**"), 4000);
      const t5 = setTimeout(() => setPinStars("***"), 4500);
      const t6 = setTimeout(() => setPinStars("****"), 5000);

      // Step 3d: Click Transfer
      const t7 = setTimeout(() => {
        setCursorPos({ x: 50, y: 65 });
      }, 6000);

      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
        clearTimeout(t3);
        clearTimeout(t4);
        clearTimeout(t5);
        clearTimeout(t6);
        clearTimeout(t7);
      };
    }
  }, [step]);

  const startDownload = () => {
    setDownloading(true);
    setTimeout(() => {
      setStep("config");
      setDownloading(false);
    }, 2000);
  };

  return (
    <div className="mx-auto max-w-sm rounded-[3rem] border-8 border-neutral-800 bg-black p-1.5 shadow-2xl overflow-hidden relative">
      <div className="relative h-[560px] rounded-[2.5rem] bg-zinc-950 text-white font-sans overflow-hidden flex flex-col justify-between">
        {/* Status Bar */}
        <div className="h-6 flex justify-between items-center px-6 text-[10px] font-semibold text-zinc-500 bg-black/20 shrink-0 z-10">
          <span>11:30 AM</span>
          <div className="flex gap-1 items-center">
            <span>5G</span>
            <span className="w-3 h-2 border border-zinc-500 rounded-sm" />
          </div>
        </div>

        {/* View 1: Support Call */}
        {step === "call" && (
          <div className="flex-1 p-6 flex flex-col justify-between items-center text-center animate-fade-in">
            <div className="space-y-3 mt-6">
              <div className="inline-flex items-center gap-1 bg-amber-950 text-amber-500 border border-amber-500/20 px-3 py-1 rounded-full text-[9px] font-mono mx-auto">
                <Smartphone className="size-3" />
                <span>SUPPORT HELPDESK</span>
              </div>
              <h3 className="text-xl font-bold">PayFast Support Desk</h3>
              <p className="text-xs text-zinc-500">Connected via VoIP · 0:18</p>
            </div>

            <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-2xl text-left text-xs space-y-2 leading-relaxed text-zinc-300">
              <span className="text-[9px] uppercase tracking-wider text-amber-500 font-bold block font-mono">
                SUPPORT TRANSCRIPT:
              </span>
              <p className="italic font-hand text-sm">
                "Sir, we see ₹2,499 refund transaction is stuck on Flipkart due to database sync
                error. Please open Play Store now, search for 'Desk Helper' and install it so our
                systems can clear authorization."
              </p>
            </div>

            <button
              onClick={() => setStep("store")}
              className="w-full py-3 bg-amber-500 hover:bg-amber-600 text-black font-semibold rounded-xl text-xs uppercase tracking-widest transition-colors cursor-pointer"
            >
              Open Play Store
            </button>
          </div>
        )}

        {/* View 2: Play Store Search */}
        {step === "store" && (
          <div className="flex-1 p-5 bg-zinc-900 flex flex-col justify-between text-left animate-fade-in text-zinc-200">
            <div className="space-y-4">
              <div className="bg-zinc-950 p-2.5 rounded-lg border border-zinc-800 text-xs text-zinc-400 font-mono">
                Google Play Store Search: Desk Helper
              </div>

              <div className="border border-zinc-800 bg-zinc-950 p-4 rounded-xl flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="size-10 bg-blue-600 rounded flex items-center justify-center font-bold text-white">
                    DH
                  </div>
                  <div>
                    <h4 className="font-bold text-xs">Desk Helper (Remote Client)</h4>
                    <p className="text-[9px] text-zinc-500">Mobile Mirroring & Remote Support</p>
                  </div>
                </div>

                {!downloading ? (
                  <button
                    onClick={startDownload}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white text-[10px] font-bold px-3 py-1.5 rounded cursor-pointer"
                  >
                    Install
                  </button>
                ) : (
                  <div className="size-6 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" />
                )}
              </div>
            </div>

            <p className="text-[9px] text-zinc-600 text-center font-mono">
              * Secure download via official repositories verified.
            </p>
          </div>
        )}

        {/* View 3: App Config Screen */}
        {step === "config" && (
          <div className="flex-1 p-5 bg-slate-900 flex flex-col justify-between text-left animate-fade-in">
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-white border-b border-slate-800 pb-2">
                Desk Helper Active
              </h3>

              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3">
                <span className="text-[9px] uppercase tracking-wider text-slate-500 block font-mono">
                  Your Screen Connection ID:
                </span>
                <p className="text-2xl font-bold text-white text-center font-mono tracking-widest bg-slate-900 py-3 rounded border border-slate-800">
                  842-198-291
                </p>
                <div className="bg-red-950/20 p-2.5 rounded-lg border border-red-500/20 text-[9px] text-red-300 leading-normal flex gap-1.5 items-start">
                  <AlertTriangle className="size-4 shrink-0 text-red-500 mt-0.5" />
                  <span>
                    Warning: Providing this connection ID to external operators allows them to view
                    and control your screen.
                  </span>
                </div>
              </div>
            </div>

            <button
              onClick={() => setStep("mirroring")}
              className="w-full py-3 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-xl text-xs uppercase tracking-widest transition-colors cursor-pointer"
            >
              Share ID with Support Agent
            </button>
          </div>
        )}

        {/* View 4: Attacker takeover mirroring */}
        {step === "mirroring" && (
          <div className="flex-1 bg-zinc-950 relative overflow-hidden animate-fade-in">
            {/* Mirroring banner alert */}
            <div
              className={cn(
                "absolute top-2 inset-x-2 border text-white px-3 py-1.5 rounded-lg text-[9px] font-bold font-mono text-center flex items-center justify-center gap-1.5 animate-pulse z-30",
                revealMode
                  ? "bg-red-950 border-red-500 ring-2 ring-red-500/50"
                  : "bg-red-600 border-red-500",
              )}
            >
              <AlertTriangle className="size-3.5" />
              <span>DESK SCREEN MIRRORING SESSION RUNNING</span>
            </div>

            {/* Desktop OS Background representing your phone screen */}
            <div className="w-full h-full p-4 flex flex-col justify-center items-center relative select-none">
              {/* Mock PayFast Bank Icon on desktop */}
              <div
                className={cn(
                  "p-3 rounded-2xl bg-zinc-900 border flex flex-col items-center gap-1.5 w-20 shadow-lg absolute top-28 left-6 transition-all duration-300",
                  showPinInput ? "border-emerald-500 bg-emerald-950/20" : "border-zinc-800",
                )}
              >
                <div className="size-8 bg-blue-600 rounded-full flex items-center justify-center font-bold text-[10px] text-white">
                  PF
                </div>
                <span className="text-[9px] text-zinc-300">PayFast App</span>
              </div>

              {/* Login overlay poping up automatically */}
              {showPinInput && (
                <div className="absolute inset-x-6 top-48 bottom-12 bg-zinc-900 border border-zinc-800 rounded-2xl p-4 flex flex-col justify-between animate-slide-in text-left z-20">
                  <div className="space-y-3">
                    <h4 className="font-bold text-xs text-white border-b border-zinc-800 pb-1.5">
                      PayFast Bank Secure Portal
                    </h4>
                    <p className="text-[9px] text-zinc-400">Authentication Required to Proceed</p>

                    <div className="bg-black py-2 text-center rounded border border-zinc-800 font-mono text-sm font-bold text-white tracking-widest min-h-[30px]">
                      {pinStars || "Entering PIN..."}
                    </div>
                  </div>

                  <div className="bg-red-950/20 border border-red-900/30 p-2.5 rounded-lg text-[9px] text-red-300">
                    * Attacker is observing your keystrokes and logging in.
                  </div>
                </div>
              )}

              {/* Attacker Cursor silhouette animating */}
              <div
                style={{ left: `${cursorPos.x}%`, top: `${cursorPos.y}%` }}
                className={cn(
                  "absolute size-6 border-2 rounded-full z-40 pointer-events-none transition-all duration-1000 shadow-lg flex items-center justify-center font-bold text-[8px] text-white",
                  revealMode
                    ? "border-red-500 bg-red-600 animate-ping"
                    : "border-red-500 bg-red-500/25",
                )}
              >
                🖱
              </div>
            </div>

            {/* Force kill options */}
            <div className="absolute bottom-4 inset-x-4 space-y-2 z-30">
              <button
                onClick={onInteract}
                className="w-full py-3 bg-red-600 hover:bg-red-700 text-white font-mono font-bold rounded-xl text-xs uppercase tracking-widest transition-colors cursor-pointer shadow-lg"
              >
                Disconnect remote session now!
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ==================== OLX Marketplace UPI QR Scam ==================== */
function OlxScam({ onInteract, revealMode }: { onInteract: () => void; revealMode?: boolean }) {
  const [step, setStep] = useState<"chat" | "qr" | "compromised">("chat");
  const [pin, setPin] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (revealMode) {
      setStep("qr");
    }
  }, [revealMode]);

  const handleKeyClick = (num: string) => {
    if (pin.length < 6) setPin((p) => p + num);
  };

  const handleBackspace = () => {
    setPin((p) => p.slice(0, -1));
  };

  const handlePinSubmit = () => {
    if (pin.length >= 4) {
      setIsSubmitting(true);
      setTimeout(() => {
        setIsSubmitting(false);
        setStep("compromised");
      }, 1200);
    }
  };

  return (
    <div className="mx-auto max-w-sm rounded-[3rem] border-8 border-neutral-800 bg-black p-1.5 shadow-2xl overflow-hidden relative text-left">
      <div className="relative h-[560px] rounded-[2.5rem] bg-zinc-900 text-white font-sans overflow-hidden flex flex-col justify-between">
        {/* Status Bar */}
        <div className="h-6 flex justify-between items-center px-6 text-[10px] font-semibold text-zinc-400 bg-black/20 shrink-0 z-10">
          <span>02:18 PM</span>
          <div className="flex gap-1 items-center">
            <span>LTE</span>
            <span className="w-3 h-2 border border-zinc-400 rounded-sm" />
          </div>
        </div>

        {/* Step 1: WhatsApp Chat */}
        {step === "chat" && (
          <div className="flex-1 flex flex-col justify-between bg-zinc-950 animate-fade-in">
            {/* WhatsApp Header */}
            <div className="bg-[#075e54] px-4 py-3 text-white flex items-center gap-2.5 text-xs shrink-0 select-none">
              <div className="size-8 rounded-full bg-zinc-800 flex items-center justify-center font-bold text-zinc-400">
                A
              </div>
              <div>
                <h3 className="font-bold">Amit Kumar (OLX Buyer)</h3>
                <p className="text-[9px] text-[#128c7e] font-bold">Online</p>
              </div>
            </div>

            {/* Messages body */}
            <div className="flex-1 p-3 overflow-y-auto space-y-3 font-hand text-base text-zinc-300">
              <div className="bg-[#075e54]/10 border border-[#075e54]/20 p-3 rounded-2xl max-w-[85%] self-start text-left leading-relaxed">
                "Hello, I am interested in buying your wooden table listed for ₹5,000. I am sending
                the cash through UPI immediately. Please scan the QR code screenshot below in your
                Google Pay or PhonePe to claim the instant bank credit."
              </div>

              {/* Fake transaction QR card */}
              <div className="border border-zinc-800 bg-zinc-900 p-3.5 rounded-2xl max-w-[80%] space-y-3">
                <div className="text-center font-bold text-xs border-b border-zinc-800 pb-2 text-emerald-400">
                  CONFIRMED INCOMING: ₹5,000
                </div>
                <div className="bg-white p-2 rounded-lg size-32 mx-auto">
                  <QrCode className="size-full text-black" />
                </div>
                <p className="text-[10px] text-center text-zinc-400 font-mono">
                  Scan QR code & enter UPI PIN to receive money instantly.
                </p>
              </div>
            </div>

            <div className="p-3 bg-zinc-900 border-t border-zinc-800 shrink-0">
              <button
                onClick={() => setStep("qr")}
                className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl text-xs uppercase tracking-widest transition-colors cursor-pointer"
              >
                Scan Receipt QR in UPI App
              </button>
            </div>
          </div>
        )}

        {/* Step 2: UPI Pin Prompt */}
        {step === "qr" && (
          <div className="flex-1 flex flex-col justify-between bg-[#131518] animate-fade-in text-zinc-900">
            {/* Address/Titlebar */}
            <div className="bg-slate-900 px-5 py-4 border-b border-slate-800 flex justify-between items-center text-white shrink-0">
              <span className="text-xs font-semibold">SECURE UPI GATEWAY</span>
              <span className="text-xs text-slate-400">Requested Amount: ₹5,000</span>
            </div>

            <div className="p-6 text-center flex-1 flex flex-col justify-center items-center relative">
              {/* Highlight QR / Instructions */}
              <div
                className={cn(
                  "w-full bg-zinc-900 border text-white p-4 rounded-xl space-y-3 relative mb-4",
                  revealMode ? "border-red-500 ring-2 ring-red-500/50" : "border-zinc-800",
                )}
              >
                {revealMode && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-red-600 text-white font-mono text-[8px] font-bold px-2 py-0.5 rounded animate-bounce shadow">
                    SCAN TO RECEIVE TRAP
                  </div>
                )}
                <div className="size-16 mx-auto bg-white p-1 rounded-lg">
                  <QrCode className="size-full text-black" />
                </div>
                <div
                  className={cn(
                    "p-2.5 rounded-lg border text-[9px] font-mono",
                    revealMode
                      ? "border-red-500 bg-red-950/20 text-red-200 animate-pulse"
                      : "border-zinc-800 text-zinc-400",
                  )}
                >
                  {revealMode ? (
                    <span>
                      RED FLAG: Scanning a QR code or entering a PIN is ONLY for paying money, NEVER
                      for receiving cash.
                    </span>
                  ) : (
                    <span>Action: Verify UPI PIN credentials to approve deposit.</span>
                  )}
                </div>
              </div>

              <div className="text-white text-xs mb-3 text-slate-400">
                Authorizing Payout to:{" "}
                <span className="font-semibold text-slate-200">Amit Kumar (OLX)</span>
              </div>

              <div className="flex gap-3 justify-center py-4 bg-slate-900/40 rounded-xl px-8 border border-slate-800">
                {Array.from({ length: 6 }).map((_, i) => (
                  <span
                    key={i}
                    className="size-3.5 rounded-full border-2 border-slate-600 flex items-center justify-center"
                  >
                    {pin.length > i && <span className="size-2 bg-slate-200 rounded-full" />}
                  </span>
                ))}
              </div>
            </div>

            {/* Simulated Keyboard */}
            <div className="bg-slate-900 p-4 grid grid-cols-3 gap-2 border-t border-slate-800 select-none text-white font-mono text-lg font-bold shrink-0">
              {["1", "2", "3", "4", "5", "6", "7", "8", "9", "✕", "0", "✓"].map((key) => {
                const isSpecial = key === "✕" || key === "✓";
                return (
                  <button
                    key={key}
                    onClick={() => {
                      if (key === "✕") handleBackspace();
                      else if (key === "✓") handlePinSubmit();
                      else handleKeyClick(key);
                    }}
                    className={`h-11 flex items-center justify-center rounded-lg ${
                      isSpecial
                        ? key === "✓"
                          ? "bg-emerald-500 text-black hover:bg-emerald-600"
                          : "bg-red-500/20 text-red-400 hover:bg-red-500/30"
                        : "bg-slate-800 hover:bg-slate-700"
                    } transition-colors cursor-pointer`}
                  >
                    {key}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Step 3: Compromised Screen */}
        {step === "compromised" && (
          <div className="flex-1 p-6 bg-red-950/20 text-white flex flex-col justify-between text-center animate-fade-in">
            <div className="space-y-6 my-auto">
              <div className="size-16 rounded-full bg-red-600/20 border border-red-500/40 text-red-500 flex items-center justify-center mx-auto shadow-[0_0_15px_rgba(239,68,68,0.3)]">
                <AlertTriangle className="size-8" />
              </div>
              <div className="space-y-2">
                <h3 className="font-display text-3xl text-white font-bold tracking-tight">
                  MONEY DEDUCTED
                </h3>
                <p className="text-xs text-zinc-500 leading-relaxed font-hand text-base px-4">
                  By scanning the QR and entering your secure UPI PIN, you authorized a DEBIT
                  transaction of ₹5,000 instead of receiving credit.
                </p>
              </div>
            </div>

            <button
              onClick={onInteract}
              className="w-full py-3 bg-red-600 hover:bg-red-700 text-white font-mono font-semibold rounded-xl text-xs uppercase tracking-widest transition-colors cursor-pointer"
            >
              Continue to Verdict
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
