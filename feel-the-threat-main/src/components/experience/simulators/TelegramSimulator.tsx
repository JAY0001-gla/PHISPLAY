import { useState, useEffect } from "react";
import {
  MessageCircle,
  Users,
  Send,
  ArrowRight,
  TrendingUp,
  AlertCircle,
  Clock,
  Wallet,
  RefreshCw,
  ShieldAlert,
} from "lucide-react";
import { Chiku3D } from "@/components/ui/Chiku3D";
import { cn } from "@/lib/utils";
import type { OutcomeType, ReplayEvent } from "@/lib/simulation-content";

type TelegramStage = "invite" | "group" | "signal" | "dashboard";

type Props = {
  slug: string;
  onInteract: () => void;
  revealMode?: boolean;
  onComplete?: (outcome: OutcomeType, timeline: ReplayEvent[]) => void;
  onFlagDiscovered?: (flagId: string) => void;
  flagsDiscovered?: string[];
};

export function TelegramSimulator({ onInteract, revealMode, onComplete, onFlagDiscovered }: Props) {
  const [stage, setStage] = useState<TelegramStage>("invite");
  const [chatMessages, setChatMessages] = useState<number>(0);
  const [fomoSeconds, setFomoSeconds] = useState(300); // 5 mins
  const [processing, setProcessing] = useState(false);

  // Group chat auto-scroll effect
  useEffect(() => {
    if (stage === "group" || stage === "signal") {
      const interval = setInterval(() => {
        setChatMessages((prev) => (prev < 5 ? prev + 1 : prev));
      }, 2500);
      return () => clearInterval(interval);
    }
  }, [stage]);

  // FOMO Timer
  useEffect(() => {
    if (stage === "signal") {
      const timer = setInterval(() => {
        setFomoSeconds((s) => (s > 0 ? s - 1 : 0));
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [stage]);

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  // handleNeutralize is unused in Part 1

  // finishSimulation is unused in Part 1

  const proceedToGroup = () => {
    onInteract();
    setStage("group");
  };

  const proceedToSignal = () => {
    onInteract();
    setStage("signal");
  };

  const proceedToDashboard = () => {
    onInteract();
    setStage("dashboard");
  };

  const makeDeposit = () => {
    onInteract();
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      // PART 1 ENDS HERE
      if (onComplete) {
        onComplete("Financial Loss Simulated", [
          {
            at: "T+0s",
            actor: "attacker",
            label: "Social proof deployed",
            detail: "Added user to fake VIP trading group with bot testimonials.",
          },
          {
            at: "T+3m",
            actor: "user",
            label: "Experienced FOMO",
            detail: "Joined trading platform due to artificial countdown urgency.",
          },
          {
            at: "T+1d",
            actor: "user",
            label: "Deposited initial capital",
            detail: "Invested small amount. (End of Part 1 Demo)",
          },
        ]);
      }
    }, 2000);
  };

  return (
    <div className="flex flex-col md:flex-row gap-6 w-full max-w-6xl mx-auto items-stretch">
      {/* Left Column: Incident Log */}
      <div className="flex-[0.8] flex flex-col justify-center space-y-6 animate-slide-in">
        <div className="bg-gradient-to-br from-zinc-900 to-black border-[3px] border-black shadow-[8px_8px_0px_#000] rounded-xl p-8 flex flex-col h-full min-h-[650px] relative z-10 overflow-hidden">
          {/* Animated background glow */}
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50" />
          <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary/20 rounded-full blur-3xl animate-pulse" />

          <div className="flex items-center gap-3 mb-8 text-primary border-b border-white/10 pb-4 relative z-10">
            <div className="p-2 bg-primary/10 rounded-lg border border-primary/20">
              <Chiku3D size="xs" accent="#3b82f6" />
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
              {stage === "invite"
                ? "Inbound message from compromised contact. Malicious group invite detected."
                : stage === "group"
                  ? "Target joined manipulated channel. Bot swarm active. Social proof established."
                  : stage === "signal"
                    ? "Artificial urgency sequence triggered. FOMO thresholds exceeded."
                    : stage === "dashboard"
                      ? "Target redirected to fraudulent extraction portal."
                      : "Tracking incident progress..."}
            </p>
          </div>
        </div>
      </div>

      {/* Right Column: The Interactive Simulator */}
      <div className="flex-1 flex items-center justify-center">
        {/* Mobile Phone Shell */}
        <div
          className={cn(
            "bg-black overflow-hidden flex flex-col relative transition-all duration-700 ease-in-out",
            stage === "dashboard"
              ? "w-full h-[650px] border-0 rounded-xl shadow-2xl" // Full screen browser mode
              : "w-[280px] h-[560px] border-[8px] border-zinc-800/90 rounded-[2.8rem] shadow-[0_0_0_1px_rgba(255,255,255,0.05),0_0_80px_rgba(100,130,255,0.04),0_25px_60px_rgba(0,0,0,0.95)]",
          )}
        >
          {/* Status Bar */}
          {stage !== "dashboard" && (
            <div className="relative z-20 h-8 flex justify-between items-center px-6 text-[10px] font-semibold text-white/70 shrink-0 mt-0.5 select-none bg-black">
              <span className="tabular-nums font-sans">11:42</span>
              <div className="flex gap-1.5 items-center">
                <span className="w-3 h-2 border border-white/30 rounded-sm" />
              </div>
            </div>
          )}

          <div className="flex-1 min-h-0 relative overflow-hidden bg-[#0c0c0c] flex flex-col">
            {/* SCENE 1: FRIEND INVITE */}
            {stage === "invite" && (
              <div className="flex-1 min-h-0 flex flex-col bg-[#0f0f0f] animate-fade-in relative z-10">
                <div className="bg-[#1c242d] px-3 py-2 flex items-center gap-3 shrink-0 shadow-md">
                  <div className="size-8 rounded-full bg-blue-600 flex items-center justify-center font-bold text-white text-xs">
                    R
                  </div>
                  <div>
                    <h3 className="text-white text-xs font-bold">Rahul</h3>
                    <p className="text-[9px] text-blue-400">online</p>
                  </div>
                </div>

                <div className="flex-1 min-h-0 overflow-y-auto p-4 space-y-4">
                  <div className="bg-[#2b5278] text-white p-3 rounded-2xl rounded-tl-sm max-w-[85%] text-xs leading-relaxed shadow-sm">
                    bhai check this out. crazy shit going on here
                  </div>
                  <div className="bg-[#2b5278] text-white p-3 rounded-2xl rounded-tl-sm max-w-[85%] text-xs leading-relaxed shadow-sm">
                    i pulled out 25k yesterday just copying them. join fast
                  </div>

                  <div className="bg-[#1c242d] border-[3px] border-black p-3 rounded-none max-w-[90%] mx-auto mt-4 cursor-pointer hover:border-info transition-colors shadow-[4px_4px_0px_#000] group relative">
                    <div className="absolute inset-0 border-2 border-blue-500/0 group-hover:border-blue-500/50 transition-colors rounded-xl animate-pulse pointer-events-none" />
                    <div className="flex items-center gap-3">
                      <div className="size-10 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center shadow-inner">
                        <TrendingUp className="size-5 text-white" />
                      </div>
                      <div>
                        <h4 className="text-blue-400 font-bold text-xs">VIP Trading Elite</h4>
                        <p className="text-[10px] text-zinc-400">84,201 members</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-[#1c242d] p-3 shrink-0 border-t border-zinc-800 space-y-2">
                  <button
                    onClick={proceedToGroup}
                    className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg shadow-md text-xs transition-colors flex justify-center items-center gap-2"
                  >
                    Join Telegram Group <ArrowRight className="size-4" />
                  </button>
                </div>
              </div>
            )}

            {/* SCENE 2: GROUP SOCIAL PROOF */}
            {stage === "group" && (
              <div className="flex-1 min-h-0 flex flex-col bg-[#0f0f0f] animate-fade-in relative z-10">
                <div className="bg-[#1c242d] px-3 py-2 flex items-center gap-3 shrink-0 shadow-md">
                  <div className="size-8 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center shadow-inner shrink-0">
                    <TrendingUp className="size-4 text-white" />
                  </div>
                  <div className="flex-1 truncate">
                    <h3 className="text-white text-xs font-bold truncate">VIP Trading Elite 📈</h3>
                    <p className="text-[9px] text-blue-400">84,201 members, 5,102 online</p>
                  </div>
                </div>

                <div className="flex-1 min-h-0 overflow-y-auto p-4 space-y-4">
                  <div className="bg-[#1c242d] text-white p-3 rounded-2xl rounded-tl-sm max-w-[85%] text-xs shadow-sm">
                    <span className="text-emerald-400 font-bold block mb-1 text-[10px]">
                      Aman_Trade:
                    </span>
                    5k booked thanks sir 🔥
                  </div>

                  {chatMessages >= 1 && (
                    <div className="bg-[#1c242d] text-white p-3 rounded-2xl rounded-tl-sm max-w-[85%] text-xs shadow-sm animate-fade-in">
                      <span className="text-purple-400 font-bold block mb-1 text-[10px]">
                        Priya Crypto:
                      </span>
                      <div className="bg-black border-2 border-[#1a2f26] p-2 rounded-none mb-2 relative overflow-hidden shadow-[2px_2px_0px_#1a2f26]">
                        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMDUiLz4KPC9zdmc+')] opacity-20" />
                        <span className="text-[10px] text-emerald-500/80 block font-sans uppercase tracking-widest blur-[0.3px]">
                          Transaction Succesful
                        </span>
                        <span className="font-bold text-lg text-emerald-400/90 tracking-tighter blur-[0.2px]">
                          ₹ 42,500.00
                        </span>
                        <div className="text-[7px] text-zinc-600 mt-1 uppercase">
                          Ref: IMPS/2026/0921
                        </div>
                      </div>
                      unbelievable returns. going for vip tier today!
                    </div>
                  )}

                  {chatMessages >= 2 && (
                    <div
                      className="bg-[#1c242d] text-white p-3 rounded-2xl rounded-tl-sm max-w-[85%] text-xs shadow-sm animate-fade-in relative cursor-pointer hover:border-red-500/50 transition-colors border border-transparent"
                      onClick={() => {
                        if (onFlagDiscovered) onFlagDiscovered("fake_testimonials");
                      }}
                    >
                      <div className="absolute inset-0 border-2 border-red-500/0 hover:border-red-500/30 animate-pulse pointer-events-none rounded-2xl" />
                      <span className="text-blue-400 font-bold block mb-1 text-[10px]">
                        Rajiv_007:
                      </span>
                      sir ur signals are 100% accurate. joining vip today 🚀🚀
                    </div>
                  )}
                </div>

                <div className="bg-[#1c242d] p-3 shrink-0 border-t border-zinc-800">
                  <button
                    onClick={proceedToSignal}
                    className="w-full py-3 bg-zinc-800 hover:bg-zinc-700 text-white font-bold rounded-lg shadow-md text-xs transition-colors flex justify-center items-center gap-2"
                  >
                    Keep Scrolling <ArrowRight className="size-4" />
                  </button>
                </div>
              </div>
            )}

            {/* SCENE 3: THE FOMO SIGNAL */}
            {stage === "signal" && (
              <div className="flex-1 min-h-0 flex flex-col bg-[#0f0f0f] animate-fade-in relative z-10">
                <div className="bg-[#1c242d] px-3 py-2 flex items-center gap-3 shrink-0 shadow-md">
                  <div className="size-8 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center shadow-inner shrink-0">
                    <TrendingUp className="size-4 text-white" />
                  </div>
                  <div className="flex-1 truncate">
                    <h3 className="text-white text-xs font-bold truncate">VIP Trading Elite 📈</h3>
                    <p className="text-[9px] text-blue-400">84,201 members</p>
                  </div>
                </div>

                <div className="flex-1 min-h-0 overflow-y-auto p-4 flex flex-col justify-end pb-8">
                  <div
                    className="bg-black border-[3px] border-warning text-white p-4 rounded-none max-w-[95%] mx-auto shadow-[6px_6px_0px_oklch(0.85_0.20_90)] relative cursor-pointer hover:border-primary transition-colors"
                    onClick={() => {
                      if (onFlagDiscovered) onFlagDiscovered("urgency_tactics");
                    }}
                  >
                    <div className="absolute -inset-1 border-2 border-red-500/0 hover:border-red-500/50 animate-pulse pointer-events-none rounded-2xl transition-colors" />

                    <div className="flex items-center gap-2 mb-3 border-b border-amber-500/30 pb-2">
                      <AlertCircle className="size-5 text-amber-500 animate-pulse" />
                      <span className="font-bold text-amber-500 uppercase tracking-widest text-[10px]">
                        Admin Signal Alert
                      </span>
                    </div>

                    <p className="text-xs leading-relaxed font-bold mb-4">
                      🚨 SPECIAL VIP OPPORTUNITY 🚨
                      <br />
                      <br />
                      Guaranteed 300% return today. Only 5 slots left for new members. Minimum
                      deposit ₹5,000.
                    </p>

                    <div className="bg-black/50 p-3 rounded-xl flex items-center justify-between border border-amber-500/20">
                      <span className="text-[10px] text-zinc-400 uppercase">Offer Expires In:</span>
                      <span className="text-amber-500 font-mono font-bold text-lg">
                        {formatTime(fomoSeconds)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="bg-[#1c242d] p-3 shrink-0 border-t border-zinc-800">
                  <button
                    onClick={proceedToDashboard}
                    className="w-full py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg shadow-[0_0_20px_rgba(16,185,129,0.2)] text-xs transition-colors flex justify-center items-center gap-2 uppercase tracking-widest"
                  >
                    Join VIP Trading Dashboard
                  </button>
                </div>
              </div>
            )}

            {/* SCENE 4: TRADING DASHBOARD */}
            {stage === "dashboard" && (
              <div className="flex-1 min-h-0 flex flex-col bg-[#131722] text-white animate-fade-in relative z-10">
                {/* Modern Trading Header */}
                <div className="bg-[#1e222d] p-4 flex items-center justify-between border-b border-zinc-800 shrink-0 shadow-md">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="size-6 text-emerald-500" />
                    <span className="font-display font-bold tracking-widest uppercase">
                      Global Trade VIP
                    </span>
                  </div>
                  <div className="flex items-center gap-2 bg-zinc-900 px-3 py-1.5 rounded-lg border border-zinc-800">
                    <Wallet className="size-4 text-zinc-400" />
                    <span className="font-mono font-bold">₹0.00</span>
                  </div>
                </div>

                <div className="flex-1 min-h-0 overflow-y-auto p-8 max-w-2xl mx-auto w-full flex flex-col items-center justify-center">
                  <div className="bg-[#1e222d] border-[3px] border-black p-8 rounded-none w-full max-w-md text-center space-y-6 shadow-[8px_8px_0px_#000]">
                    <h2 className="text-xl font-light text-zinc-300">Activate Your Account</h2>
                    <p className="text-sm text-zinc-500">
                      Deposit your initial capital to activate the auto-trading VIP bot and start
                      earning guaranteed returns.
                    </p>

                    <div className="bg-zinc-900 p-4 rounded-xl border border-emerald-500/30">
                      <span className="text-[10px] text-zinc-500 uppercase tracking-widest block mb-1">
                        Starter Pack Deposit
                      </span>
                      <span className="text-3xl font-mono font-bold text-white">₹5,000</span>
                    </div>

                    <button
                      onClick={makeDeposit}
                      disabled={processing}
                      className="w-full py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl shadow-lg transition-all flex justify-center items-center gap-2"
                    >
                      {processing ? (
                        <RefreshCw className="size-5 animate-spin" />
                      ) : (
                        "Deposit ₹5,000 via UPI"
                      )}
                    </button>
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
