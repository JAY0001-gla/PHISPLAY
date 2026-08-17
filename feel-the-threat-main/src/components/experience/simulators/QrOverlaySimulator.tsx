import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { ArrowRight, QrCode, Smartphone, AlertTriangle, RefreshCw, Send, CheckCircle, Store, ScanLine, User, Wifi, Phone } from "lucide-react";
import { Chiku3D } from "@/components/ui/Chiku3D";
import { CinematicShell, FadeIn } from "@/components/cinematic";
import { OutcomeType, ReplayEvent } from "@/lib/simulation-content";

type Props = {
  slug: string;
  onInteract: () => void;
  revealMode?: boolean;
  onFlagDiscovered?: (flagId: string) => void;
  onComplete?: (finalOutcome: OutcomeType, finalTimeline: ReplayEvent[]) => void;
  flagsDiscovered?: string[];
};

export function QrOverlaySimulator({
  slug,
  onInteract,
  revealMode,
  onFlagDiscovered,
  onComplete,
  flagsDiscovered = [],
}: Props) {
  // We divide the narrative into a unified timeline
  const [stage, setStage] = useState<
    "tea-stall" | "scanner" | "payment" | "success" | "delayed-drop" | "realization" | "retro"
  >("tea-stall");

  // Skip logic if we are in reveal mode
  useEffect(() => {
    if (revealMode) {
      if (onComplete) {
        onComplete("Financial Loss Simulated", [
          { at: "6:45 PM", actor: "attacker", label: "Physical Overlay", detail: "A fraudulent QR sticker routed the transaction." },
          { at: "6:46 PM", actor: "user", label: "Blind Trust", detail: "User authorized without verifying receiver." }
        ]);
      }
    }
  }, [revealMode]);

  // Handle stage transitions
  const nextStage = (next: typeof stage) => {
    // onInteract tells the top-level app we've started doing things
    if (stage === "tea-stall") onInteract();
    setStage(next);
    // Complete the room when we hit retro
    if (next === "retro" && onComplete) {
      onComplete("Financial Loss Simulated", [
        { at: "6:45 PM", actor: "attacker", label: "Physical Overlay", detail: "A fraudulent QR sticker routed the transaction." },
        { at: "6:46 PM", actor: "user", label: "Blind Trust", detail: "User authorized without verifying receiver." }
      ]);
    }
  };

  const getGuideText = () => {
    switch (stage) {
      case "tea-stall":
        return "Physical environment established. Target is engaged in a low-value transaction. Distraction level: High.";
      case "scanner":
        return "Target has initiated scanning mechanism. Multiple conflicting vectors detected on counter.";
      case "payment":
        return "Payment gateway loaded. Note the discrepancy in the receiver handle versus the merchant name.";
      case "success":
        return "Transaction authorized. Funds transferred to unverified third-party account.";
      case "delayed-drop":
        return "30 minutes elapsed. Merchant reconciliation failed. The physical tampering is now apparent.";
      case "realization":
        return "Transaction logs reviewed. The misdirection is confirmed. Awaiting final debrief.";
      case "retro":
        return "Simulation complete. Review incident logs.";
    }
  };

  const stageNumber = {
    "tea-stall": 1,
    "scanner": 2,
    "payment": 3,
    "success": 4,
    "delayed-drop": 5,
    "realization": 6,
    "retro": 6,
  }[stage];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[20%_1fr] gap-6 min-h-[650px] w-full max-w-6xl mx-auto items-stretch select-none animate-fade-in py-12">
      {/* LEFT COLUMN: GUIDING ENVIRONMENT NARRATIVE */}
      <div className="bg-gradient-to-br from-zinc-900 to-black border-[3px] border-black shadow-[8px_8px_0px_#000] rounded-xl p-8 flex flex-col h-[650px] relative z-10 overflow-hidden">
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
            <span className="text-primary font-bold text-xs">{Math.round(((Math.min(stageNumber, 6)) / 6) * 100)}%</span>
          </div>
          <div className="h-2.5 bg-black rounded-full overflow-hidden border border-white/10 p-[1px] shadow-inner">
            <div
              className="h-full bg-gradient-to-r from-primary/60 to-primary rounded-full transition-all duration-700 relative overflow-hidden"
              style={{ width: `${((Math.min(stageNumber, 6)) / 6) * 100}%` }}
            >
              <div className="absolute top-0 bottom-0 left-0 w-10 bg-white/30 -skew-x-12 translate-x-[-100%] animate-[shimmer_2s_infinite]" />
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT COLUMN: SIMULATION */}
      <div className="relative">

        {/* SCENE 1 & 2: Physical Environment (Tea Stall) */}
        {stage === "tea-stall" && (
          <div className="w-full max-w-2xl mx-auto border-[3px] border-black bg-surface p-0 shadow-[12px_12px_0px_#000] animate-fade-in relative overflow-hidden">
            {/* Environment Banner */}
            <div className="bg-zinc-900 border-b-[3px] border-black p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Store className="size-6 text-primary" />
                <div>
                  <h2 className="font-display text-xl text-white uppercase tracking-wider">Sharma Tea Stall</h2>
                  <p className="font-mono text-[10px] text-zinc-400">LOCATION: STREET CORNER • 6:45 PM</p>
                </div>
              </div>
              <div className="bg-danger/20 border border-danger text-danger px-3 py-1 font-mono text-[10px] font-bold animate-pulse">
                HIGH TRAFFIC
              </div>
            </div>

            {/* Narrative & Action */}
            <div className="p-8 md:p-12 space-y-8 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjIiIGZpbGw9IiMzMzMiIGZpbGwtb3BhY2l0eT0iMC4yIi8+PC9zdmc+')]">
              <div className="bg-surface border-[3px] border-black p-6 shadow-[6px_6px_0px_#000] relative">
                <div className="absolute -top-3 -left-3 bg-primary text-primary-foreground border-[3px] border-black size-8 flex items-center justify-center font-bold rotate-[-10deg]">
                  1
                </div>
                <p className="font-hand text-xl text-foreground md:text-2xl leading-relaxed">
                  The stall is packed. Steam rising, people shouting orders. You just had a tea and bun-maska. Bill: <span className="font-mono font-bold bg-yellow-200 text-black px-1">₹150</span>.
                </p>
              </div>

              {/* Merchant Dialog */}
              <div className="flex gap-4 items-end pl-8">
                <div className="bg-zinc-100 text-zinc-900 border-[3px] border-black p-4 rounded-2xl rounded-bl-none shadow-[4px_4px_0px_#000] max-w-[80%] relative">
                  <p className="font-hand text-lg font-bold">"Bhai, scan the code on the counter quickly. Too much rush today, please!"</p>
                </div>
                <div className="shrink-0 text-center">
                  <div className="size-12 bg-zinc-800 border-[3px] border-black rounded-full flex items-center justify-center mb-1 overflow-hidden">
                    <User className="size-6 text-zinc-400" />
                  </div>
                  <span className="font-mono text-[9px] font-bold text-zinc-500 uppercase">Merchant</span>
                </div>
              </div>

              <div className="pt-6 flex justify-center">
                <button
                  onClick={() => nextStage("scanner")}
                  className="group relative inline-flex items-center gap-3 border-[3px] border-black bg-primary px-8 py-4 font-mono text-sm uppercase tracking-widest text-primary-foreground shadow-[6px_6px_0px_#000] hover:translate-y-1 hover:translate-x-1 hover:shadow-none transition-all"
                >
                  <Smartphone className="size-5 group-hover:scale-110 transition-transform" />
                  <span>Open Scanner</span>
                  <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* SCENE 3 & 4: Scanner and Sticky Note Clutter */}
        {stage === "scanner" && (
          <div className="w-full max-w-3xl mx-auto border-[3px] border-black bg-[#111] p-0 shadow-[12px_12px_0px_#000] animate-fade-in relative overflow-hidden">
            {/* Scanner Header */}
            <div className="bg-black border-b-[3px] border-zinc-800 p-4 flex justify-between items-center z-10 relative">
              <div className="flex items-center gap-2 text-white">
                <ScanLine className="size-5 text-emerald-500 animate-pulse" />
                <span className="font-mono text-xs tracking-widest">CAMERA ACTIVE</span>
              </div>
              <span className="font-mono text-[10px] text-zinc-500 bg-zinc-900 px-2 py-1 rounded">Align QR code within frame</span>
            </div>

            {/* Countertop Environment (The Viewfinder) */}
            <div className="relative h-[500px] w-full bg-[url('https://www.transparenttextures.com/patterns/wood-pattern.png')] bg-[#3e2723] overflow-hidden flex items-center justify-center">
              
              {/* Viewfinder UI Overlay */}
              <div className="absolute inset-0 z-20 pointer-events-none flex flex-col items-center justify-center">
                <div className="w-[280px] h-[280px] border-2 border-emerald-500/30 relative">
                  <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-emerald-500" />
                  <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-emerald-500" />
                  <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-emerald-500" />
                  <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-emerald-500" />
                  {/* Scanning line animation */}
                  <div className="w-full h-0.5 bg-emerald-500/50 shadow-[0_0_10px_#10b981] absolute left-0 animate-scan-line" />
                </div>
              </div>

              {/* Physical Clutter - Interactive */}
              <div className="relative w-full h-full z-10 p-8">
                
                {/* Torn Old QR */}
                <div className="absolute top-12 left-12 w-32 h-32 bg-white/80 border-2 border-zinc-300 p-2 rotate-[-12deg] opacity-60 grayscale blur-[1px]">
                  <div className="w-full h-full border-dashed border-2 border-zinc-400 flex items-center justify-center">
                    <QrCode className="size-16 text-zinc-400" />
                  </div>
                  <div className="absolute -bottom-4 right-0 font-hand text-[10px] text-zinc-600 bg-white px-1">Old (Do not use)</div>
                </div>

                {/* Promotional Standee */}
                <div className="absolute bottom-16 right-16 w-40 h-48 bg-blue-600 border-[4px] border-blue-800 p-4 rotate-[8deg] shadow-xl flex flex-col items-center">
                  <h4 className="font-display text-white text-lg leading-tight text-center mb-2">Pay with PhonePe</h4>
                  <div className="w-24 h-24 bg-white p-1">
                    <QrCode className="size-full text-blue-900" />
                  </div>
                </div>

                {/* The Malicious Overlay Sticker (Target) */}
                <button 
                  onClick={() => nextStage("payment")}
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[40%] w-48 h-56 bg-white border-[3px] border-black p-3 shadow-[8px_8px_0px_rgba(0,0,0,0.5)] rotate-[-3deg] hover:rotate-0 hover:scale-105 transition-all cursor-pointer group z-30"
                >
                  <div className="border-[3px] border-black h-full flex flex-col items-center pt-4 relative">
                    {/* Fake merchant name on sticker */}
                    <div className="bg-yellow-300 text-black font-mono font-bold text-[10px] px-2 py-0.5 absolute -top-3 border-[2px] border-black">
                      SHARMA GENERAL STORE
                    </div>
                    
                    <div className="w-32 h-32 bg-white border-[2px] border-black p-2 mt-2 group-hover:bg-zinc-100 transition-colors">
                      <QrCode className="size-full text-black" />
                    </div>
                    
                    <div className="mt-auto pb-3 w-full text-center">
                      <p className="font-display text-xs text-black uppercase tracking-widest">Scan & Pay</p>
                      <p className="font-mono text-[8px] text-zinc-500">BHIM UPI ACCEPTED HERE</p>
                    </div>

                    <div className="absolute inset-0 bg-emerald-500/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </button>
              </div>

              {/* Distraction: Merchant Pressure Popup */}
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-40 bg-white border-[3px] border-black px-4 py-2 shadow-[4px_4px_0px_#000] animate-bounce">
                <p className="font-hand text-black font-bold text-sm">"Are you scanning? People are waiting!"</p>
              </div>

            </div>
          </div>
        )}

        {/* SCENE 5: Digital Gateway (UPI Screen) */}
        {stage === "payment" && (
          <div className="w-full max-w-sm mx-auto border-[4px] border-black bg-white p-0 shadow-[16px_16px_0px_#000] animate-fade-in relative overflow-hidden flex flex-col h-[650px]">
            {/* Phone Status Bar */}
            <div className="bg-black text-white px-4 py-1.5 flex justify-between items-center text-[10px] font-mono shrink-0">
              <span>6:46 PM</span>
              <div className="flex gap-1 items-center">
                <Wifi className="size-3" />
                <span>5G</span>
              </div>
            </div>

            {/* App Header */}
            <div className="bg-primary border-b-[4px] border-black p-4 text-center shrink-0">
              <h3 className="font-display text-white text-xl uppercase tracking-widest">Fast UPI App</h3>
            </div>

            {/* Payment Details */}
            <div className="flex-1 flex flex-col items-center justify-center p-6 bg-zinc-50 relative">
              
              <div className="w-20 h-20 bg-zinc-200 border-[3px] border-black rounded-full flex items-center justify-center mb-6 shadow-[4px_4px_0px_#000] overflow-hidden">
                <User className="size-10 text-zinc-500" />
              </div>

              <div className="text-center mb-8 w-full relative group">
                <p className="font-mono text-xs text-zinc-500 mb-1">Paying</p>
                {/* The Red Flag: The Receiver Name is an individual, not the store. */}
                <div className="bg-zinc-200 border-[2px] border-black py-2 px-4 inline-block font-mono font-bold text-sm">
                  kumar-fastpayouts@ybl
                </div>
                
                {/* Visual hint for the user that they should be noticing this */}
                <div className="absolute -right-8 top-1/2 -translate-y-1/2 text-danger opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
                  <AlertTriangle className="size-4 animate-pulse" />
                </div>
              </div>

              <div className="text-center mb-12">
                <span className="font-mono text-lg text-zinc-500">₹</span>
                <span className="font-display text-6xl text-black">150</span>
              </div>

              {/* Fake PIN Grid */}
              <div className="w-full space-y-4 mt-auto">
                <p className="font-mono text-xs text-center text-zinc-500 font-bold tracking-widest">ENTER 4-DIGIT UPI PIN</p>
                <div className="flex justify-center gap-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-10 h-10 border-[3px] border-black flex items-center justify-center bg-white shadow-[2px_2px_0px_#000]">
                      <div className="w-2.5 h-2.5 rounded-full bg-black" />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Action Bar */}
            <div className="p-4 bg-white border-t-[4px] border-black shrink-0">
              <button
                onClick={() => nextStage("success")}
                className="w-full flex items-center justify-center gap-3 border-[3px] border-black bg-emerald-500 hover:bg-emerald-400 px-6 py-4 font-mono text-sm uppercase tracking-widest text-black shadow-[6px_6px_0px_#000] hover:translate-y-1 hover:translate-x-1 hover:shadow-none transition-all cursor-pointer"
              >
                <Send className="size-5" />
                <strong>Send ₹150</strong>
              </button>
            </div>
          </div>
        )}

        {/* SCENE 6: Success */}
        {stage === "success" && (
          <div className="w-full max-w-sm mx-auto border-[4px] border-black bg-emerald-500 p-0 shadow-[16px_16px_0px_#000] animate-fade-in relative overflow-hidden flex flex-col h-[650px] justify-between">
             {/* Phone Status Bar */}
             <div className="bg-black text-white px-4 py-1.5 flex justify-between items-center text-[10px] font-mono shrink-0">
              <span>6:46 PM</span>
              <div className="flex gap-1 items-center">
                <Wifi className="size-3" />
                <span>5G</span>
              </div>
            </div>

            <div className="flex-1 flex flex-col items-center justify-center p-8 text-black text-center">
              <div className="bg-white border-[4px] border-black rounded-full p-4 mb-6 shadow-[8px_8px_0px_rgba(0,0,0,0.5)]">
                <CheckCircle className="size-16 text-emerald-600" />
              </div>
              
              <h2 className="font-display text-4xl mb-2">Paid!</h2>
              <p className="font-mono font-bold text-2xl mb-8">₹150.00</p>

              <div className="bg-black/10 border-[3px] border-black p-4 w-full text-left font-mono text-xs space-y-2">
                <p><strong>To:</strong> kumar-fastpayouts@ybl</p>
                <p><strong>From:</strong> HDFC Bank •••• 4021</p>
                <p><strong>Ref:</strong> UPI/416049281723</p>
              </div>

              <p className="font-hand text-lg mt-8 font-bold opacity-80">
                The merchant nods, completely unbothered. Everything feels normal. You take your tea and leave.
              </p>
            </div>

            <div className="p-4 bg-emerald-600 border-t-[4px] border-black shrink-0">
              <button
                onClick={() => nextStage("delayed-drop")}
                className="w-full flex items-center justify-center gap-3 border-[3px] border-black bg-black text-white px-6 py-4 font-mono text-sm uppercase tracking-widest shadow-[6px_6px_0px_rgba(0,0,0,0.3)] hover:translate-y-1 hover:translate-x-1 hover:shadow-none transition-all cursor-pointer"
              >
                Leave the stall
              </button>
            </div>
          </div>
        )}

        {/* SCENE 7 & 8: Delayed Drop */}
        {stage === "delayed-drop" && (
          <div className="w-full max-w-sm mx-auto border-[4px] border-black bg-zinc-900 p-0 shadow-[16px_16px_0px_#000] animate-fade-in relative overflow-hidden flex flex-col h-[650px] justify-between">
            {/* Phone Status Bar */}
            <div className="bg-black text-white px-4 py-1.5 flex justify-between items-center text-[10px] font-mono shrink-0">
              <span>7:15 PM</span>
              <div className="flex gap-1 items-center">
                <Wifi className="size-3" />
                <span>5G</span>
              </div>
            </div>

            <div className="absolute top-4 left-4 bg-danger text-danger-foreground border-[3px] border-black px-2 py-0.5 font-mono text-[10px] uppercase font-bold tracking-widest animate-pulse">
              30 MINUTES LATER
            </div>

            <div className="flex-1 flex flex-col items-center justify-center p-8 text-center mt-12">
              <div className="relative mb-8">
                <div className="absolute inset-0 bg-white rounded-full animate-ping opacity-20" />
                <div className="w-24 h-24 bg-zinc-200 border-[4px] border-black rounded-full flex items-center justify-center relative z-10 shadow-[4px_4px_0px_#000] overflow-hidden">
                  <Phone className="size-10 text-zinc-500 animate-pulse" />
                </div>
              </div>

              <h2 className="font-display text-3xl mb-1 text-white">Sharma Tea Stall</h2>
              <p className="font-mono text-zinc-400 mb-8">+91 98XXX XXXXX</p>

              {/* In-Call Dialog Simulation */}
              <div className="bg-white text-black border-[3px] border-black p-4 text-left w-full shadow-[4px_4px_0px_#000] relative">
                <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-0 h-0 border-t-[8px] border-t-transparent border-r-[12px] border-r-black border-b-[8px] border-b-transparent" />
                <div className="absolute -left-2 top-1/2 -translate-y-1/2 w-0 h-0 border-t-[6px] border-t-transparent border-r-[10px] border-r-white border-b-[6px] border-b-transparent z-10" />
                <p className="font-hand text-lg font-bold leading-tight">
                  "Hello? Bhai, you left without paying! I checked my history, nothing came. Where is the money?"
                </p>
              </div>
            </div>

            <div className="p-6 bg-zinc-950 border-t-[4px] border-black shrink-0 flex justify-center gap-4">
              <button
                onClick={() => nextStage("realization")}
                className="w-full flex items-center justify-center gap-3 border-[3px] border-black bg-danger px-6 py-4 font-mono text-sm uppercase tracking-widest text-white shadow-[6px_6px_0px_#000] hover:translate-y-1 hover:translate-x-1 hover:shadow-none transition-all cursor-pointer"
              >
                "I paid! Let me check."
              </button>
            </div>
          </div>
        )}

        {/* SCENE 9: Realization */}
        {stage === "realization" && (
          <div className="w-full max-w-sm mx-auto border-[4px] border-black bg-white p-0 shadow-[16px_16px_0px_#000] animate-fade-in relative overflow-hidden flex flex-col h-[650px]">
            {/* Phone Status Bar */}
            <div className="bg-black text-white px-4 py-1.5 flex justify-between items-center text-[10px] font-mono shrink-0">
              <span>7:16 PM</span>
              <div className="flex gap-1 items-center">
                <Wifi className="size-3" />
                <span>5G</span>
              </div>
            </div>

            {/* App Header */}
            <div className="bg-primary border-b-[4px] border-black p-4 text-center shrink-0">
              <h3 className="font-display text-white text-xl uppercase tracking-widest">Transaction History</h3>
            </div>

            <div className="flex-1 overflow-y-auto bg-zinc-50 p-4 space-y-4">
              
              {/* Fake History List */}
              <div className="border-[3px] border-black bg-white p-4 shadow-[4px_4px_0px_#000] relative">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h4 className="font-mono font-bold text-sm text-black">kumar-fastpayouts@ybl</h4>
                    <p className="font-mono text-[10px] text-zinc-500">6:46 PM • UPI Payment</p>
                  </div>
                  <span className="font-mono font-bold text-lg text-danger">-₹150</span>
                </div>
                
                {/* The Realization Overlay */}
                <div className="mt-4 pt-4 border-t-2 border-dashed border-danger/50 text-danger bg-danger/5 p-2 animate-pulse">
                  <div className="flex items-start gap-2">
                    <AlertTriangle className="size-4 shrink-0 mt-0.5" />
                    <p className="font-hand text-sm font-bold leading-tight text-black">
                      Wait... The money didn't go to Sharma Tea Stall. Someone slapped a fake QR code over the shop's real one.
                    </p>
                  </div>
                </div>
              </div>

              {/* Legit History Item (to make it look real) */}
              <div className="border-[3px] border-black bg-white p-4 opacity-50 grayscale">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-mono font-bold text-sm text-black">Zomato Online</h4>
                    <p className="font-mono text-[10px] text-zinc-500">Yesterday • UPI Payment</p>
                  </div>
                  <span className="font-mono font-bold text-sm text-black">-₹420</span>
                </div>
              </div>

            </div>

            <div className="p-4 bg-white border-t-[4px] border-black shrink-0">
              <button
                onClick={() => nextStage("retro")}
                className="w-full flex items-center justify-center gap-3 border-[3px] border-black bg-danger px-6 py-4 font-mono text-sm uppercase tracking-widest text-white shadow-[6px_6px_0px_#000] hover:translate-y-1 hover:translate-x-1 hover:shadow-none transition-all cursor-pointer"
              >
                Analyze Threat
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
