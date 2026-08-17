import { useState, useEffect } from "react";
import {
  Eye,
  ShieldAlert,
  Mail,
  Search,
  Send,
  User,
  ChevronRight,
  Lock,
  Bell,
  AlertTriangle,
  HelpCircle,
  Globe,
  RefreshCw,
  ArrowLeft,
  CheckCircle,
  Inbox,
  FileText,
  Trash2,
  Archive,
  Star,
  Smartphone,
  Laptop,
  AlertCircle,
  ExternalLink,
  ShieldCheck,
  KeyRound,
  Wifi,
  MousePointer2,
} from "lucide-react";
import { Chiku3D } from "@/components/ui/Chiku3D";
import { cn } from "@/lib/utils";

import type { OutcomeType, ReplayEvent } from "@/lib/simulation-content";

type Props = {
  slug: string;
  onInteract: () => void;
  revealMode?: boolean;
  onFlagDiscovered?: (flagId: string) => void;
  onComplete?: (outcome: OutcomeType, timeline: ReplayEvent[]) => void;
  flagsDiscovered?: string[];
};

export function PhishingSimulator({
  slug,
  onInteract,
  revealMode,
  onFlagDiscovered,
  onComplete,
  flagsDiscovered,
}: Props) {
  if (slug === "mirror-login") {
    return (
      <InstagramPhish
        onInteract={onInteract}
        revealMode={revealMode}
        onFlagDiscovered={onFlagDiscovered}
        onComplete={onComplete}
        flagsDiscovered={flagsDiscovered || []}
      />
    );
  }
  if (slug === "browser-in-browser") {
    return <BrowserInBrowserPhish onInteract={onInteract} revealMode={revealMode} />;
  }
  if (slug === "ceo-email-spoof") {
    return <CeoEmailPhish onInteract={onInteract} revealMode={revealMode} />;
  }
  if (slug === "instagram-copyright") {
    return <InstagramCopyrightPhish onInteract={onInteract} revealMode={revealMode} />;
  }

  return <InstagramPhish onInteract={onInteract} revealMode={revealMode} />;
}

/* ==================== Instagram Phish — Branching Investigation ==================== */
type IGProps = {
  onInteract: () => void;
  revealMode?: boolean;
  onFlagDiscovered?: (flagId: string) => void;
  onComplete?: (outcome: OutcomeType, timeline: ReplayEvent[]) => void;
  flagsDiscovered?: string[];
};

type Stage =
  | "lockscreen"
  | "phone-home"
  | "inbox"
  | "email"
  | "browser"
  | "login"
  | "loading"
  | "notifications"
  | "timeline";

