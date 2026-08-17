import React, { useState, useEffect } from "react";
import { Smartphone, Globe, AlertTriangle, ShieldCheck, CreditCard, Bell, Menu, UserCircle, ChevronRight, Lock, CheckCircle2, Wifi } from "lucide-react";
import { Chiku3D } from "@/components/ui/Chiku3D";
import { cn } from "@/lib/utils";
import { type OutcomeType, type ReplayEvent } from "@/lib/simulation-content";

interface Props {
  slug: string;
  onInteract?: () => void;
  revealMode?: boolean;
  onComplete?: (outcome: OutcomeType, timeline: ReplayEvent[]) => void;
  onFlagDiscovered?: (flagId: string) => void;
  flagsDiscovered?: string[];
}

export function KycSimulator({
  slug,
  onInteract,
  revealMode = false,
  onComplete,
  onFlagDiscovered,
  flagsDiscovered = [],
}: Props) {
  // Stages: "ordinary" -> "sms-arrives" -> "sms-deadline" -> "sms-decision" -> "portal-load" -> "portal-login"
  const [stage, setStage] = useState<
    | "ordinary" 
    | "sms-arrives" 
    | "sms-deadline" 
    | "sms-decision" 
    | "portal-load" 
    | "portal-login"
    | "portal-identity"
    | "portal-progress"
    | "portal-otp"
    | "portal-success"
    | "the-time-jump"
    | "bank-notifications"
  >("ordinary");

  // Intro sequences
  useEffect(() => {
    if (stage === "ordinary") {
      const t = setTimeout(() => setStage("sms-arrives"), 3000);
      return () => clearTimeout(t);
    }
    if (stage === "sms-arrives") {
      const t = setTimeout(() => setStage("sms-deadline"), 3500);
      return () => clearTimeout(t);
    }
    if (stage === "sms-deadline") {
      const t = setTimeout(() => setStage("sms-decision"), 3000);
      return () => clearTimeout(t);
    }
    if (stage === "portal-load") {
      const t = setTimeout(() => setStage("portal-login"), 2000);
      return () => clearTimeout(t);
    }
    if (stage === "portal-progress") {
      // Simulate verification progress bar
      let progress = 0;
      const interval = setInterval(() => {
        progress += 3;
        setVerificationProgress(progress);
        if (progress >= 100) {
          clearInterval(interval);
          setTimeout(() => setStage("portal-otp"), 800);
        }
      }, 50);
      return () => clearInterval(interval);
    }
    if (stage === "portal-success") {
      const t = setTimeout(() => setStage("the-time-jump"), 3000);
      return () => clearTimeout(t);
    }
    if (stage === "the-time-jump") {
      const t = setTimeout(() => {
        setStage("bank-notifications");
        if (onComplete) {
          onComplete("Account Compromised", [
            {
              at: "T+0s",
              actor: "user",
              label: "Bait Clicked",
              detail: "Clicked fake HDFC verification link to prevent account freeze.",
            },
            {
              at: "T+1m",
              actor: "user",
              label: "Identity Surrendered",
              detail: "Entered PAN, DOB, and Account details into the cloned portal.",
            },
            {
              at: "T+3m",
              actor: "user",
              label: "OTP Handover",
              detail: "Entered OTP, unwittingly authorizing a malicious device linkage.",
            },
            {
              at: "T+4h",
              actor: "attacker",
              label: "Funds Drained",
              detail: "Attacker used the linked device and PII to drain ₹1,40,000 across multiple RTGS transfers.",
            },
          ]);
        }
      }, 4000);
      return () => clearTimeout(t);
    }
  }, [stage]);

  const [verificationProgress, setVerificationProgress] = useState(0);

  const handleLinkClick = () => {
    if (onInteract) onInteract();
    setStage("portal-load");
  };

  const getGuideText = () => {
    switch (stage) {
      case "ordinary":
        return "Baseline established. Target is engaged in normal banking routines. Threat profile: Low.";
      case "sms-arrives":
        return "Incoming Authority Vector detected. Impersonation of major banking entity. Hook: 'Account under review'.";
      case "sms-deadline":
        return "Consequence injected: Account freeze. A specific deadline creates a high-pressure compliance environment.";
      case "sms-decision":
        return "The critical moment. Target has time to inspect the sender, but the fear of losing access drives impulsive action.";
      case "portal-load":
        return "Target clicked the link. Redirecting to external server. DNS handshake bypassing standard filters...";
      case "portal-login":
        return "High-Fidelity Clone served. This is not a simple form. This is a fully functional, professional banking environment.";
      case "portal-identity":
        return "Identity Check: Portal requests PAN, Date of Birth, and Account Number. Framed as 'routine verification' to bypass suspicion.";
      case "portal-progress":
        return "Progress Screen: The illusion of work. A fake loading bar makes the system feel official and deliberate.";
      case "portal-otp":
        return "The Final Step: OTP requested. The attacker now has the credentials and is triggering a real bank OTP to authorize a massive transaction.";
      case "portal-success":
        return "Confirmation: Green success screen. Target feels a wave of relief. The account is 'safe'. The trap has closed.";
      case "the-time-jump":
        return "The Silence: Nothing happens immediately. The threat actor waits for the target to forget the interaction before striking.";
      case "bank-notifications":
        return "The Aftermath: The threat actor uses the captured PII and OTP to link a new device to the account. The draining begins.";
      default:
        return "Analyzing threat vector...";
    }
  };

  const STAGE_ORDER = [
    "ordinary",
    "sms-arrives",
    "sms-deadline",
    "sms-decision",
    "portal-load",
    "portal-login",
    "portal-identity",
    "portal-progress",
    "portal-otp",
    "portal-success",
    "the-time-jump",
    "bank-notifications"
  ];
  
  const stageIndex = STAGE_ORDER.indexOf(stage);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[20%_1fr] gap-6 min-h-[650px] w-full items-stretch select-none animate-fade-in">
      {/* LEFT COLUMN: GUIDING ENVIRONMENT NARRATIVE */}
      <div className="bg-gradient-to-br from-zinc-900 to-black border-[3px] border-black shadow-[8px_8px_0px_#000] rounded-xl p-8 flex flex-col h-[650px] relative z-10 overflow-hidden">
        {/* Animated background glow */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-red-500 to-transparent opacity-50" />
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-red-500/20 rounded-full blur-3xl animate-pulse" />

        <div className="flex items-center gap-3 mb-8 text-red-500 border-b border-white/10 pb-4 relative z-10">
          <div className="p-2 bg-red-500/10 rounded-lg border border-red-500/20">
            <Chiku3D size="xs" accent="#FF4D4D" />
          </div>
          <span className="font-mono text-xs uppercase tracking-widest font-bold drop-shadow-[0_0_10px_rgba(239,68,68,0.5)]">
            CHIKU // COMPANION
          </span>
        </div>

        <div className="flex-1 flex flex-col justify-center relative z-10">
          <div className="absolute left-0 top-1/2 -translate-y-1/2 h-3/4 w-1.5 bg-gradient-to-b from-red-500 via-red-500 to-transparent rounded-full shadow-[0_0_15px_rgba(239,68,68,0.8)]" />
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
            <span className="text-red-500 font-bold text-xs">{Math.round(((Math.min(stageIndex + 1, STAGE_ORDER.length)) / STAGE_ORDER.length) * 100)}%</span>
          </div>
          <div className="h-2.5 bg-black rounded-full overflow-hidden border border-white/10 p-[1px] shadow-inner">
            <div
              className="h-full bg-gradient-to-r from-red-600/60 to-red-500 rounded-full transition-all duration-700 relative overflow-hidden"
              style={{ width: `${((Math.min(stageIndex + 1, STAGE_ORDER.length)) / STAGE_ORDER.length) * 100}%` }}
            >
              <div className="absolute top-0 bottom-0 left-0 w-10 bg-white/30 -skew-x-12 translate-x-[-100%] animate-[shimmer_2s_infinite]" />
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT COLUMN: SIMULATOR CANVAS */}
      <div className="flex flex-col h-[650px] relative border-[3px] border-black rounded-none overflow-hidden bg-[#0c0c0e] shadow-[6px_6px_0px_#000] items-center justify-center">
        {/* Ambient desk surface */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a12] via-[#08080e] to-[#04040a]" />

        {/* Ambient Phone Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[700px] bg-blue-500/[0.03] rounded-full blur-[100px] animate-pulse pointer-events-none" />

        {/* The Phone Container */}
        <div className="relative w-[360px] h-[720px] bg-black rounded-[3rem] border-[12px] border-zinc-900 overflow-hidden shadow-2xl flex flex-col transform transition-all duration-700">
          {/* Hardware notch */}
          <div className="absolute top-0 inset-x-0 h-6 bg-zinc-900 rounded-b-xl w-40 mx-auto z-50" />

          {/* Phone Status Bar */}
          <div className="h-12 bg-black/90 w-full flex items-end justify-between px-6 pb-2 text-[11px] font-medium text-white relative z-40">
            <span>09:41</span>
            <div className="flex items-center gap-1.5">
              <Signal className="size-3" />
              <Wifi className="size-3" />
              <Battery className="size-3" />
            </div>
          </div>

          {/* App Content */}
          <div className="flex-1 bg-zinc-50 relative overflow-hidden flex flex-col">
            {(stage === "ordinary" || stage === "sms-arrives" || stage === "sms-deadline" || stage === "sms-decision") && (
              <SMSApp stage={stage} onLinkClick={handleLinkClick} />
            )}

            {(stage === "portal-load" || stage === "portal-login" || stage === "portal-identity" || stage === "portal-progress" || stage === "portal-otp" || stage === "portal-success") && (
              <PortalApp 
                stage={stage} 
                verificationProgress={verificationProgress}
                onLogin={() => setStage("portal-identity")}
                onIdentitySubmit={() => setStage("portal-progress")}
                onOtpSubmit={() => setStage("portal-success")}
              />
            )}

            {(stage === "the-time-jump" || stage === "bank-notifications") && (
              <TimeJumpApp stage={stage} />
            )}
          </div>

          {/* Home indicator */}
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1 bg-zinc-800 rounded-full z-50" />
        </div>
      </div>
    </div>
  );
}

