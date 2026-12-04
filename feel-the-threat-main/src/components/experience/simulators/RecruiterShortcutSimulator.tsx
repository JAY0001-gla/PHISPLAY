import { useEffect, useRef, useState } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  BadgeCheck,
  Battery,
  Bell,
  Briefcase,
  Building2,
  Calendar,
  Camera,
  CheckCircle2,
  ChevronRight,
  Clock,
  Download,
  Eye,
  FileText,
  Fingerprint,
  Folder,
  Globe,
  HardDrive,
  Inbox,
  Laptop,
  Lock,
  Mail,
  MapPin,
  MessageSquare,
  Mic,
  MicOff,
  MonitorUp,
  MoreHorizontal,
  Phone,
  Search,
  Send,
  Shield,
  ShieldCheck,
  Sparkles,
  User,
  Users,
  Video,
  Wifi,
  X,
} from "lucide-react";
import { Chiku3D } from "@/components/ui/Chiku3D";
import { cn } from "@/lib/utils";
import {
  EMPTY_SHORTCUT,
  shortcutAdvance,
  shortcutOutcome,
  shortcutAccess,
  shortcutTimeline,
  type ShortcutExposure,
  type ShortcutAction,
} from "@/lib/shortcut-model";
import { type OutcomeType, type ReplayEvent } from "@/lib/simulation-content";

type Props = {
  slug: string;
  onInteract?: () => void;
  revealMode?: boolean;
  onFlagDiscovered?: (flagId: string) => void;
  onComplete?: (outcome: OutcomeType, timeline: ReplayEvent[]) => void;
  flagsDiscovered?: string[];
};

type Stage =
  | "opportunity"
  | "conversation"
  | "invitation"
  | "interview"
  | "offer"
  | "onboarding"
  | "tool"
  | "install"
  | "breach"
  | "reconstruction";

type InstallStep = "download" | "apps" | "gatekeeper" | "permissions" | "oauth";

const STAGES: { id: Stage; n: number; label: string }[] = [
  { id: "opportunity", n: 1, label: "The Opportunity" },
  { id: "conversation", n: 2, label: "The Conversation" },
  { id: "invitation", n: 3, label: "The Invitation" },
  { id: "interview", n: 4, label: "The Interview" },
  { id: "offer", n: 5, label: "The Acceptance" },
  { id: "onboarding", n: 6, label: "The Onboarding" },
  { id: "tool", n: 7, label: "The Tool" },
  { id: "install", n: 8, label: "The Installation" },
  { id: "breach", n: 9, label: "The Breach" },
  { id: "reconstruction", n: 10, label: "The Reconstruction" },
];

// Local fictional portraits; no third-party tracking or image request.
const RECRUITER_AVATAR = "/room-assets/shortcut-recruiter.svg";
const VP_AVATAR = "/room-assets/shortcut-interviewer.svg";