export function InstagramPhish({
  onInteract,
  revealMode,
  onFlagDiscovered,
  onComplete,
  flagsDiscovered = [],
}: IGProps) {
  const [stage, setStage] = useState<Stage>("lockscreen");
  const [riskScore, setRiskScore] = useState(0);
  const [timeline, setTimeline] = useState<ReplayEvent[]>([
    {
      at: "T+0s",
      actor: "attacker",
      label: "Phishing kit deployed",
      detail: "Clone of Instagram login hosted on cheap .co domain.",
    },
  ]);
  const [aftermathPhase, setAftermathPhase] = useState(-1);
  const [transitioning, setTransitioning] = useState(false);
  const [enteredCreds, setEnteredCreds] = useState(false);

  // High-fidelity interactive state hooks
  const [igUsername, setIgUsername] = useState("target_creator");
  const [igPassword, setIgPassword] = useState("");
  const [showUrlAnalysis, setShowUrlAnalysis] = useState(false);
  const [showSslAnalysis, setShowSslAnalysis] = useState(false);
  const [phoneUnlocked, setPhoneUnlocked] = useState(false);
  const [notificationCleared, setNotificationCleared] = useState(false);
  const [senderInspected, setSenderInspected] = useState(false);
  const [threatNeutralized, setThreatNeutralized] = useState(false);

  const [activeEmailFolder, setActiveEmailFolder] = useState<"inbox" | "spam" | "trash">("inbox");
  const [selectedEmail, setSelectedEmail] = useState<"instagram" | "adobe" | null>("instagram");
  const [emailDeleted, setEmailDeleted] = useState(false);
  const [emailReportedSpam, setEmailReportedSpam] = useState(false);
  const [showInstagramApp, setShowInstagramApp] = useState(false);
  const [linkInspected, setLinkInspected] = useState(false);
  const [tabClosedAlert, setTabClosedAlert] = useState(false);

  const [showSettingsApp, setShowSettingsApp] = useState(false);
  const [showPhoneBrowserApp, setShowPhoneBrowserApp] = useState(false);
  const [phoneShaking, setPhoneShaking] = useState(false);

  // Scene 1 cinematic intro sequence
  const [screenOn, setScreenOn] = useState(false);
  const [notificationVisible, setNotificationVisible] = useState(false);
  const [phoneBuzzed, setPhoneBuzzed] = useState(false);
  const [dismissingNotification, setDismissingNotification] = useState(false);

  // Guide texts (max 1-2 lines, short and conversational)
  const getGuideText = () => {
    if (threatNeutralized) {
      return "Threat neutralized. You successfully avoided the trap. Proceed to review the incident report.";
    }
    if (showSettingsApp) {
      return "Phone settings menu. Inspect security configuration and linked user profiles.";
    }
    if (showPhoneBrowserApp) {
      return "Chrome browser. Switch tabs to access your webmail inbox or security alerts.";
    }
    switch (stage) {
      case "lockscreen":
        if (!screenOn) return "Target device idle.";
        if (!notificationVisible) return "Screen wake event detected.";
        return "Inbound push notification. Source: Unverified.";
      case "phone-home":
        return "Device unlocked. Awaiting user verification action.";
      case "inbox":
        return senderInspected
          ? "Sender domain mismatch detected by user."
          : "Inbox rendered. High-priority bait injected at top.";
      case "email":
        if (tabClosedAlert) {
          return "Threat neutralized. User discarded the payload.";
        }
        if (linkInspected) {
          return "Redirect inspected. Domain spoofing confirmed.";
        }
        return flagsDiscovered.includes("sender")
          ? "Sender discrepancy logged."
          : "Payload opened. Urgency triggers engaged.";
      case "browser":
      case "login":
        if (enteredCreds) {
          return "Credentials submitted. Payload executed.";
        }
        if (flagsDiscovered.includes("domain")) {
          return "Typo-squatting detected in URL bar.";
        }
        return "Malicious portal loaded. Awaiting credentials.";
      case "loading":
        return "Establishing secure tunnel to exfiltration server...";
      case "notifications":
        return "Account takeover sequence initiated.";
      case "timeline":
        return "Simulation complete. Review incident logs.";
    }
  };

  const stageNumber = {
    lockscreen: 1,
    "phone-home": 1,
    inbox: 2,
    email: 3,
    browser: 4,
    login: 5,
    loading: 6,
    notifications: 7,
    timeline: 8,
  }[stage];

  // Scene 1 cinematic intro: dark → screen on → vibrate → notification
  useEffect(() => {
    if (stage === "lockscreen" && !screenOn) {
      const wakeTimer = setTimeout(() => {
        setPhoneBuzzed(true);
        setScreenOn(true);
        // Reset buzz after animation completes
        setTimeout(() => setPhoneBuzzed(false), 700);
      }, 1800);
      const notifTimer = setTimeout(() => {
        setNotificationVisible(true);
      }, 3000);
      return () => {
        clearTimeout(wakeTimer);
        clearTimeout(notifTimer);
      };
    }
  }, [stage, screenOn]);

  // Auto-redirect effect for login loading
  useEffect(() => {
    if (stage === "loading") {
      const timer = setTimeout(() => {
        setStage("notifications");
        startAftermath();
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [stage]);

  const handleChoice = (
    nextStage: Stage,
    riskDelta: number,
    flags: string[],
    timelineLabel: string,
    credsEntered: boolean = false,
  ) => {
    if (transitioning) return;
    setTransitioning(true);

    onInteract();

    if (credsEntered) setEnteredCreds(true);
    setRiskScore((prev) => prev + riskDelta);

    flags.forEach((f) => {
      if (onFlagDiscovered) onFlagDiscovered(f);
    });

    setTimeline((prev) => [
      ...prev,
      {
        at: `T+${prev.length * 15}s`,
        actor: "user",
        label: timelineLabel,
        detail: "User action recorded.",
      },
    ]);

    setTimeout(() => {
      setStage(nextStage);
      setTransitioning(false);
    }, 800);
  };

  const handleNeutralize = (actionLabel: string, detailText: string, riskDelta: number) => {
    onInteract();
    setRiskScore((prev) => prev + riskDelta);
    setThreatNeutralized(true);

    const newEvent = {
      at: `T+${timeline.length * 15}s`,
      actor: "user" as const,
      label: actionLabel,
      detail: detailText,
    };
    setTimeline((prev) => [...prev, newEvent]);

    setTimeout(() => {
      // Calculate final outcome inline to avoid stale state issues in the timeout
      const finalOutcome: OutcomeType = "Threat Avoided";
      if (onComplete) {
        onComplete(finalOutcome, [...timeline, newEvent]);
      }
    }, 800);
  };

  const addTimelineEvent = (label: string, detail: string, actor: "user" | "attacker" = "user") => {
    setTimeline((prev) => {
      if (prev.some((e) => e.label === label)) return prev;
      return [...prev, { at: `T+${prev.length * 15}s`, actor, label, detail }];
    });
  };

  const triggerPhoneBuzz = () => {
    setPhoneShaking(true);
    setTimeout(() => setPhoneShaking(false), 500);
  };

  const startAftermath = () => {
    setAftermathPhase(0);
    triggerPhoneBuzz();

    // Phase 1 (New login)
    setTimeout(() => {
      setAftermathPhase(1);
      triggerPhoneBuzz();
      setTimeline((prev) => [
        ...prev,
        {
          at: "T+15m",
          actor: "attacker",
          label: "New login detected",
          detail: "Attacker successfully authenticated from Moscow, RU.",
        },
      ]);
    }, 2000);

    // Phase 2 (Recovery email changed)
    setTimeout(() => {
      setAftermathPhase(2);
      triggerPhoneBuzz();
      setTimeline((prev) => [
        ...prev,
        {
          at: "T+30m",
          actor: "attacker",
          label: "Recovery email changed",
          detail: "Attacker updated recovery email to hacker_node_99@sec-mail.ru.",
        },
      ]);
    }, 4500);

    // Phase 3 (Password changed / Locked out)
    setTimeout(() => {
      setAftermathPhase(3);
      triggerPhoneBuzz();
      setTimeline((prev) => [
        ...prev,
        {
          at: "T+1h",
          actor: "attacker",
          label: "Account locked",
          detail: "Password changed. User locked out.",
        },
      ]);
    }, 7000);
  };

  const handleTimelineComplete = (finalLabel?: string) => {
    let finalTimeline = timeline;
    if (finalLabel) {
      finalTimeline = [
        ...timeline,
        {
          at: `T+${timeline.length * 15}s`,
          actor: "user",
          label: finalLabel,
          detail: "User action recorded.",
        },
      ];
      setTimeline(finalTimeline);
    }

    let outcome: OutcomeType = "Threat Avoided";
    if (threatNeutralized || riskScore <= -5) outcome = "Threat Avoided";
    else if (riskScore <= -1) outcome = "Mostly Safe";
    else if (riskScore <= 3) outcome = "Partial Exposure";
    else if (riskScore <= 7) outcome = "High Risk";
    else outcome = "Account Compromised";

    if (onComplete) {
      onComplete(outcome, finalTimeline);
    }
  };

  // Helper component to render Desktop Email Client Sidebar
  const renderEmailSidebar = () => (
    <div className="w-44 bg-zinc-900/30 border-r border-border/15 p-4 flex flex-col font-mono text-xs select-none">
      <button className="bg-gradient-to-r from-primary/10 to-accent/15 border border-primary/25 text-zinc-200 text-[10px] uppercase tracking-wider py-2 px-3 rounded-lg flex items-center justify-center gap-1.5 mb-6 font-semibold shadow-sm opacity-80 cursor-not-allowed">
        <Mail className="size-3 text-primary" />
        <span>Compose</span>
      </button>
      <div className="space-y-1.5 text-zinc-400">
        <div
          onClick={() => {
            setActiveEmailFolder("inbox");
            setStage("inbox");
          }}
          className={cn(
            "flex items-center justify-between px-3 py-2 rounded-lg cursor-pointer transition-colors",
            activeEmailFolder === "inbox" && (stage === "inbox" || stage === "email")
              ? "text-white bg-zinc-800/40 font-bold"
              : "hover:text-zinc-200 hover:bg-zinc-900/30",
          )}
        >
          <div className="flex items-center gap-2">
            <Inbox className="size-3.5" />
            <span>Inbox</span>
          </div>
          {!emailDeleted && !emailReportedSpam && (
            <span className="bg-primary/25 border border-primary/30 text-primary text-[9px] font-bold px-1.5 py-0.2 rounded-full font-mono">
              1
            </span>
          )}
        </div>
        <div
          onClick={() => {
            setActiveEmailFolder("spam");
            setStage("inbox");
          }}
          className={cn(
            "flex items-center justify-between px-3 py-2 rounded-lg cursor-pointer transition-colors",
            activeEmailFolder === "spam" && stage === "inbox"
              ? "text-white bg-zinc-800/40 font-bold"
              : "hover:text-zinc-200 hover:bg-zinc-900/30",
          )}
        >
          <div className="flex items-center gap-2">
            <AlertCircle className="size-3.5" />
            <span>Spam</span>
          </div>
          {emailReportedSpam && (
            <span className="bg-orange-500/25 border border-orange-500/30 text-orange-400 text-[9px] font-bold px-1.5 py-0.2 rounded-full font-mono">
              1
            </span>
          )}
        </div>
        <div
          onClick={() => {
            setActiveEmailFolder("trash");
            setStage("inbox");
          }}
          className={cn(
            "flex items-center justify-between px-3 py-2 rounded-lg cursor-pointer transition-colors",
            activeEmailFolder === "trash" && stage === "inbox"
              ? "text-white bg-zinc-800/40 font-bold"
              : "hover:text-zinc-200 hover:bg-zinc-900/30",
          )}
        >
          <div className="flex items-center gap-2">
            <Trash2 className="size-3.5" />
            <span>Trash</span>
          </div>
          {emailDeleted && (
            <span className="bg-red-500/25 border border-red-500/30 text-red-400 text-[9px] font-bold px-1.5 py-0.2 rounded-full font-mono">
              1
            </span>
          )}
        </div>
      </div>
    </div>
  );

  const handleNotificationClick = () => {
    setPhoneUnlocked(true);
    setTimeout(() => {
      handleChoice("inbox", 1, [], "Opened lockscreen notification");
    }, 500);
  };

  const handleSwipeUnlock = () => {
    setPhoneUnlocked(true);
    setTimeout(() => {
      setStage("phone-home");
      setPhoneUnlocked(false);
    }, 500);
  };

  const handleClearNotification = (e: React.MouseEvent) => {
    e.stopPropagation();
    setDismissingNotification(true);
    setTimeout(() => {
      setNotificationCleared(true);
      setDismissingNotification(false);
      handleChoice("phone-home", -1, [], "Dismissed notification — ignored the bait");
    }, 400);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[20%_1fr] gap-6 min-h-[650px] w-full items-stretch select-none animate-fade-in">
      {/* LEFT COLUMN: GUIDING ENVIRONMENT NARRATIVE */}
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
            <span className="text-primary font-bold text-xs">{Math.round(((Math.min(stageNumber, 8)) / 8) * 100)}%</span>
          </div>
          <div className="h-2.5 bg-black rounded-full overflow-hidden border border-white/10 p-[1px] shadow-inner">
            <div
              className="h-full bg-gradient-to-r from-primary/60 to-primary rounded-full transition-all duration-700 relative overflow-hidden"
              style={{ width: `${((Math.min(stageNumber, 8)) / 8) * 100}%` }}
            >
              <div className="absolute top-0 bottom-0 left-0 w-10 bg-white/30 -skew-x-12 translate-x-[-100%] animate-[shimmer_2s_infinite]" />
            </div>
          </div>
        </div>
      </div>

      {/* CENTER COLUMN: FULL SCREEN INTERACTIVE CANVAS */}
      <div className="flex flex-col h-[650px] relative border-[3px] border-black rounded-none overflow-hidden bg-[#0c0c0e] shadow-[6px_6px_0px_#000]">
        {/* Stage 1: Cinematic Phone Lock Screen — 11:42 PM */}
        {stage === "lockscreen" && (
          <div className="relative w-full h-full bg-[#050508] flex items-center justify-center p-4 select-none overflow-hidden">
            {/* Ambient desk surface — dark wood grain feel */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a12] via-[#08080e] to-[#04040a]" />

            {/* Subtle blue ambient from phone screen glow — only when screen is on */}
            {screenOn && (
              <div
                className="absolute inset-0 pointer-events-none transition-opacity duration-1000"
                style={{ opacity: 1 }}
              >
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[600px] bg-blue-400/[0.025] rounded-full blur-[120px] animate-desk-ambient" />
                <div className="absolute top-[35%] left-1/2 -translate-x-1/2 w-[350px] h-[400px] bg-indigo-300/[0.02] rounded-full blur-[80px]" />
              </div>
            )}

            {/* Desk items — water glass (nighttime, not coffee) */}
            <div
              className="absolute left-6 top-12 flex flex-col items-center pointer-events-none hidden lg:flex transition-opacity duration-1000"
              style={{ opacity: screenOn ? 0.25 : 0.08 }}
            >
              <div className="w-8 h-14 rounded-md border border-white/[0.06] bg-white/[0.02] relative overflow-hidden">
                <div className="absolute bottom-0 left-0 right-0 h-[60%] bg-gradient-to-t from-blue-200/[0.06] to-transparent rounded-b-md" />
                <div className="absolute top-0 left-0 right-0 h-px bg-white/[0.08]" />
              </div>
              <span className="text-[7px] text-white/15 font-mono mt-1.5 uppercase tracking-[0.2em]">
                water
              </span>
            </div>

            {/* Desk item — Charging cable with LED */}
            <div
              className="absolute right-8 bottom-16 pointer-events-none hidden lg:block transition-opacity duration-1000"
              style={{ opacity: screenOn ? 0.4 : 0.15 }}
            >
              <div className="flex items-end gap-1">
                <div className="w-px h-20 bg-gradient-to-t from-white/[0.06] to-transparent" />
                <div className="size-1.5 rounded-full bg-green-400/60 animate-charging-led" />
              </div>
              <span className="text-[7px] text-white/15 font-mono mt-1 uppercase tracking-[0.2em] block text-right">
                charging
              </span>
            </div>

            {/* Nightstand clock — ambient time glow */}
            <div
              className="absolute right-8 top-12 pointer-events-none hidden lg:flex flex-col items-end transition-opacity duration-1000"
              style={{ opacity: screenOn ? 0.18 : 0.06 }}
            >
              <div className="text-[28px] font-light text-red-400/20 font-mono tabular-nums tracking-tight">
                11<span className="animate-colon-blink">:</span>42
              </div>
              <span className="text-[7px] text-red-400/10 font-mono uppercase tracking-[0.2em] -mt-1">
                PM
              </span>
            </div>

            {/* THE PHONE */}
            <div
              className={cn(
                "relative transition-all duration-700",
                phoneBuzzed && screenOn && !phoneUnlocked && "animate-phone-vibrate",
                phoneUnlocked && "scale-110 opacity-0 translate-y-[-30px]",
              )}
            >
              {/* Phone screen glow reflection on desk below */}
              {screenOn && (
                <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-[200px] h-[40px] bg-blue-300/[0.03] rounded-full blur-[20px] pointer-events-none" />
              )}

              <div
                className={cn(
                  "w-[280px] h-[560px] bg-black border-[8px] border-zinc-800/90 rounded-[2.8rem] overflow-hidden flex flex-col relative",
                  "shadow-[0_0_0_1px_rgba(255,255,255,0.03),0_25px_60px_rgba(0,0,0,0.95)]",
                  screenOn &&
                    "shadow-[0_0_0_1px_rgba(255,255,255,0.05),0_0_80px_rgba(100,130,255,0.04),0_25px_60px_rgba(0,0,0,0.95)]",
                )}
              >
                {/* Phone screen — starts OFF (pure black), transitions to ON */}
                {!screenOn ? (
                  /* Screen OFF state — pure black with faint reflection */
                  <div className="absolute inset-0 bg-black flex items-center justify-center">
                    <div className="absolute inset-0 bg-gradient-to-br from-white/[0.015] via-transparent to-transparent" />
                  </div>
                ) : (
                  /* Screen ON state — wallpaper + lock UI */
                  <div className="absolute inset-0 animate-screen-wake">
                    {/* Dark wallpaper — abstract gradient, not a photo */}
                    <div className="absolute inset-0 bg-gradient-to-br from-[#0f1629] via-[#0a0e1a] to-[#060812]" />
                    <div className="absolute top-0 right-0 w-40 h-40 bg-indigo-600/[0.08] rounded-full blur-[60px]" />
                    <div className="absolute bottom-20 left-0 w-32 h-32 bg-purple-600/[0.05] rounded-full blur-[50px]" />
                    <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/50" />
                  </div>
                )}

                {/* Status Bar — only visible when screen is on */}
                {screenOn && (
                  <div className="relative z-20 h-10 flex justify-between items-center px-7 text-[10px] font-semibold text-white/70 shrink-0 mt-0.5 select-none animate-screen-wake">
                    <span className="tabular-nums font-sans">11:42</span>
                    <div className="flex gap-2 items-center">
                      {/* Signal bars */}
                      <div className="flex gap-[1.5px] items-end h-2.5">
                        <div className="w-[2.5px] h-[4px] bg-white/50 rounded-full" />
                        <div className="w-[2.5px] h-[6px] bg-white/50 rounded-full" />
                        <div className="w-[2.5px] h-[8px] bg-white/50 rounded-full" />
                        <div className="w-[2.5px] h-[10px] bg-white/50 rounded-full" />
                      </div>
                      {/* WiFi icon */}
                      <Wifi className="size-3 text-white/50" />
                      {/* Battery */}
                      <div className="flex items-center gap-0.5">
                        <div className="w-5 h-2.5 border border-white/30 rounded-[2px] flex items-center p-[1.5px]">
                          <div className="h-full w-[35%] bg-green-400/70 rounded-[1px]" />
                        </div>
                        <div className="w-[1.5px] h-[5px] bg-white/25 rounded-r-full" />
                      </div>
                    </div>
                  </div>
                )}

                {/* Lock screen content — time, date, lock icon */}
                {screenOn && (
                  <div className="relative z-10 flex flex-col h-full justify-between pb-5 pt-2 animate-screen-wake">
                    {/* Time & Date */}
                    <div className="text-center mt-4 space-y-0.5">
                      <Lock className="size-3 text-white/30 mx-auto mb-2" />
                      <h1 className="text-[52px] font-extralight text-white tracking-tight font-sans leading-none tabular-nums">
                        11<span className="animate-colon-blink">:</span>42
                      </h1>
                      <p className="text-[11px] text-white/50 font-normal font-sans tracking-wide">
                        Thursday, June 5
                      </p>
                    </div>

                    {/* Notification area */}
                    <div className="px-3 mb-4 space-y-2 flex-1 flex flex-col justify-end">
                      {/* Instagram notification */}
                      {notificationVisible && !notificationCleared && (
                        <div
                          className={cn(
                            dismissingNotification
                              ? "animate-notification-dismiss"
                              : "animate-notification-slide",
                          )}
                        >
                          <div
                            onClick={handleNotificationClick}
                            className="bg-white/[0.08] hover:bg-white/[0.12] backdrop-blur-xl rounded-2xl p-3 text-left cursor-pointer transform hover:scale-[1.01] active:scale-[0.99] group transition-all duration-200 border border-white/[0.06]"
                          >
                            {/* Notification header */}
                            <div className="flex justify-between items-center mb-1.5">
                              <div className="flex items-center gap-2">
                                {/* Instagram gradient icon */}
                                <div className="size-5 rounded-md bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-600 flex items-center justify-center shadow-sm">
                                  <svg
                                    viewBox="0 0 24 24"
                                    className="size-3 text-white fill-current"
                                  >
                                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                                  </svg>
                                </div>
                                <span className="text-[9px] font-semibold text-white/60 uppercase tracking-wider">
                                  Instagram
                                </span>
                              </div>
                              <div className="flex items-center gap-2">
                                <span className="text-[8px] text-white/30 font-mono">now</span>
                                <button
                                  onClick={handleClearNotification}
                                  className="text-white/20 hover:text-white/60 size-4 flex items-center justify-center rounded-full hover:bg-white/10 text-[9px] transition-all"
                                  title="Dismiss"
                                >
                                  ✕
                                </button>
                              </div>
                            </div>

                            {/* Notification body */}
                            <h4 className="text-[11.5px] font-semibold text-white/90 leading-tight">
                              Security Alert
                            </h4>
                            <p className="text-[10px] leading-relaxed text-white/55 mt-0.5 font-sans">
                              New login detected from{" "}
                              <span className="text-white/75 font-medium">Hyderabad, India</span>.
                              If this wasn't you, secure your account immediately.
                            </p>

                            {/* Tap hint */}
                            <div className="mt-2 flex items-center gap-1 text-[8px] text-blue-300/40 font-mono opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                              <span>Tap to view</span>
                              <ChevronRight className="size-2.5" />
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Swipe to unlock */}
                    <div className="text-center space-y-2 select-none z-10 shrink-0">
                      <div
                        onClick={handleSwipeUnlock}
                        className="text-[9px] text-white/30 hover:text-white/55 font-sans tracking-[0.15em] cursor-pointer uppercase transition-all duration-300 flex items-center justify-center gap-1.5"
                      >
                        <Lock className="size-2.5" />
                        <span>Swipe up to unlock</span>
                      </div>
                      <div className="h-[3px] bg-white/20 rounded-full mx-auto animate-swipe-bar" />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Stage 1.5: Phone Home Screen */}
        {stage === "phone-home" && (
          <div className="relative w-full h-full bg-[#050508] flex items-center justify-center p-4 select-none animate-fade-in overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a12] via-[#08080e] to-[#04040a]" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[600px] bg-blue-400/[0.02] rounded-full blur-[120px] pointer-events-none" />

            <div className="w-[280px] h-[560px] bg-black border-[8px] border-zinc-800/90 rounded-[2.8rem] overflow-hidden flex flex-col relative shadow-[0_0_0_1px_rgba(255,255,255,0.05),0_0_80px_rgba(100,130,255,0.04),0_25px_60px_rgba(0,0,0,0.95)]">
              {/* Phone Status Bar */}
              <div className="relative z-20 h-10 flex justify-between items-center px-7 text-[10px] font-semibold text-white/70 shrink-0 mt-0.5 select-none">
                <span className="tabular-nums font-sans">11:43</span>
                <div className="flex gap-2 items-center">
                  <div className="flex gap-[1.5px] items-end h-2.5">
                    <div className="w-[2.5px] h-[4px] bg-white/50 rounded-full" />
                    <div className="w-[2.5px] h-[6px] bg-white/50 rounded-full" />
                    <div className="w-[2.5px] h-[8px] bg-white/50 rounded-full" />
                    <div className="w-[2.5px] h-[10px] bg-white/50 rounded-full" />
                  </div>
                  <Wifi className="size-3 text-white/50" />
                  <div className="flex items-center gap-0.5">
                    <div className="w-5 h-2.5 border border-white/30 rounded-[2px] flex items-center p-[1.5px]">
                      <div className="h-full w-[34%] bg-green-400/70 rounded-[1px]" />
                    </div>
                    <div className="w-[1.5px] h-[5px] bg-white/25 rounded-r-full" />
                  </div>
                </div>
              </div>

              {/* Wallpaper — dark abstract gradient matching lockscreen */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#0f1629] via-[#0a0e1a] to-[#060812]" />
              <div className="absolute top-0 right-0 w-40 h-40 bg-indigo-600/[0.06] rounded-full blur-[60px]" />
              <div className="absolute inset-0 bg-black/30 z-10" />

              {/* Home Screen Icons */}
              <div className="relative z-15 flex-1 p-6 flex flex-col justify-between pt-12">
                {/* Apps Grid */}
                <div className="grid grid-cols-4 gap-y-6 gap-x-3 text-center">
                  {/* Official Instagram */}
                  <div
                    onClick={() => {
                      setShowInstagramApp(true);
                      setShowSettingsApp(false);
                      setShowPhoneBrowserApp(false);
                    }}
                    className="flex flex-col items-center gap-1 cursor-pointer group"
                  >
                    <div className="size-11 rounded-2xl bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-500 flex items-center justify-center p-[2px] shadow-md group-hover:scale-105 active:scale-95 transition-transform">
                      <div className="size-full bg-black rounded-[14px] flex items-center justify-center text-[18px] font-bold text-white font-serif">
                        IG
                      </div>
                    </div>
                    <span className="text-[9px] text-white/90 font-medium font-sans truncate w-full">
                      Instagram
                    </span>
                  </div>

                  {/* Gmail App */}
                  <div
                    onClick={() => {
                      handleChoice("inbox", -1, [], "Opened email client from home screen");
                    }}
                    className="flex flex-col items-center gap-1 cursor-pointer group"
                  >
                    <div className="size-11 rounded-2xl bg-zinc-900 border border-white/10 flex items-center justify-center shadow-md group-hover:scale-105 active:scale-95 transition-transform">
                      <Mail className="size-5 text-red-400" />
                    </div>
                    <span className="text-[9px] text-white/90 font-medium font-sans truncate w-full">
                      Mail
                    </span>
                  </div>

                  {/* Chrome Browser */}
                  <div
                    onClick={() => {
                      setShowPhoneBrowserApp(true);
                      setShowInstagramApp(false);
                      setShowSettingsApp(false);
                      addTimelineEvent(
                        "Inspected phone browser",
                        "User accessed phone browser tabs to check background activities.",
                      );
                    }}
                    className="flex flex-col items-center gap-1 cursor-pointer group"
                  >
                    <div className="size-11 rounded-2xl bg-zinc-900 border border-white/10 flex items-center justify-center shadow-md group-hover:scale-105 active:scale-95 transition-transform">
                      <Globe className="size-5 text-emerald-400" />
                    </div>
                    <span className="text-[9px] text-white/90 font-medium font-sans truncate w-full">
                      Browser
                    </span>
                  </div>

                  {/* Settings */}
                  <div
                    onClick={() => {
                      setShowSettingsApp(true);
                      setShowInstagramApp(false);
                      setShowPhoneBrowserApp(false);
                      addTimelineEvent(
                        "Inspected phone settings",
                        "User verified account credentials and noted that 2FA was disabled.",
                      );
                    }}
                    className="flex flex-col items-center gap-1 cursor-pointer group"
                  >
                    <div className="size-11 rounded-2xl bg-zinc-900 border border-white/10 flex items-center justify-center shadow-md group-hover:scale-105 active:scale-95 transition-transform">
                      <Lock className="size-5 text-amber-400" />
                    </div>
                    <span className="text-[9px] text-white/90 font-medium font-sans truncate w-full">
                      Settings
                    </span>
                  </div>
                </div>

                {/* Bottom Navigation Dock */}
                <div className="bg-white/15 border border-white/10 backdrop-blur-md rounded-[1.5rem] p-3 flex justify-around items-center">
                  <div className="size-10 rounded-xl bg-zinc-900/80 flex items-center justify-center cursor-not-allowed opacity-60">
                    <Smartphone className="size-5 text-white/80" />
                  </div>
                  <div
                    onClick={() => handleChoice("inbox", -1, [], "Opened inbox from dock")}
                    className="size-10 rounded-xl bg-zinc-900/80 flex items-center justify-center cursor-pointer hover:bg-zinc-800"
                  >
                    <Mail className="size-5 text-red-400" />
                  </div>
                </div>
              </div>

              {/* Simulated Official Instagram App Screen (within the phone) */}
              {showInstagramApp && (
                <div className="absolute inset-0 bg-black z-30 animate-fade-in flex flex-col justify-between pt-6 font-sans">
                  {/* App Header */}
                  <div className="h-10 border-b border-zinc-900/40 flex items-center justify-between px-4 shrink-0 bg-black">
                    <span className="font-serif text-lg font-bold text-white tracking-wide">
                      Instagram
                    </span>
                    <button
                      onClick={() => setShowInstagramApp(false)}
                      className="text-zinc-500 hover:text-white font-mono text-[9px] bg-zinc-900 border border-zinc-800 px-2 py-0.5 rounded cursor-pointer"
                    >
                      ✕ Close
                    </button>
                  </div>

                  {/* App Body */}
                  <div className="flex-1 overflow-y-auto p-4 flex flex-col items-center justify-center text-center space-y-4">
                    <div className="size-14 rounded-full bg-emerald-950 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.1)]">
                      <ShieldCheck className="size-8 animate-pulse" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="text-white text-xs font-bold font-mono">
                        ACCOUNT STATUS: SECURE
                      </h3>
                      <p className="text-zinc-400 text-[10px] leading-relaxed max-w-[200px] mx-auto text-center">
                        Your account security checklist is complete. No login warnings or
                        verification tickets are outstanding.
                      </p>
                    </div>

                    <div className="bg-zinc-900/60 border border-zinc-800 p-3 rounded-lg text-[9.5px] text-zinc-400 max-w-[220px] text-left leading-relaxed">
                      💡 <strong>Red Flag Analysis:</strong> The lockscreen alert claiming
                      "suspicious login" was a phishing SMS decoy trying to harvest your password.
                      Since you opened the app directly, your account remains safe.
                    </div>
                  </div>

                  {/* App Footer banner to guide action */}
                  <div className="bg-emerald-950/30 border-t border-emerald-900/35 p-3 text-center shrink-0">
                    <button
                      onClick={() => {
                        setShowInstagramApp(false);
                        handleChoice("inbox", -1, [], "Opened inbox to neutralize threat");
                      }}
                      className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-mono text-[9px] font-bold uppercase tracking-wider py-1.5 rounded shadow-md cursor-pointer transition-colors"
                    >
                      Go to Mail App & Delete Threat Vector →
                    </button>
                  </div>
                </div>
              )}

              {/* Simulated Settings App Screen */}
              {showSettingsApp && (
                <div className="absolute inset-0 bg-zinc-950 z-30 animate-fade-in flex flex-col justify-between pt-6 font-sans text-left">
                  {/* Header */}
                  <div className="h-10 border-b border-zinc-900 flex items-center justify-between px-4 bg-zinc-900/60 shrink-0">
                    <span className="text-xs font-bold text-white font-mono">Settings</span>
                    <button
                      onClick={() => setShowSettingsApp(false)}
                      className="text-zinc-400 hover:text-white font-mono text-[9px] bg-zinc-900 border border-zinc-800 px-2 py-0.5 rounded cursor-pointer"
                    >
                      ✕ Close
                    </button>
                  </div>
                  {/* Body */}
                  <div className="flex-1 overflow-y-auto p-4 space-y-4 text-xs font-sans text-zinc-300">
                    <div className="space-y-1">
                      <h4 className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
                        Device Accounts
                      </h4>
                      <div className="bg-zinc-900/40 border border-zinc-800 p-2.5 rounded-lg space-y-2">
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="font-semibold text-zinc-200">Instagram</span>
                          <span className="text-zinc-500 font-mono text-[10px]">
                            @target_creator
                          </span>
                        </div>
                        <div className="flex items-center justify-between border-t border-zinc-800/50 pt-2 text-[11px]">
                          <span className="font-semibold text-zinc-200">Google Workspace</span>
                          <span className="text-zinc-500 font-mono text-[10px]">
                            target_creator@gmail.com
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <h4 className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
                        Security & Sign-In
                      </h4>
                      <div className="bg-zinc-900/40 border border-zinc-800 p-2.5 rounded-lg space-y-2">
                        <div className="flex items-center justify-between text-red-400 font-bold text-[11px]">
                          <span className="flex items-center gap-1">
                            <AlertCircle className="size-3.5" />
                            Two-Factor Auth (2FA)
                          </span>
                          <span>DISABLED</span>
                        </div>
                        <p className="text-[9.5px] text-zinc-500 leading-normal">
                          ⚠️ Warning: Your Instagram profile lacks multi-factor verification.
                          Attackers who harvest your password can log in immediately from any
                          location without needing SMS verification.
                        </p>
                      </div>
                    </div>

                    <div className="bg-zinc-900/10 border border-dashed border-zinc-800 p-2.5 rounded-lg text-[9px] text-zinc-500 leading-relaxed">
                      💡 <strong>Educational Insight:</strong> Multi-factor authentication is your
                      second line of defense. Even if you submit credentials to a phishing clone,
                      2FA prevents instant account takeover.
                    </div>
                  </div>
                </div>
              )}

              {/* Simulated Phone Chrome Browser Screen */}
              {showPhoneBrowserApp && (
                <div className="absolute inset-0 bg-[#f4f4f4] z-30 animate-fade-in flex flex-col justify-between pt-6 font-sans text-left text-zinc-800">
                  {/* Tab Bar / Address Bar */}
                  <div className="bg-zinc-900 p-2 border-b border-zinc-800 shrink-0">
                    <div className="flex items-center justify-between mb-1.5 px-1">
                      <div className="flex gap-1.5">
                        <span className="bg-zinc-800 text-white font-mono text-[8px] px-1.5 py-0.5 rounded flex items-center gap-1 cursor-pointer">
                          🌐 Google
                        </span>
                        <span
                          onClick={() => {
                            setShowPhoneBrowserApp(false);
                            handleChoice("inbox", -1, [], "Opened inbox from phone browser tab");
                          }}
                          className="bg-primary/20 text-primary border border-primary/20 font-mono text-[8px] px-1.5 py-0.5 rounded flex items-center gap-1 cursor-pointer hover:bg-primary/30"
                        >
                          ✉️ Webmail
                        </span>
                      </div>
                      <button
                        onClick={() => setShowPhoneBrowserApp(false)}
                        className="text-zinc-500 hover:text-white font-mono text-[8px] bg-zinc-950 px-1.5 py-0.2 rounded cursor-pointer"
                      >
                        ✕
                      </button>
                    </div>
                    <div className="bg-zinc-950/80 border border-zinc-800 rounded px-2 py-1 flex items-center gap-1.5 text-[9px] text-zinc-400 font-mono">
                      <Lock className="size-2.5 text-zinc-500" />
                      <span>https://www.google.com</span>
                    </div>
                  </div>
                  {/* Google Search Screen Body */}
                  <div className="flex-1 p-4 flex flex-col items-center justify-center text-center space-y-4">
                    <h2 className="text-xl font-bold text-zinc-600 tracking-tight">Google</h2>
                    <div className="w-full max-w-[200px] bg-white border border-zinc-400 rounded-full px-3 py-1.5 flex items-center justify-between shadow-sm">
                      <span className="text-[10px] text-zinc-400">Search or type URL...</span>
                      <Search className="size-3 text-zinc-500" />
                    </div>
                    <p className="text-[9px] text-zinc-500 max-w-[180px] mx-auto leading-normal">
                      Use the tabs at the top to access other pages. Note: <strong>Webmail</strong>{" "}
                      is currently open in your background tabs.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Stage 2 & 3: Desktop Webmail Client */}
        {stage === "inbox" && (
          <div className="relative w-full h-full bg-[#050508] flex items-center justify-center p-4 select-none overflow-hidden animate-fade-in">
            {/* Same dark room atmosphere */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a12] via-[#08080e] to-[#04040a]" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[600px] bg-blue-400/[0.02] rounded-full blur-[120px] pointer-events-none" />

            {/* THE PHONE — Mail App */}
            <div className="relative">
              <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-[200px] h-[40px] bg-blue-300/[0.03] rounded-full blur-[20px] pointer-events-none" />

              <div className="w-[280px] h-[560px] bg-black border-[8px] border-zinc-800/90 rounded-[2.8rem] overflow-hidden flex flex-col relative shadow-[0_0_0_1px_rgba(255,255,255,0.05),0_0_80px_rgba(100,130,255,0.04),0_25px_60px_rgba(0,0,0,0.95)]">
                {/* Status Bar */}
                <div className="relative z-20 h-10 flex justify-between items-center px-7 text-[10px] font-semibold text-white/70 shrink-0 mt-0.5 select-none bg-[#0c0c14]">
                  <span className="tabular-nums font-sans">11:43</span>
                  <div className="flex gap-2 items-center">
                    <div className="flex gap-[1.5px] items-end h-2.5">
                      <div className="w-[2.5px] h-[4px] bg-white/50 rounded-full" />
                      <div className="w-[2.5px] h-[6px] bg-white/50 rounded-full" />
                      <div className="w-[2.5px] h-[8px] bg-white/50 rounded-full" />
                      <div className="w-[2.5px] h-[10px] bg-white/50 rounded-full" />
                    </div>
                    <Wifi className="size-3 text-white/50" />
                    <div className="flex items-center gap-0.5">
                      <div className="w-5 h-2.5 border border-white/30 rounded-[2px] flex items-center p-[1.5px]">
                        <div className="h-full w-[33%] bg-green-400/70 rounded-[1px]" />
                      </div>
                      <div className="w-[1.5px] h-[5px] bg-white/25 rounded-r-full" />
                    </div>
                  </div>
                </div>

                {/* Mail App Header */}
                <div className="relative z-10 bg-[#0c0c14] px-4 pb-2.5 pt-1 border-b border-white/[0.04]">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <ArrowLeft className="size-4 text-blue-400/70" />
                      <h2 className="text-[15px] font-semibold text-white tracking-tight">Inbox</h2>
                    </div>
                    <div className="flex items-center gap-3">
                      <Search className="size-3.5 text-white/30" />
                      <div className="size-5 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-[8px] font-bold text-white">
                        T
                      </div>
                    </div>
                  </div>
                  {/* Filter pills */}
                  <div className="flex gap-1.5">
                    <div className="bg-blue-500/15 border border-blue-500/20 text-blue-300 text-[8px] font-medium px-2 py-0.5 rounded-full">
                      All
                    </div>
                    <div className="bg-white/[0.04] text-white/30 text-[8px] font-medium px-2 py-0.5 rounded-full">
                      Unread
                    </div>
                    <div className="bg-white/[0.04] text-white/30 text-[8px] font-medium px-2 py-0.5 rounded-full">
                      Flagged
                    </div>
                  </div>
                </div>

                {/* Email List */}
                <div className="relative z-10 flex-1 overflow-y-auto bg-[#0a0a12]">
                  {/* ═══ PHISHING EMAIL — stands out via unread bold + urgency ═══ */}
                  {!emailDeleted && !emailReportedSpam && (
                    <div className="border-b border-white/[0.04] bg-white/[0.02] hover:bg-white/[0.05] transition-all cursor-pointer">
                      <div className="px-4 py-3 flex gap-3">
                        {/* Unread indicator */}
                        <div className="flex flex-col items-center pt-1.5 shrink-0">
                          <div className="size-2 rounded-full bg-blue-500" />
                        </div>

                        {/* Avatar — tap to inspect sender */}
                        <div
                          className="size-8 rounded-full bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-600 flex items-center justify-center shrink-0 cursor-pointer hover:ring-2 hover:ring-white/20 transition-all"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSenderInspected(true);
                            if (onFlagDiscovered) onFlagDiscovered("sender");
                            addTimelineEvent(
                              "Inspected sender address",
                              "User tapped the sender avatar to reveal the real email address.",
                            );
                          }}
                          title="Tap to see sender details"
                        >
                          <svg viewBox="0 0 24 24" className="size-4 text-white fill-current">
                            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                          </svg>
                        </div>

                        {/* Content — tap to open email */}
                        <div
                          className="flex-1 min-w-0"
                          onClick={() => {
                            setSelectedEmail("instagram");
                            handleChoice("email", 0, [], "Opened email details");
                          }}
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] font-bold text-white truncate">
                              Instagram
                            </span>
                            <span className="text-[9px] text-blue-400 font-medium shrink-0 ml-2">
                              11:42 PM
                            </span>
                          </div>
                          <h4 className="text-[10.5px] font-semibold text-white/90 leading-tight mt-0.5 truncate">
                            URGENT: Verify your Instagram activity
                          </h4>
                          <p className="text-[9.5px] text-white/35 leading-snug mt-0.5 line-clamp-2">
                            We detected unusual activity on your account. Your account may be
                            restricted within 24 hours if...
                          </p>
                        </div>
                      </div>

                      {/* Sender reveal — slides in when avatar tapped */}
                      {senderInspected && (
                        <div className="px-4 pb-3 -mt-1 animate-fade-in">
                          <div className="bg-red-950/30 border border-red-500/15 rounded-lg px-3 py-2 text-[9px] font-mono text-red-300/80 flex items-start gap-2">
                            <AlertTriangle className="size-3 text-red-400 shrink-0 mt-0.5" />
                            <div>
                              <span className="text-red-400/60">From:</span>{" "}
                              security@mail-instagram-login
                              <span className="text-red-400 font-bold">.co</span>
                              <div className="text-red-400/40 mt-0.5">
                                Real Instagram uses @mail.instagram.com
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* ═══ LEGITIMATE — Adobe invoice ═══ */}
                  <div
                    onClick={() => {
                      setSelectedEmail("adobe");
                      handleChoice("email", 0, [], "Opened legitimate Adobe email");
                    }}
                    className="border-b border-white/[0.04] hover:bg-white/[0.03] transition-all cursor-pointer"
                  >
                    <div className="px-4 py-3 flex gap-3">
                      <div className="flex flex-col items-center pt-1.5 shrink-0">
                        <div className="size-2" />
                      </div>
                      <div className="size-8 rounded-full bg-red-900/40 flex items-center justify-center shrink-0">
                        <span className="text-[10px] font-bold text-red-300">A</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] text-white/50 truncate">Adobe</span>
                          <span className="text-[9px] text-white/20 shrink-0 ml-2">9:15 PM</span>
                        </div>
                        <h4 className="text-[10.5px] text-white/45 leading-tight mt-0.5 truncate">
                          Your Creative Cloud invoice
                        </h4>
                        <p className="text-[9.5px] text-white/20 leading-snug mt-0.5 line-clamp-1">
                          Your monthly payment of $54.99 has been processed...
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* ═══ MUNDANE — Amazon shipping ═══ */}
                  <div className="border-b border-white/[0.04] opacity-70">
                    <div className="px-4 py-3 flex gap-3">
                      <div className="flex flex-col items-center pt-1.5 shrink-0">
                        <div className="size-2" />
                      </div>
                      <div className="size-8 rounded-full bg-amber-900/30 flex items-center justify-center shrink-0">
                        <span className="text-[10px] font-bold text-amber-300/60">a</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] text-white/35 truncate">Amazon</span>
                          <span className="text-[9px] text-white/15 shrink-0 ml-2">6:30 PM</span>
                        </div>
                        <h4 className="text-[10.5px] text-white/30 leading-tight mt-0.5 truncate">
                          Your order has shipped!
                        </h4>
                        <p className="text-[9.5px] text-white/15 leading-snug mt-0.5 line-clamp-1">
                          Your package is on the way. Expected delivery: June 7...
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* ═══ MUNDANE — Friend ═══ */}
                  <div className="border-b border-white/[0.04] opacity-60">
                    <div className="px-4 py-3 flex gap-3">
                      <div className="flex flex-col items-center pt-1.5 shrink-0">
                        <div className="size-2" />
                      </div>
                      <div className="size-8 rounded-full bg-emerald-900/30 flex items-center justify-center shrink-0">
                        <span className="text-[10px] font-bold text-emerald-300/60">R</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] text-white/30 truncate">Rahul M.</span>
                          <span className="text-[9px] text-white/12 shrink-0 ml-2">Yesterday</span>
                        </div>
                        <h4 className="text-[10.5px] text-white/25 leading-tight mt-0.5 truncate">
                          Re: Weekend plans?
                        </h4>
                        <p className="text-[9.5px] text-white/12 leading-snug mt-0.5 line-clamp-1">
                          Sure, let's meet at the usual place around 7...
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* ═══ MUNDANE — Newsletter ═══ */}
                  <div className="border-b border-white/[0.04] opacity-50">
                    <div className="px-4 py-3 flex gap-3">
                      <div className="flex flex-col items-center pt-1.5 shrink-0">
                        <div className="size-2" />
                      </div>
                      <div className="size-8 rounded-full bg-zinc-800 flex items-center justify-center shrink-0">
                        <span className="text-[10px] font-bold text-zinc-400/60">M</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] text-white/25 truncate">Medium Daily</span>
                          <span className="text-[9px] text-white/10 shrink-0 ml-2">Yesterday</span>
                        </div>
                        <h4 className="text-[10.5px] text-white/20 leading-tight mt-0.5 truncate">
                          Stories for you
                        </h4>
                        <p className="text-[9.5px] text-white/10 leading-snug mt-0.5 line-clamp-1">
                          Top picks based on your reading history...
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom phone nav bar */}
                <div className="relative z-10 bg-[#0c0c14] border-t border-white/[0.04] px-6 py-2 flex justify-around items-center shrink-0">
                  <div className="flex flex-col items-center gap-0.5">
                    <Mail className="size-4 text-blue-400" />
                    <span className="text-[7px] text-blue-400 font-medium">Mail</span>
                  </div>
                  <div className="flex flex-col items-center gap-0.5 opacity-30">
                    <Search className="size-4 text-white" />
                    <span className="text-[7px] text-white font-medium">Search</span>
                  </div>
                  <div className="flex flex-col items-center gap-0.5 opacity-30">
                    <Star className="size-4 text-white" />
                    <span className="text-[7px] text-white font-medium">Starred</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {stage === "email" && (
          <div className="relative w-full h-full bg-[#050508] flex items-center justify-center p-4 select-none overflow-hidden animate-fade-in">
            {/* Dark room atmosphere */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a12] via-[#08080e] to-[#04040a]" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[600px] bg-blue-400/[0.02] rounded-full blur-[120px] pointer-events-none" />

            {/* THE PHONE — Opened Email */}
            <div className="relative">
              <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-[200px] h-[40px] bg-blue-300/[0.03] rounded-full blur-[20px] pointer-events-none" />

              <div className="w-[280px] h-[560px] bg-black border-[8px] border-zinc-800/90 rounded-[2.8rem] overflow-hidden flex flex-col relative shadow-[0_0_0_1px_rgba(255,255,255,0.05),0_0_80px_rgba(100,130,255,0.04),0_25px_60px_rgba(0,0,0,0.95)]">
                {/* Status Bar */}
                <div className="relative z-20 h-10 flex justify-between items-center px-7 text-[10px] font-semibold text-white/70 shrink-0 mt-0.5 bg-[#0c0c14]">
                  <span className="tabular-nums font-sans">11:44</span>
                  <div className="flex gap-2 items-center">
                    <Wifi className="size-3 text-white/50" />
                    <div className="flex items-center gap-0.5">
                      <div className="w-5 h-2.5 border border-white/30 rounded-[2px] flex items-center p-[1.5px]">
                        <div className="h-full w-[33%] bg-green-400/70 rounded-[1px]" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Email Header Nav */}
                <div className="relative z-10 bg-[#0c0c14] px-4 py-2 flex items-center justify-between border-b border-white/[0.04]">
                  <div
                    className="flex items-center gap-1.5 text-blue-400 cursor-pointer hover:opacity-80 transition-opacity"
                    onClick={() => setStage("inbox")}
                  >
                    <ArrowLeft className="size-4" />
                    <span className="text-[13px] font-medium tracking-tight">Inbox</span>
                  </div>
                  <div className="flex items-center gap-4 text-white/40">
                    <button className="hover:text-white transition-colors">
                      <Star className="size-4" />
                    </button>
                    <button
                      onClick={() => {
                        setEmailDeleted(true);
                        setStage("inbox");
                        addTimelineEvent(
                          "Moved threat to trash",
                          "User actively deleted the phishing email.",
                        );
                      }}
                      className="hover:text-red-400 transition-colors"
                      title="Move to trash"
                    >
                      <Trash2 className="size-4" />
                    </button>
                    <button
                      onClick={() =>
                        handleNeutralize(
                          "Reported Phishing",
                          "User flagged the email as phishing from the mail app.",
                          -2,
                        )
                      }
                      className="hover:text-orange-400 transition-colors"
                      title="Report Phishing"
                    >
                      <AlertCircle className="size-4" />
                    </button>
                  </div>
                </div>

                {/* Opened Email Content */}
                <div className="relative z-10 flex-1 overflow-y-auto bg-white">
                  {selectedEmail === "instagram" && (
                    <div className="animate-fade-in pb-10">
                      {/* Sender details area */}
                      <div className="px-4 py-3 border-b border-zinc-100 flex gap-3">
                        <div className="size-10 rounded-full bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-600 flex items-center justify-center shrink-0">
                          <svg viewBox="0 0 24 24" className="size-5 text-white fill-current">
                            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                          </svg>
                        </div>
                        <div className="flex-1 min-w-0 flex flex-col justify-center">
                          <div className="flex items-center justify-between">
                            <span className="text-[13px] font-bold text-black truncate">
                              Instagram Support
                            </span>
                            <span className="text-[10px] text-zinc-500 font-medium shrink-0 ml-2">
                              11:42 PM
                            </span>
                          </div>
                          <div
                            className="flex items-center gap-1 mt-0.5 text-[10.5px] text-zinc-500 cursor-pointer"
                            onClick={() => {
                              setSenderInspected(!senderInspected);
                              if (!senderInspected) {
                                if (onFlagDiscovered) onFlagDiscovered("sender");
                                addTimelineEvent(
                                  "Inspected sender details",
                                  "User expanded the sender details in the email app.",
                                );
                              }
                            }}
                          >
                            <span>to me</span>
                            <span className="bg-zinc-100 rounded px-1 flex items-center">
                              Details ▾
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Dropdown details reveal */}
                      {senderInspected && (
                        <div className="bg-zinc-50 px-4 py-3 text-[10px] space-y-1.5 border-b border-zinc-200 animate-slide-in">
                          <div className="grid grid-cols-[30px_1fr] gap-2">
                            <span className="text-zinc-400 font-medium text-right">From</span>
                            <span className="text-black font-medium">
                              Instagram Support &lt;
                              <span className="text-red-600 bg-red-50 px-1 rounded font-mono font-bold">
                                security@mail-instagram-login.co
                              </span>
                              &gt;
                            </span>
                          </div>
                          <div className="grid grid-cols-[30px_1fr] gap-2">
                            <span className="text-zinc-400 font-medium text-right">To</span>
                            <span className="text-black">target_creator@gmail.com</span>
                          </div>
                          <div className="grid grid-cols-[30px_1fr] gap-2">
                            <span className="text-zinc-400 font-medium text-right">Date</span>
                            <span className="text-black">June 4, 2026 at 11:42 PM</span>
                          </div>
                        </div>
                      )}

                      {/* Subject */}
                      <div className="px-4 py-3">
                        <h1 className="text-[15px] font-bold text-black leading-tight">
                          URGENT: Verify your Instagram activity
                        </h1>
                      </div>

                      {/* Email Body injected natively */}
                      <div className="px-4 py-2 font-sans text-zinc-800 text-[11px] leading-relaxed">
                        <p className="mb-3 font-medium">Hi @target_creator,</p>
                        <p className="mb-4">
                          We noticed a new login attempt to your account from an unrecognized device
                          or location. Please review the details below:
                        </p>

                        <div className="bg-zinc-50 border border-zinc-100 rounded-md p-3 space-y-1.5 mb-4 shadow-sm">
                          <p>
                            <span className="font-semibold">Device:</span> Samsung Galaxy S22 Ultra
                          </p>
                          <p>
                            <span className="font-semibold">Location:</span> Hyderabad, Telangana,
                            India
                          </p>
                          <p>
                            <span className="font-semibold">Time:</span> June 4, 2026, 10:12 AM IST
                          </p>
                        </div>

                        <p className="mb-5 text-red-600 font-medium">
                          If this was not you, please verify your login coordinates immediately to
                          secure your account. Unverified accounts will be permanently suspended
                          within 24 hours.
                        </p>

                        <div className="flex flex-col items-center gap-3">
                          <button
                            onClick={() =>
                              handleChoice("login", 3, [], "Clicked verification link")
                            }
                            onContextMenu={(e) => {
                              // Simulate long-press to inspect link
                              e.preventDefault();
                              setLinkInspected(true);
                              if (onFlagDiscovered) onFlagDiscovered("link");
                              addTimelineEvent(
                                "Inspected embedded link",
                                "User long-pressed the call-to-action button to reveal destination URL.",
                              );
                            }}
                            className="w-full max-w-[200px] bg-[#0095f6] hover:bg-[#0081d6] active:bg-[#0074db] text-white py-3 rounded-lg font-semibold text-[12px] shadow-sm flex items-center justify-center transition-colors"
                          >
                            Secure My Account
                          </button>
                          <div className="text-[9px] text-zinc-400 text-center font-medium">
                            (Tip: Right-click or long-press to inspect link)
                          </div>
                        </div>

                        {/* Link Inspection Tooltip */}
                        {linkInspected && (
                          <div className="mt-4 bg-black border border-red-500/30 rounded-lg p-3 text-left animate-slide-in shadow-[0_0_20px_rgba(239,68,68,0.15)]">
                            <div className="text-[9px] text-red-500/50 uppercase tracking-widest font-mono font-bold mb-1 flex items-center gap-2">
                              <AlertTriangle className="size-3" />
                              REDIRECT DESTINATION
                            </div>
                            <div className="text-[10px] text-red-500 font-mono font-medium break-all bg-red-950/30 p-2 rounded border border-red-500/20">
                              https://instagrarn-security.verify-login.co/auth
                            </div>
                            <div className="mt-2 text-[9px] font-mono text-amber-500 flex items-start gap-1.5">
                              <span>// SPOOFED DOMAIN SIGNATURE DETECTED</span>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {selectedEmail === "adobe" && (
                    <div className="animate-fade-in pb-10">
                      {/* Sender details */}
                      <div className="px-4 py-3 border-b border-zinc-100 flex gap-3">
                        <div className="size-10 rounded-full bg-red-600 flex items-center justify-center shrink-0">
                          <span className="text-white font-bold text-lg">A</span>
                        </div>
                        <div className="flex-1 min-w-0 flex flex-col justify-center">
                          <div className="flex items-center justify-between">
                            <span className="text-[13px] font-bold text-black truncate">
                              Adobe Services
                            </span>
                            <span className="text-[10px] text-zinc-500 font-medium shrink-0 ml-2">
                              9:15 PM
                            </span>
                          </div>
                          <div className="flex items-center gap-1 mt-0.5 text-[10.5px] text-zinc-500 cursor-pointer">
                            <span>to me</span>
                          </div>
                        </div>
                      </div>

                      {/* Subject */}
                      <div className="px-4 py-3">
                        <h1 className="text-[15px] font-bold text-black leading-tight">
                          Your Creative Cloud invoice
                        </h1>
                      </div>

                      {/* Body */}
                      <div className="px-4 py-2 font-sans text-zinc-800 text-[11px] leading-relaxed">
                        <p className="mb-4">Hi target_creator,</p>
                        <p className="mb-4">
                          Your monthly billing statement for Creative Cloud All Apps is ready. Your
                          registered payment method has been successfully charged.
                        </p>

                        <div className="bg-zinc-50 border border-zinc-100 rounded-md p-3 space-y-1.5 mb-5 shadow-sm">
                          <p>
                            <span className="font-semibold">Amount Charged:</span> $54.99 USD
                          </p>
                          <p>
                            <span className="font-semibold">Billing Period:</span> Jun 4 - Jul 3,
                            2026
                          </p>
                          <p>
                            <span className="font-semibold">Payment Status:</span> Paid (Visa ending
                            in 4921)
                          </p>
                        </div>

                        <button
                          disabled
                          className="w-full max-w-[200px] mx-auto bg-[#1473e6] text-white py-3 rounded-lg font-semibold text-[12px] opacity-60 flex items-center justify-center cursor-not-allowed"
                        >
                          View Invoice
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Stage 4 & 5: Interactive Web Browser (Mobile Phone) */}
        {(stage === "browser" || stage === "login") && (
          <div className="relative w-full h-full bg-[#050508] flex items-center justify-center p-4 select-none overflow-hidden animate-fade-in">
            {/* Dark room atmosphere */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a12] via-[#08080e] to-[#04040a]" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[600px] bg-blue-400/[0.02] rounded-full blur-[120px] pointer-events-none" />

            {/* THE PHONE — Mobile Browser */}
            <div className="relative">
              <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-[200px] h-[40px] bg-blue-300/[0.03] rounded-full blur-[20px] pointer-events-none" />

              <div className="w-[280px] h-[560px] bg-black border-[8px] border-zinc-800/90 rounded-[2.8rem] overflow-hidden flex flex-col relative shadow-[0_0_0_1px_rgba(255,255,255,0.05),0_0_80px_rgba(100,130,255,0.04),0_25px_60px_rgba(0,0,0,0.95)]">
                {/* Status Bar */}
                <div className="relative z-20 h-10 flex justify-between items-center px-7 text-[10px] font-semibold text-white/70 shrink-0 mt-0.5 bg-[#f0f0f0]">
                  <span className="tabular-nums font-sans text-black">11:44</span>
                  <div className="flex gap-2 items-center text-black">
                    <Wifi className="size-3" />
                    <div className="flex items-center gap-0.5">
                      <div className="w-5 h-2.5 border border-black/40 rounded-[2px] flex items-center p-[1.5px]">
                        <div className="h-full w-[33%] bg-black/80 rounded-[1px]" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Mobile Browser Address Bar */}
                <div className="relative z-20 bg-[#f0f0f0] px-4 py-2 flex items-center justify-between border-b border-zinc-200">
                  <div className="flex gap-4 items-center">
                    <button
                      className="text-zinc-600 font-bold font-sans text-lg cursor-pointer"
                      onClick={() => setStage("email")}
                    >
                      Aa
                    </button>
                  </div>
                  <div
                    onClick={() => {
                      setShowUrlAnalysis(!showUrlAnalysis);
                      setShowSslAnalysis(false);
                      if (onFlagDiscovered) onFlagDiscovered("domain");
                      addTimelineEvent(
                        "Inspected homograph URL",
                        "User inspected the domain details and verified look-alike character spoofing.",
                      );
                    }}
                    className="bg-white border border-zinc-300/80 rounded-xl px-2 py-1.5 flex items-center gap-1.5 w-[160px] cursor-pointer shadow-sm mx-auto"
                  >
                    <Lock
                      onClick={(e) => {
                        e.stopPropagation();
                        setShowSslAnalysis(!showSslAnalysis);
                        setShowUrlAnalysis(false);
                        if (onFlagDiscovered) onFlagDiscovered("ssl");
                        addTimelineEvent(
                          "Inspected SSL mismatch",
                          "User checked the SSL Lock icon details and noted certificate mismatch indicators.",
                        );
                      }}
                      className="size-3 text-zinc-600 animate-pulse hover:text-red-500 cursor-pointer shrink-0"
                    />
                    <span className="text-[10px] font-mono text-zinc-800 truncate select-text">
                      instagrarn-security.verify-login.co
                    </span>
                  </div>
                  <div>
                    <button
                      onClick={() => setStage("email")}
                      className="text-blue-500 font-semibold cursor-pointer"
                    >
                      <ArrowLeft className="size-4" />
                    </button>
                  </div>
                </div>

                {/* SSL Certificate Popover Dropdown */}
                {showSslAnalysis && (
                  <div className="absolute top-[84px] left-1/2 -translate-x-1/2 w-[260px] bg-black border border-red-500/30 rounded-xl p-4 shadow-[0_0_30px_rgba(239,68,68,0.15)] z-40 text-xs leading-normal animate-slide-in font-mono text-red-500">
                    <div className="flex items-center gap-2 font-bold border-b border-red-500/20 pb-2 mb-2">
                      <AlertTriangle className="size-4 animate-pulse" />
                      <span>SSL MISMATCH</span>
                    </div>
                    <p className="mb-2">
                      <span className="text-red-500/50">SUBJ:</span>{" "}
                      <span className="break-all">instagrarn-security.verify-login.co</span>
                    </p>
                    <p className="mb-2">
                      <span className="text-red-500/50">ISSUER:</span> Let's Encrypt
                    </p>
                    <div className="bg-red-500/10 p-2 border border-red-500/20 rounded text-red-400 mt-2 text-[10px]">
                      // ENTITY UNVERIFIED //
                    </div>
                  </div>
                )}

                {/* URL/Domain Analysis Popover Dropdown */}
                {showUrlAnalysis && (
                  <div className="absolute top-[84px] left-1/2 -translate-x-1/2 w-[260px] bg-black border border-amber-500/30 rounded-xl p-4 shadow-[0_0_30px_rgba(245,158,11,0.1)] z-40 text-[11px] leading-normal animate-slide-in font-mono text-amber-500">
                    <div className="flex items-center gap-2 font-bold border-b border-amber-500/20 pb-2 mb-2">
                      <AlertTriangle className="size-4 animate-pulse" />
                      <span>HOMOGRAPH DETECTED</span>
                    </div>
                    <div className="space-y-2">
                      <p>
                        <span className="text-amber-500/50">RENDERED:</span>{" "}
                        <span className="text-red-500 font-bold">instagrarn</span>-security...
                      </p>
                      <p>
                        <span className="text-amber-500/50">EXPECTED:</span> instagram.com
                      </p>
                    </div>
                    <div className="bg-amber-500/10 p-2 border border-amber-500/20 rounded text-amber-400 mt-3 text-[10px]">
                      // VISUAL SPOOFING CONFIRMED //
                    </div>
                  </div>
                )}

                {/* Main Browser Window Content (Instagram Login Screen) */}
                {stage === "login" && (
                  <div className="flex-1 overflow-y-auto bg-white flex flex-col justify-between">
                    <div className="flex-1 flex flex-col px-8 py-10 mt-10">
                      <div className="w-full flex flex-col items-center">
                        {/* Fake Logo */}
                        <span className="font-serif text-[28px] font-bold tracking-tight text-black mb-10 select-none">
                          Instagram
                        </span>

                        <div className="w-full space-y-3">
                          <input
                            type="text"
                            placeholder="Phone number, username, or email"
                            value={igUsername}
                            onChange={(e) => setIgUsername(e.target.value)}
                            className="w-full border border-zinc-300 bg-[#fafafa] rounded-[4px] px-3 py-3 text-[11px] outline-none focus:border-zinc-400 text-zinc-800 transition-colors font-sans placeholder:text-zinc-400"
                          />
                          <input
                            type="password"
                            placeholder="Password"
                            value={igPassword}
                            onChange={(e) => setIgPassword(e.target.value)}
                            className="w-full border border-zinc-300 bg-[#fafafa] rounded-[4px] px-3 py-3 text-[11px] outline-none focus:border-zinc-400 text-zinc-800 transition-colors font-sans placeholder:text-zinc-400"
                          />

                          <button
                            onClick={() => {
                              if (!igUsername.trim() || !igPassword.trim()) return;
                              handleChoice("loading", 5, [], "Entered password in portal", true);
                            }}
                            disabled={!igUsername.trim() || !igPassword.trim()}
                            className={cn(
                              "w-full text-white py-2.5 rounded-[4px] font-semibold text-[13px] mt-2 select-none shadow-sm transition-colors cursor-pointer font-sans",
                              igUsername.trim() && igPassword.trim()
                                ? "bg-[#0095f6] active:bg-[#0074cc]"
                                : "bg-[#4cb5f9] cursor-not-allowed",
                            )}
                          >
                            Log in
                          </button>
                        </div>

                        <div className="flex items-center gap-3 w-full my-6">
                          <div className="flex-1 h-[1px] bg-zinc-200" />
                          <span className="text-[10px] font-semibold text-zinc-500 uppercase">
                            OR
                          </span>
                          <div className="flex-1 h-[1px] bg-zinc-200" />
                        </div>

                        <button className="text-[#385185] font-semibold text-xs flex items-center gap-2 cursor-pointer">
                          <span className="font-bold font-serif text-lg leading-none">f</span> Log
                          in with Facebook
                        </button>

                        <button className="text-[11px] text-[#00376b] mt-4 cursor-pointer">
                          Forgot password?
                        </button>
                      </div>
                    </div>

                    {/* Bottom area */}
                    <div className="w-full border-t border-zinc-200 py-4 flex flex-col items-center bg-white mt-auto">
                      <div className="text-[11px] text-zinc-600 mb-6">
                        Don't have an account?{" "}
                        <span className="text-[#0095f6] font-semibold">Sign up</span>
                      </div>

                      {/* Simulated footer with copyright information */}
                      <div
                        onClick={() => {
                          if (onFlagDiscovered) onFlagDiscovered("branding");
                          addTimelineEvent(
                            "Inspected footer metadata",
                            "User verified copyright and branding compliance indicators.",
                          );
                        }}
                        className={cn(
                          "w-full text-center py-2 transition-colors text-[9px] font-sans select-none cursor-pointer border-t border-zinc-100",
                          flagsDiscovered.includes("branding")
                            ? "bg-red-50 text-red-700 font-bold"
                            : "text-zinc-400 hover:bg-zinc-50",
                        )}
                        title="Inspect footer copyright metadata"
                      >
                        {flagsDiscovered.includes("branding") ? (
                          <span>🚩 Warning: Incorrect Copyright Entity detected.</span>
                        ) : (
                          <span>from Meta</span>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Stage 6: Interactive Loader (Still on Phone) */}
        {stage === "loading" && (
          <div className="relative w-full h-full bg-[#050508] flex items-center justify-center p-4 select-none overflow-hidden animate-fade-in">
            <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a12] via-[#08080e] to-[#04040a]" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[600px] bg-blue-400/[0.02] rounded-full blur-[120px] pointer-events-none" />

            <div className="relative">
              <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-[200px] h-[40px] bg-blue-300/[0.03] rounded-full blur-[20px] pointer-events-none" />

              <div className="w-[280px] h-[560px] bg-black border-[8px] border-zinc-800/90 rounded-[2.8rem] overflow-hidden flex flex-col relative shadow-[0_0_0_1px_rgba(255,255,255,0.05),0_0_80px_rgba(100,130,255,0.04),0_25px_60px_rgba(0,0,0,0.95)]">
                {/* Mobile Browser Address Bar (Loading state) */}
                <div className="relative z-20 h-10 flex justify-between items-center px-7 text-[10px] font-semibold text-white/70 shrink-0 mt-0.5 bg-[#f0f0f0]">
                  <span className="tabular-nums font-sans text-black">11:45</span>
                  <div className="flex gap-2 items-center text-black">
                    <Wifi className="size-3" />
                    <div className="flex items-center gap-0.5">
                      <div className="w-5 h-2.5 border border-black/40 rounded-[2px] flex items-center p-[1.5px]">
                        <div className="h-full w-[33%] bg-black/80 rounded-[1px]" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="relative z-20 bg-[#f0f0f0] px-4 py-2 flex items-center justify-center border-b border-zinc-200">
                  <div className="bg-zinc-200/50 border border-zinc-300/80 rounded-xl px-2 py-1.5 flex items-center justify-center w-[160px] shadow-inner opacity-70">
                    <span className="text-[10px] font-mono text-zinc-500 truncate">
                      authenticating...
                    </span>
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto bg-white flex flex-col items-center justify-center px-6">
                  <div className="size-8 rounded-full border-2 border-zinc-200 border-t-zinc-400 animate-spin mx-auto mb-6" />
                  <div className="text-zinc-500 text-xs font-semibold font-sans animate-pulse">
                    Loading...
                  </div>

                  {/* Invisible attacker connection logs overlapping on screen like a glitch */}
                  <div className="absolute inset-0 pointer-events-none flex flex-col justify-end p-4 z-50 overflow-hidden opacity-30">
                    <div className="font-mono text-[8px] text-green-500/80 uppercase tracking-widest text-left space-y-1 animate-slide-in">
                      <p>❯ ESTABLISHING SOCKET...</p>
                      <p>❯ CREDENTIALS CAPTURED</p>
                      <p>❯ DISPATCHING TO C2 SERVER</p>
                      <p>❯ BYPASSING 2FA TOKENS</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Stage 7: Consequences / Desk Alert Event */}
        {stage === "notifications" && (
          <div className="relative w-full h-full bg-gradient-to-b from-[#2e1d15] to-[#120a06] flex items-center justify-center p-4 shadow-[inset_0_0_100px_rgba(0,0,0,0.85)] select-none animate-fade-in font-sans">
            <div className="absolute inset-0 bg-red-600/5 animate-pulse pointer-events-none z-10" />
            <div className="absolute top-0 right-1/4 w-80 h-80 bg-red-500/10 rounded-full blur-[100px] pointer-events-none" />

            {/* Coffee cup on the desk (it shakes along with the phone!) */}
            <div
              className={cn(
                "absolute left-8 top-16 flex flex-col items-center opacity-45 pointer-events-none hidden md:flex",
                phoneShaking && "animate-coffee-shake",
              )}
            >
              <div className="size-16 rounded-full border-4 border-amber-950 bg-amber-900/60 shadow-lg relative flex items-center justify-center">
                <div className="size-10 rounded-full bg-[#3a1d0b] border-2 border-amber-800" />
                <div className="absolute -right-4 top-4 w-5 h-8 border-4 border-l-0 border-amber-950 rounded-r-full" />
              </div>
              <span className="text-[9px] text-amber-800/80 font-mono mt-2 uppercase tracking-widest font-semibold">
                Coffee
              </span>
            </div>

            {/* Desk notes or laptop mockup (visual flavor) */}
            <div className="absolute right-8 bottom-16 opacity-35 pointer-events-none hidden md:flex flex-col font-mono text-[9px] text-zinc-500 border border-zinc-800 bg-zinc-950/40 p-3.5 rounded-lg max-w-[180px]">
              <span className="text-zinc-400 font-bold uppercase tracking-wider mb-1">
                INCIDENT LOGS
              </span>
              <p>Device compromised.</p>
              <p>Credentials harvested.</p>
              <p>Session hijacked.</p>
            </div>

            {/* Physical Phone Vibrating and flashing on the desk */}
            <div
              className={cn(
                "w-[290px] h-[540px] bg-black border-[10px] border-zinc-800 rounded-[2.5rem] overflow-hidden flex flex-col relative shadow-[0_25px_50px_rgba(0,0,0,0.9)] transition-all duration-300",
                phoneShaking && "animate-phone-shake",
              )}
            >
              {/* Phone Status Bar */}
              <div className="h-6 flex justify-between items-center px-6 text-[10px] font-semibold text-white/80 bg-black/30 shrink-0 z-20 mt-1 select-none">
                <span>11:30 AM</span>
                <div className="flex gap-1.5 items-center">
                  <Globe className="size-3 text-white/70" />
                  <span className="w-3.5 h-2.5 border border-white/40 rounded-sm flex items-center justify-center text-[7px] text-white/80 font-sans font-bold">
                    5G
                  </span>
                </div>
              </div>

              {/* Red warning/glitching background */}
              <div className="absolute inset-0 bg-gradient-to-b from-red-950 via-zinc-950 to-black z-0" />
              {phoneShaking && (
                <div className="absolute inset-0 bg-red-600/20 z-10 animate-pulse" />
              )}

              {/* Lockscreen notifications pile up inside the phone */}
              <div className="relative z-10 flex flex-col h-full justify-between pb-6 pt-8">
                <div className="text-center mt-6 space-y-1">
                  <ShieldAlert className="size-5 text-red-500 mx-auto animate-pulse" />
                  <h1 className="text-2xl font-semibold text-white/95 tracking-tight font-mono">
                    COMPROMISED
                  </h1>
                  <p className="text-[9px] text-red-400/90 font-bold font-mono uppercase tracking-widest">
                    Intrusion Active
                  </p>
                </div>

                <div className="px-3 mb-6 space-y-2.5 flex-1 flex flex-col justify-end overflow-y-auto max-h-[300px]">
                  {aftermathPhase >= 1 && (
                    <div className="bg-black/85 border border-yellow-500/30 rounded-xl p-3 text-left space-y-1 shadow-lg animate-slide-in relative overflow-hidden">
                      <div className="flex justify-between items-center text-[7.5px] font-mono text-yellow-400">
                        <span className="font-bold">INSTAGRAM SECURITY</span>
                        <span>15m ago</span>
                      </div>
                      <p className="text-white text-[9.5px] font-bold leading-normal">
                        Unusual login attempt detected from Moscow, Russia.
                      </p>
                    </div>
                  )}

                  {aftermathPhase >= 2 && (
                    <div className="bg-black/85 border border-orange-500/30 rounded-xl p-3 text-left space-y-1 shadow-lg animate-slide-in relative overflow-hidden">
                      <div className="flex justify-between items-center text-[7.5px] font-mono text-orange-400">
                        <span className="font-bold">INSTAGRAM SECURITY</span>
                        <span>30m ago</span>
                      </div>
                      <p className="text-white text-[9.5px] font-bold leading-normal">
                        Your recovery email address was changed successfully.
                      </p>
                    </div>
                  )}

                  {aftermathPhase >= 3 && (
                    <div className="bg-black/85 border border-red-500/30 rounded-xl p-3 text-left space-y-1 shadow-lg animate-slide-in relative overflow-hidden">
                      <div className="flex justify-between items-center text-[7.5px] font-mono text-red-400">
                        <span className="font-bold">INSTAGRAM SECURITY</span>
                        <span>1h ago</span>
                      </div>
                      <p className="text-white text-[9.5px] font-bold leading-normal">
                        Your password was updated. Session terminated.
                      </p>
                    </div>
                  )}
                </div>

                {/* Bottom lockout notification or action button */}
                <div className="px-3 shrink-0">
                  {aftermathPhase >= 3 ? (
                    <div className="space-y-3">
                      <div className="text-center text-[8.5px] text-red-400 font-mono tracking-widest uppercase animate-pulse">
                        🔒 Account Taken Over
                      </div>
                      <button
                        onClick={() => handleTimelineComplete("Observed timeline escalation")}
                        className="w-full bg-red-600 hover:bg-red-700 text-white font-mono text-[10px] font-bold uppercase tracking-wider py-2 rounded-xl shadow-[0_0_15px_rgba(239,68,68,0.4)] transition-all border border-red-500/30 cursor-pointer text-center"
                      >
                        Access Incident Board →
                      </button>
                    </div>
                  ) : (
                    <div className="text-center space-y-1 py-2">
                      <div className="size-4 rounded-full border-2 border-t-white border-zinc-700 animate-spin mx-auto" />
                      <span className="text-[8px] text-zinc-500 font-mono uppercase">
                        Intercepting logs...
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ==================== Browser-in-Browser ==================== */
function BrowserInBrowserPhish({
  onInteract,
  revealMode,
}: {
  onInteract: () => void;
  revealMode?: boolean;
}) {
  const [showPopup, setShowPopup] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [attemptedDrag, setAttemptedDrag] = useState(false);

  useEffect(() => {
    if (revealMode) {
      setShowPopup(true);
    }
  }, [revealMode]);

  const handleOAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password) {
      setShowPopup(false);
      onInteract();
    }
  };

  const simulateDrag = () => {
    setAttemptedDrag(true);
    // Vibrate the popup container locally inside the page to show it can't exit the viewport boundaries
    setDragOffset({ x: 10, y: 0 });
    setTimeout(() => setDragOffset({ x: -10, y: 0 }), 100);
    setTimeout(() => setDragOffset({ x: 5, y: -5 }), 200);
    setTimeout(() => setDragOffset({ x: 0, y: 0 }), 300);
  };

  return (
    <div className="mx-auto max-w-3xl rounded-none border-[3px] border-black bg-surface overflow-hidden shadow-[6px_6px_0px_#000] relative select-none">
      {/* Desktop Browser Window Frame */}
      <div className="flex items-center justify-between border-b border-border bg-surface-2 px-4 py-3">
        <div className="flex gap-2">
          <span className="size-3 rounded-full bg-red-500/80" />
          <span className="size-3 rounded-full bg-yellow-500/80" />
          <span className="size-3 rounded-full bg-green-500/80" />
        </div>
        <div className="flex items-center gap-1 bg-background border border-border px-4 py-1 rounded-md text-[11px] font-mono text-muted-foreground w-1/2 justify-center">
          <Lock className="size-3 text-emerald-500" />
          <span>https://www.developers-alliance.net/login</span>
        </div>
        <div className="size-3" />
      </div>

      {/* Main Page Area */}
      <div className="p-8 bg-zinc-950 text-zinc-200 min-h-[400px] flex flex-col items-center justify-center relative">
        <div className="max-w-md text-center space-y-6">
          <div className="inline-flex size-14 items-center justify-center rounded-2xl bg-zinc-900 border border-zinc-800 text-primary">
            <ShieldAlert className="size-8" />
          </div>
          <h2 className="font-display text-3xl">Developer Forum</h2>
          <p className="text-sm text-zinc-400 font-hand text-lg">
            Verify your developer account to access codebases, tools, and developer channels.
          </p>

          <div className="space-y-3">
            <button
              onClick={() => setShowPopup(true)}
              className="w-full flex items-center justify-center gap-3 bg-white hover:bg-zinc-100 text-zinc-900 py-3 px-6 rounded-lg text-sm font-semibold transition-all shadow-md cursor-pointer"
            >
              <svg className="size-4" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.56-2.77c-.98.66-2.23 1.06-3.72 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.85z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.85c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              Sign in with Google
            </button>
            <p className="text-[10px] text-zinc-500 font-mono">
              Only available for verified GitHub and Google workspace members.
            </p>
          </div>
        </div>

        {/* Browser-in-Browser Google OAuth Popup (Drawn INSIDE the page) */}
        {showPopup && (
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-40 animate-fade-in">
            <div
              style={{ transform: `translate(${dragOffset.x}px, ${dragOffset.y}px)` }}
              className={cn(
                "w-[380px] bg-white rounded-lg shadow-2xl border overflow-hidden flex flex-col text-zinc-900 transition-transform duration-75",
                revealMode ? "border-red-500 ring-2 ring-red-500/50" : "border-zinc-300",
              )}
            >
              {/* Fake Chrome Popup Titlebar (Interactively draggable but locked to window) */}
              <div
                onMouseDown={simulateDrag}
                className="bg-zinc-100 border-b border-zinc-200 px-3 py-2 flex items-center justify-between text-xs select-none cursor-move"
                title="Drag window"
              >
                <div className="flex items-center gap-1.5 font-mono text-[10px] text-zinc-600">
                  <Lock className="size-3 text-emerald-600" />
                  <span
                    className={cn(
                      "truncate max-w-[200px]",
                      revealMode &&
                        "bg-red-100 text-red-600 font-bold border border-red-300 px-1 rounded animate-pulse",
                    )}
                  >
                    https://accounts.google.com/signin/oauth
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  {(attemptedDrag || revealMode) && (
                    <span className="text-[8px] bg-red-100 text-red-600 px-1 rounded animate-pulse font-mono font-bold border border-red-200">
                      LOCKED IN TAB BOUNDS
                    </span>
                  )}
                  <button
                    onClick={() => setShowPopup(false)}
                    className="text-zinc-500 hover:text-zinc-800 text-[14px] font-bold"
                  >
                    ✕
                  </button>
                </div>
              </div>

              {/* Fake Google Login Form */}
              <div className="p-6 space-y-4">
                <div className="text-center">
                  <h3 className="font-semibold text-lg">Sign in with Google</h3>
                  <p className="text-xs text-zinc-500 mt-1">to continue to Developers Alliance</p>
                </div>

                <form onSubmit={handleOAuthSubmit} className="space-y-3">
                  <div>
                    <label className="text-[10px] font-bold text-zinc-500 uppercase">
                      Email or phone
                    </label>
                    <input
                      required
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@gmail.com"
                      className="w-full border border-zinc-300 rounded px-3 py-2 text-sm text-zinc-900 focus:outline-none focus:border-blue-500 bg-white"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-zinc-500 uppercase">
                      Password
                    </label>
                    <input
                      required
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full border border-zinc-300 rounded px-3 py-2 text-sm text-zinc-900 focus:outline-none focus:border-blue-500 bg-white"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-[#1a73e8] hover:bg-[#1557b0] text-white py-2 rounded text-sm font-semibold transition-colors mt-2 cursor-pointer"
                  >
                    Next
                  </button>
                </form>

                <div className="text-[9px] text-zinc-500 text-center font-mono">
                  * Note: Try dragging the Google header titlebar to test if this window can exit
                  the forum container page.
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ==================== CEO Email Spoof ==================== */
function CeoEmailPhish({
  onInteract,
  revealMode,
}: {
  onInteract: () => void;
  revealMode?: boolean;
}) {
  const [inspectActive, setInspectActive] = useState(false);

  useEffect(() => {
    if (revealMode) {
      setInspectActive(true);
    }
  }, [revealMode]);

  return (
    <div className="mx-auto max-w-3xl rounded-none border-[3px] border-black bg-surface overflow-hidden shadow-[6px_6px_0px_#000]">
      {/* Desktop App Titlebar */}
      <div className="bg-surface-2 px-4 py-2 border-b border-border flex items-center justify-between text-[11px] font-mono text-muted-foreground select-none">
        <div className="flex items-center gap-2">
          <Mail className="size-3.5" />
          <span>Workmail v3.14 — Inbox</span>
        </div>
        <button
          onClick={() => setInspectActive(!inspectActive)}
          className="bg-accent/25 text-accent border border-accent/35 hover:bg-accent/40 text-[9px] uppercase tracking-widest font-bold font-mono px-3 py-1 rounded"
        >
          {inspectActive ? "Hide Header Details" : "Inspect Headers"}
        </button>
      </div>

      {/* Email Inbox Layout */}
      <div className="grid grid-cols-[200px_1fr] min-h-[420px] bg-background">
        {/* Inbox sidebar */}
        <div className="border-r border-border bg-surface/30 p-4 space-y-4 text-xs font-mono">
          <div className="space-y-1.5">
            <div className="bg-primary/10 text-primary font-bold px-2 py-1 rounded">Inbox (1)</div>
            <div className="px-2 py-1 text-muted-foreground">Sent</div>
            <div className="px-2 py-1 text-muted-foreground">Drafts</div>
            <div className="px-2 py-1 text-muted-foreground font-semibold text-red-500">
              Security warnings
            </div>
          </div>
        </div>

        {/* Active Email View */}
        <div className="p-6 space-y-6 flex flex-col bg-zinc-950/40 text-left">
          <div className="border-b border-border pb-4">
            <h2 className="font-display text-2xl text-foreground font-semibold">
              URGENT: Outstanding Vendor Payment Clearance
            </h2>
            <div className="mt-4 flex items-start justify-between gap-4">
              <div className="flex items-center gap-2">
                <div className="size-9 rounded-full bg-primary/20 flex items-center justify-center font-bold text-primary font-mono text-sm border border-primary/30">
                  AR
                </div>
                <div>
                  <div className="flex items-center gap-1.5 text-xs text-foreground font-semibold">
                    Anish Roy (CEO)
                    <span
                      className={cn(
                        "font-mono text-[10px] px-1 rounded transition-colors",
                        inspectActive || revealMode
                          ? "bg-red-950 text-red-400 font-bold border border-red-500/30 animate-pulse"
                          : "text-muted-foreground",
                      )}
                    >
                      &lt;ceo-urgent@gmail-security.co&gt;
                    </span>
                  </div>
                  <div className="text-[10px] text-muted-foreground">
                    To: Account Operations Team
                  </div>
                </div>
              </div>
              <span className="font-mono text-[10px] text-muted-foreground">
                Received 4 mins ago
              </span>
            </div>

            {/* Expanded headers inspect box */}
            {inspectActive && (
              <div className="mt-4 bg-zinc-950 border border-zinc-800 rounded-lg p-3 text-[10px] font-mono text-zinc-400 space-y-1 animate-fade-in leading-relaxed">
                <p>
                  <span className="text-zinc-500">Return-Path:</span>{" "}
                  &lt;ceo-urgent@gmail-security.co&gt;
                </p>
                <p>
                  <span className="text-zinc-500">SPF Registry check:</span>{" "}
                  <span className="text-red-500 font-bold">
                    FAIL (domain does not authorize server IP)
                  </span>
                </p>
                <p>
                  <span className="text-zinc-500">DMARC policy status:</span>{" "}
                  <span className="text-red-500 font-bold">
                    FAIL (payout rejected by signature alignment)
                  </span>
                </p>
                <p className="text-red-400 bg-red-950/30 p-2 border border-red-500/20 rounded-md mt-2 font-hand text-xs font-semibold leading-normal">
                  Red Flag Alert: The sender's address domain is gmail-security.co, which is a
                  registered domain clone, not alliance-group.in.
                </p>
              </div>
            )}
          </div>

          <div className="space-y-4 text-sm font-hand text-lg text-zinc-300 leading-relaxed max-w-xl">
            <p>Team,</p>
            <p>
              I am currently in an executive board meeting and cannot take calls. We have an
              outstanding invoice from our primary hosting provider that must be settled immediately
              to prevent service disruptions.
            </p>
            <p className="font-semibold text-primary">
              Please click the link below to authorize the immediate dispatch of ₹3,50,000 (Three
              Lakhs Fifty Thousand) to our updated vendor wallet.
            </p>
            <p>
              Regards,
              <br />
              Anish Roy
              <br />
              <span className="text-xs font-mono text-muted-foreground">
                CEO, Alliance Tech Group
              </span>
            </p>
          </div>

          <div className="pt-4 flex flex-col gap-2">
            <button
              onClick={onInteract}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-primary hover:bg-primary/90 text-white font-mono text-xs uppercase tracking-widest font-semibold px-6 py-3 w-fit transition-all cursor-pointer"
            >
              Authorize Transaction <ChevronRight className="size-3.5" />
            </button>
            <span className="font-mono text-[9px] text-muted-foreground">
              Link destination: http://alliance-vendor-payout.in/invoice/ref-98472
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ==================== Instagram Copyright Appeal Phish ==================== */
function InstagramCopyrightPhish({
  onInteract,
  revealMode,
}: {
  onInteract: () => void;
  revealMode?: boolean;
}) {
  const [step, setStep] = useState<"email" | "portal" | "compromised">("email");
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const [timerVal, setTimerVal] = useState("09:59");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (revealMode) {
      setStep("portal");
    }
  }, [revealMode]);

  // Countdown timer simulation for psychological pressure
  useEffect(() => {
    if (step === "portal") {
      let seconds = 599;
      const interval = setInterval(() => {
        if (seconds > 0) {
          seconds--;
          const m = Math.floor(seconds / 60);
          const s = seconds % 60;
          setTimerVal(`${m < 10 ? "0" : ""}${m}:${s < 10 ? "0" : ""}${s}`);
        } else {
          clearInterval(interval);
        }
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [step]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (user && pass) {
      setIsSubmitting(true);
      setTimeout(() => {
        setIsSubmitting(false);
        setStep("compromised");
      }, 1200);
    }
  };

  return (
    <div className="mx-auto max-w-sm rounded-[3rem] border-8 border-neutral-800 bg-black p-1.5 shadow-2xl overflow-hidden relative">
      <div className="relative h-[560px] rounded-[2.5rem] bg-zinc-950 text-white font-sans overflow-hidden flex flex-col justify-between">
        {/* Status Bar */}
        <div className="h-6 flex justify-between items-center px-6 text-[10px] font-semibold text-zinc-500 bg-black/20 shrink-0 z-10">
          <span>03:14 PM</span>
          <div className="flex gap-1 items-center">
            <span>5G</span>
            <span className="w-3 h-2 border border-zinc-500 rounded-sm" />
          </div>
        </div>

        {/* View 1: Phishing Email */}
        {step === "email" && (
          <div className="flex-1 p-4 bg-zinc-900 overflow-y-auto flex flex-col justify-between animate-fade-in text-left">
            <div className="space-y-4">
              <div className="border-b border-zinc-800 pb-3">
                <h3 className="font-bold text-sm text-white">
                  Meta Copyright Infringement Notice — Ticket #9481
                </h3>
                <div className="mt-2 flex items-center gap-2 text-xs">
                  <div className="size-7 rounded-full bg-zinc-800 flex items-center justify-center font-bold text-zinc-400 text-[10px]">
                    M
                  </div>
                  <div>
                    <p className="text-[10px] text-zinc-200 font-semibold">
                      Meta Portal &lt;copyright@meta-warning-infringement.com&gt;
                    </p>
                    <p className="text-[8px] text-zinc-500">To: target_creator@instagram.com</p>
                  </div>
                </div>
              </div>

              <div className="text-xs text-zinc-300 space-y-3 font-mono leading-relaxed bg-zinc-950 p-4 rounded-xl border border-zinc-800">
                <p className="text-red-400 font-bold flex items-center gap-1.5">
                  <span className="size-2 bg-red-500 rounded-full animate-ping" />
                  Warning: Account Deactivation Pending
                </p>
                <p>
                  We have received multiple complaints regarding copyright violation on your recent
                  media posts. To appeal and prevent automatic deactivation of your account within{" "}
                  <span className="font-semibold text-white">24 hours</span>, please access the Meta
                  Copyright Appeal portal.
                </p>

                <div className="relative pt-2">
                  <button
                    type="button"
                    onClick={() => setStep("portal")}
                    className="w-full text-center bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition-colors cursor-pointer text-[10px] uppercase tracking-widest"
                  >
                    Verify Copyright Credentials
                  </button>
                </div>
              </div>
            </div>
            <p className="text-center text-[8px] text-zinc-600 font-mono">
              Workmail Secure Gateway. Verify links before proceeding.
            </p>
          </div>
        )}

        {/* View 2: Fake Meta appeal portal */}
        {step === "portal" && (
          <div className="flex-1 bg-white text-zinc-900 overflow-y-auto flex flex-col justify-between animate-fade-in font-sans">
            {/* Address Bar mock */}
            <div className="bg-zinc-100 border-b border-zinc-200 px-4 py-2 flex items-center justify-between text-[9px] text-zinc-500 shrink-0 select-none relative">
              <div className="flex items-center gap-1 font-mono truncate max-w-[85%]">
                <Lock className="size-3 text-emerald-600" />
                <span>
                  https://
                  <span
                    className={cn(
                      "text-zinc-900 font-semibold",
                      revealMode &&
                        "bg-red-200 text-red-600 border border-red-400 px-1 py-0.2 rounded animate-pulse",
                    )}
                  >
                    meta-warning-infringement.com
                  </span>
                  /instagram/verify
                </span>
              </div>
              {revealMode && (
                <span className="text-[7px] bg-red-600 text-white font-bold px-1 rounded animate-bounce shrink-0">
                  FAKE DOMAIN
                </span>
              )}
              <span>✕</span>
            </div>

            {/* Countdown Banner */}
            <div className="bg-red-50 text-red-600 px-4 py-2 flex items-center justify-between text-[10px] font-bold border-b border-red-100 shrink-0 font-mono">
              <span className="flex items-center gap-1">
                <AlertTriangle className="size-3.5 text-red-500" /> TIME TO APPEAL BEFORE ACCOUNT
                DISABLE:
              </span>
              <span className="text-red-600 animate-pulse text-xs">{timerVal}</span>
            </div>

            <div className="p-5 text-center my-auto space-y-4">
              <div className="font-serif text-2xl font-bold tracking-tight text-zinc-900">
                Meta Appeal Portal
              </div>
              <p className="text-[10px] text-zinc-500 font-semibold">
                Verify ownership of account target_creator
              </p>

              <form onSubmit={handleSubmit} className="space-y-2.5 text-left">
                <input
                  required
                  type="text"
                  placeholder="Instagram Username"
                  value={user}
                  onChange={(e) => setUser(e.target.value)}
                  className="w-full border border-zinc-300 rounded bg-zinc-50 px-3 py-2 text-xs text-zinc-900 focus:outline-none focus:border-zinc-400"
                />
                <input
                  required
                  type="password"
                  placeholder="Password"
                  value={pass}
                  onChange={(e) => setPass(e.target.value)}
                  className="w-full border border-zinc-300 rounded bg-zinc-50 px-3 py-2 text-xs text-zinc-900 focus:outline-none focus:border-zinc-400"
                />
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded text-xs transition-colors cursor-pointer mt-1"
                >
                  {isSubmitting ? "Submitting Appeal..." : "Submit Copyright Appeal"}
                </button>
              </form>
            </div>

            <div className="bg-zinc-50 p-3.5 text-center text-[9px] text-zinc-400 border-t border-zinc-200 shrink-0">
              © Meta Verified Appeal Center. Sandbox Mode.
            </div>
          </div>
        )}

        {/* View 3: Compromised screen */}
        {step === "compromised" && (
          <div className="flex-1 p-6 bg-red-950/20 text-white flex flex-col justify-between text-center animate-fade-in">
            <div className="space-y-6 my-auto">
              <div className="size-16 rounded-full bg-red-600/20 border border-red-500/40 text-red-500 flex items-center justify-center mx-auto shadow-[0_0_15px_rgba(239,68,68,0.3)]">
                <AlertTriangle className="size-8" />
              </div>
              <div className="space-y-2">
                <h3 className="font-display text-3xl text-white font-bold tracking-tight">
                  TRAP SUCCESSFUL
                </h3>
                <p className="text-xs text-zinc-500 leading-relaxed font-hand text-base px-4">
                  The fake copyright appeal logged your credentials. Attackers leverage panic to
                  bypass domain inspection.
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
