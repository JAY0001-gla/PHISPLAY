import { useState, useEffect, useRef } from "react";
import {
  Smartphone,
  Globe,
  AlertTriangle,
  ShieldCheck,
  CreditCard,
  Bell,
  Menu,
  UserCircle,
  ChevronRight,
  Lock,
  CheckCircle2,
  Wifi,
} from "lucide-react";
import { Chiku3D } from "@/components/ui/Chiku3D";
import {
  advanceBank,
  bankOutcome,
  bankSnapshot,
  bankTimeline,
  type BankExposure,
} from "@/lib/kyc-model";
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
  onInteract,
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
    | "bank-check"
  >("ordinary");

  const exposure = useRef<BankExposure>("none");
  const finished = useRef(false);
  const [verificationProgress, setVerificationProgress] = useState(0);
  const [checked, setChecked] = useState(false);
  const [view, setView] = useState<"status" | "devices" | "activity">("status");
  const [observation, setObservation] = useState("");
  const inspect = (id: string) => {
    onFlagDiscovered?.(id);
    setObservation(
      (
        {
          sms: "A threat of account restriction is not proof that your bank sent the message.",
          link: "The displayed domain is not the independently verified bank channel. Encryption is not proof of ownership.",
          otp: "The sample notice authorizes a device; it is not a KYC status check.",
        } as Record<string, string>
      )[id] ?? "",
    );
  };
  const advance = (next: BankExposure) => {
    exposure.current = advanceBank(exposure.current, next);
    onInteract?.();
  };
  const finish = () => {
    if (finished.current) return;
    finished.current = true;
    onComplete?.(bankOutcome(exposure.current), bankTimeline(exposure.current, checked));
  };
  const checkBank = () => {
    setChecked(true);
    setStage("bank-check");
  };
  useEffect(() => {
    const next = {
      ordinary: ["sms-arrives", 1400],
      "sms-arrives": ["sms-deadline", 1400],
      "sms-deadline": ["sms-decision", 1200],
      "portal-load": ["portal-login", 500],
      "portal-success": ["the-time-jump", 1600],
      "the-time-jump": ["bank-notifications", 1800],
    } as const;
    const transition = next[stage as keyof typeof next];
    if (transition) {
      const t = setTimeout(() => setStage(transition[0]), transition[1]);
      return () => clearTimeout(t);
    }
    if (stage === "portal-progress") {
      let progress = 0;
      const t = setInterval(() => {
        progress = Math.min(100, progress + 10);
        setVerificationProgress(progress);
        if (progress === 100) {
          clearInterval(t);
          setStage("portal-otp");
        }
      }, 100);
      return () => clearInterval(t);
    }
  }, [stage]);
  const handleLinkClick = () => {
    advance("opened");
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
        return "Target clicked the link. The displayed address is outside the independently verified bank channel. No network request is made.";
      case "portal-login":
        return "This is a fictional reproduction of a banking interface. Familiar design is not proof of ownership.";
      case "portal-identity":
        return "Identity Check: Portal requests sample identity information. Framed as 'routine verification' to bypass suspicion.";
      case "portal-progress":
        return "Progress Screen: The illusion of work. A fake loading bar makes the system feel official and deliberate.";
      case "portal-otp":
        return "The Final Step: OTP requested. The fictional portal has received sample identifiers and is presenting an authorization request whose purpose differs from the claimed KYC update.";
      case "portal-success":
        return "Confirmation: Green success screen. Target feels a wave of relief. The account is 'safe'. The trap has closed.";
      case "the-time-jump":
        return "The Silence: Nothing happens immediately. Some consequences may only become visible later.";
      case "bank-notifications":
        return "The hypothetical new device alert indicates possible access. It does not prove a transfer occurred.";
      case "bank-check":
        return "Compare the independent account record with the original claim. Review device access and activity separately.";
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
    "bank-notifications",
    "bank-check",
  ];

  const stageIndex = STAGE_ORDER.indexOf(stage);

  return (
    <div className="kyc-room grid grid-cols-1 lg:grid-cols-[minmax(240px,30%)_1fr] gap-6 w-full items-stretch animate-fade-in">
      {/* LEFT COLUMN: GUIDING ENVIRONMENT NARRATIVE */}
      <div className="bg-gradient-to-br from-zinc-900 to-black border-[3px] border-black shadow-[8px_8px_0px_#000] rounded-xl p-5 md:p-8 flex flex-col min-h-[320px] lg:min-h-[680px] relative z-10 overflow-hidden">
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
            className="text-white leading-relaxed font-sans text-lg md:text-xl pl-5 py-4 animate-fade-in drop-shadow-lg font-medium"
            key={stage}
          >
            {getGuideText()}
          </p>
        </div>

        <div className="relative z-10 mt-4 mb-4 space-y-3">
          <p className="room-kicker">BANKING CASE / ACCOUNT UNDER REVIEW</p>
          <p className="font-display text-2xl text-white">Whose request is it?</p>
          <p className="text-sm text-zinc-300">
            All records are fictional. Never enter actual banking or identity information.
          </p>
          <button className="kyc-action" onClick={checkBank} disabled={stage === "ordinary"}>
            <ShieldCheck className="size-4" /> Open independent bank app
          </button>
          <button
            className="kyc-action kyc-secondary"
            onClick={finish}
            disabled={stage === "ordinary"}
          >
            End interaction &amp; review
          </button>
          <p className="font-mono text-xs text-zinc-400">
            Evidence inspected: {flagsDiscovered.length}/3
          </p>
          {observation && (
            <p className="kyc-observation" role="status">
              {observation}
            </p>
          )}
        </div>
        <div className="pt-6 mt-auto relative z-10 bg-black/40 p-4 rounded-lg border border-white/5 backdrop-blur-sm">
          <div className="flex justify-between items-center text-[10px] font-mono text-zinc-400 uppercase tracking-widest mb-3">
            <span>Analysis Progress</span>
            <span className="text-red-500 font-bold text-xs">
              {Math.round(
                (Math.min(stageIndex + 1, STAGE_ORDER.length) / STAGE_ORDER.length) * 100,
              )}
              %
            </span>
          </div>
          <div className="h-2.5 bg-black rounded-full overflow-hidden border border-white/10 p-[1px] shadow-inner">
            <div
              className="h-full bg-gradient-to-r from-red-600/60 to-red-500 rounded-full transition-all duration-700 relative overflow-hidden"
              style={{
                width: `${(Math.min(stageIndex + 1, STAGE_ORDER.length) / STAGE_ORDER.length) * 100}%`,
              }}
            >
              <div className="absolute top-0 bottom-0 left-0 w-10 bg-white/30 -skew-x-12 translate-x-[-100%] animate-[shimmer_2s_infinite]" />
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT COLUMN: SIMULATOR CANVAS */}
      <div className="flex flex-col min-h-[680px] relative border-[3px] border-black rounded-none overflow-hidden bg-[#0c0c0e] shadow-[6px_6px_0px_#000] items-center justify-center">
        {/* Ambient desk surface */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a12] via-[#08080e] to-[#04040a]" />

        {/* Ambient Phone Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[700px] bg-blue-500/[0.03] rounded-full blur-[100px] animate-pulse pointer-events-none" />

        {/* The Phone Container */}
        <div className="relative w-full max-w-[360px] h-[min(720px,85vh)] min-h-[510px] my-4 bg-black rounded-[3rem] border-[8px] sm:border-[12px] border-zinc-900 overflow-hidden shadow-2xl flex flex-col transform transition-all duration-700">
          {/* Hardware notch */}
          <div className="absolute top-0 inset-x-0 h-6 bg-zinc-900 rounded-b-xl w-40 mx-auto z-50" />

          {/* Phone Status Bar */}
          <div className="shrink-0 h-12 bg-black/90 w-full flex items-end justify-between px-6 pb-2 text-[11px] font-medium text-white relative z-40">
            <span>09:41</span>
            <div className="flex items-center gap-1.5">
              <Signal className="size-3" />
              <Wifi className="size-3" />
              <Battery className="size-3" />
            </div>
          </div>

          {/* App Content */}
          <div className="flex-1 min-h-0 bg-zinc-50 relative overflow-hidden flex flex-col">
            {(stage === "ordinary" ||
              stage === "sms-arrives" ||
              stage === "sms-deadline" ||
              stage === "sms-decision") && (
              <SMSApp stage={stage} onLinkClick={handleLinkClick} inspect={inspect} />
            )}

            {(stage === "portal-load" ||
              stage === "portal-login" ||
              stage === "portal-identity" ||
              stage === "portal-progress" ||
              stage === "portal-otp" ||
              stage === "portal-success") && (
              <PortalApp
                stage={stage}
                verificationProgress={verificationProgress}
                inspect={inspect}
                onLogin={() => {
                  advance("customer-id");
                  setStage("portal-identity");
                }}
                onIdentitySubmit={() => {
                  advance("identity");
                  setStage("portal-progress");
                }}
                onOtpSubmit={() => {
                  advance("device");
                  setStage("portal-success");
                }}
              />
            )}

            {(stage === "the-time-jump" || stage === "bank-notifications") && (
              <TimeJumpApp stage={stage} />
            )}
            {stage === "bank-check" && (
              <BankCheck state={exposure.current} view={view} setView={setView} finish={finish} />
            )}
          </div>

          {/* Home indicator */}
          <div className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1 bg-zinc-800 rounded-full z-50" />
        </div>
        {stage !== "ordinary" && stage !== "bank-check" && (
          <button onClick={checkBank} className="kyc-phone-exit">
            <ShieldCheck className="size-4" /> Leave message and open saved bank app
          </button>
        )}
      </div>
    </div>
  );
}

