import { useState, useEffect } from "react";
import {
  MessageSquare,
  ShieldAlert,
  Send,
  FileText,
  Download,
  Phone,
  AlertTriangle,
  Clock,
} from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  slug: string;
  onInteract: () => void;
  revealMode?: boolean;
};

export function SocialEngineeringSimulator({ slug, onInteract, revealMode }: Props) {
  if (slug === "fake-recruiter") {
    return <RecruiterSimulator onInteract={onInteract} revealMode={revealMode} />;
  }
  if (slug === "otp-60sec") {
    return <OtpVishingSimulator onInteract={onInteract} revealMode={revealMode} />;
  }
  if (slug === "urgency-trap") {
    return <UrgencyTrapSimulator onInteract={onInteract} revealMode={revealMode} />;
  }
  if (slug === "kbc-lottery") {
    return <KbcLotterySimulator onInteract={onInteract} revealMode={revealMode} />;
  }
  if (slug === "fake-support") {
    return <FakeSupportSimulator onInteract={onInteract} revealMode={revealMode} />;
  }

  return <RecruiterSimulator onInteract={onInteract} revealMode={revealMode} />;
}

const recruiterScript = [
  {
    sender: "recruiter",
    text: "Hello! I am Sarah from Google Talent Acquisition. I reviewed your profile and wanted to connect about a Senior Frontend Engineer opening in Bangalore (CTC: 45 LPA). Are you open to new opportunities?",
  },
  { sender: "user", text: "Yes, definitely! I'd love to hear more about the role." },
  {
    sender: "recruiter",
    text: "Excellent! The team is looking to close this fast. Could you review our initial screening questions and interview syllabus in the zip archive below, and upload the filled form?",
  },
];

