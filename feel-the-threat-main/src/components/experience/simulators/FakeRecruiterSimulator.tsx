import { useState, useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { recruiterOutcome, type RecruiterExposure } from "@/lib/fake-recruiter-model";
import {
  ArrowRight,
  UserPlus,
  MessageSquare,
  Calendar,
  CheckCircle,
  DollarSign,
  FileText,
  Download,
  Lock,
  AlertCircle,
  Briefcase,
  ShieldAlert,
  Mail,
  MoreHorizontal,
  X,
  Minus,
  Maximize2,
  ChevronLeft,
  ChevronRight,
  RotateCw,
  Search,
  Wifi,
  Battery,
} from "lucide-react";
import { Chiku3D } from "@/components/ui/Chiku3D";
import { FadeIn } from "@/components/cinematic";
import { OutcomeType, ReplayEvent } from "@/lib/simulation-content";

type Props = {
  slug: string;
  onInteract: () => void;
  revealMode?: boolean;
  onFlagDiscovered?: (flagId: string) => void;
  onComplete?: (finalOutcome: OutcomeType, finalTimeline: ReplayEvent[]) => void;
  flagsDiscovered?: string[];
};

type Stage =
  | "intro"
  | "linkedin-notification"
  | "message-conversation"
  | "interview-invitation"
  | "interview-success"
  | "salary-discussed"
  | "offer-letter"
  | "verification-requested"
  | "attachment-download"
  | "credentials-requested"
  | "silence"
  | "days-later";

export function FakeRecruiterSimulator({
  onInteract,
  onComplete,
  onFlagDiscovered,
  flagsDiscovered = [],
}: Props) {
  const [stage, setStage] = useState<Stage>("intro");
  const exposure = useRef<RecruiterExposure>("none");
  const completed = useRef(false);
  const [registry, setRegistry] = useState(false);
  const [registryChecked, setRegistryChecked] = useState(false);
  const [timeline, setTimeline] = useState<ReplayEvent[]>([]);
  const [observation, setObservation] = useState("");
  const record = (label: string, detail: string) =>
    setTimeline((prev) => [
      ...prev,
      { at: `Step ${prev.length + 1}`, actor: "user", label, detail },
    ]);
  const inspect = (id: string, detail: string) => {
    setObservation(detail);
    if (flagsDiscovered.includes(id)) return;
    onFlagDiscovered?.(id);
    record("Inspected recruitment evidence", detail);
  };

  // Auto-progress from silence to days-later
  useEffect(() => {
    if (stage === "silence") {
      const t = setTimeout(() => {
        setStage("days-later");
      }, 3000);
      return () => clearTimeout(t);
    }
  }, [stage]);

  const advanceTo = (next: Stage) => {
    if (completed.current) return;
    if (stage === "intro") onInteract();
    if (next === "credentials-requested") exposure.current = "sample-tool";
    if (next === "silence") exposure.current = "sample-account";
    record(
      "Recruitment interaction",
      `${stage.replaceAll("-", " ")} → ${next.replaceAll("-", " ")}`,
    );
    setStage(next);
  };

  const getGuideText = () => {
    switch (stage) {
      case "intro":
        return "Context established. An ordinary job search creates a context in which a new opportunity feels plausible.";
      case "linkedin-notification":
        return "Target receives a professional connection request. Profile appears established with mutual industry connections.";
      case "message-conversation":
        return "Rapport established. Communication is highly personalized and flatters the target's specific skills.";
      case "interview-invitation":
        return "Formal process initiated. Calendar invites and corporate branding create a veneer of legitimacy.";
      case "interview-success":
        return "The fictional applicant receives positive feedback. Positive feedback can increase commitment to a process.";
      case "salary-discussed":
        return "An attractive offer creates emotional investment. Compensation alone cannot verify the job.";
      case "offer-letter":
        return "Official documentation received. The visual weight of a PDF offer letter triggers commitment bias.";
      case "verification-requested":
        return "The hook. Target is now emotionally invested and willing to bypass normal security friction for the reward.";
      case "attachment-download":
        return "Target is directed to download an external 'assessment' or 'onboarding' tool. The payload is staged.";
      case "credentials-requested":
        return "A fictional tool has been run. The next step requests a separate account authorization.";
      case "silence":
        return "The sample account was authorized in this reconstruction. No account data is actually exchanged.";
      case "days-later":
        return "The fallout. Multiple unauthorized access alerts trigger as the stolen credentials are used across platforms.";
    }
  };

  const stageNumber = {
    intro: 0,
    "linkedin-notification": 1,
    "message-conversation": 2,
    "interview-invitation": 3,
    "interview-success": 4,
    "salary-discussed": 5,
    "offer-letter": 6,
    "verification-requested": 7,
    "attachment-download": 8,
    "credentials-requested": 9,
    silence: 10,
    "days-later": 11,
  }[stage];

  const handleFinish = () => {
    if (completed.current) return;
    completed.current = true;
    const outcome = recruiterOutcome(exposure.current);
    onComplete?.(outcome, [
      ...timeline,
      {
        at: `Step ${timeline.length + 1}`,
        actor: "system",
        label: "Exposure assessment",
        detail:
          exposure.current === "sample-account"
            ? "In this fictional branch a sample account was authorized; compromise is illustrative, not inevitable."
            : exposure.current === "sample-tool"
              ? "A fictional untrusted tool was run, but no account authorization followed."
              : "The recruitment process ended before a tool or account was authorized.",
      },
    ]);
  };

  return (
    <div className="recruit-room grid grid-cols-1 lg:grid-cols-[minmax(240px,27%)_minmax(0,1fr)] gap-6 min-h-[700px] w-full max-w-[1400px] mx-auto items-stretch select-none animate-fade-in py-12">
      {/* LEFT COLUMN: GUIDING ENVIRONMENT NARRATIVE */}
      {/* LEFT COLUMN: GUIDING ENVIRONMENT NARRATIVE */}
      <div className="bg-gradient-to-br from-zinc-900 to-black border-[3px] border-black shadow-[8px_8px_0px_#000] rounded-xl p-5 flex flex-col min-h-[360px] lg:min-h-[700px] relative z-10 overflow-hidden">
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

        <div className="room-kicker">CASE 03 / RECRUITMENT</div>
        <h2 className="room-headline">
          Fake
          <br />
          Recruiter.
        </h2>
        <div className="recruit-stamps" aria-label="Recruitment progression">
          {["Contact", "Interview", "Offer", "Setup"].map((label, i) => (
            <span key={label} data-active={stageNumber >= [1, 3, 6, 8][i]}>
              {label}
            </span>
          ))}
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
              {Math.round((Math.min(stageNumber, 11) / 11) * 100)}%
            </span>
          </div>
          <div className="h-2.5 bg-black rounded-full overflow-hidden border border-white/10 p-[1px] shadow-inner">
            <div
              className="h-full bg-gradient-to-r from-primary/60 to-primary rounded-full transition-all duration-700 relative overflow-hidden"
              style={{ width: `${(Math.min(stageNumber, 11) / 11) * 100}%` }}
            >
              <div className="absolute top-0 bottom-0 left-0 w-10 bg-white/30 -skew-x-12 translate-x-[-100%] animate-[shimmer_2s_infinite]" />
            </div>
          </div>
        </div>
        <div className="recruit-actions relative z-10">
          {["salary-discussed", "offer-letter"].includes(stage) && (
            <button
              onClick={() =>
                inspect("salary", "An attractive offer is not proof that an employer exists.")
              }
            >
              Inspect offer terms
            </button>
          )}
          {stage === "attachment-download" && (
            <button
              onClick={() =>
                inspect("executable", "An unverified executable is not a normal identity check.")
              }
            >
              Inspect software provenance
            </button>
          )}
          {stage === "credentials-requested" && (
            <button
              onClick={() =>
                inspect("sso", "A third-party account request crosses a separate trust boundary.")
              }
            >
              Inspect account permissions
            </button>
          )}
          {stage !== "intro" && stage !== "days-later" && stage !== "silence" && (
            <button
              onClick={() => {
                setRegistry(true);
                record(
                  "Paused recruitment",
                  "Opened the fictional employer's independently obtained career registry.",
                );
              }}
            >
              Open independent careers desk
            </button>
          )}
          {observation && (
            <p className="flagship-observation" role="status">
              {observation}
            </p>
          )}
          <p>
            {flagsDiscovered.length} / 3 observations · No download, account sign-in or permissions
            are real.
          </p>
        </div>
      </div>

      {/* RIGHT COLUMN: SIMULATION */}
      {registry ? (
        <section className="recruit-registry" aria-label="Independent careers desk">
          <div className="room-kicker">INDEPENDENT CAREERS DESK / FICTIONAL RECORD</div>
          <h3>Verify the opportunity.</h3>
          <p>
            Use an employer contact you found yourself, not one supplied by the recruiter. The
            results below are fictional.
          </p>
          <div className="recruit-ledger">
            <div>
              <span>Recruitment record</span>
              <strong>Nexus / sample applicant</strong>
            </div>
            <div>
              <span>Vacancy status</span>
              <strong>{registryChecked ? "No matching vacancy" : "Not checked"}</strong>
            </div>
            <div>
              <span>Recruiter relationship</span>
              <strong>{registryChecked ? "Not independently confirmed" : "Not checked"}</strong>
            </div>
          </div>
          <button
            onClick={() => {
              if (!registryChecked)
                record(
                  "Independent verification",
                  "Fictional careers registry has no matching vacancy or confirmed recruiter.",
                );
              setRegistryChecked(true);
            }}
            disabled={registryChecked}
          >
            {registryChecked ? "Registry checked ✓" : "Check fictional vacancy register"}
          </button>
          <div className="recruit-registry-buttons">
            <button onClick={() => setRegistry(false)}>Return to reconstruction</button>
            <button onClick={handleFinish}>Withdraw application & review</button>
          </div>
        </section>
      ) : (
        <div className="relative min-w-0 h-[700px] w-full overflow-hidden">
          {/* SCENE 0: Intro (Physical Desk) */}
          {stage === "intro" && (
            <div className="w-full h-full recruit-wood bg-[#2d1b11] border-[4px] border-black shadow-[16px_16px_0px_#000] relative overflow-hidden flex items-center justify-center p-8 animate-fade-in">
              <div className="absolute top-4 left-4 bg-black text-white px-3 py-1 font-mono text-[10px] border-[2px] border-black uppercase tracking-widest shadow-sm">
                LOCATION: HOME OFFICE
              </div>

              {/* Physical Clutter */}
              <div className="w-full max-w-xl relative h-full flex flex-col items-center justify-center">
                {/* To-Do Sticky Note */}
                <div className="w-64 bg-yellow-200 border border-yellow-300 p-6 shadow-[8px_8px_20px_rgba(0,0,0,0.5)] rotate-[-4deg] z-20 transition-transform hover:rotate-0 hover:scale-105 mb-24">
                  <div className="w-full h-5 bg-yellow-300/50 mb-4" />
                  <h3 className="font-hand text-2xl font-bold text-black mb-3 underline decoration-wavy">
                    To-Do:
                  </h3>
                  <ul className="font-hand text-xl text-black space-y-2 leading-tight">
                    <li className="line-through opacity-50">Update Resume</li>
                    <li className="line-through opacity-50">Set LinkedIn to "Open"</li>
                    <li>Check Email</li>
                    <li className="text-red-600 font-bold">Find a new job ASAP!!!</li>
                  </ul>
                </div>

                {/* Action Note */}
                <div className="absolute bottom-20 z-30 bg-white border-[3px] border-black p-6 shadow-[8px_8px_0px_#000] rotate-[1deg]">
                  <p className="font-mono text-sm text-zinc-600 mb-4 text-center font-bold">
                    Your laptop lights up with a notification.
                  </p>
                  <button
                    onClick={() => advanceTo("linkedin-notification")}
                    className="w-full group relative inline-flex items-center justify-center gap-3 border-[3px] border-black bg-blue-600 px-6 py-4 font-mono text-sm uppercase tracking-widest text-white shadow-[4px_4px_0px_#000] hover:translate-y-1 hover:translate-x-1 hover:shadow-none transition-all"
                  >
                    <Mail className="size-5 group-hover:scale-110 transition-transform" />
                    <span>Open Laptop</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* SCENES 1-10: Clean Corporate Frame */}
          {stage !== "intro" && stage !== "days-later" && (
            <div className="w-full h-full border-[4px] border-black bg-zinc-900 recruit-carbon shadow-[inset_0_0_100px_rgba(0,0,0,0.8)] flex flex-col relative animate-fade-in overflow-hidden items-center justify-center p-8">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 to-transparent pointer-events-none" />

              {/* BROWSER CONTENT FLOATING CARDS */}
              <div className="w-full max-w-2xl relative z-20 flex flex-col items-center justify-center">
                {stage === "linkedin-notification" && (
                  <FadeIn className="w-full max-w-md bg-white border border-zinc-200 rounded-lg shadow-2xl p-6 text-center overflow-hidden">
                    <div className="h-20 bg-blue-100 absolute top-0 left-0 right-0 -z-10 border-b border-zinc-200" />
                    <div className="size-24 mx-auto rounded-full bg-white border-4 border-white shadow-md overflow-hidden mt-2 mb-4">
                      <img
                        src="/demo-recruiter.svg"
                        alt="Recruiter"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <h2 className="text-xl font-bold text-zinc-900">Demo recruiter</h2>
                    <p className="text-sm text-zinc-600 mb-1">
                      Senior Technical Recruiter at NexusTech
                    </p>
                    <p className="text-xs text-zinc-400 mb-6">14 mutual connections</p>

                    <div className="bg-zinc-50 p-4 rounded text-left text-sm text-zinc-700 mb-6 border border-zinc-200 relative">
                      <div className="absolute -left-2 top-4 w-4 h-4 bg-zinc-50 border-l border-t border-zinc-200 rotate-[-45deg]" />
                      "Hi there! I was incredibly impressed by your recent projects. NexusTech is
                      currently building a new core team, and your background fits perfectly with a
                      high-impact role we have open. Let's connect!"
                    </div>

                    <div className="flex gap-3">
                      <button
                        onClick={() => {
                          setRegistry(true);
                          record(
                            "Declined connection",
                            "Visitor did not accept the recruitment connection.",
                          );
                        }}
                        className="flex-1 py-2 rounded-full border border-zinc-300 text-zinc-600 font-semibold text-sm hover:bg-zinc-100 transition-colors"
                      >
                        Ignore
                      </button>
                      <button
                        onClick={() => advanceTo("message-conversation")}

                        className="flex-1 py-2 rounded-full bg-[#0a66c2] text-white font-semibold text-sm hover:bg-[#004182] transition-colors flex items-center justify-center gap-2 shadow-md"
                      >
                        <UserPlus className="size-4" /> Accept
                      </button>
                    </div>
                  </FadeIn>
                )}

                {stage === "message-conversation" && (
                  <FadeIn className="w-full max-w-lg flex flex-col bg-white border border-zinc-200 shadow-2xl rounded-lg overflow-hidden h-[500px]">
                    <div className="bg-[#0a66c2] p-4 flex items-center gap-3 shrink-0 text-white">
                      <img
                        src="/demo-recruiter.svg"
                        alt=""
                        className="size-10 rounded-full border-2 border-white"
                      />
                      <div>
                        <h3 className="font-bold text-sm">Demo recruiter</h3>
                        <p className="text-xs font-medium opacity-80 flex items-center gap-1">
                          <span className="size-2 rounded-full bg-emerald-400 block" /> Active now
                        </p>
                      </div>
                    </div>

                    <div className="flex-1 flex flex-col gap-4 overflow-y-auto p-6 bg-zinc-50">
                      <div className="flex gap-2 w-[85%]">
                        <img
                          src="/demo-recruiter.svg"
                          alt=""
                          className="size-6 rounded-full shrink-0 mt-1"
                        />
                        <div className="bg-white border border-zinc-200 p-3 rounded-2xl rounded-tl-sm text-sm text-zinc-800 shadow-sm">
                          Thanks for connecting! Are you open to exploring new opportunities? We
                          have a fully remote role with a very strong comp package.
                        </div>
                      </div>

                      <div className="flex gap-2 w-[85%] self-end justify-end">
                        <div className="bg-[#0a66c2] text-white p-3 rounded-2xl rounded-tr-sm text-sm shadow-sm">
                          Yes, I might be open. What is the role?
                        </div>
                      </div>

                      <div
                        className="flex gap-2 w-[85%] animate-fade-in"
                        style={{ animationDelay: "1s", animationFillMode: "both" }}
                      >
                        <img
                          src="/demo-recruiter.svg"
                          alt=""
                          className="size-6 rounded-full shrink-0 mt-1"
                        />
                        <div className="bg-white border border-zinc-200 p-3 rounded-2xl rounded-tl-sm text-sm text-zinc-800 shadow-sm">
                          It's a Lead position. Given your experience, you wouldn't need a technical
                          screen. Just a culture fit call with the VP. Can I send you an invite?
                        </div>
                      </div>
                    </div>

                    <div className="p-4 bg-white border-t border-zinc-200 shrink-0">
                      <button
                        onClick={() => advanceTo("interview-invitation")}

                        className="w-full py-3 rounded bg-[#0a66c2] text-white font-semibold text-sm hover:bg-[#004182] transition-colors shadow-md"
                      >
                        Request sample invitation
                      </button>
                    </div>
                  </FadeIn>
                )}

                {stage === "interview-invitation" && (
                  <FadeIn className="flex-1 flex flex-col bg-white p-8 rounded-lg shadow-2xl border border-zinc-200 w-full max-w-xl">
                    <div className="flex items-center justify-between border-b border-zinc-200 pb-4 mb-4">
                      <h2 className="text-xl font-bold text-zinc-900">
                        Invitation: Leadership Fit Interview
                      </h2>
                      <div className="flex gap-2">
                        <button
                          onClick={() => {
                            setRegistry(true);
                            record("Deferred interview", "Visitor paused to verify the employer.");
                          }}
                          className="px-3 py-1 border border-zinc-300 rounded text-xs font-bold text-zinc-600"
                        >
                          Maybe
                        </button>
                        <button
                          onClick={() => advanceTo("interview-success")}
                          className="px-3 py-1 bg-blue-600 rounded text-xs font-bold text-white hover:bg-blue-700 transition-colors shadow-sm"
                        >
                          Accept
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 mb-6">
                      <div className="size-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-xl">
                        S
                      </div>
                      <div>
                        <p className="font-semibold text-sm text-zinc-900">
                          Demo recruiter{" "}
                          <span className="text-zinc-500 font-normal text-xs">
                            &lt;recruiter@careers-demo.invalid&gt;
                          </span>
                        </p>
                        <p className="text-xs text-zinc-500">to me • 2:20 PM</p>
                      </div>
                    </div>

                    <div className="bg-zinc-50 border border-zinc-200 p-4 rounded-md mb-6 flex items-start gap-4">
                      <Calendar className="size-8 text-blue-600 shrink-0" />
                      <div>
                        <p className="font-bold text-sm mb-1 text-zinc-900">
                          Tomorrow @ 2:00 PM - 3:00 PM
                        </p>
                        <p className="text-xs text-zinc-600 mb-2">Video Call</p>
                        <span className="text-blue-600 text-sm font-mono break-all">
                          meeting-demo.invalid / fictional invitation
                        </span>
                      </div>
                    </div>

                    <p className="text-sm text-zinc-700 leading-relaxed">
                      Hi there, <br />
                      <br />
                      We are looking forward to our call tomorrow. We'll be discussing the Lead
                      trajectory, the equity package, and how you can impact our Q3 roadmap.
                    </p>
                  </FadeIn>
                )}

                {stage === "interview-success" && (
                  <FadeIn className="flex-1 flex flex-col bg-white p-8 rounded-lg shadow-2xl border border-zinc-200 w-full max-w-xl">
                    <div className="flex items-center justify-between border-b border-zinc-200 pb-4 mb-4">
                      <h2 className="text-xl font-bold text-zinc-900">Next Steps: Offer!</h2>
                    </div>

                    <div className="flex items-center gap-3 mb-6">
                      <div className="size-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-xl">
                        S
                      </div>
                      <div>
                        <p className="font-semibold text-sm text-zinc-900">
                          Demo recruiter{" "}
                          <span className="text-zinc-500 font-normal text-xs">
                            &lt;recruiter@careers-demo.invalid&gt;
                          </span>
                        </p>
                        <p className="text-xs text-zinc-500">to me • Today</p>
                      </div>
                    </div>

                    <p className="text-sm text-zinc-700 leading-relaxed mb-6">
                      Great news! The VP absolutely loved you. They said it was the best culture fit
                      interview they've had all year. They want to skip the remaining technical
                      rounds and move straight to an offer.
                    </p>

                    <div className="bg-emerald-50 border border-emerald-200 p-6 rounded-md mb-6 text-center shadow-sm">
                      <CheckCircle className="size-8 text-emerald-600 mx-auto mb-2" />
                      <p className="font-bold text-emerald-900 text-lg">Interview Passed</p>
                    </div>

                    <button
                      onClick={() => advanceTo("salary-discussed")}
                      className="w-full py-3 bg-zinc-900 text-white font-bold rounded hover:bg-zinc-800 transition-colors shadow-md"
                    >
                      View Offer Details
                    </button>
                  </FadeIn>
                )}

                {stage === "salary-discussed" && (
                  <FadeIn className="flex-1 flex flex-col items-center justify-center w-full max-w-xl">
                    <div className="bg-white border-[3px] border-emerald-500 p-8 shadow-[0_20px_40px_rgba(0,0,0,0.4)] rounded-xl w-full text-center relative overflow-hidden group">
                      {/* Visual Red Flag: Subtle red pulse behind the too-good-to-be-true numbers */}
                      <div className="absolute inset-0 bg-red-500/5 opacity-0 group-hover:opacity-100 transition-opacity animate-pulse pointer-events-none" />

                      <DollarSign className="size-12 text-emerald-500 mx-auto mb-4" />
                      <h2 className="text-3xl font-black text-zinc-900 tracking-tight mb-2">
                        Compensation Package
                      </h2>
                      <p className="text-sm text-zinc-500 mb-8 font-mono">
                        Role: Lead Software Engineer (Remote)
                      </p>

                      <div className="grid grid-cols-2 gap-4 mb-8 text-left">
                        <div className="p-4 bg-zinc-50 border border-zinc-200 rounded-lg">
                          <p className="text-[10px] text-zinc-500 uppercase tracking-wider font-bold mb-1">
                            Base Salary
                          </p>
                          <p className="text-2xl font-bold text-zinc-900 group-hover:text-red-900 transition-colors">
                            $185,000
                          </p>
                        </div>
                        <div className="p-4 bg-zinc-50 border border-zinc-200 rounded-lg">
                          <p className="text-[10px] text-zinc-500 uppercase tracking-wider font-bold mb-1">
                            Sign-on Bonus
                          </p>
                          <p className="text-2xl font-bold text-emerald-600 group-hover:text-red-700 transition-colors">
                            $25,000
                          </p>
                        </div>
                      </div>

                      <button
                        onClick={() => advanceTo("offer-letter")}
                        className="w-full py-4 bg-emerald-600 text-white font-bold rounded-lg hover:bg-emerald-700 transition-colors shadow-lg text-lg"
                      >
                        Review Official Offer Letter
                      </button>
                    </div>
                  </FadeIn>
                )}

                {stage === "offer-letter" && (
                  <FadeIn className="flex-1 flex flex-col w-full max-w-xl items-center">
                    <div className="w-full bg-white border-[3px] border-zinc-300 shadow-[0_20px_40px_rgba(0,0,0,0.4)] h-[550px] flex flex-col font-serif relative">
                      <div className="absolute inset-0 recruit-local-texture opacity-20 pointer-events-none" />
                      <div className="bg-zinc-800 p-3 text-zinc-300 text-[10px] flex justify-between items-center px-4 shrink-0 font-sans shadow-md">
                        <span>NexusTech_Offer_Letter_Signed.pdf</span>
                        <span>1/1</span>
                      </div>

                      <div className="p-10 flex-1 overflow-y-auto text-zinc-900">
                        <h1 className="text-2xl font-bold border-b-2 border-zinc-900 pb-2 mb-4">
                          NEXUSTECH INC.
                        </h1>
                        <p className="text-sm text-right mb-6 text-zinc-700">
                          Date: {new Date().toLocaleDateString()}
                        </p>
                        <p className="text-base font-bold mb-3">Subject: Offer of Employment</p>
                        <p className="text-sm mb-4 leading-relaxed">
                          We are thrilled to offer you the position of Lead Developer at NexusTech.
                          Your skills are exactly what we need to scale our operations.
                        </p>
                        <p className="text-sm mb-4 leading-relaxed">
                          <strong>Compensation:</strong> $185,000/yr Base + $25,000 Signing Bonus.
                        </p>
                        <p className="text-sm mb-12 leading-relaxed">
                          Please sign below to accept this offer and initiate the onboarding
                          sequence.
                        </p>

                        <div className="border-t-2 border-zinc-900 w-48 pt-2 relative">
                          <span className="font-hand text-3xl text-blue-800 absolute -top-10 left-2 opacity-80 rotate-[-5deg]">
                            Accepted
                          </span>
                          <span className="text-xs uppercase tracking-widest font-sans font-bold text-zinc-900">
                            Candidate Signature
                          </span>
                        </div>
                      </div>

                      <div className="p-4 border-t border-zinc-200 bg-zinc-50 shrink-0 font-sans shadow-[inset_0_4px_10px_rgba(0,0,0,0.05)]">
                        <button
                          onClick={() => advanceTo("verification-requested")}
                          className="w-full py-3 bg-blue-600 text-white font-bold rounded shadow-md hover:bg-blue-700 transition-colors"
                        >
                          Sign & Accept Offer
                        </button>
                      </div>
                    </div>
                  </FadeIn>
                )}

                {stage === "verification-requested" && (
                  <FadeIn className="flex-1 w-full max-w-xl p-10 bg-white rounded-xl shadow-[0_20px_40px_rgba(0,0,0,0.4)] flex flex-col items-center justify-center text-center">
                    <div className="size-20 bg-emerald-100 rounded-full flex items-center justify-center mb-6 shadow-sm">
                      <CheckCircle className="size-10 text-emerald-600" />
                    </div>
                    <h2 className="text-3xl font-bold text-zinc-900 mb-2">Offer Accepted!</h2>
                    <p className="text-base text-zinc-500 mb-8">
                      Welcome to the team. Let's get you set up.
                    </p>

                    <div className="w-full space-y-3 mb-8">
                      <div className="flex items-center justify-between p-4 bg-zinc-50 border border-zinc-200 rounded-lg text-sm">
                        <span className="font-medium text-zinc-900">Signed Offer Letter</span>
                        <CheckCircle className="size-5 text-emerald-500" />
                      </div>
                      <div className="flex items-center justify-between p-4 bg-white border-[3px] border-blue-500 rounded-lg text-sm relative overflow-hidden shadow-md">
                        <div className="absolute inset-y-0 left-0 w-2 bg-blue-500" />
                        <span className="font-bold text-blue-900 pl-3 text-base">
                          Device & Identity Setup
                        </span>
                        <span className="px-2 py-1 bg-blue-100 text-blue-800 text-[10px] uppercase font-black tracking-widest rounded">
                          Required
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() => advanceTo("attachment-download")}
                      className="w-full py-4 rounded-lg bg-blue-600 text-white font-bold hover:bg-blue-700 transition-colors shadow-lg text-lg"
                    >
                      Proceed to Setup
                    </button>
                  </FadeIn>
                )}

                {stage === "attachment-download" && (
                  <FadeIn className="flex-1 w-full max-w-xl p-10 bg-white rounded-xl shadow-[0_20px_40px_rgba(0,0,0,0.4)] flex flex-col items-center justify-center text-center group relative overflow-hidden">
                    <div className="absolute inset-0 bg-blue-50/50 pointer-events-none" />
                    <ShieldAlert className="size-20 text-blue-600 mx-auto mb-4 relative z-10" />
                    <h2 className="text-2xl font-bold text-zinc-900 mb-2 relative z-10">
                      Secure Assessment Tool
                    </h2>
                    <p className="text-sm text-zinc-500 mb-10 max-w-md mx-auto relative z-10 leading-relaxed">
                      To complete your background check and generate your employee profile, please
                      download our secure onboarding client.
                    </p>

                    <div className="w-full bg-zinc-50 p-5 border-2 border-zinc-200 rounded-xl text-left flex items-center gap-4 mb-10 group-hover:border-red-300 transition-colors shadow-inner relative z-10">
                      <div className="p-4 bg-zinc-200 rounded-lg">
                        <Download className="size-8 text-zinc-700 group-hover:text-red-500 transition-colors" />
                      </div>
                      <div>
                        {/* Visual Red Flag: .dmg file extension */}
                        <p className="font-bold text-zinc-900 text-lg">
                          DEMO_Onboarding_Client
                          <span className="text-red-600 group-hover:bg-red-100 px-0.5 transition-colors">
                            .dmg
                          </span>
                        </p>
                        <p className="text-sm text-zinc-500 mt-1 font-mono">
                          Publisher not independently verified · Demo file
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={() => advanceTo("credentials-requested")}
                      className="w-full py-4 rounded-lg bg-zinc-900 text-white font-bold hover:bg-zinc-800 transition-colors flex items-center justify-center gap-2 shadow-xl text-lg relative z-10"
                    >
                      <Download className="size-5" /> Run fictional tool
                    </button>
                  </FadeIn>
                )}

                {/* NATIVE OS POPUP (Stage 9) */}
                {stage === "credentials-requested" && (
                  <FadeIn className="w-[420px] max-w-full bg-zinc-100 border-[3px] border-zinc-300 shadow-[0_30px_60px_rgba(0,0,0,0.6)] rounded-2xl overflow-hidden relative z-50 scale-105">
                    <div className="h-8 bg-zinc-200 border-b-2 border-zinc-300 flex items-center px-4">
                      <div className="flex gap-2">
                        <div className="size-3.5 rounded-full bg-red-400 border border-black/10 shadow-inner" />
                        <div className="size-3.5 rounded-full bg-yellow-400 border border-black/10 shadow-inner" />
                        <div className="size-3.5 rounded-full bg-green-400 border border-black/10 shadow-inner" />
                      </div>
                      <span className="flex-1 text-center font-bold text-xs text-zinc-600 pr-10">
                        NexusOnboard Client
                      </span>
                    </div>
                    <div className="p-8 text-center group">
                      <div className="size-20 mx-auto bg-blue-600 rounded-2xl flex items-center justify-center text-white font-bold text-4xl mb-6 shadow-lg border-[3px] border-white ring-2 ring-blue-200">
                        N
                      </div>
                      <h3 className="font-bold text-2xl mb-3 text-zinc-900">
                        Link your Primary Account
                      </h3>
                      <p className="text-sm text-zinc-600 mb-8 px-4 leading-relaxed">
                        Connect your existing work account to import your history and bypass manual
                        verification.
                      </p>

                      <div className="space-y-4">
                        {/* Red Flag Hover */}
                        <button
                          onClick={() => advanceTo("silence")}
                          className="w-full py-4 px-6 bg-white border-2 border-zinc-300 rounded-xl text-base font-bold text-zinc-700 flex items-center justify-center gap-3 hover:bg-zinc-50 shadow-md relative overflow-hidden transition-all group-hover:border-red-400 group-hover:shadow-[0_0_15px_rgba(248,113,113,0.5)]"
                        >
                          <div className="absolute inset-0 bg-red-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                          <Mail className="size-5 text-blue-600 relative z-10" />
                          <span className="relative z-10">Authorize sample account</span>
                        </button>
                      </div>
                    </div>
                  </FadeIn>
                )}

                {/* NATIVE OS SPINNER (Stage 10) */}
                {stage === "silence" && (
                  <FadeIn className="w-[320px] max-w-full bg-zinc-100 border-[3px] border-zinc-300 shadow-[0_30px_60px_rgba(0,0,0,0.6)] rounded-2xl overflow-hidden relative z-50">
                    <div className="p-10 text-center flex flex-col items-center">
                      <div className="size-12 border-[5px] border-zinc-300 border-t-blue-600 rounded-full animate-spin mb-6 shadow-sm" />
                      <p className="font-bold text-lg text-zinc-800 tracking-wide">
                        Authenticating...
                      </p>
                    </div>
                  </FadeIn>
                )}
              </div>
            </div>
          )}

          {/* SCENE 11: The Fallout (Chaotic Overlapping Popups) */}
          {stage === "days-later" && (
            <div className="w-full h-full bg-black relative overflow-hidden animate-fade-in border-[4px] border-black">
              <div className="absolute inset-0 recruit-local-texture opacity-20" />

              <div className="absolute top-8 left-1/2 -translate-x-1/2 z-10 text-center">
                <h2 className="text-4xl font-black text-danger mb-2 uppercase tracking-tight drop-shadow-[0_0_10px_rgba(239,68,68,0.8)]">
                  SIMULATED ACCOUNT INCIDENT
                </h2>
                <p className="text-zinc-400 font-mono text-sm">72 HOURS LATER</p>
              </div>

              {/* Overlapping Popups */}
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-[30%] left-[20%] w-64 bg-white border-[3px] border-black shadow-[8px_8px_0px_#000] p-4 rotate-[-4deg] animate-slide-in-right z-20">
                  <div className="flex gap-2 items-center mb-2 text-danger">
                    <AlertCircle className="size-5" />
                    <span className="font-bold text-sm">Critical Alert</span>
                  </div>
                  <p className="text-xs font-mono">A fictional new sign-in alert appeared.</p>
                </div>

                <div
                  className="absolute top-[45%] left-[50%] w-72 bg-zinc-900 border-[3px] border-danger text-white shadow-[8px_8px_0px_#dc2626] p-4 rotate-[2deg] animate-slide-in-left z-30"
                  style={{ animationDelay: "0.5s", animationFillMode: "both" }}
                >
                  <div className="flex gap-2 items-center mb-2">
                    <ShieldAlert className="size-5 text-danger" />
                    <span className="font-bold text-sm">Authentication Changed</span>
                  </div>
                  <p className="text-xs font-mono text-zinc-300">
                    Illustrative account security change; no real password or MFA was affected.
                  </p>
                </div>

                <div
                  className="absolute top-[60%] left-[30%] w-64 bg-yellow-100 border-[3px] border-black shadow-[8px_8px_0px_#000] p-4 rotate-[-1deg] animate-fade-in z-40"
                  style={{ animationDelay: "1s", animationFillMode: "both" }}
                >
                  <div className="flex gap-2 items-center mb-2">
                    <Lock className="size-5 text-yellow-600" />
                    <span className="font-bold text-sm text-yellow-900">OAuth Grant</span>
                  </div>
                  <p className="text-xs font-mono text-yellow-800">
                    A fictional app authorization was recorded. Review permissions in the real
                    account only through trusted settings.
                  </p>
                </div>
              </div>

              <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-50">
                <button
                  onClick={handleFinish}
                  className="px-8 py-4 bg-danger text-white font-bold tracking-widest uppercase hover:bg-red-700 transition-colors shadow-[8px_8px_0px_rgba(0,0,0,0.5)] border-[3px] border-white animate-pulse"
                >
                  Analyze Attack Vector
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