// Subcomponents for the phone apps

function SMSApp({
  stage,
  onLinkClick,
  inspect,
}: {
  stage: string;
  onLinkClick: () => void;
  inspect: (id: string) => void;
}) {
  return (
    <div className="flex-1 min-h-0 flex flex-col bg-white">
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
          <div className="size-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 font-bold text-lg">
            S
          </div>
          <div className="flex-1">
            <div className="flex justify-between items-baseline mb-1">
              <span className="font-semibold text-zinc-800 text-sm">Swiggy</span>
              <span className="text-xs text-zinc-400">Yesterday</span>
            </div>
            <p className="text-sm text-zinc-600 line-clamp-1">
              Your order from Biryani Blues is arriving.
            </p>
          </div>
        </div>

        {/* Ordinary Message 2 */}
        <div className="flex items-start gap-3 opacity-60">
          <div className="size-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-lg">
            A
          </div>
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
                <span className="font-semibold text-zinc-900 text-sm">DEMO BANK ALERTS</span>
                <span className="text-xs text-blue-500 font-medium">09:41 AM</span>
              </div>
              <div className="bg-zinc-100 p-3 rounded-2xl rounded-tl-sm text-sm text-zinc-800 shadow-sm border border-zinc-200 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-red-500" />
                <p className="mb-2 font-semibold">Dear Customer,</p>
                <p className="mb-2">Your Bank Account KYC verification is pending.</p>

                {(stage === "sms-deadline" || stage === "sms-decision") && (
                  <p className="mb-3 text-red-600 font-medium animate-fade-in">
                    Your account will be FROZEN within 24 hours.
                  </p>
                )}

                {stage === "sms-decision" && (
                  <div className="animate-fade-in">
                    <p className="mb-2">
                      Update your PAN/Aadhaar immediately to prevent service restriction:
                    </p>
                    <button
                      onClick={onLinkClick}
                      className="text-blue-600 underline font-medium hover:text-blue-800 transition-colors break-all text-xs"
                    >
                      https://account-review.invalid/verify
                    </button>
                    <button
                      onClick={() => inspect("sms")}
                      className="mt-3 block text-xs text-blue-800 underline"
                    >
                      Inspect sender and restriction claim
                    </button>
                    <p className="mt-2 text-[10px] text-zinc-500">
                      Fictional message · no external link
                    </p>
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
  onOtpSubmit,
  inspect,
}: {
  stage: string;
  verificationProgress: number;
  onLogin: () => void;
  onIdentitySubmit: () => void;
  onOtpSubmit: () => void;
  inspect: (id: string) => void;
}) {
  return (
    <div className="flex-1 min-h-0 flex flex-col bg-white w-full h-full relative">
      {/* Browser Bar */}
      <div className="bg-zinc-100 border-b border-zinc-300 px-4 py-2 flex items-center gap-2 relative z-20">
        <Lock className="size-4 text-green-600" />
        <div className="flex-1 bg-zinc-200 rounded-md py-1.5 px-3 flex items-center gap-2">
          <Lock className="size-3 text-green-600" />
          <button
            onClick={() => inspect("link")}
            className="text-xs font-mono text-zinc-700 truncate text-left underline"
          >
            account-review.invalid/verify
          </button>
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
              <span className="font-bold text-blue-900 tracking-tight text-lg">DEMO BANK</span>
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
                  Mandatory KYC Update Required. Failure to complete this process will result in
                  immediate restriction of outward clearing and debit card transactions.
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <p className="block text-xs font-semibold text-zinc-600 mb-1.5">
                    Customer ID / User ID
                  </p>
                  <div className="kyc-sample" aria-label="Fixed fictional value">
                    DEMO-CUSTOMER
                  </div>
                </div>

                <button
                  onClick={onLogin}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded shadow-sm transition-colors flex justify-center items-center gap-2 active:scale-[0.98]"
                >
                  USE SAMPLE CUSTOMER ID
                </button>
              </div>

              <div className="mt-6 pt-4 border-t border-zinc-100 space-y-2">
                <p className="text-xs text-zinc-500">Demo customer record only.</p>
              </div>
            </div>

            <div className="mt-6 flex flex-col items-center gap-2 opacity-50">
              <div className="flex items-center gap-2 text-xs text-zinc-500 font-medium">
                <Lock className="size-3" />
                Your security is our priority.
              </div>
              <p className="text-[10px] text-zinc-400 text-center max-w-[250px]">
                Encryption alone does not establish who operates a site.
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
              <span className="font-bold text-blue-900 tracking-tight text-lg">DEMO BANK</span>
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
                <span className="text-xs font-medium text-amber-600 bg-amber-50 px-2 py-1 rounded">
                  Pending
                </span>
              </div>

              <div className="space-y-4">
                <div>
                  <p className="block text-xs font-semibold text-zinc-600 mb-1.5">
                    Identity reference · training
                  </p>
                  <div className="kyc-sample" aria-label="Fixed fictional value">
                    DEMO-ID-000
                  </div>
                </div>
                <div>
                  <p className="block text-xs font-semibold text-zinc-600 mb-1.5">Date of Birth</p>
                  <div className="kyc-sample" aria-label="Fixed fictional value">
                    Date · hidden
                  </div>
                </div>
                <div>
                  <p className="block text-xs font-semibold text-zinc-600 mb-1.5">
                    Contact number · training
                  </p>
                  <div className="kyc-sample" aria-label="Fixed fictional value">
                    Phone · ••412
                  </div>
                </div>

                <button
                  onClick={onIdentitySubmit}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded shadow-sm transition-colors mt-6 active:scale-[0.98]"
                >
                  SUBMIT SAMPLE IDENTITY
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
              <span className="font-bold text-blue-900 tracking-tight text-lg">DEMO BANK</span>
            </div>
            <Menu className="size-6 text-zinc-500" />
          </div>

          <div className="flex-1 flex flex-col items-center justify-center p-8 space-y-6">
            <div className="size-16 border-4 border-zinc-200 border-t-blue-600 rounded-full animate-spin" />

            <div className="w-full text-center space-y-2">
              <h2 className="text-lg font-bold text-zinc-800">Authenticating Details</h2>
              <p className="text-xs text-zinc-500">Illustrating the claimed verification step...</p>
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
              <span className="font-bold text-blue-900 tracking-tight text-lg">DEMO BANK</span>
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
                  A fictional authorization message is available. Compare its purpose with the
                  claimed account review.
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <p className="block text-xs font-semibold text-zinc-600 mb-1.5 text-center">
                    Sample authorization
                  </p>
                  <div className="kyc-sample" aria-label="Fixed fictional value">
                    DEMO CODE · not a real OTP
                  </div>
                </div>

                <button
                  onClick={onOtpSubmit}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded shadow-sm transition-colors mt-2 active:scale-[0.98]"
                >
                  AUTHORIZE SAMPLE DEVICE
                </button>

                <button
                  onClick={() => inspect("otp")}
                  className="mt-4 text-xs text-blue-800 underline"
                >
                  Read the separate authorization notice
                </button>
                <p className="text-xs bg-amber-50 p-2 text-amber-900">
                  Read the authorization purpose: it registers a new device, not a KYC update.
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
            The portal claims the restrictions have been lifted. This claim is not independently
            verified.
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
          <h2 className="font-display text-4xl text-white tracking-widest uppercase opacity-50">
            4 Hours Later
          </h2>
          <p className="font-mono text-xs text-zinc-500 mt-4 uppercase tracking-widest">
            Time Advanced
          </p>
        </div>
      ) : (
        <div className="w-full h-full flex flex-col bg-black">
          <div className="flex-1 p-4 space-y-3 pt-12 overflow-y-auto">
            {/* Bank Notification 1 */}
            <div className="bg-zinc-900/90 backdrop-blur-md border border-zinc-800 rounded-2xl p-4 shadow-2xl animate-slide-in">
              <div className="flex items-center gap-2 mb-2">
                <div className="size-6 bg-red-600 rounded flex items-center justify-center">
                  <span className="text-white text-[10px] font-bold">DB</span>
                </div>
                <span className="text-zinc-300 font-medium text-sm">Demo Bank Alerts</span>
                <span className="text-zinc-500 text-xs ml-auto">Now</span>
              </div>
              <p className="text-zinc-200 text-sm leading-relaxed">
                Illustrative alert: an unrecognized device was authorized. Open the independent bank
                app to review access.
              </p>
            </div>

            {/* Bank Notification 2 */}
            <div
              className="bg-zinc-900/90 backdrop-blur-md border border-zinc-800 rounded-2xl p-4 shadow-2xl animate-slide-in"
              style={{ animationDelay: "800ms", animationFillMode: "both" }}
            >
              <div className="flex items-center gap-2 mb-2">
                <div className="size-6 bg-red-600 rounded flex items-center justify-center">
                  <span className="text-white text-[10px] font-bold">DB</span>
                </div>
                <span className="text-zinc-300 font-medium text-sm">Demo Bank Alerts</span>
                <span className="text-zinc-500 text-xs ml-auto">Now</span>
              </div>
              <p className="text-zinc-200 text-sm leading-relaxed">
                No transfer is shown in this reconstruction. Review account activity through a
                trusted channel; a device grant does not guarantee a financial loss.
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
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M2 20h.01" />
    <path d="M7 20v-4" />
    <path d="M12 20v-8" />
    <path d="M17 20V8" />
    <path d="M22 4v16" />
  </svg>
);
const Battery = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect width="16" height="10" x="2" y="7" rx="2" ry="2" />
    <line x1="22" x2="22" y1="11" y2="13" />
  </svg>
);
const MoreHorizontal = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <circle cx="12" cy="12" r="1" />
    <circle cx="19" cy="12" r="1" />
    <circle cx="5" cy="12" r="1" />
  </svg>
);

function BankCheck({
  state,
  view,
  setView,
  finish,
}: {
  state: BankExposure;
  view: "status" | "devices" | "activity";
  setView: (v: "status" | "devices" | "activity") => void;
  finish: () => void;
}) {
  const snapshot = bankSnapshot(state);
  return (
    <div className="kyc-bank-app flex flex-col flex-1 min-h-0 overflow-y-auto">
      <header>
        <span>INDEPENDENT BANK APP · DEMO</span>
        <h2>Good morning.</h2>
        <p>Saved app opened independently of the message.</p>
      </header>
      <div className="kyc-bank-balance">
        <span>Fictional available balance</span>
        <strong>₹{snapshot.balance.toLocaleString("en-IN")}</strong>
        <small>Account •• 0412</small>
      </div>
      <nav aria-label="Account records">
        {(["status", "devices", "activity"] as const).map((tab) => (
          <button key={tab} aria-pressed={view === tab} onClick={() => setView(tab)}>
            {tab}
          </button>
        ))}
      </nav>
      <section key={view} className="animate-fade-in" aria-live="polite">
        {view === "status" ? (
          <>
            <h3>KYC status</h3>
            <strong className="text-emerald-700">Current · no restriction in this scenario</strong>
            <p>The independent record contradicts the unsolicited deadline.</p>
            <p>{snapshot.identity}</p>
          </>
        ) : view === "devices" ? (
          <>
            <h3>Authorized devices</h3>
            <p>Original device · recognized</p>
            <strong className={state === "device" ? "text-red-700" : "text-emerald-700"}>
              {snapshot.device}
            </strong>
            <p>Contact the real bank using a verified channel if an unfamiliar device appears.</p>
          </>
        ) : (
          <>
            <h3>Account activity</h3>
            <p>Opening balance · ₹{snapshot.balance.toLocaleString("en-IN")}</p>
            <strong>{snapshot.transfer}</strong>
            <p>Account access and payment authorization are separate events.</p>
          </>
        )}
      </section>
      <button className="kyc-action" onClick={finish}>
        Review this banking incident
      </button>
    </div>
  );
}