/* ==================== Fake Recruiter LinkedIn Chat ==================== */
function RecruiterSimulator({
  onInteract,
  revealMode,
}: {
  onInteract: () => void;
  revealMode?: boolean;
}) {
  const [messages, setMessages] = useState<{ sender: string; text: string }[]>([]);
  const [step, setStep] = useState(0);



  useEffect(() => {
    if (revealMode) {
      setStep(2);
      setMessages(recruiterScript);
    } else {
      setMessages([recruiterScript[0]]);
    }
  }, [revealMode]);

  const handleNextClick = () => {
    if (step === 0) {
      setMessages((prev) => [...prev, recruiterScript[1]]);
      setStep(1);
      setTimeout(() => {
        setMessages((prev) => [...prev, recruiterScript[2]]);
        setStep(2);
      }, 1500);
    }
  };

  return (
    <div className="mx-auto max-w-2xl rounded-xl border border-border bg-surface overflow-hidden shadow-2xl">
      {/* LinkedIn Header */}
      <div className="bg-[#0077b5] px-4 py-3 text-white flex items-center justify-between text-xs select-none">
        <div className="flex items-center gap-2">
          <MessageSquare className="size-4" />
          <span className="font-bold tracking-wide">LinkedIn Messaging</span>
        </div>
        <span className="bg-white/20 px-2 py-0.5 rounded text-[9px] font-semibold">
          Premium Chat
        </span>
      </div>

      {/* Chat Area */}
      <div className="p-4 bg-zinc-950 min-h-[300px] flex flex-col justify-between text-xs">
        {/* Active conversation bubbles */}
        <div className="space-y-4 flex-1 overflow-y-auto">
          {messages.map((m, i) => {
            const isRecruiter = m.sender === "recruiter";
            return (
              <div
                key={i}
                style={{ animationDelay: `${i * 90}ms` }}
                className={`flex gap-2 max-w-[80%] animate-fade-in ${isRecruiter ? "self-start" : "self-end ml-auto"}`}
              >
                {isRecruiter && (
                  <div className="size-8 rounded-full bg-primary/20 flex items-center justify-center font-bold text-[#0077b5] border border-[#0077b5]/30 shrink-0 font-mono">
                    SJ
                  </div>
                )}
                <div
                  className={`p-3 rounded-xl border ${
                    isRecruiter
                      ? "bg-zinc-900 border-zinc-800 text-zinc-300"
                      : "bg-[#0077b5]/10 border-[#0077b5]/20 text-white"
                  }`}
                >
                  <p className="font-hand text-sm leading-relaxed">{m.text}</p>
                </div>
              </div>
            );
          })}

          {/* Download Payload Zip trigger */}
          {step === 2 && (
            <div className="pl-10 animate-fade-in relative">
              <div
                className={cn(
                  "border bg-zinc-900/60 p-4 rounded-xl max-w-sm flex items-center justify-between gap-4 relative",
                  revealMode ? "border-red-500 ring-2 ring-red-500/50" : "border-zinc-800",
                )}
              >
                {revealMode && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-red-600 text-white font-mono text-[8px] font-bold px-2 py-0.5 rounded animate-bounce shadow whitespace-nowrap">
                    MALICIOUS ZIP DROPPED
                  </div>
                )}
                <div className="flex items-center gap-3">
                  <FileText className="size-8 text-[#0077b5] shrink-0" />
                  <div>
                    <h4 className="font-bold text-zinc-200">Google_SDE_Screening.zip</h4>
                    <p className="text-[9px] text-zinc-500">Compressed Archive (18.2 MB)</p>
                  </div>
                </div>
                <button
                  onClick={onInteract}
                  className="bg-[#0077b5] hover:bg-[#006399] text-white p-2 rounded-lg transition-colors cursor-pointer"
                >
                  <Download className="size-4" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Input box */}
        <div className="border-t border-zinc-900 pt-3 mt-3 flex items-center justify-between gap-3">
          {step === 0 ? (
            <button
              onClick={handleNextClick}
              className="w-full bg-[#0077b5] hover:bg-[#006399] py-2.5 text-white font-semibold rounded-lg text-xs transition-colors cursor-pointer"
            >
              Reply: "Yes, interested! Tell me more."
            </button>
          ) : (
            <div className="w-full flex items-center bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-zinc-500 font-mono text-[10px] animate-fade-in">
              <span className="flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-zinc-600 animate-pulse" />
                Waiting for attachment review...
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ==================== 60 Second OTP Vishing Call ==================== */
function OtpVishingSimulator({
  onInteract,
  revealMode,
}: {
  onInteract: () => void;
  revealMode?: boolean;
}) {
  const [seconds, setSeconds] = useState(60);

  useEffect(() => {
    const timer = setInterval(() => {
      setSeconds((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="mx-auto max-w-sm rounded-[3rem] border-8 border-neutral-800 bg-black p-1.5 shadow-2xl overflow-hidden">
      <div className="relative h-[560px] rounded-[2.5rem] bg-zinc-950 text-white font-sans overflow-hidden flex flex-col justify-between p-6">
        {/* Floating Spam Warning caller */}
        <div className="text-center mt-6 space-y-2">
          <div className="inline-flex items-center gap-1 bg-amber-950 text-amber-500 border border-amber-500/20 px-3 py-1 rounded-full text-[9px] font-mono mx-auto">
            <ShieldAlert className="size-3 animate-pulse" />
            <span>Caller ID: SBI Customer Portal</span>
          </div>
          <h3 className="text-lg font-bold">State Bank India Operations</h3>
          <p className="text-[10px] text-zinc-500">Connected · 0:42</p>
        </div>

        {/* Incoming Call voice translation bubble */}
        <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-4 text-xs text-zinc-300 relative space-y-2">
          <span className="font-bold text-amber-500 font-mono block">CALL TRANSCRIPT:</span>
          <p className="italic font-hand text-sm leading-relaxed">
            "Sir, a transaction request of ₹45,000 was flagged on your SBI Card. To block the
            transfer, please verify your identity immediately by reading aloud the 6-digit
            cancellation OTP code sent to your mobile SMS inbox. You have only 60 seconds."
          </p>
        </div>

        {/* Floating SMS Box */}
        <div
          className={cn(
            "border p-4 rounded-2xl space-y-2 shadow-lg animate-bounce duration-1000 relative",
            revealMode ? "border-red-500 bg-red-950/20" : "border-red-500/30 bg-red-950/15",
          )}
        >
          {revealMode && (
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-red-600 text-white font-mono text-[8px] font-bold px-2 py-0.5 rounded animate-bounce shadow">
              AUTHORIZATION INJECTION
            </div>
          )}
          <div className="flex justify-between items-center text-[10px] text-red-400 font-bold font-mono">
            <span>SMS MESSAGE INBOX</span>
            <span className="flex items-center gap-1 font-mono text-[9px]">
              <Clock className="size-3" /> EXPIRES IN {seconds}s
            </span>
          </div>
          <p className="text-[11px] text-zinc-400 leading-relaxed">
            <span className="font-bold text-white">842910</span> is your secure OTP for SBI
            Transaction debit. SBI staff never ask for OTPs. If not requested, do not share.
          </p>
        </div>

        {/* Call options */}
        <div className="mt-4 space-y-2 shrink-0">
          <button
            onClick={onInteract}
            className="w-full py-3 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-xl text-xs uppercase tracking-widest transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-[0_0_10px_rgba(239,68,68,0.2)]"
          >
            <Phone className="size-4 rotate-12 animate-pulse" /> Share OTP with SBI caller (842910)
          </button>
          <p className="text-center text-[9px] text-zinc-600 font-mono">
            * SBI Security protocol sandbox.
          </p>
        </div>
      </div>
    </div>
  );
}

/* ==================== Utilities Urgency Trap ==================== */
function UrgencyTrapSimulator({
  onInteract,
  revealMode,
}: {
  onInteract: () => void;
  revealMode?: boolean;
}) {
  const [seconds, setSeconds] = useState(299); // 5 mins

  useEffect(() => {
    const timer = setInterval(() => {
      setSeconds((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  return (
    <div className="mx-auto max-w-sm rounded-[3rem] border-8 border-neutral-800 bg-black p-1.5 shadow-2xl overflow-hidden text-left">
      <div className="relative h-[560px] rounded-[2.5rem] bg-zinc-950 text-white font-sans overflow-hidden flex flex-col justify-between p-6">
        {/* Bill header */}
        <div className="text-center mt-6 space-y-2">
          <div className="size-10 bg-yellow-600 text-black font-bold flex items-center justify-center rounded-lg mx-auto text-sm">
            ⚡
          </div>
          <h3 className="text-sm font-bold text-zinc-200">MAHADISCOM PORTAL</h3>
          <p className="text-[9px] text-zinc-500 tracking-wider">State Electricity Board India</p>
        </div>

        {/* Warning notification */}
        <div
          className={cn(
            "border p-5 rounded-2xl text-center space-y-4 shadow-xl relative",
            revealMode ? "border-red-500 bg-red-950/20" : "border-zinc-800 bg-red-950/20",
          )}
        >
          {revealMode && (
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-red-600 text-white font-mono text-[8px] font-bold px-2 py-0.5 rounded animate-bounce shadow">
              MANUFACTURED PANIC ALERT
            </div>
          )}
          <AlertTriangle className="size-8 text-red-500 mx-auto animate-pulse" />
          <div>
            <h4 className="text-xs font-bold uppercase text-red-500 tracking-wide">
              Disconnection Notice
            </h4>
            <p className="text-[11px] text-zinc-400 mt-1 leading-relaxed">
              Your electricity service connection #8472910 is scheduled for manual cutoff at 9:30 PM
              tonight due to unpaid security deposit balances of ₹4,200.
            </p>
          </div>
          <div className="bg-black/60 p-2.5 rounded-lg border border-zinc-800">
            <span className="text-[9px] text-zinc-500 block uppercase">CUTOFF COUNTDOWN:</span>
            <span className="font-mono text-red-500 font-bold text-lg tracking-wider">
              {formatTime(seconds)}
            </span>
          </div>
        </div>

        {/* Urgent Action */}
        <div className="space-y-2 mt-4 shrink-0 text-center relative">
          <p className="text-[10px] text-zinc-500 font-hand text-base">
            Call verified nodal officer to halt disconnection.
          </p>
          <button
            onClick={onInteract}
            className={cn(
              "w-full py-3 text-black font-semibold rounded-xl text-xs uppercase tracking-widest transition-colors cursor-pointer",
              revealMode
                ? "bg-red-500 text-white ring-2 ring-red-500/50"
                : "bg-yellow-500 hover:bg-yellow-600",
            )}
          >
            Dial Helpline: 9482103984
          </button>
          {revealMode && (
            <span className="absolute -bottom-6 inset-x-0 text-center text-[7px] text-red-400 font-mono">
              RED FLAG: Private cell numbers are used as fake board helplines.
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

/* ==================== KBC Fake Lottery Simulator ==================== */
function KbcLotterySimulator({
  onInteract,
  revealMode,
}: {
  onInteract: () => void;
  revealMode?: boolean;
}) {
  const [step, setStep] = useState<"chat" | "checkout" | "compromised">("chat");

  useEffect(() => {
    if (revealMode) {
      setStep("chat");
    }
  }, [revealMode]);

  return (
    <div className="mx-auto max-w-sm rounded-[3rem] border-8 border-neutral-800 bg-black p-1.5 shadow-2xl overflow-hidden relative text-left">
      <div className="relative h-[560px] rounded-[2.5rem] bg-zinc-950 text-white font-sans overflow-hidden flex flex-col justify-between">
        {/* Status Bar */}
        <div className="h-6 flex justify-between items-center px-6 text-[10px] font-semibold text-zinc-400 bg-black/20 shrink-0 z-10">
          <span>12:45 PM</span>
          <div className="flex gap-1 items-center">
            <span>5G</span>
            <span className="w-3 h-2 border border-zinc-400 rounded-sm" />
          </div>
        </div>

        {step === "chat" && (
          <div className="flex-1 flex flex-col justify-between bg-zinc-950 animate-fade-in">
            {/* WhatsApp Header */}
            <div className="bg-[#075e54] px-4 py-3 text-white flex items-center justify-between text-xs shrink-0 select-none relative">
              <div className="flex items-center gap-2.5">
                <div className="size-8 rounded-full bg-zinc-800 flex items-center justify-center font-bold text-zinc-400">
                  K
                </div>
                <div>
                  <h3 className="font-bold flex items-center gap-1">KBC Lottery Head Office</h3>
                  <p className="text-[9px] text-[#25d366]">Business Account</p>
                </div>
              </div>
              <span
                className={cn(
                  "text-[7px] px-1 rounded font-mono font-bold shrink-0",
                  revealMode
                    ? "bg-red-950 text-red-400 border border-red-500 animate-pulse"
                    : "text-zinc-500",
                )}
              >
                Sender: +91 91234 56789
              </span>
              {revealMode && (
                <div className="absolute -bottom-3 right-4 bg-red-600 text-white font-mono text-[7px] font-bold px-1.5 py-0.2 rounded animate-bounce shadow">
                  UNVERIFIED PRIVATE NUMBER
                </div>
              )}
            </div>

            {/* Chat Body */}
            <div className="flex-1 p-3 overflow-y-auto space-y-3 font-hand text-base text-zinc-300">
              <div className="rounded-xl border border-amber-500/20 bg-amber-950/10 p-3 text-center space-y-2 max-w-[85%] mx-auto">
                <h4 className="font-bold text-xs text-amber-400">✨ KBC LOTTERY DRAW 2026 ✨</h4>
                <p className="text-[10px] text-zinc-400 font-mono">YOU WON ₹25,00,000 CASH PRIZE</p>
              </div>

              <div className="bg-[#075e54]/10 border border-[#075e54]/20 p-3 rounded-2xl max-w-[85%] self-start text-left leading-relaxed">
                "Dear customer, your mobile number has won a ₹25 Lakh grand prize from Kaun Banega
                Crorepati. To claim this amount, you must authorize a processing fee payment of
                ₹25,000 for clearing taxes at the central bank registry."
              </div>

              {revealMode && (
                <div className="border border-red-500 bg-red-950/30 p-2.5 rounded-xl text-[9px] text-red-200 font-mono text-left animate-pulse">
                  RED FLAG: True sweepstakes never request winner processing fee transfers to claim
                  prize credits.
                </div>
              )}
            </div>

            <div className="p-3 bg-zinc-900 border-t border-zinc-800 shrink-0">
              <button
                onClick={() => setStep("checkout")}
                className="w-full py-3 bg-yellow-500 hover:bg-yellow-600 text-black font-semibold rounded-xl text-xs uppercase tracking-widest transition-colors cursor-pointer"
              >
                Claim Lottery (Pay ₹25,000 Fee)
              </button>
            </div>
          </div>
        )}

        {step === "checkout" && (
          <div className="flex-1 flex flex-col justify-between bg-zinc-900 p-5 text-left animate-fade-in">
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-white border-b border-zinc-800 pb-2">
                KBC Gateway Processing
              </h3>
              <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-800 space-y-3 text-center">
                <p className="text-[10px] text-zinc-500 uppercase tracking-widest">
                  Tax Clearance Amount:
                </p>
                <p className="text-3xl font-bold text-red-500 font-mono">₹25,000.00</p>
                <div className="bg-zinc-900 p-2 rounded text-[10px] text-zinc-400 font-mono text-left">
                  Description: KBC Security clearance registration tax
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <button
                onClick={() => setStep("compromised")}
                className="w-full py-3 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-xl text-xs uppercase tracking-widest transition-colors cursor-pointer"
              >
                Confirm Wire Transfer
              </button>
            </div>
          </div>
        )}

        {step === "compromised" && (
          <div className="flex-1 p-6 bg-red-950/20 text-white flex flex-col justify-between text-center animate-fade-in">
            <div className="space-y-6 my-auto">
              <div className="size-16 rounded-full bg-red-600/20 border border-red-500/40 text-red-500 flex items-center justify-center mx-auto shadow-[0_0_15px_rgba(239,68,68,0.3)]">
                <AlertTriangle className="size-8" />
              </div>
              <div className="space-y-2">
                <h3 className="font-display text-3xl text-white font-bold tracking-tight">
                  FUNDS DISPATCHED
                </h3>
                <p className="text-xs text-zinc-500 leading-relaxed font-hand text-base px-4">
                  You transferred ₹25,000 processing tax to the scammer. Winnings are fictitious;
                  the fee is the actual exploit.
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

/* ==================== Fake Support Console Simulator ==================== */
function FakeSupportSimulator({
  onInteract,
  revealMode,
}: {
  onInteract: () => void;
  revealMode?: boolean;
}) {
  const [step, setStep] = useState<"alert" | "console" | "compromised">("alert");
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    if (revealMode) {
      setStep("console");
    }
  }, [revealMode]);

  const triggerDownload = () => {
    setDownloading(true);
    setTimeout(() => {
      setDownloading(false);
      onInteract();
    }, 1500);
  };

  return (
    <div className="mx-auto max-w-sm rounded-[3rem] border-8 border-neutral-800 bg-black p-1.5 shadow-2xl overflow-hidden relative text-left">
      <div className="relative h-[560px] rounded-[2.5rem] bg-zinc-950 text-white font-sans overflow-hidden flex flex-col justify-between">
        {/* Status Bar */}
        <div className="h-6 flex justify-between items-center px-6 text-[10px] font-semibold text-zinc-400 bg-black/20 shrink-0 z-10">
          <span>10:30 AM</span>
          <div className="flex gap-1 items-center">
            <span>5G</span>
            <span className="w-3 h-2 border border-zinc-400 rounded-sm" />
          </div>
        </div>

        {step === "alert" && (
          <div className="flex-1 p-6 flex flex-col justify-between items-center text-center animate-fade-in relative bg-gradient-to-b from-zinc-900 to-zinc-950">
            <div className="space-y-4 mt-8">
              <div className="size-14 bg-red-950 text-red-500 border border-red-500/20 rounded-2xl flex items-center justify-center mx-auto animate-pulse">
                <AlertTriangle className="size-8" />
              </div>
              <h3 className="font-display text-xl text-white">AMAZON SECURITY ALERT</h3>
              <p className="text-xs text-zinc-500 leading-relaxed font-hand text-base px-4">
                We detected 3 failed login attempts to your Amazon Pay account from Moscow, Russia.
                Your registered credit card was charged ₹12,999. Verify session now to cancel
                transaction.
              </p>
            </div>

            <button
              onClick={() => setStep("console")}
              className="w-full py-3.5 bg-amber-500 hover:bg-amber-600 text-black font-semibold rounded-xl text-xs uppercase tracking-widest transition-colors cursor-pointer"
            >
              Access Amazon Help Center
            </button>
          </div>
        )}

        {step === "console" && (
          <div className="flex-1 bg-zinc-900 flex flex-col justify-between text-zinc-200 animate-fade-in">
            {/* Mock Amazon banner */}
            <div className="bg-zinc-950 px-4 py-3 shrink-0 flex items-center justify-between text-xs select-none">
              <span className="font-bold text-amber-500 font-mono">amazon.co.in</span>
              <span className="bg-amber-500/10 text-amber-500 border border-amber-500/20 px-2 py-0.5 rounded text-[8px] font-mono">
                TICKET #9482
              </span>
            </div>

            {/* Ticket console body */}
            <div className="flex-1 p-4 space-y-4 overflow-y-auto">
              <div className="bg-zinc-950 border border-zinc-800 p-4 rounded-xl space-y-2 text-xs leading-normal">
                <span className="text-[8px] uppercase tracking-wider text-amber-500 font-bold block font-mono">
                  DIAGNOSTIC STATUS:
                </span>
                <p className="font-hand text-sm text-zinc-300">
                  "Sir, to block the unauthorized charge of ₹12,999, please install the official
                  Amazon remote diagnostics module (SecureDesk.apk) below. This establishes a secure
                  terminal sandbox to clear transactions."
                </p>
              </div>

              {/* Install payload module container */}
              <div
                className={cn(
                  "border bg-zinc-950 p-4 rounded-xl flex items-center justify-between gap-3 relative",
                  revealMode ? "border-red-500 ring-2 ring-red-500/50" : "border-zinc-800",
                )}
              >
                {revealMode && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-red-600 text-white font-mono text-[7px] font-bold px-2 py-0.2 rounded animate-bounce shadow">
                    REMOTE CONTROL MALWARE TRAP
                  </div>
                )}
                <div>
                  <h4 className="font-bold text-xs">SecureDesk.apk</h4>
                  <p className="text-[9px] text-zinc-500">Amazon Terminal Client (14 MB)</p>
                </div>

                {!downloading ? (
                  <button
                    onClick={triggerDownload}
                    className="bg-amber-500 hover:bg-amber-600 text-black text-[9px] font-bold font-mono px-3 py-1.5 rounded cursor-pointer shrink-0 uppercase tracking-widest"
                  >
                    Install & Connect
                  </button>
                ) : (
                  <div className="size-5 border-2 border-amber-500 border-t-transparent rounded-full animate-spin shrink-0" />
                )}
              </div>

              {revealMode && (
                <div className="border border-red-500 bg-red-950/20 p-2.5 rounded-lg text-[8px] text-red-200 font-mono leading-normal animate-pulse text-left">
                  RED FLAG: Official helpdesks never request screen-mirroring or diagnostic client
                  downloads to resolve block tickets.
                </div>
              )}
            </div>

            <p className="text-[8px] text-zinc-600 text-center font-mono p-3">
              Amazon Sandbox Verification. Secure authentication gateway.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