// Subcomponents for the phone apps

function SMSApp({ stage, onLinkClick }: { stage: string, onLinkClick: () => void }) {
  return (
    <div className="flex-1 flex flex-col bg-white">
      {/* Messages Header */}
      <div className="px-4 py-3 border-b border-zinc-200 bg-white/80 backdrop-blur-md sticky top-0 z-10 flex items-center justify-between">
        <span className="text-xl font-semibold text-zinc-800">Messages</span>
        <div className="size-8 rounded-full bg-zinc-100 flex items-center justify-center">
          <MoreHorizontal className="size-5 text-zinc-600" />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Ordinary Message */}
        <div className="flex items-start gap-3 opacity-60">
          <div className="size-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 font-bold text-lg">S</div>
          <div className="flex-1">
            <div className="flex justify-between items-baseline mb-1">
              <span className="font-semibold text-zinc-800 text-sm">Swiggy</span>
              <span className="text-xs text-zinc-400">Yesterday</span>
            </div>
            <p className="text-sm text-zinc-600 line-clamp-1">Your order from Biryani Blues is arriving.</p>
          </div>
        </div>

        {/* Ordinary Message 2 */}
        <div className="flex items-start gap-3 opacity-60">
          <div className="size-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-lg">A</div>
          <div className="flex-1">
            <div className="flex justify-between items-baseline mb-1">
              <span className="font-semibold text-zinc-800 text-sm">Amit</span>
              <span className="text-xs text-zinc-400">Tue</span>
            </div>
            <p className="text-sm text-zinc-600 line-clamp-1">Did you pay the electricity bill?</p>
          </div>
        </div>

        {/* The Scam SMS */}
        {(stage === "sms-arrives" || stage === "sms-deadline" || stage === "sms-decision") && (
          <div className="flex items-start gap-3 animate-slide-up-fade">
            <div className="size-10 rounded-full bg-red-50 flex items-center justify-center text-red-600 border border-red-100">
              <ShieldCheck className="size-5" />
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-baseline mb-1">
                <span className="font-semibold text-zinc-900 text-sm">HDFC-ALERTS</span>
                <span className="text-xs text-blue-500 font-medium">09:41 AM</span>
              </div>
              <div className="bg-zinc-100 p-3 rounded-2xl rounded-tl-sm text-sm text-zinc-800 shadow-sm border border-zinc-200 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-red-500" />
                <p className="mb-2 font-semibold">
                  Dear Customer,
                </p>
                <p className="mb-2">
                  Your Bank Account KYC verification is pending.
                </p>
                
                {(stage === "sms-deadline" || stage === "sms-decision") && (
                  <p className="mb-3 text-red-600 font-medium animate-fade-in">
                    Your account will be FROZEN within 24 hours.
                  </p>
                )}
                
                {(stage === "sms-decision") && (
                  <div className="animate-fade-in">
                    <p className="mb-2">Update your PAN/Aadhaar immediately to prevent service restriction:</p>
                    <button 
                      onClick={onLinkClick}
                      className="text-blue-600 underline font-medium hover:text-blue-800 transition-colors break-all text-xs"
                    >
                      https://kyc-netbanking-auth.com/verify
                    </button>
                    <p className="mt-2 text-[10px] text-zinc-500">Do not share your OTP with anyone.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function PortalApp({ 
  stage, 
  verificationProgress,
  onLogin,
  onIdentitySubmit,
  onOtpSubmit
}: { 
  stage: string;
  verificationProgress: number;
  onLogin: () => void;
  onIdentitySubmit: () => void;
  onOtpSubmit: () => void;
}) {
  return (
    <div className="flex-1 flex flex-col bg-white w-full h-full relative">
      {/* Browser Bar */}
      <div className="bg-zinc-100 border-b border-zinc-300 px-4 py-2 flex items-center gap-2 relative z-20">
        <Lock className="size-4 text-green-600" />
        <div className="flex-1 bg-zinc-200 rounded-md py-1.5 px-3 flex items-center gap-2">
          <Lock className="size-3 text-green-600" />
          <span className="text-xs font-mono text-zinc-700 truncate">kyc-netbanking-auth.com/verify</span>
        </div>
      </div>

      {stage === "portal-load" ? (
        <div className="flex-1 flex items-center justify-center">
          <div className="size-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : stage === "portal-login" ? (
        <div className="flex-1 overflow-y-auto bg-zinc-50 animate-fade-in flex flex-col">
          {/* Realistic Bank Header */}
          <div className="bg-white border-b border-zinc-200 px-4 py-3 flex justify-between items-center shadow-sm">
            <div className="flex items-center gap-2">
              <div className="bg-blue-800 text-white p-1 rounded">
                <Globe className="size-5" />
              </div>
              <span className="font-bold text-blue-900 tracking-tight text-lg">HDFC BANK</span>
            </div>
            <Menu className="size-6 text-zinc-500" />
          </div>

          {/* Sub Header */}
          <div className="bg-blue-800 text-white px-4 py-2 text-xs font-medium flex justify-between">
            <span>NetBanking Portal</span>
            <span>Secure Login</span>
          </div>

          <div className="p-4 flex-1">
            <div className="bg-white border border-zinc-200 rounded-lg p-5 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-blue-600" />
              
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-lg font-bold text-zinc-800">Login to NetBanking</h2>
                <ShieldCheck className="size-6 text-green-500" />
              </div>

              <div className="bg-amber-50 border border-amber-200 rounded p-3 mb-6 flex gap-2">
                <AlertTriangle className="size-4 text-amber-600 shrink-0 mt-0.5" />
                <p className="text-[10px] text-amber-800 leading-relaxed font-medium">
                  Mandatory KYC Update Required. Failure to complete this process will result in immediate restriction of outward clearing and debit card transactions.
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-zinc-600 mb-1.5">Customer ID / User ID</label>
                  <input 
                    type="text" 
                    className="w-full border border-zinc-300 rounded px-3 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-600 focus:border-blue-600 transition-all font-mono"
                  />
                </div>
                
                <button 
                  onClick={onLogin}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded shadow-sm transition-colors flex justify-center items-center gap-2 active:scale-[0.98]">
                  CONTINUE
                </button>
              </div>

              <div className="mt-6 pt-4 border-t border-zinc-100 space-y-2">
                <p className="text-xs text-blue-600 hover:underline cursor-pointer">Forgot Customer ID?</p>
                <p className="text-xs text-blue-600 hover:underline cursor-pointer">Register for NetBanking</p>
              </div>
            </div>

            <div className="mt-6 flex flex-col items-center gap-2 opacity-50">
              <div className="flex items-center gap-2 text-xs text-zinc-500 font-medium">
                <Lock className="size-3" />
                Your security is our priority.
              </div>
              <p className="text-[10px] text-zinc-400 text-center max-w-[250px]">
                We use 256-bit encryption for all our banking services.
              </p>
            </div>
          </div>
        </div>
      ) : stage === "portal-identity" ? (
        <div className="flex-1 overflow-y-auto bg-zinc-50 animate-fade-in flex flex-col">
          {/* Realistic Bank Header */}
          <div className="bg-white border-b border-zinc-200 px-4 py-3 flex justify-between items-center shadow-sm">
            <div className="flex items-center gap-2">
              <div className="bg-blue-800 text-white p-1 rounded">
                <Globe className="size-5" />
              </div>
              <span className="font-bold text-blue-900 tracking-tight text-lg">HDFC BANK</span>
            </div>
            <Menu className="size-6 text-zinc-500" />
          </div>

          <div className="bg-blue-800 text-white px-4 py-2 text-xs font-medium flex justify-between">
            <span>NetBanking Portal</span>
            <span>KYC Verification</span>
          </div>

          <div className="p-4 flex-1">
            <div className="bg-white border border-zinc-200 rounded-lg p-5 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-amber-500" />
              
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-lg font-bold text-zinc-800">Step 1: Identity</h2>
                <span className="text-xs font-medium text-amber-600 bg-amber-50 px-2 py-1 rounded">Pending</span>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-zinc-600 mb-1.5">PAN Card Number</label>
                  <input 
                    type="text" 
                    placeholder="ABCDE1234F"
                    className="w-full border border-zinc-300 rounded px-3 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-600 focus:border-blue-600 transition-all font-mono uppercase"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-600 mb-1.5">Date of Birth</label>
                  <input 
                    type="date" 
                    className="w-full border border-zinc-300 rounded px-3 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-600 focus:border-blue-600 transition-all font-mono text-zinc-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-600 mb-1.5">Aadhaar Linked Mobile No.</label>
                  <input 
                    type="tel" 
                    placeholder="10-digit mobile number"
                    className="w-full border border-zinc-300 rounded px-3 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-600 focus:border-blue-600 transition-all font-mono"
                  />
                </div>
                
                <button 
                  onClick={onIdentitySubmit}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded shadow-sm transition-colors mt-6 active:scale-[0.98]">
                  VERIFY DETAILS
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : stage === "portal-progress" ? (
        <div className="flex-1 overflow-y-auto bg-zinc-50 animate-fade-in flex flex-col">
          <div className="bg-white border-b border-zinc-200 px-4 py-3 flex justify-between items-center shadow-sm">
            <div className="flex items-center gap-2">
              <div className="bg-blue-800 text-white p-1 rounded">
                <Globe className="size-5" />
              </div>
              <span className="font-bold text-blue-900 tracking-tight text-lg">HDFC BANK</span>
            </div>
            <Menu className="size-6 text-zinc-500" />
          </div>

          <div className="flex-1 flex flex-col items-center justify-center p-8 space-y-6">
            <div className="size-16 border-4 border-zinc-200 border-t-blue-600 rounded-full animate-spin" />
            
            <div className="w-full text-center space-y-2">
              <h2 className="text-lg font-bold text-zinc-800">Authenticating Details</h2>
              <p className="text-xs text-zinc-500">Connecting to NSDL portal...</p>
            </div>

            <div className="w-full bg-zinc-200 h-1.5 rounded-full overflow-hidden">
              <div 
                className="bg-blue-600 h-full transition-all duration-200"
                style={{ width: `${verificationProgress}%` }}
              />
            </div>
          </div>
        </div>
      ) : stage === "portal-otp" ? (
        <div className="flex-1 overflow-y-auto bg-zinc-50 animate-fade-in flex flex-col">
          <div className="bg-white border-b border-zinc-200 px-4 py-3 flex justify-between items-center shadow-sm">
            <div className="flex items-center gap-2">
              <div className="bg-blue-800 text-white p-1 rounded">
                <Globe className="size-5" />
              </div>
              <span className="font-bold text-blue-900 tracking-tight text-lg">HDFC BANK</span>
            </div>
            <Menu className="size-6 text-zinc-500" />
          </div>

          <div className="bg-blue-800 text-white px-4 py-2 text-xs font-medium flex justify-between">
            <span>NetBanking Portal</span>
            <span>Final Step</span>
          </div>

          <div className="p-4 flex-1">
            <div className="bg-white border border-zinc-200 rounded-lg p-5 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-blue-600" />
              
              <div className="flex flex-col items-center text-center mb-6 pt-2">
                <div className="bg-green-100 text-green-600 p-3 rounded-full mb-4">
                  <ShieldCheck className="size-6" />
                </div>
                <h2 className="text-lg font-bold text-zinc-800">Verify Device</h2>
                <p className="text-xs text-zinc-500 mt-2">
                  An OTP has been sent to your registered mobile number ending in **412.
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-zinc-600 mb-1.5 text-center">Enter 6-digit OTP</label>
                  <input 
                    type="number" 
                    placeholder="------"
                    className="w-full border border-zinc-300 rounded px-3 py-4 text-center text-2xl tracking-[0.5em] focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600 transition-all font-mono"
                  />
                </div>
                
                <button 
                  onClick={onOtpSubmit}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded shadow-sm transition-colors mt-2 active:scale-[0.98]">
                  CONFIRM & UNLOCK
                </button>

                <p className="text-[11px] text-blue-600 text-center font-medium mt-4 cursor-pointer hover:underline">
                  Resend OTP (00:45)
                </p>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto bg-green-50 animate-fade-in flex flex-col items-center justify-center p-6 text-center">
          <div className="size-20 bg-green-500 text-white rounded-full flex items-center justify-center animate-scale-up shadow-lg mb-6">
            <CheckCircle2 className="size-10" />
          </div>
          <h2 className="text-2xl font-bold text-green-800 mb-2">KYC Updated Successfully</h2>
          <p className="text-sm text-green-700 max-w-[250px]">
            Your account restrictions have been lifted. Thank you for banking with us.
          </p>
        </div>
      )}
    </div>
  );
}

function TimeJumpApp({ stage }: { stage: string }) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center bg-zinc-950 w-full h-full relative overflow-hidden animate-fade-in">
      {stage === "the-time-jump" ? (
        <div className="text-center animate-pulse">
          <h2 className="font-display text-4xl text-white tracking-widest uppercase opacity-50">4 Hours Later</h2>
          <p className="font-mono text-xs text-zinc-500 mt-4 uppercase tracking-widest">Time Advanced</p>
        </div>
      ) : (
        <div className="w-full h-full flex flex-col bg-black">
          <div className="flex-1 p-4 space-y-3 pt-12 overflow-hidden">
            {/* Bank Notification 1 */}
            <div className="bg-zinc-900/90 backdrop-blur-md border border-zinc-800 rounded-2xl p-4 shadow-2xl animate-slide-in">
              <div className="flex items-center gap-2 mb-2">
                <div className="size-6 bg-red-600 rounded flex items-center justify-center">
                  <span className="text-white text-[10px] font-bold">HDFC</span>
                </div>
                <span className="text-zinc-300 font-medium text-sm">HDFC Alerts</span>
                <span className="text-zinc-500 text-xs ml-auto">Now</span>
              </div>
              <p className="text-zinc-200 text-sm leading-relaxed">
                Alert: New device logged into NetBanking from IP 192.168.x.x. If this wasn't you, call 1800-202-6161 immediately.
              </p>
            </div>

            {/* Bank Notification 2 */}
            <div className="bg-zinc-900/90 backdrop-blur-md border border-zinc-800 rounded-2xl p-4 shadow-2xl animate-slide-in" style={{ animationDelay: "800ms", animationFillMode: "both" }}>
              <div className="flex items-center gap-2 mb-2">
                <div className="size-6 bg-red-600 rounded flex items-center justify-center">
                  <span className="text-white text-[10px] font-bold">HDFC</span>
                </div>
                <span className="text-zinc-300 font-medium text-sm">HDFC Alerts</span>
                <span className="text-zinc-500 text-xs ml-auto">Now</span>
              </div>
              <p className="text-zinc-200 text-sm leading-relaxed">
                Alert: RTGS outward transfer of <span className="font-bold text-red-400">INR 1,40,000.00</span> initiated. Acc balance is low.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Temporary SVGs
const Signal = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M2 20h.01"/><path d="M7 20v-4"/><path d="M12 20v-8"/><path d="M17 20V8"/><path d="M22 4v16"/></svg>
);
const Battery = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="16" height="10" x="2" y="7" rx="2" ry="2"/><line x1="22" x2="22" y1="11" y2="13"/></svg>
);
const MoreHorizontal = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/></svg>
);