export function RecruiterShortcutSimulator({ onComplete, onFlagDiscovered }: Props) {
  const exposure = useRef<ShortcutExposure>(EMPTY_SHORTCUT);
  const finished = useRef(false);
  const [stage, setStage] = useState<Stage>("opportunity");
  const [found, setFound] = useState<string[]>([]);
  const [choices, setChoices] = useState<string[]>([]);
  const [curator, setCurator] = useState<string | null>(null);
  const curatorTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Scene-local sub-state
  const [chatSent, setChatSent] = useState(false);
  const [chatReply, setChatReply] = useState("");
  const [qIndex, setQIndex] = useState(0);
  const [interviewDone, setInterviewDone] = useState(false);
  const [installStep, setInstallStep] = useState<InstallStep>("download");
  const [alertIdx, setAlertIdx] = useState(0);

  const stageInfo = STAGES.find((s) => s.id === stage)!;
  const progress = Math.round(((stageInfo.n - 1) / (STAGES.length - 1)) * 100);

  const discover = (flagId: string) => {
    setFound((prev) => (prev.includes(flagId) ? prev : [...prev, flagId]));
    onFlagDiscovered?.(flagId);
  };

  const log = (choice: string) => setChoices((prev) => [...prev, choice]);

  const say = (line: string) => {
    setCurator(line);
    if (curatorTimer.current) clearTimeout(curatorTimer.current);
    curatorTimer.current = setTimeout(() => setCurator(null), 8000);
  };

  useEffect(
    () => () => {
      if (curatorTimer.current) clearTimeout(curatorTimer.current);
    },
    [],
  );

  const go = (next: Stage) => setStage(next);

  const grant = (action: ShortcutAction) => {
    exposure.current = shortcutAdvance(exposure.current, action);
  };
  const withdraw = () => {
    log("Ended the recruitment process");
    go("reconstruction");
  };
  const handleFinish = () => {
    if (finished.current) return;
    finished.current = true;
    onComplete?.(shortcutOutcome(exposure.current), shortcutTimeline(choices, exposure.current));
  };

  const flagChip = (id: string, text: string) => {
    const isFound = found.includes(id);
    return (
      <button
        type="button"
        aria-pressed={isFound}
        onClick={() => discover(id)}
        className={cn(
          "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[9px] uppercase tracking-widest transition-all duration-300",
          isFound
            ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-400"
            : "border-zinc-700 bg-zinc-900 text-zinc-400 hover:border-zinc-500 hover:text-zinc-200",
        )}
      >
        {isFound ? <CheckCircle2 className="size-3" /> : <Eye className="size-3" />}
        {text}
      </button>
    );
  };

  return (
    <div className="shortcut-room relative w-full font-sans text-foreground">
      <header className="shortcut-header">
        <div>
          <p className="room-kicker">CASE 09 / THE COST OF ACCESS</p>
          <h2>
            The Recruiter's Shortcut<span>.</span>
          </h2>
          <p>
            Opportunity becomes trust. Trust becomes access. Every permission is a separate
            decision.
          </p>
        </div>
        <div className="shortcut-stage">
          <span>CHAPTER</span>
          <strong>
            {String(stageInfo.n).padStart(2, "0")}
            <small> / 10</small>
          </strong>
        </div>
      </header>
      <div className="shortcut-strip">
        <span>
          <ShieldCheck className="size-4" /> Fictional desktop · no software or account access
        </span>
        {stage !== "reconstruction" && <button onClick={withdraw}>Withdraw &amp; review</button>}
      </div>
      {/* ── Progress rail ─────────────────────────────────────────────── */}
      <div className="mb-4 flex items-center gap-3">
        <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-zinc-500">
          Room 09 · {stageInfo.label}
        </span>
        <div className="h-1 flex-1 overflow-hidden rounded-full bg-zinc-800">
          <div
            className="h-full rounded-full bg-primary/70 transition-all duration-700"
            style={{ width: `${progress}%` }}
          />
        </div>
        <span className="font-mono text-[9px] tracking-widest text-zinc-600">
          CLUES {found.length}/8
        </span>
      </div>

      {/* ── Scene content ─────────────────────────────────────────────── */}
      <div key={stage} className={cn(stage !== "breach" && "animate-fade-in")}>
        {stage === "opportunity" && (
          <Opportunity go={go} discover={discover} log={log} flagChip={flagChip} />
        )}
        {stage === "conversation" && (
          <Conversation
            go={go}
            discover={discover}
            log={log}
            chatSent={chatSent}
            setChatSent={setChatSent}
            chatReply={chatReply}
            setChatReply={setChatReply}
          />
        )}
        {stage === "invitation" && <Invitation go={go} discover={discover} log={log} />}
        {stage === "interview" && (
          <Interview
            go={go}
            discover={discover}
            log={log}
            qIndex={qIndex}
            setQIndex={setQIndex}
            interviewDone={interviewDone}
            setInterviewDone={setInterviewDone}
          />
        )}
        {stage === "offer" && <Offer go={go} discover={discover} log={log} />}
        {stage === "onboarding" && <Onboarding go={go} discover={discover} log={log} say={say} />}
        {stage === "tool" && <Tool go={go} discover={discover} log={log} say={say} />}
        {stage === "install" && (
          <Install
            go={go}
            discover={discover}
            log={log}
            say={say}
            installStep={installStep}
            setInstallStep={setInstallStep}
            grant={grant}
          />
        )}
        {stage === "breach" && <Breach go={go} alertIdx={alertIdx} setAlertIdx={setAlertIdx} />}
        {stage === "reconstruction" && (
          <Reconstruction
            found={found}
            choices={choices}
            exposure={exposure.current}
            onFinish={handleFinish}
          />
        )}
      </div>

      {/* ── Curator ───────────────────────────────────────────────────── */}
      {curator && (
        <div className="fixed bottom-6 left-6 z-[90] max-w-xs animate-fade-in">
          <div className="flex items-start gap-3 rounded-none border-[3px] border-black bg-surface-2 p-4 shadow-[6px_6px_0px_#000]">
            <Chiku3D size="sm" accent="#FF4D4D" className="shrink-0" />
            <div>
              <p className="font-mono text-[10px] font-black uppercase tracking-[0.2em] text-primary">
                Chiku
              </p>
              <p className="mt-1 font-hand text-sm leading-snug text-foreground">{curator}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ════════════════════════════════════════════════════════════════════════════
   Shared UI
════════════════════════════════════════════════════════════════════════════ */

function BrowserFrame({
  url,
  children,
  className,
}: {
  url: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-zinc-800 bg-white shadow-[0_30px_60px_rgba(0,0,0,0.4)]",
        className,
      )}
    >
      <div className="flex items-center gap-3 border-b border-zinc-200 bg-zinc-100 px-4 py-2.5">
        <div className="flex gap-1.5">
          <span className="size-3 rounded-full bg-[#ff5f57]" />
          <span className="size-3 rounded-full bg-[#febc2e]" />
          <span className="size-3 rounded-full bg-[#28c840]" />
        </div>
        <div className="mx-auto flex w-full max-w-md items-center gap-2 rounded-full bg-white px-3 py-1.5 text-[11px] text-zinc-600 shadow-inner">
          <Lock className="size-3 text-zinc-400" />
          <span className="truncate font-mono">{url}</span>
        </div>
        <MoreHorizontal className="size-4 text-zinc-400" />
      </div>
      {children}
    </div>
  );
}

function Toast({
  icon,
  title,
  body,
  onClick,
}: {
  icon: React.ReactNode;
  title: string;
  body: string;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="flex w-full items-start gap-3 rounded-xl border border-zinc-700 bg-zinc-900/95 p-4 text-left shadow-2xl transition-all duration-300 hover:border-primary/40 hover:bg-zinc-800"
    >
      <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
        {icon}
      </div>
      <div className="min-w-0">
        <p className="text-sm font-semibold text-white">{title}</p>
        <p className="mt-0.5 text-xs text-zinc-400">{body}</p>
      </div>
    </button>
  );
}

function CuratorNote({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2 rounded-lg border border-primary/25 bg-primary/10 px-3 py-2 font-hand text-sm text-primary">
      <Fingerprint className="size-4 shrink-0" />
      {children}
    </div>
  );
}

/* ════════════════════════════════════════════════════════════════════════════
   SCENE 1 — THE OPPORTUNITY (job platform)
════════════════════════════════════════════════════════════════════════════ */

function Opportunity({
  go,
  discover,
  log,
  flagChip,
}: {
  go: (s: Stage) => void;
  discover: (id: string) => void;
  log: (c: string) => void;
  flagChip: (id: string, text: string) => React.ReactNode;
}) {
  const [notified, setNotified] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [badgeChecked, setBadgeChecked] = useState(false);
  const [companyOpen, setCompanyOpen] = useState(false);

  return (
    <div className="relative mx-auto max-w-4xl">
      <BrowserFrame url="https://nexuscareers.example/feed">
        {/* App bar */}
        <div className="flex items-center justify-between border-b border-zinc-200 bg-white px-5 py-3">
          <div className="flex items-center gap-2">
            <Building2 className="size-5 text-blue-600" />
            <span className="text-sm font-bold text-zinc-900">Nexus Careers</span>
          </div>
          <div className="flex flex-1 items-center gap-2 px-6">
            <div className="flex w-full max-w-sm items-center gap-2 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-xs text-zinc-500">
              <Search className="size-3.5" />
              Search roles, companies…
            </div>
          </div>
          <div className="relative">
            <Bell className="size-5 text-zinc-500" />
            {notified && (
              <span className="absolute -right-0.5 -top-0.5 size-2 rounded-full bg-primary" />
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 bg-zinc-50 p-5 md:grid-cols-[1fr_280px]">
          {/* Feed */}
          <div className="space-y-3">
            {[
              { role: "Senior Frontend Engineer", org: "Nova Labs", tag: "Hybrid" },
              { role: "Product Manager, Payments", org: "Kite Financial", tag: "Remote" },
              { role: "DevOps Platform Lead", org: "HexaCloud", tag: "Onsite" },
            ].map((j) => (
              <div
                key={j.role}
                className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-zinc-800">{j.role}</p>
                  <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-[10px] font-medium text-zinc-500">
                    {j.tag}
                  </span>
                </div>
                <p className="mt-1 text-xs text-zinc-500">{j.org}</p>
              </div>
            ))}

            {/* Recruiter message card */}
            <div
              className={cn(
                "relative rounded-xl border-2 p-4 shadow-md transition-all duration-300",
                notified ? "border-blue-500 bg-blue-50" : "border-zinc-200 bg-white",
              )}
            >
              <div className="flex items-center gap-3">
                <img
                  src={RECRUITER_AVATAR}
                  alt="Sarah Jenkins"
                  className="size-11 rounded-full border-2 border-white shadow"
                />
                <div className="min-w-0">
                  <p className="text-sm font-bold text-zinc-900">Sarah Jenkins</p>
                  <p className="text-xs text-zinc-500">Senior Technical Recruiter · NexusTech</p>
                </div>
                <span className="ml-auto rounded-full bg-blue-100 px-2 py-1 text-[10px] font-bold text-blue-700">
                  NEW
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-zinc-700">
                Hi there! I was impressed by your recent platform work. NexusTech is spinning up a
                new remote team and your background fits a high-impact role we're filling. Would
                love to connect.
              </p>
              <div className="mt-4 flex gap-2">
                <button
                  onClick={() => {
                    log("Declined initial contact");
                    go("reconstruction");
                  }}
                  className="rounded-full border border-zinc-300 px-4 py-1.5 text-xs font-semibold text-zinc-600 transition-colors hover:bg-zinc-100"
                >
                  Ignore
                </button>
                <button
                  onClick={() => setProfileOpen(true)}
                  className="rounded-full bg-[#0a66c2] px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#004182]"
                >
                  View Profile & Accept
                </button>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="hidden space-y-3 md:block">
            <div className="rounded-xl border border-zinc-200 bg-white p-4 text-xs text-zinc-600 shadow-sm">
              <p className="font-semibold text-zinc-900">Your job search</p>
              <p className="mt-2">34 applications sent</p>
              <p className="mt-1">2 interviews completed</p>
              <p className="mt-1 text-blue-600">Profile: Open to work</p>
            </div>
          </div>
        </div>
      </BrowserFrame>

      {/* Recruiter profile modal */}
      {profileOpen && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md animate-fade-in rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <img
                  src={RECRUITER_AVATAR}
                  alt="Sarah Jenkins"
                  className="size-14 rounded-full border-2 border-blue-200"
                />
                <div>
                  <p className="text-lg font-bold text-zinc-900">Sarah Jenkins</p>
                  <p className="text-xs text-zinc-500">Senior Technical Recruiter</p>
                </div>
              </div>
              <button
                onClick={() => setProfileOpen(false)}
                className="text-zinc-400 hover:text-zinc-700"
              >
                <X className="size-5" />
              </button>
            </div>

            <div className="mt-4 flex items-center gap-2 text-xs text-zinc-500">
              <Building2 className="size-4" /> NexusTech · <MapPin className="size-4" />{" "}
              Remote-first
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-2">
              <button
                onClick={() => {
                  discover("badge");
                  setBadgeChecked(true);
                }}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[10px] font-bold uppercase tracking-widest transition-all duration-300",
                  badgeChecked
                    ? "border-emerald-500/50 bg-emerald-500/10 text-emerald-600"
                    : "border-blue-200 bg-blue-50 text-blue-700 hover:border-blue-400",
                )}
              >
                <BadgeCheck className="size-3.5" />
                {badgeChecked ? "Verified badge: no such authority" : "Verified"}
              </button>
              <button
                onClick={() => setCompanyOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-zinc-600 hover:border-zinc-400"
              >
                <Globe className="size-3.5" /> Company page
              </button>
              <span className="text-[10px] text-zinc-400">14 mutual connections</span>
            </div>

            {badgeChecked && (
              <div className="mt-3 animate-fade-in rounded-lg border border-amber-400/40 bg-amber-50 p-3 text-xs text-amber-800">
                The verification badge links to{" "}
                <span className="font-mono font-bold">"Nexus Staffing Solutions"</span> — an
                authority that doesn't exist. Real NexusTech has no such partner.
              </div>
            )}

            <div className="mt-5 flex gap-2">
              <button
                onClick={() => setProfileOpen(false)}
                className="flex-1 rounded-full border border-zinc-300 py-2 text-sm font-semibold text-zinc-600 hover:bg-zinc-100"
              >
                Close
              </button>
              <button
                onClick={() => {
                  log("Accepted the recruiter's connection");
                  setProfileOpen(false);
                  go("conversation");
                }}
                className="flex-1 rounded-full bg-[#0a66c2] py-2 text-sm font-semibold text-white hover:bg-[#004182]"
              >
                Accept & Message
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Company modal */}
      {companyOpen && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md animate-fade-in rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="grid size-11 place-items-center rounded-xl bg-blue-600 text-lg font-black text-white">
                  N
                </div>
                <div>
                  <p className="text-lg font-bold text-zinc-900">NexusTech</p>
                  <p className="text-xs text-zinc-500">Enterprise software · est. 2016</p>
                </div>
              </div>
              <button
                onClick={() => setCompanyOpen(false)}
                className="text-zinc-400 hover:text-zinc-700"
              >
                <X className="size-5" />
              </button>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-zinc-600">
              "We build observability tools for global fintech teams. Headquartered in Austin, TX
              with a remote-first culture."
            </p>
            <p className="mt-3 font-mono text-[10px] text-zinc-400">
              nexustech.example · 480 employees
            </p>
            <button
              onClick={() => setCompanyOpen(false)}
              className="mt-4 w-full rounded-full bg-zinc-900 py-2 text-sm font-semibold text-white hover:bg-zinc-800"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ════════════════════════════════════════════════════════════════════════════
   SCENE 2 — THE CONVERSATION (recruiter chat)
════════════════════════════════════════════════════════════════════════════ */

function Conversation({
  go,
  discover,
  log,
  chatSent,
  setChatSent,
  chatReply,
  setChatReply,
}: {
  go: (s: Stage) => void;
  discover: (id: string) => void;
  log: (c: string) => void;
  chatSent: boolean;
  setChatSent: (v: boolean) => void;
  chatReply: string;
  setChatReply: (v: string) => void;
}) {
  const [typing, setTyping] = useState(!chatSent);
  const [domainChecked, setDomainChecked] = useState(false);

  useEffect(() => {
    if (chatSent) {
      const t = setTimeout(() => setTyping(false), 1400);
      return () => clearTimeout(t);
    }
  }, [chatSent]);

  return (
    <div className="mx-auto max-w-2xl">
      <BrowserFrame url="https://nexuscareers.example/messages">
        <div className="flex h-[560px] flex-col">
          {/* Chat header */}
          <div className="flex items-center gap-3 border-b border-zinc-200 bg-white px-4 py-3">
            <img
              src={RECRUITER_AVATAR}
              alt="Sarah Jenkins"
              className="size-10 rounded-full border-2 border-white shadow"
            />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold text-zinc-900">Sarah Jenkins</p>
              <p className="flex items-center gap-1.5 text-[11px] text-zinc-500">
                <span className="size-2 rounded-full bg-emerald-500" /> Active now · NexusTech
              </p>
            </div>
            <button
              onClick={() => {
                discover("sender-domain");
                setDomainChecked(true);
              }}
              className={cn(
                "rounded-lg border px-2.5 py-1.5 font-mono text-[10px] transition-all duration-300",
                domainChecked
                  ? "border-amber-400/50 bg-amber-50 text-amber-800"
                  : "border-zinc-200 bg-zinc-50 text-zinc-500 hover:border-zinc-400",
              )}
            >
              s.jenkins@nexustech-join.invalid
            </button>
          </div>

          {domainChecked && (
            <div className="animate-fade-in border-b border-amber-200 bg-amber-50 px-4 py-2 text-[11px] text-amber-800">
              The company's real domain is{" "}
              <span className="font-mono font-bold">nexustech.example</span>. This address uses{" "}
              <span className="font-mono font-bold">nexustech-join.invalid</span> — a near-match
              domain.
            </div>
          )}

          {/* Messages */}
          <div className="flex-1 space-y-3 overflow-y-auto bg-zinc-50 p-4">
            <div className="flex max-w-[85%] gap-2">
              <img src={RECRUITER_AVATAR} alt="" className="mt-1 size-6 shrink-0 rounded-full" />
              <div className="rounded-2xl rounded-tl-sm border border-zinc-200 bg-white p-3 text-sm text-zinc-800 shadow-sm">
                Thanks for connecting! Are you open to exploring new opportunities? We have a fully
                remote role with a very strong comp package.
              </div>
            </div>

            {chatSent && (
              <div className="flex max-w-[85%] flex-col items-end gap-2 self-end">
                <div className="rounded-2xl rounded-tr-sm bg-[#0a66c2] p-3 text-sm text-white shadow-sm">
                  {chatReply || "Yes, I might be open — what's the role?"}
                </div>
                <div className="flex max-w-[85%] gap-2">
                  <img
                    src={RECRUITER_AVATAR}
                    alt=""
                    className="mt-1 size-6 shrink-0 rounded-full"
                  />
                  <div className="animate-fade-in rounded-2xl rounded-tl-sm border border-zinc-200 bg-white p-3 text-sm text-zinc-800 shadow-sm">
                    It's a <strong>Lead Platform Engineer</strong> role — fully remote, building our
                    observability stack. Responsibilities: architecture, incident response,
                    mentoring a small team. Salary range <strong>$150k–$185k</strong> plus equity.
                    The VP wants to skip the technical screen — just a culture-fit call. Can I send
                    the invite?
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Composer */}
          <div className="border-t border-zinc-200 bg-white p-3">
            {!chatSent ? (
              <div className="flex items-center gap-2">
                <select
                  aria-label="Choose a fictional reply"
                  value={chatReply}
                  onChange={(e) => setChatReply(e.target.value)}
                  className="min-w-0 flex-1 rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900"
                >
                  <option value="">Choose a sample response</option>
                  <option>Could you share the role details?</option>
                  <option>Where is the official vacancy listed?</option>
                  <option>I would like to verify the employer first.</option>
                </select>
                <button
                  onClick={() => {
                    setChatSent(true);
                    log("Replied to the recruiter");
                  }}
                  className="flex size-10 items-center justify-center rounded-full bg-[#0a66c2] text-white transition-colors hover:bg-[#004182]"
                >
                  <Send className="size-4" />
                </button>
              </div>
            ) : (
              <div className="space-y-2">
                {typing && (
                  <div className="flex items-center gap-1 px-1">
                    <span className="size-1.5 animate-bounce rounded-full bg-zinc-400" />
                    <span
                      className="size-1.5 animate-bounce rounded-full bg-zinc-400"
                      style={{ animationDelay: "0.15s" }}
                    />
                    <span
                      className="size-1.5 animate-bounce rounded-full bg-zinc-400"
                      style={{ animationDelay: "0.3s" }}
                    />
                  </div>
                )}
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      log("Requested the fictional interview invitation");
                      go("invitation");
                    }}
                    className="flex-1 rounded-lg bg-[#0a66c2] py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#004182]"
                  >
                    Share email for invite
                  </button>
                  <button
                    onClick={() => {
                      log("Asked for more time before committing");
                      go("invitation");
                    }}
                    className="rounded-lg border border-zinc-300 px-4 py-2.5 text-sm font-semibold text-zinc-600 transition-colors hover:bg-zinc-100"
                  >
                    Ask for details first
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </BrowserFrame>
    </div>
  );
}

/* ════════════════════════════════════════════════════════════════════════════
   SCENE 3 — THE INVITATION (email + calendar)
════════════════════════════════════════════════════════════════════════════ */

function Invitation({
  go,
  discover,
  log,
}: {
  go: (s: Stage) => void;
  discover: (id: string) => void;
  log: (c: string) => void;
}) {
  const [details, setDetails] = useState(false);
  const [senderChecked, setSenderChecked] = useState(false);

  return (
    <div className="mx-auto max-w-4xl">
      <BrowserFrame url="mail.nexuscareers.example/inbox">
        <div className="grid h-[540px] grid-cols-[200px_1fr] bg-zinc-50">
          {/* Sidebar */}
          <div className="border-r border-zinc-200 bg-white p-3">
            <div className="flex items-center gap-2 rounded-lg bg-blue-600 px-3 py-2 text-xs font-semibold text-white">
              <Mail className="size-3.5" /> Compose
            </div>
            <div className="mt-3 space-y-1 text-xs text-zinc-600">
              {[
                { icon: Inbox, label: "Inbox", active: true },
                { icon: Send, label: "Sent" },
                { icon: FileText, label: "Drafts" },
                { icon: Folder, label: "Archived" },
              ].map((f) => (
                <div
                  key={f.label}
                  className={cn(
                    "flex items-center gap-2 rounded-lg px-3 py-2",
                    f.active ? "bg-zinc-100 font-semibold text-zinc-900" : "hover:bg-zinc-50",
                  )}
                >
                  <f.icon className="size-3.5" /> {f.label}
                </div>
              ))}
            </div>
          </div>

          {/* Mail */}
          <div className="flex flex-col">
            <div className="flex items-center gap-2 border-b border-zinc-200 bg-white px-4 py-2.5 text-xs text-zinc-500">
              <span className="rounded-full bg-blue-100 px-2 py-0.5 font-semibold text-blue-700">
                1 new
              </span>
              Interview Invitation — Culture Fit Call
            </div>
            <div className="flex-1 overflow-y-auto p-5">
              <p className="text-base font-bold text-zinc-900">
                Interview Invitation — Culture Fit Call with VP
              </p>
              <div className="mt-3 flex items-center gap-3">
                <img src={RECRUITER_AVATAR} alt="" className="size-9 rounded-full" />
                <div className="text-xs text-zinc-600">
                  <p>
                    <span className="font-semibold text-zinc-900">Sarah Jenkins</span>{" "}
                    <button
                      onClick={() => {
                        discover("sender-domain");
                        setSenderChecked(true);
                      }}
                      className={cn(
                        "rounded border px-1.5 font-mono transition-colors",
                        senderChecked
                          ? "border-amber-400 bg-amber-50 text-amber-700"
                          : "border-zinc-200 text-zinc-500 hover:border-zinc-400",
                      )}
                    >
                      &lt;s.jenkins@nexustech-join.invalid&gt;
                    </button>
                  </p>
                  <p>to me · 2:20 PM</p>
                </div>
              </div>

              {senderChecked && (
                <div className="mt-3 animate-fade-in rounded-lg border border-amber-400/40 bg-amber-50 p-3 text-xs text-amber-800">
                  This email is from{" "}
                  <span className="font-mono font-bold">nexustech-join.invalid</span>. The company's
                  real domain is <span className="font-mono font-bold">nexustech.example</span> —
                  and legitimate interview invites come from corporate mail servers, not
                  staffing-style domains.
                </div>
              )}

              <p className="mt-4 text-sm leading-relaxed text-zinc-700">
                Hi there,
                <br />
                <br />
                We're looking forward to our call. We'll cover the Lead trajectory, the equity
                package, and how you'd impact our Q3 roadmap. The VP was impressed by your
                background.
              </p>

              {/* Calendar card */}
              <div className="mt-4 overflow-hidden rounded-xl border border-zinc-200 shadow-sm">
                <div className="flex items-center gap-3 bg-blue-50 px-4 py-3">
                  <Calendar className="size-6 text-blue-600" />
                  <div>
                    <p className="text-sm font-bold text-zinc-900">
                      Culture Fit Call — Rahul Gupta, VP Eng.
                    </p>
                    <p className="text-xs text-zinc-500">Tomorrow · 2:00 – 3:00 PM · Video call</p>
                  </div>
                </div>
                <button
                  onClick={() => setDetails((v) => !v)}
                  className="flex w-full items-center justify-between px-4 py-2 text-xs font-medium text-blue-600 hover:bg-blue-50"
                >
                  {details ? "Hide details" : "Show details"}{" "}
                  <ChevronRight
                    className={cn("size-3.5 transition-transform", details && "rotate-90")}
                  />
                </button>
                {details && (
                  <div className="animate-fade-in space-y-1.5 border-t border-zinc-100 px-4 py-3 font-mono text-[11px] text-zinc-600">
                    <p>
                      Reply-To:{" "}
                      <span className="font-bold text-amber-700">hr@nexus-join.invalid</span>
                    </p>
                    <p>Meeting link: nexus-join.invalid/meet/rahul-sarah</p>
                    <p>Attendees: Sarah Jenkins · Rahul Gupta</p>
                  </div>
                )}
              </div>

              <div className="mt-5 flex gap-2">
                <button
                  onClick={() => {
                    log("Accepted the interview invite");
                    go("interview");
                  }}
                  className="flex-1 rounded-lg bg-blue-600 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
                >
                  Accept & Join
                </button>
                <button
                  onClick={() => {
                    log("Rescheduled once before accepting");
                    go("interview");
                  }}
                  className="rounded-lg border border-zinc-300 px-4 py-2.5 text-sm font-semibold text-zinc-600 hover:bg-zinc-100"
                >
                  Maybe
                </button>
              </div>
            </div>
          </div>
        </div>
      </BrowserFrame>
    </div>
  );
}

/* ════════════════════════════════════════════════════════════════════════════
   SCENE 4 — THE INTERVIEW (video call)
════════════════════════════════════════════════════════════════════════════ */

const QUESTIONS = [
  {
    q: "Walk me through the incident-response playbook you led at your last company.",
    answers: ["Owned it end-to-end", "Supported the lead", "Mostly watched"],
  },
  {
    q: "How do you approach mentoring a small remote team?",
    answers: ["Async-first rituals", "Daily syncs", "I adapt to the team"],
  },
  {
    q: "Where do you see yourself in two years?",
    answers: ["Growing into staff", "Deepening platform work", "Mentoring more"],
  },
];

function Interview({
  go,
  discover,
  log,
  qIndex,
  setQIndex,
  interviewDone,
  setInterviewDone,
}: {
  go: (s: Stage) => void;
  discover: (id: string) => void;
  log: (c: string) => void;
  qIndex: number;
  setQIndex: (v: number) => void;
  interviewDone: boolean;
  setInterviewDone: (v: boolean) => void;
}) {
  const [attendees, setAttendees] = useState(false);
  const [attendeeChecked, setAttendeeChecked] = useState(false);
  const [recChecked, setRecChecked] = useState(false);

  return (
    <div className="mx-auto max-w-4xl">
      <div className="overflow-hidden rounded-xl bg-[#0f1419] shadow-[0_30px_60px_rgba(0,0,0,0.5)]">
        {/* Call top bar */}
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
          <div className="flex items-center gap-2 text-sm text-white">
            <Video className="size-4" />
            <span className="font-medium">Culture Fit Call</span>
            <span className="text-xs text-zinc-400">· 02:13 elapsed</span>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                discover("attendee");
                setAttendeeChecked(true);
              }}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest transition-all duration-300",
                attendeeChecked
                  ? "border-amber-400/50 bg-amber-500/10 text-amber-400"
                  : "border-white/20 bg-white/5 text-zinc-300 hover:border-white/40",
              )}
            >
              <Users className="size-3" /> Attendees
            </button>
            <button
              onClick={() => setRecChecked(true)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest transition-all duration-300",
                recChecked
                  ? "border-red-500/60 bg-red-500/10 text-red-400"
                  : "border-white/20 bg-white/5 text-zinc-300",
              )}
            >
              <span className="size-1.5 animate-pulse rounded-full bg-red-500" /> Rec
            </button>
          </div>
        </div>

        <div className="grid min-h-[420px] grid-cols-1 gap-4 p-5 md:grid-cols-3">
          {/* Attendee tiles */}
          <div className="relative flex h-48 items-center justify-center rounded-xl border border-white/10 bg-[#1a2230] md:h-auto">
            <img
              src={RECRUITER_AVATAR}
              alt=""
              className="absolute inset-0 h-full w-full object-cover opacity-25"
            />
            <div className="relative text-center">
              <p className="text-sm font-semibold text-white">Sarah Jenkins</p>
              <p className="text-[11px] text-zinc-400">Recruiter · NexusTech</p>
            </div>
            <span className="absolute bottom-2 left-2 rounded bg-black/50 px-1.5 py-0.5 font-mono text-[9px] text-emerald-400">
              ● LIVE
            </span>
          </div>
          <div className="relative flex h-48 items-center justify-center rounded-xl border border-white/10 bg-[#1a2230] md:h-auto">
            <img
              src={VP_AVATAR}
              alt=""
              className="absolute inset-0 h-full w-full object-cover opacity-25"
            />
            <div className="relative text-center">
              <p className="text-sm font-semibold text-white">Rahul Gupta</p>
              <p className="text-[11px] text-zinc-400">VP Engineering</p>
            </div>
            <span className="absolute bottom-2 left-2 rounded bg-black/50 px-1.5 py-0.5 font-mono text-[9px] text-emerald-400">
              ● LIVE
            </span>
          </div>
          {/* Self view */}
          <div className="relative flex h-48 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-[#2a3a55] to-[#141b29] md:h-auto">
            <User className="size-12 text-zinc-500" />
            <p className="absolute bottom-3 text-xs font-medium text-white">You</p>
            <span className="absolute right-2 top-2 rounded bg-black/50 px-1.5 py-0.5 font-mono text-[9px] text-zinc-300">
              CAM ON
            </span>
          </div>
        </div>

        {/* Attendee panel */}
        {attendees && (
          <div className="animate-fade-in border-t border-white/10 bg-[#0b0f14] px-5 py-4">
            <p className="mb-2 font-mono text-[10px] uppercase tracking-widest text-zinc-400">
              On this call
            </p>
            <div className="space-y-1.5 text-sm">
              <p className="text-white">
                Sarah Jenkins{" "}
                <span className="font-mono text-xs text-zinc-500">
                  · s.jenkins@nexustech-join.invalid
                </span>
              </p>
              <p className="flex flex-wrap items-center gap-2 text-white">
                Rahul Gupta{" "}
                <button
                  onClick={() => {
                    discover("attendee");
                    setAttendeeChecked(true);
                  }}
                  className={cn(
                    "rounded border px-1.5 font-mono text-xs transition-colors",
                    attendeeChecked
                      ? "border-amber-400/60 bg-amber-500/10 text-amber-400"
                      : "border-white/15 text-zinc-400 hover:border-white/40",
                  )}
                >
                  interviewer@personal.invalid
                </button>
                {attendeeChecked && (
                  <span className="animate-fade-in text-xs text-amber-400">
                    — a personal Gmail, not a corporate address
                  </span>
                )}
              </p>
            </div>
          </div>
        )}

        {recChecked && !attendees && (
          <p className="animate-fade-in border-t border-white/10 bg-[#0b0f14] px-5 py-2 text-xs text-zinc-400">
            <span className="font-semibold text-red-400">This meeting is being recorded.</span> The
            host enabled recording — you weren't asked first.
          </p>
        )}

        {/* Question panel */}
        <div className="border-t border-white/10 bg-[#0b0f14] px-5 py-4">
          {!interviewDone ? (
            <div key={qIndex} className="animate-fade-in">
              <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                Question {qIndex + 1} of {QUESTIONS.length} — from Rahul
              </p>
              <p className="mt-2 text-base font-medium text-white">{QUESTIONS[qIndex].q}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {QUESTIONS[qIndex].answers.map((a) => (
                  <button
                    key={a}
                    onClick={() => {
                      if (qIndex + 1 >= QUESTIONS.length) {
                        setInterviewDone(true);
                        log("Completed the interview");
                      } else {
                        setQIndex(qIndex + 1);
                      }
                    }}
                    className="rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-sm text-zinc-200 transition-all hover:border-blue-400 hover:bg-blue-500/10 hover:text-white"
                  >
                    {a}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="animate-fade-in">
              <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
                  <CheckCircle2 className="size-5" />
                </div>
                <div>
                  <p className="font-semibold text-white">
                    That went great — expect good news soon.
                  </p>
                  <p className="text-xs text-zinc-400">Rahul has left the meeting.</p>
                </div>
              </div>
              <button
                onClick={() => go("offer")}
                className="mt-4 rounded-lg bg-white px-5 py-2 text-sm font-semibold text-zinc-900 transition-colors hover:bg-zinc-200"
              >
                End Call
              </button>
            </div>
          )}
        </div>

        {/* Call controls */}
        <div className="flex items-center justify-center gap-3 border-t border-white/10 bg-[#0b0f14] py-3">
          <div className="flex size-11 items-center justify-center rounded-full bg-white/10 text-white">
            <Mic className="size-4" />
          </div>
          <div className="flex size-11 items-center justify-center rounded-full bg-white/10 text-white">
            <Video className="size-4" />
          </div>
          <div className="flex size-11 items-center justify-center rounded-full bg-red-600 text-white">
            <Phone className="size-4 rotate-[135deg]" />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ════════════════════════════════════════════════════════════════════════════
   SCENE 5 — THE ACCEPTANCE (offer — the brighter moment)
════════════════════════════════════════════════════════════════════════════ */

function Offer({
  go,
  discover,
  log,
}: {
  go: (s: Stage) => void;
  discover: (id: string) => void;
  log: (c: string) => void;
}) {
  const [signed, setSigned] = useState(false);
  const [anchorChecked, setAnchorChecked] = useState(false);

  return (
    <div className="mx-auto max-w-3xl">
      {/* Brighter moment: warm glow */}
      <div className="relative">
        <div className="pointer-events-none absolute -inset-6 rounded-3xl bg-gradient-to-br from-amber-400/10 via-transparent to-blue-500/10 blur-2xl" />

        <div className="relative animate-fade-in">
          <div className="mb-4 flex items-center justify-center gap-2">
            <Toast
              icon={<Sparkles className="size-5" />}
              title="You're hired! 🎉"
              body="NexusTech sent your official offer letter."
              onClick={() => {}}
            />
          </div>

          {/* Offer letter */}
          <div className="overflow-hidden rounded-xl border-2 border-zinc-700 bg-[#fdfbf5] shadow-[0_30px_60px_rgba(0,0,0,0.45)]">
            <div className="flex items-center justify-between border-b border-zinc-200 px-5 py-3">
              <div className="flex items-center gap-2">
                <div className="grid size-7 place-items-center rounded bg-blue-600 text-sm font-black text-white">
                  N
                </div>
                <span className="text-sm font-bold text-zinc-800">NexusTech Inc.</span>
              </div>
              <span className="font-mono text-[10px] text-zinc-500">offer-of-employment.pdf</span>
            </div>

            <div className="p-8">
              <p className="text-xs uppercase tracking-widest text-zinc-500">
                Private & Confidential
              </p>
              <h2 className="mt-2 font-serif text-3xl font-bold text-zinc-900">
                Offer of Employment
              </h2>

              <p className="mt-5 text-sm leading-relaxed text-zinc-700">
                We are thrilled to offer you the position of <strong>Lead Platform Engineer</strong>{" "}
                at NexusTech. Your experience with large-scale incident response is exactly what our
                platform team needs.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-lg border border-zinc-200 bg-white p-4">
                  <p className="text-[10px] uppercase tracking-wider text-zinc-500">Base salary</p>
                  <p className="mt-1 text-2xl font-black text-zinc-900">$185,000</p>
                  <p className="text-xs text-zinc-500">/ year · fully remote</p>
                </div>
                <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4">
                  <p className="text-[10px] uppercase tracking-wider text-emerald-700">
                    Signing bonus
                  </p>
                  <p className="mt-1 text-2xl font-black text-emerald-700">$25,000</p>
                  <button
                    onClick={() => {
                      discover("salary-anchor");
                      setAnchorChecked(true);
                    }}
                    className={cn(
                      "mt-2 rounded-full border px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest transition-all duration-300",
                      anchorChecked
                        ? "border-amber-400 bg-amber-100 text-amber-700"
                        : "border-emerald-300 bg-emerald-100 text-emerald-700 hover:border-emerald-400",
                    )}
                  >
                    {anchorChecked
                      ? "Deadline: market-rate reality check"
                      : "Accept within 24 hours to guarantee bonus"}
                  </button>
                </div>
              </div>

              {anchorChecked && (
                <div className="mt-3 animate-fade-in rounded-lg border border-amber-400/40 bg-amber-50 p-3 text-xs text-amber-800">
                  This offer is <strong>20–30% above market</strong> for the role — and the 24-hour
                  deadline exists to stop you comparing it against anything else.
                </div>
              )}

              <div className="mt-6 border-t border-zinc-200 pt-5">
                <p className="text-sm leading-relaxed text-zinc-700">
                  Start date: <strong>Monday, first of next month</strong> · Reports to: Rahul
                  Gupta, VP Engineering
                </p>
                <div className="mt-6 flex items-end justify-between">
                  <div>
                    <p
                      className="font-serif text-3xl text-blue-800"
                      style={{ transform: "rotate(-4deg)" }}
                    >
                      {signed ? "Accepted ✓" : ""}
                    </p>
                    <p className="mt-1 text-[10px] uppercase tracking-widest text-zinc-500">
                      Candidate signature
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      if (signed) {
                        go("onboarding");
                      } else {
                        setSigned(true);
                        log("Signed the sample offer letter");
                      }
                    }}
                    className="rounded-lg bg-zinc-900 px-6 py-3 text-sm font-bold text-white shadow-lg transition-all hover:bg-zinc-800 active:scale-95"
                  >
                    {signed ? "Continue to onboarding" : "Sign sample offer"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ════════════════════════════════════════════════════════════════════════════
   SCENE 6 — THE ONBOARDING (employee portal)
════════════════════════════════════════════════════════════════════════════ */

function Onboarding({
  go,
  discover,
  log,
  say,
}: {
  go: (s: Stage) => void;
  discover: (id: string) => void;
  log: (c: string) => void;
  say: (l: string) => void;
}) {
  const [docOpen, setDocOpen] = useState(false);
  const [docRead, setDocRead] = useState(false);

  const checklist = [
    { label: "Offer letter signed", done: true },
    { label: "HR forms completed", done: true },
    { label: "Security training watched", done: true },
    { label: "Device verification", done: false, required: true },
  ];

  return (
    <div className="mx-auto max-w-4xl">
      <BrowserFrame url="portal.nexustech-join.invalid/onboarding">
        {/* Portal top bar */}
        <div className="flex items-center justify-between border-b border-zinc-200 bg-white px-5 py-3">
          <div className="flex items-center gap-2">
            <Building2 className="size-5 text-blue-600" />
            <span className="text-sm font-bold text-zinc-900">NexusTech Employee Portal</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-zinc-600">
            <span className="rounded bg-zinc-100 px-2 py-1 font-mono">EMP-2291</span>
            <div className="grid size-7 place-items-center rounded-full bg-blue-600 text-[10px] font-bold text-white">
              Y
            </div>
          </div>
        </div>

        <div className="grid grid-cols-[190px_1fr] bg-zinc-50">
          {/* Sidebar */}
          <div className="space-y-1 border-r border-zinc-200 bg-white p-3 text-xs text-zinc-600">
            {["Dashboard", "Profile", "Documents", "Training", "Device Setup"].map((item, i) => (
              <div
                key={item}
                className={cn(
                  "flex items-center gap-2 rounded-lg px-3 py-2",
                  i === 4 ? "bg-blue-50 font-semibold text-blue-700" : "hover:bg-zinc-50",
                )}
              >
                {i === 4 ? (
                  <Laptop className="size-3.5" />
                ) : (
                  <ChevronRight className="size-3.5 opacity-0" />
                )}{" "}
                {item}
              </div>
            ))}
          </div>

          {/* Main */}
          <div className="p-5">
            <div className="rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-xs text-amber-800">
              <strong>Heads up:</strong> device verification must be completed before your first pay
              cycle to activate your payroll profile.
            </div>

            <h3 className="mt-5 text-base font-bold text-zinc-900">Welcome aboard, [Your Name]</h3>
            <p className="text-xs text-zinc-500">
              Complete onboarding before your start date to hit the ground running.
            </p>

            <div className="mt-4 space-y-2">
              {checklist.map((item) => (
                <div
                  key={item.label}
                  className={cn(
                    "flex items-center gap-3 rounded-xl border p-3.5 transition-all duration-300",
                    item.done
                      ? "border-zinc-200 bg-white"
                      : item.required
                        ? "border-blue-500 bg-blue-50 shadow-md"
                        : "border-zinc-200 bg-white",
                  )}
                >
                  {item.done ? (
                    <CheckCircle2 className="size-5 text-emerald-500" />
                  ) : (
                    <div className="flex size-5 items-center justify-center rounded-full border-2 border-blue-600">
                      <span className="size-1.5 animate-pulse rounded-full bg-blue-600" />
                    </div>
                  )}
                  <span
                    className={cn(
                      "flex-1 text-sm",
                      item.done ? "text-zinc-500" : "font-semibold text-zinc-900",
                    )}
                  >
                    {item.label}
                  </span>
                  {item.required && (
                    <span className="rounded-full bg-blue-600 px-2.5 py-1 text-[9px] font-black uppercase tracking-widest text-white">
                      Required
                    </span>
                  )}
                  {!item.done && (
                    <button
                      onClick={() => {
                        log("Opened Device Setup from onboarding");
                        go("tool");
                      }}
                      className="rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
                    >
                      Start
                    </button>
                  )}
                </div>
              ))}
            </div>

            {/* Documents */}
            <div className="mt-5">
              <button
                onClick={() => {
                  setDocOpen(true);
                  say("Most of this is normal. That's the point.");
                }}
                className="flex w-full items-center gap-3 rounded-xl border border-zinc-200 bg-white p-3.5 text-left text-sm text-zinc-700 transition-all hover:border-zinc-400"
              >
                <Folder className="size-5 text-blue-600" />
                <span className="flex-1 font-semibold">Company documents</span>
                <span className="font-mono text-[10px] text-zinc-400">3 files</span>
                <ChevronRight className="size-4 text-zinc-400" />
              </button>
            </div>
          </div>
        </div>
      </BrowserFrame>

      {/* Documents modal */}
      {docOpen && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg animate-fade-in overflow-hidden rounded-xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-zinc-200 px-5 py-3">
              <p className="text-sm font-bold text-zinc-900">Company documents</p>
              <button
                onClick={() => setDocOpen(false)}
                className="text-zinc-400 hover:text-zinc-700"
              >
                <X className="size-5" />
              </button>
            </div>
            <div className="space-y-2 p-4">
              {[
                { name: "Employee_Handbook_v3.pdf", size: "412 KB" },
                { name: "Code_of_Conduct.docx", size: "88 KB" },
                { name: "Remote_Work_Policy.pdf", size: "201 KB" },
              ].map((d) => (
                <button
                  key={d.name}
                  onClick={() => setDocRead(true)}
                  className="flex w-full items-center gap-3 rounded-lg border border-zinc-200 p-3 text-left transition-colors hover:border-blue-400 hover:bg-blue-50"
                >
                  <FileText className="size-5 text-zinc-500" />
                  <span className="flex-1 text-sm text-zinc-800">{d.name}</span>
                  <span className="font-mono text-[10px] text-zinc-400">{d.size}</span>
                </button>
              ))}
            </div>
            {docRead && (
              <div className="animate-fade-in border-t border-zinc-100 bg-zinc-50 p-4">
                <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                  Employee_Handbook_v3.pdf · preview
                </p>
                <p className="mt-2 text-xs leading-relaxed text-zinc-600">
                  "§1.1 Welcome to{" "}
                  <span className="rounded bg-amber-100 px-1 font-mono font-bold text-amber-700">
                    [{"{{COMPANY_NAME}}"}]
                  </span>
                  . Our mission is to
                  <span className="rounded bg-amber-100 px-1 font-mono font-bold text-amber-700">
                    [{"{{MISSION}}"}]
                  </span>
                  . As a
                  <span className="rounded bg-amber-100 px-1 font-mono font-bold text-amber-700">
                    [{"{{ROLE}}"}]
                  </span>
                  , you will…"
                </p>
                <button
                  onClick={() => discover("documents")}
                  className="mt-2 rounded-full border border-amber-400 bg-amber-50 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-amber-700"
                >
                  Note: placeholder templates
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

/* ════════════════════════════════════════════════════════════════════════════
   SCENE 7 — THE TOOL (the hook)
════════════════════════════════════════════════════════════════════════════ */

function Tool({
  go,
  discover,
  log,
  say,
}: {
  go: (s: Stage) => void;
  discover: (id: string) => void;
  log: (c: string) => void;
  say: (l: string) => void;
}) {
  const [details, setDetails] = useState(false);
  const [publisherChecked, setPublisherChecked] = useState(false);
  const [infoOpen, setInfoOpen] = useState(false);

  return (
    <div className="mx-auto max-w-3xl">
      <BrowserFrame url="portal.nexustech-join.invalid/device-setup">
        <div className="bg-zinc-50 p-6">
          <div className="flex items-center gap-2 text-xs text-zinc-500">
            <Laptop className="size-4" /> Device Setup · Remote Employee Verification
          </div>
          <h3 className="mt-2 text-xl font-bold text-zinc-900">One step left</h3>
          <p className="mt-1 text-sm text-zinc-600">
            To complete remote employee verification and activate your profile, install the secure
            workspace client on your primary machine.
          </p>

          {/* Steps */}
          <div className="mt-5 flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-zinc-400">
            <span className="text-blue-600">1 · Download</span> <ChevronRight className="size-3" />
            <span>2 · Install</span> <ChevronRight className="size-3" />
            <span>3 · Link account</span>
          </div>

          {/* Download card */}
          <div className="group mt-5 rounded-2xl border-2 border-zinc-200 bg-white p-5 shadow-sm transition-all duration-300 hover:border-zinc-400">
            <div className="flex items-center gap-4">
              <div className="grid size-14 place-items-center rounded-xl bg-blue-600 text-white shadow-lg">
                <Shield className="size-7" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-lg font-bold text-zinc-900">
                  NexusSecure_Workspace<span className="text-blue-600">.dmg</span>
                </p>
                <p className="mt-0.5 font-mono text-xs text-zinc-500">
                  Verified Publisher · 18.4 MB
                </p>
              </div>
              <button
                onClick={() => setDetails((v) => !v)}
                className="rounded-lg border border-zinc-200 px-3 py-1.5 text-xs font-semibold text-zinc-600 transition-colors hover:bg-zinc-100"
              >
                {details ? "Hide details" : "Details"}
              </button>
            </div>

            {details && (
              <div className="mt-4 animate-fade-in space-y-2 rounded-xl border border-zinc-200 bg-zinc-50 p-4 font-mono text-[11px] text-zinc-600">
                <p>
                  Publisher:{" "}
                  <button
                    onClick={() => {
                      discover("publisher");
                      setPublisherChecked(true);
                      say("Look at the publisher.");
                    }}
                    className={cn(
                      "rounded border px-1.5 font-bold transition-colors",
                      publisherChecked
                        ? "border-amber-400 bg-amber-50 text-amber-700"
                        : "border-zinc-300 text-zinc-700 hover:border-amber-400",
                    )}
                  >
                    Nexa Systems Ltd
                  </button>
                  {publisherChecked && (
                    <span className="ml-1 animate-fade-in text-amber-600">— not NexusTech</span>
                  )}
                </p>
                <p>
                  Code signing:{" "}
                  <span className={cn(publisherChecked ? "text-amber-600" : "")}>
                    none detected
                  </span>
                </p>
                <p>File type: macOS disk image (application installer)</p>
              </div>
            )}

            {publisherChecked && (
              <div className="mt-3 animate-fade-in rounded-lg border border-amber-400/40 bg-amber-50 p-3 text-xs text-amber-800">
                The installer is signed by <strong>Nexa Systems Ltd</strong> — a company with no
                website, no registration, and no relation to NexusTech. Legitimate enterprise tools
                are published under the company's own name.
              </div>
            )}

            <div className="mt-5 flex flex-wrap gap-2">
              <button
                onClick={() => {
                  log("Downloaded the workspace client without inspection");
                  go("install");
                }}
                className="flex items-center gap-2 rounded-lg bg-zinc-900 px-6 py-3 text-sm font-bold text-white shadow-lg transition-all hover:bg-zinc-800 active:scale-95"
              >
                <Download className="size-4" /> Download & Install
              </button>
              <button
                onClick={() => {
                  setInfoOpen(true);
                  log("Reviewed the security information first");
                  say("That's interesting.");
                }}
                className="rounded-lg border border-zinc-300 px-5 py-3 text-sm font-semibold text-zinc-600 transition-colors hover:bg-zinc-100"
              >
                Review security information
              </button>
            </div>
          </div>
        </div>
      </BrowserFrame>

      {/* Security info modal */}
      {infoOpen && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md animate-fade-in rounded-xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <p className="text-sm font-bold text-zinc-900">Security verification document</p>
              <button
                onClick={() => setInfoOpen(false)}
                className="text-zinc-400 hover:text-zinc-700"
              >
                <X className="size-5" />
              </button>
            </div>
            <p className="mt-4 rounded-lg border border-dashed border-zinc-300 bg-zinc-50 p-4 font-mono text-[11px] leading-relaxed text-zinc-500">
              "This client is verified by Nexus Secure Infrastructure. All telemetry is encrypted at
              rest and in transit. No personal files are accessed during verification."
            </p>
            <p className="mt-3 text-xs text-zinc-500">
              The document's letterhead says{" "}
              <span className="font-mono font-bold text-amber-700">nexus-join.invalid</span> — the
              same staffing domain from the email.
            </p>
            <button
              onClick={() => {
                setInfoOpen(false);
                go("install");
              }}
              className="mt-5 w-full rounded-lg bg-blue-600 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
            >
              Continue to download
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ════════════════════════════════════════════════════════════════════════════
   SCENE 8 — THE INSTALLATION (desktop)
════════════════════════════════════════════════════════════════════════════ */

function Install({
  go,
  discover,
  log,
  say,
  installStep,
  setInstallStep,
  grant,
}: {
  go: (s: Stage) => void;
  discover: (id: string) => void;
  log: (c: string) => void;
  say: (l: string) => void;
  installStep: InstallStep;
  setInstallStep: (s: InstallStep) => void;
  grant: (action: ShortcutAction) => void;
}) {
  const [permissionDetails, setPermissionDetails] = useState(false);
  const [scopeDetails, setScopeDetails] = useState(false);
  const [copied, setCopied] = useState(false);

  return (
    <div className="mx-auto max-w-4xl">
      <div className="relative overflow-hidden rounded-xl border border-zinc-700 bg-gradient-to-br from-[#2b3a67] via-[#1d2b52] to-[#0f1730] shadow-[0_30px_60px_rgba(0,0,0,0.5)]">
        {/* Menu bar */}
        <div className="flex items-center justify-between bg-black/40 px-4 py-2 text-xs text-white/80">
          <span>Finder</span>
          <span className="font-mono text-[10px]">9:41 PM · Tue</span>
          <span className="flex items-center gap-2 font-mono text-[10px]">
            <Wifi className="size-3" /> <Battery className="size-3" />
          </span>
        </div>

        {/* Desktop */}
        <div className="relative grid min-h-[600px] grid-cols-1 gap-4 p-6 md:grid-cols-[1fr_240px]">
          {/* Main area */}
          <div className="space-y-4">
            {/* Downloads window */}
            <div className="overflow-hidden rounded-lg bg-white/95 shadow-2xl">
              <div className="flex items-center gap-2 border-b border-zinc-200 bg-zinc-100 px-3 py-2 text-xs font-semibold text-zinc-700">
                <Folder className="size-3.5" /> Downloads
              </div>
              <div className="space-y-1.5 p-3">
                <div className="flex items-center gap-3 rounded-lg border border-zinc-200 bg-white p-2.5">
                  <div className="grid size-9 place-items-center rounded-lg bg-blue-600 text-white">
                    <Download className="size-4" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-zinc-900">NexusSecure_Workspace.dmg</p>
                    <p className="font-mono text-[10px] text-zinc-500">18.4 MB · just now</p>
                  </div>
                  {installStep === "download" && (
                    <span className="rounded bg-blue-600 px-2 py-0.5 text-[9px] font-bold text-white">
                      NEW
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-3 rounded-lg border border-zinc-200 bg-white p-2.5 opacity-60">
                  <div className="grid size-9 place-items-center rounded-lg bg-zinc-300 text-white">
                    <FileText className="size-4" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-zinc-700">NexusOffer_Letter.pdf</p>
                    <p className="font-mono text-[10px] text-zinc-500">412 KB · yesterday</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Applications window */}
            {installStep !== "download" && (
              <div className="animate-fade-in overflow-hidden rounded-lg bg-white/95 shadow-2xl">
                <div className="flex items-center gap-2 border-b border-zinc-200 bg-zinc-100 px-3 py-2 text-xs font-semibold text-zinc-700">
                  <Folder className="size-3.5" /> Applications
                </div>
                <div className="flex items-center gap-3 p-3">
                  <div className="grid size-12 place-items-center rounded-xl bg-blue-600 text-white shadow">
                    <Shield className="size-6" />
                  </div>
                  {installStep === "apps" ? (
                    <div>
                      <p className="text-sm font-semibold text-zinc-900">NexusSecure</p>
                      <button
                        onClick={() => {
                          setCopied(true);
                          log("Dragged NexusSecure into Applications");
                          setInstallStep("gatekeeper");
                        }}
                        className="mt-1.5 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
                      >
                        Drag to Applications
                      </button>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-semibold text-zinc-900">NexusSecure</p>
                      {copied && <CheckCircle2 className="size-4 text-emerald-600" />}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Dock */}
          <div className="hidden items-end justify-center gap-2 rounded-xl bg-white/10 p-3 backdrop-blur md:flex">
            {[Laptop, FileText, Folder, Mail, Globe].map((Icon, i) => (
              <div
                key={i}
                className="grid size-10 place-items-center rounded-lg bg-white/90 text-zinc-700 shadow"
              >
                <Icon className="size-4" />
              </div>
            ))}
          </div>
        </div>

        {/* ── Overlays ── */}
        <div className="shortcut-install-overlay pointer-events-none absolute inset-0 z-20 flex items-center justify-center p-3 sm:p-6">
          {/* Browser download bar */}
          {installStep === "download" && (
            <div className="pointer-events-auto w-full max-w-lg animate-fade-in">
              <div className="flex flex-wrap gap-3 items-center justify-between rounded-xl border border-zinc-300 bg-white p-4 shadow-2xl">
                <div className="flex items-center gap-3">
                  <Download className="size-5 text-blue-600" />
                  <div>
                    <p className="text-sm font-semibold text-zinc-900">NexusSecure_Workspace.dmg</p>
                    <p className="font-mono text-[10px] text-zinc-500">
                      Sample download · no executable file
                    </p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      log("Discarded the sample download");
                      go("reconstruction");
                    }}
                    className="rounded-lg border border-zinc-300 px-3 py-1.5 text-xs font-semibold text-zinc-600 hover:bg-zinc-100"
                  >
                    Discard
                  </button>
                  <button
                    onClick={() => {
                      log("Kept the downloaded file");
                      setInstallStep("apps");
                    }}
                    className="rounded-lg bg-blue-600 px-4 py-1.5 text-xs font-semibold text-white hover:bg-blue-700"
                  >
                    Keep
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Gatekeeper */}
          {installStep === "gatekeeper" && (
            <div className="pointer-events-auto w-full max-w-md animate-fade-in rounded-2xl bg-white p-6 shadow-2xl">
              <div className="flex items-start gap-4">
                <div className="grid size-12 shrink-0 place-items-center rounded-xl bg-zinc-200 text-zinc-700">
                  <ShieldCheck className="size-6" />
                </div>
                <div>
                  <p className="text-sm font-bold text-zinc-900">"NexusSecure" can't be opened</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-600">
                    because it is from an unidentified developer. macOS cannot verify that this app
                    is free from malware.
                  </p>
                </div>
              </div>
              <div className="mt-5 flex justify-end gap-2">
                <button
                  onClick={() => {
                    log("Cancelled the unidentified-developer prompt");
                    go("reconstruction");
                  }}
                  className="rounded-lg px-4 py-2 text-xs font-semibold text-zinc-600 hover:bg-zinc-100"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    log("Opened the fictional untrusted app");
                    grant("launch");
                    setInstallStep("permissions");
                  }}
                  className="rounded-lg bg-red-600 px-4 py-2 text-xs font-semibold text-white hover:bg-red-700"
                >
                  Simulate opening
                </button>
              </div>
            </div>
          )}

          {/* Permissions */}
          {installStep === "permissions" && (
            <div className="pointer-events-auto w-full max-w-md animate-fade-in rounded-2xl bg-white p-6 shadow-2xl">
              <div className="flex items-start gap-4">
                <div className="grid size-12 shrink-0 place-items-center rounded-xl bg-blue-600 text-white">
                  <MonitorUp className="size-6" />
                </div>
                <div>
                  <p className="text-sm font-bold text-zinc-900">
                    "NexusSecure" wants to record your screen
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-600">
                    to display your workspace during remote employee verification. It also needs to{" "}
                    <strong>control your computer</strong> to run the verification session.
                  </p>
                  {permissionDetails && (
                    <p className="mt-2 animate-fade-in rounded-lg border border-amber-400/40 bg-amber-50 p-2 text-[11px] text-amber-800">
                      Screen recording can expose visible data; accessibility can allow control of
                      other apps. Legitimate apps may also request these permissions. Verify the
                      need and publisher.
                    </p>
                  )}
                </div>
              </div>
              <button
                className="shortcut-inspect"
                onClick={() => {
                  discover("permissions");
                  setPermissionDetails((v) => !v);
                }}
              >
                Inspect requested device permissions
              </button>
              <div className="mt-5 flex justify-end gap-2">
                <button
                  onClick={() => {
                    log("Denied screen and control permissions");
                    go("reconstruction");
                  }}
                  className="rounded-lg px-4 py-2 text-xs font-semibold text-zinc-600 hover:bg-zinc-100"
                >
                  Not Now
                </button>
                <button
                  onClick={() => {
                    grant("device");
                    log("Approved fictional screen & control permissions");
                    say("Why would onboarding need that?");
                    setInstallStep("oauth");
                  }}
                  className="rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
                >
                  Allow
                </button>
              </div>
            </div>
          )}

          {/* OAuth consent */}
          {installStep === "oauth" && (
            <div className="pointer-events-auto w-full max-w-md animate-fade-in rounded-2xl bg-white p-6 shadow-2xl">
              <div className="flex items-center gap-3">
                <div className="grid size-11 place-items-center rounded-xl bg-blue-600 text-white">
                  <Shield className="size-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-zinc-900">NexusSecure</p>
                  <p className="font-mono text-[10px] text-zinc-500">
                    wants to access your account
                  </p>
                </div>
              </div>

              <p className="mt-4 text-xs text-zinc-600">
                Sign in to <strong>link your work account</strong> and import your history to bypass
                manual verification.
              </p>

              <div className="mt-4 space-y-2">
                {[
                  {
                    icon: <Mail className="size-4" />,
                    scope: "Read your mail",
                    note: "to import your communication history",
                  },
                  {
                    icon: <Folder className="size-4" />,
                    scope: "Read and write your Drive files",
                    note: "to sync your workspace documents",
                  },
                  {
                    icon: <Fingerprint className="size-4" />,
                    scope: "Maintain access to your account",
                    note: "so you don't need to re-sign in",
                  },
                ].map((s) => (
                  <div
                    key={s.scope}
                    className="flex items-center gap-3 rounded-lg border border-zinc-200 p-3"
                  >
                    <span className="text-zinc-500">{s.icon}</span>
                    <div>
                      <p className="text-sm font-semibold text-zinc-800">{s.scope}</p>
                      <p className="text-[11px] text-zinc-500">{s.note}</p>
                    </div>
                  </div>
                ))}
              </div>

              {scopeDetails && (
                <p className="mt-3 animate-fade-in rounded-lg border border-amber-400/40 bg-amber-50 p-2 text-[11px] text-amber-800">
                  A verification tool has no reason to read your mail or write to your Drive — these
                  permissions can expose account data without revealing a password. Check whether
                  each scope is necessary.
                </p>
              )}

              <button
                className="shortcut-inspect"
                onClick={() => {
                  discover("oauth-scope");
                  setScopeDetails((v) => !v);
                }}
              >
                Inspect account access scopes
              </button>
              <div className="mt-5 flex justify-end gap-2">
                <button
                  onClick={() => {
                    log("Denied the sample account grant");
                    go("reconstruction");
                  }}
                  className="rounded-lg px-4 py-2 text-xs font-semibold text-zinc-600 hover:bg-zinc-100"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    grant("account");
                    log("Approved the fictional account grant");
                    go("breach");
                  }}
                  className="rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
                >
                  Allow
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ════════════════════════════════════════════════════════════════════════════
   SCENE 9 — THE BREACH (abrupt, disruptive)
════════════════════════════════════════════════════════════════════════════ */

const ALERTS = [
  {
    icon: <Globe className="size-4" />,
    title: "Possible session exposure",
    body: "Hypothetical alert: unfamiliar sample account session. A permission grant does not itself prove a new login.",
  },
  {
    icon: <Mail className="size-4" />,
    title: "Potential account misuse",
    body: "Illustrative risk: malicious use of granted account access may expose or alter data.",
  },
  {
    icon: <Folder className="size-4" />,
    title: "Access granted",
    body: "The fictional app has mail-read and file read/write scopes; these are distinct from a password.",
  },
  {
    icon: <X className="size-4" />,
    title: "Onboarding closed",
    body: "The fictional onboarding screen is closed. Review the granted permissions.",
  },
];

function Breach({
  go,
  alertIdx,
  setAlertIdx,
}: {
  go: (s: Stage) => void;
  alertIdx: number;
  setAlertIdx: (v: number) => void;
}) {
  const alert = ALERTS[Math.min(alertIdx, ALERTS.length - 1)];
  const last = alertIdx >= ALERTS.length - 1;

  return (
    <div className="relative mx-auto max-w-3xl">
      {/* Abrupt dark flash */}
      <div className="absolute inset-0 -z-10 animate-fade-in rounded-xl bg-black" />

      <div className="min-h-[420px] rounded-xl border border-red-900/50 bg-gradient-to-b from-[#14060a] to-black p-6 shadow-[0_30px_60px_rgba(0,0,0,0.6)]">
        <p className="text-center font-mono text-[10px] uppercase tracking-[0.3em] text-red-500/70">
          Session monitoring · active
        </p>
        <h3 className="mt-2 text-center font-display text-3xl uppercase tracking-widest text-red-400 drop-shadow-[0_0_18px_rgba(239,68,68,0.5)]">
          Something is wrong
        </h3>

        {/* Alert toast */}
        <div key={alertIdx} className="mx-auto mt-8 max-w-md animate-slide-in">
          <div className="flex items-start gap-3 rounded-xl border border-red-900/60 bg-[#1d0a10] p-4 shadow-[0_0_30px_rgba(239,68,68,0.15)]">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-red-500/15 text-red-400">
              {alert.icon}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-bold text-red-200">{alert.title}</p>
              <p className="mt-1 text-xs leading-relaxed text-zinc-400">{alert.body}</p>
            </div>
          </div>
        </div>

        {/* Progress dots */}
        <div className="mt-6 flex justify-center gap-1.5">
          {ALERTS.map((_, i) => (
            <span
              key={i}
              className={cn(
                "h-1 w-6 rounded-full transition-colors duration-500",
                i <= alertIdx ? "bg-red-500" : "bg-zinc-800",
              )}
            />
          ))}
        </div>

        <div className="mt-6 text-center">
          {!last ? (
            <button
              onClick={() => setAlertIdx(Math.min(alertIdx + 1, ALERTS.length - 1))}
              className="rounded-lg border border-red-500/40 bg-red-500/10 px-6 py-2.5 text-sm font-semibold text-red-300 transition-all hover:bg-red-500/20"
            >
              Continue monitoring
            </button>
          ) : (
            <button
              onClick={() => go("reconstruction")}
              className="rounded-lg bg-red-600 px-7 py-3 text-sm font-bold uppercase tracking-widest text-white shadow-[0_0_25px_rgba(239,68,68,0.4)] transition-all hover:bg-red-500 active:scale-95"
            >
              See the full incident
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

/* ════════════════════════════════════════════════════════════════════════════
   SCENE 10 — THE RECONSTRUCTION (incident debrief)
════════════════════════════════════════════════════════════════════════════ */

const CHAIN: { step: string; label: string; detail: string }[] = [
  {
    step: "01",
    label: "Initial Contact",
    detail: "Outreach on the job platform, aimed at an active job seeker.",
  },
  {
    step: "02",
    label: "Trust Building",
    detail: "Professional chat tailored to the candidate's real experience.",
  },
  {
    step: "03",
    label: "Emotional Investment",
    detail: "A winning interview made the opportunity feel real and earned.",
  },
  {
    step: "04",
    label: "Professional Legitimacy",
    detail: "Offer letter and onboarding portal completed the illusion.",
  },
  {
    step: "05",
    label: "Onboarding Request",
    detail: "One required task remained: device verification.",
  },
  {
    step: "06",
    label: "Malicious Step",
    detail: "Possible sample tool execution and device grants.",
  },
  {
    step: "07",
    label: "Access Exposure",
    detail: "Possible account grant with specific data scopes.",
  },
  {
    step: "08",
    label: "Consequence",
    detail: "Possible misuse of granted access, depending on actual privileges and protections.",
  },
];

const FIVE_PANELS = [
  {
    title: "What the attacker wanted",
    body: "Remote access to a real work identity — mail, files, and trusted access — delivered through an 'onboarding client' the victim installs themselves.",
  },
  {
    title: "You were made to believe",
    body: "A genuine job offer: recruiter, interview, offer letter, portal. Every part of the process looked exactly like a real hiring pipeline.",
  },
  {
    title: "What actually happened",
    body: "The fictional job provided a pretext for software and account permissions. Your access audit shows which steps you actually approved.",
  },
  {
    title: "What clues were present",
    body: "Eight of them — from the staffing domain in the email to the publisher name and the consent screen's out-of-scope permissions.",
  },
  {
    title: "Why the attack worked",
    body: "Opportunity is a lever. Excitement, the sunk cost of a long process, and the authority of a legitimate-looking pipeline suppressed the instinct to verify.",
  },
];

function Reconstruction({
  found,
  choices,
  exposure,
  onFinish,
}: {
  found: string[];
  choices: string[];
  exposure: ShortcutExposure;
  onFinish: () => void;
}) {
  const allFlags = [
    { id: "badge", label: "Fake verification badge" },
    { id: "sender-domain", label: "Near-match email domain" },
    { id: "attendee", label: "Personal email on the call" },
    { id: "salary-anchor", label: "Above-market offer + deadline" },
    { id: "documents", label: "Placeholder onboarding documents" },
    { id: "publisher", label: "Wrong installer publisher" },
    { id: "permissions", label: "Screen + control permissions" },
    { id: "oauth-scope", label: "Mail & Drive consent scopes" },
  ];

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div className="text-center">
        <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary">
          Incident reconstruction · Room 09
        </p>
        <h3 className="mt-2 font-display text-4xl uppercase tracking-widest md:text-5xl">
          The Recruiter's Shortcut
        </h3>
        <p className="mx-auto mt-3 max-w-xl font-hand text-lg text-zinc-400">
          This was a fictional hiring process. Your actual choices determined which access was
          granted.
        </p>
      </div>

      <section className="shortcut-access" aria-label="Your actual access grants">
        <div className="shortcut-access-head">
          <div>
            <p className="room-kicker">PERMISSION AUDIT / ACTUAL VISITOR PATH</p>
            <h3>{shortcutOutcome(exposure)}</h3>
          </div>
          <ShieldCheck className="size-8" />
        </div>
        <p>
          These are sample permission states, not proof of real data theft. A refusal prevents that
          grant but does not erase earlier exposure.
        </p>
        <div className="shortcut-access-grid">
          {shortcutAccess(exposure).map((row) => (
            <article key={row.name} data-exposed={row.exposed}>
              <span>{row.name}</span>
              <strong>{row.status}</strong>
            </article>
          ))}
        </div>
        <div className="shortcut-recovery">
          <h4>Recovery priorities</h4>
          {exposure.launched && (
            <p>Contact the device security team; isolate the affected device if advised.</p>
          )}
          {exposure.account && (
            <p>
              Review and revoke the app grant through your account's independently opened security
              settings. Previously copied data cannot be recalled by revocation.
            </p>
          )}
          {!exposure.launched && (
            <p>
              Keep the installer closed. Verify the vacancy, employer and publisher independently.
            </p>
          )}
        </div>
      </section>
      {/* 8-step chain */}
      <div className="rounded-xl border-[3px] border-black bg-surface p-6 shadow-[6px_6px_0px_#000]">
        <p className="mb-5 font-mono text-[10px] uppercase tracking-widest text-zinc-500">
          Possible attack lifecycle · separate from your session
        </p>
        <div className="relative space-y-4 pl-6">
          <div className="absolute bottom-3 left-[7px] top-3 w-px bg-gradient-to-b from-primary via-info to-zinc-700" />
          {CHAIN.map((c, i) => (
            <div key={c.step} className="relative">
              <span
                className={cn(
                  "absolute -left-6 top-1 grid size-3.5 place-items-center rounded-full border-2 border-black",
                  i < 5 ? "bg-zinc-600" : i === 7 ? "bg-primary" : "bg-info",
                )}
              />
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-[10px] text-zinc-600">{c.step}</span>
                <p className="text-sm font-bold text-foreground">{c.label}</p>
              </div>
              <p className="mt-0.5 text-xs text-zinc-500">{c.detail}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Five panels */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {FIVE_PANELS.map((p, i) => (
          <div
            key={p.title}
            className={cn(
              "rounded-xl border-[3px] border-black bg-surface p-5 shadow-[4px_4px_0px_#000]",
              i === 4 && "md:col-span-2",
            )}
          >
            <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-primary">
              {p.title}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-zinc-300">{p.body}</p>
          </div>
        ))}
      </div>

      {/* Clues found */}
      <div className="rounded-xl border-[3px] border-black bg-surface p-6 shadow-[6px_6px_0px_#000]">
        <div className="flex items-center justify-between">
          <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
            Clues present in the room
          </p>
          <span className="font-mono text-[10px] font-bold text-primary">
            {found.length}/8 found
          </span>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {allFlags.map((f) => {
            const isFound = found.includes(f.id);
            return (
              <span
                key={f.id}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[10px] font-semibold uppercase tracking-widest transition-all",
                  isFound
                    ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-400"
                    : "border-zinc-700 bg-zinc-900 text-zinc-600",
                )}
              >
                {isFound ? <CheckCircle2 className="size-3" /> : <Eye className="size-3" />}
                {f.label}
              </span>
            );
          })}
        </div>
      </div>

      {/* Your path */}
      {choices.length > 0 && (
        <div className="rounded-xl border-[3px] border-black bg-surface p-6 shadow-[6px_6px_0px_#000]">
          <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
            Your path through the process
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {choices.map((c, i) => (
              <span
                key={i}
                className="rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-1.5 text-[11px] text-zinc-300"
              >
                {i + 1}. {c}
              </span>
            ))}
          </div>
          <p className="mt-4 font-hand text-sm text-zinc-400">
            These choices are the recorded visitor path. The possible attack lifecycle above is not
            a claim that every step occurred.
          </p>
        </div>
      )}

      <div className="pb-6 text-center">
        <button
          onClick={onFinish}
          className="rounded-lg bg-primary px-8 py-4 font-mono text-sm font-bold uppercase tracking-widest text-primary-foreground shadow-[4px_4px_0px_#000] transition-all hover:translate-y-1 hover:shadow-none"
        >
          Complete incident review
        </button>
      </div>
    </div>
  );
}
