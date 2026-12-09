import React, { useState, useEffect, useRef } from "react";
import { Package, Smartphone, Globe, CheckCircle2, AlertCircle, ChevronRight, MapPin, Truck, Box, Wifi } from "lucide-react";
import { Chiku3D } from "@/components/ui/Chiku3D";
import { cn } from "@/lib/utils";
import { deliveryOutcome, ORDER_RECORD, CLAIMED_TRACKING, matchesOrder } from "@/lib/delivery-model";
import { type OutcomeType, type ReplayEvent } from "@/lib/simulation-content";

interface Props {
  slug: string;
  onInteract?: () => void;
  revealMode?: boolean;
  onComplete?: (outcome: OutcomeType, timeline: ReplayEvent[]) => void;
  onFlagDiscovered?: (flagId: string) => void;
  flagsDiscovered?: string[];
}

export function PackageDeliverySimulator({
  slug,
  onInteract,
  revealMode = false,
  onComplete,
  onFlagDiscovered,
  flagsDiscovered = [],
}: Props) {
  // Stages: "ordinary" -> "sms-arrives" -> "memory" -> "tracking-load" -> "tracking-active" -> "tracking-held"
  const [stage, setStage] = useState<
    | "ordinary" | "sms-arrives" | "memory" 
    | "tracking-load" | "tracking-active" | "tracking-held"
    | "payment-load" | "payment-page" | "payment-processing"
    | "the-time-jump" | "bank-notifications"
  >("ordinary");

  const opened = useRef(false);
  const submitted = useRef(false);
  const completed = useRef(false);
  const [receiptOpen, setReceiptOpen] = useState(false);
  const [compared, setCompared] = useState(false);
  const [timeline, setTimeline] = useState<ReplayEvent[]>([]);
  const [observation, setObservation] = useState("");
  const record = (label: string, detail: string) => setTimeline(prev => [...prev, { at: `Step ${prev.length + 1}`, actor: "user", label, detail }]);
  const inspect = (id: string, detail: string) => {
    setObservation(detail);
    if (flagsDiscovered.includes(id)) return;
    onFlagDiscovered?.(id); record("Parcel evidence inspected", detail);
  };
  const finish = () => {
    if (completed.current) return;
    completed.current = true;
    onComplete?.(deliveryOutcome(opened.current, submitted.current), [...timeline, { at: `Step ${timeline.length + 1}`, actor: "system", label: submitted.current ? "Illustrative card misuse" : "No card disclosure", detail: submitted.current ? "Sample card details were submitted; subsequent misuse is an illustrative possibility, not a guaranteed result." : "No sample card details were submitted. The real order record was separate from the text." }]);
  };
  // Timer for tracking progression
  const [trackingProgress, setTrackingProgress] = useState(0);
  const trackingProgressRef = useRef(0);

  // Intro sequences
  useEffect(() => {
    if (receiptOpen) return;
    if (stage === "ordinary") {
      const t = setTimeout(() => setStage("sms-arrives"), 3000);
      return () => clearTimeout(t);
    }
    if (stage === "sms-arrives") {
      const t = setTimeout(() => setStage("memory"), 4000);
      return () => clearTimeout(t);
    }
    if (stage === "tracking-load") {
      const t = setTimeout(() => setStage("tracking-active"), 2000);
      return () => clearTimeout(t);
    }
    if (stage === "tracking-active") {
      // Simulate real-time tracking bar fill before hitting the "issue"
      let progress = trackingProgressRef.current;
      let holdTimer: ReturnType<typeof setTimeout> | undefined;
      const interval = setInterval(() => {
        progress = Math.min(progress + 2, 85);
        trackingProgressRef.current = progress;
        setTrackingProgress(progress);
        if (progress >= 85) {
          clearInterval(interval);
          holdTimer = setTimeout(() => setStage("tracking-held"), 600);
        }
      }, 50);
      return () => { clearInterval(interval); if (holdTimer) clearTimeout(holdTimer); };
    }
    if (stage === "payment-load") {
      const t = setTimeout(() => setStage("payment-page"), 1500);
      return () => clearTimeout(t);
    }
    if (stage === "payment-processing") {
      const t = setTimeout(() => setStage("the-time-jump"), 2500);
      return () => clearTimeout(t);
    }
    if (stage === "the-time-jump") {
      const t = setTimeout(() => setStage("bank-notifications"), 3000);
      return () => clearTimeout(t);
    }
  }, [stage, receiptOpen]);

  const handleLinkClick = () => {
    opened.current = true;
    onInteract?.();
    record("Opened text link", "Visitor opened the fictional tracking page rather than an independently selected order record.");
    setStage("tracking-load");
  };
  const handlePayFee = () => {
    record("Opened fee screen", "Visitor examined the claimed ₹49 delivery fee. No card data was disclosed yet.");
    setStage("payment-load");
  };
  const handleSubmit = () => {
    if (submitted.current) return;
    submitted.current = true;
    record("Submitted sample card", "Only fixed fictional card values were used in the local reconstruction.");
    setStage("payment-processing");
  };

  const getGuideText = () => {
    switch (stage) {
      case "ordinary":
        return "Baseline established. Ordinary day. Minimal cognitive load.";
      case "sms-arrives":
        return "Inbound SMS detected. The sender identity is not verified. High-priority keyword density: 'Package', 'Delayed', 'Action Required'.";
      case "memory":
        return "Cognitive bias engaged: Confirmation. You actually ordered something recently. The coincidence bypasses critical skepticism.";
      case "tracking-load":
        return "Target clicked the link. Redirecting to external domain...";
      case "tracking-active":
        return "High-fidelity clone served. Visual trust indicators active: Progress bars, tracking numbers, official branding.";
      case "tracking-held":
        return "The Trap: Artificial barrier introduced. The page introduces a small fee. Compare it with the original order before deciding.";
      case "payment-load":
        return "Redirecting to payment gateway...";
      case "payment-page":
        return "Card Entry: The visitor may use a fixed demonstration card to explore the consequence. The ₹49 fee acts as a psychological decoy.";
      case "payment-processing":
        return "The training record contains the card-data submission and the displayed confirmation.";
      case "the-time-jump":
        return "Several hours later. Target assumes the package is on the way. Threat actor tests the card.";
      case "bank-notifications":
        return "Illustrative aftermath: unauthorized charges may follow disclosure; real outcomes depend on card and bank protections.";
      default:
        return "Analyzing threat vector...";
    }
  };

  const STAGE_ORDER = [
    "ordinary",
    "sms-arrives",
    "memory",
    "tracking-load",
    "tracking-active",
    "tracking-held",
    "payment-load",
    "payment-page",
    "payment-processing",
    "the-time-jump",
    "bank-notifications"
  ];
  const stageIndex = STAGE_ORDER.indexOf(stage);

  return (
    <div className="parcel-room grid grid-cols-1 lg:grid-cols-[minmax(240px,27%)_minmax(0,1fr)] gap-6 min-h-[650px] w-full items-stretch select-none animate-fade-in">
      {/* LEFT COLUMN: GUIDING ENVIRONMENT NARRATIVE */}
      <div className="bg-gradient-to-br from-zinc-900 to-black border-[3px] border-black shadow-[8px_8px_0px_#000] rounded-xl p-5 flex flex-col min-h-[380px] lg:min-h-[650px] relative z-10 overflow-hidden">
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

        <div className="room-kicker">CASE 04 / PARCEL INTERCEPT</div><h2 className="room-headline">Awaiting<br/>Delivery.</h2>
        <div className="parcel-route" aria-label="Claimed delivery route"><Package className="size-5"/><span/><Truck className="size-5"/><span/><MapPin className="size-5"/></div>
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
            <span className="text-primary font-bold text-xs">{Math.round(((Math.min(stageIndex + 1, STAGE_ORDER.length)) / STAGE_ORDER.length) * 100)}%</span>
          </div>
          <div className="h-2.5 bg-black rounded-full overflow-hidden border border-white/10 p-[1px] shadow-inner">
            <div
              className="h-full bg-gradient-to-r from-primary/60 to-primary rounded-full transition-all duration-700 relative overflow-hidden"
              style={{ width: `${((Math.min(stageIndex + 1, STAGE_ORDER.length)) / STAGE_ORDER.length) * 100}%` }}
            >
              <div className="absolute top-0 bottom-0 left-0 w-10 bg-white/30 -skew-x-12 translate-x-[-100%] animate-[shimmer_2s_infinite]" />
            </div>
          </div>
        </div>
        <div className="parcel-actions relative z-10">
          {(["sms-arrives","memory"].includes(stage)) && <button onClick={() => inspect("sms", "An unfamiliar SMS sender is not evidence of courier identity.")}>Inspect message sender</button>}
          {(["tracking-active","tracking-held","payment-page"].includes(stage)) && <button onClick={() => inspect("url", "The displayed site is not the courier listed in the original order.")}>Compare address with order</button>}
          {stage === "tracking-held" && <button onClick={() => inspect("pressure", "The hold notice pressures the visitor to act before verifying.")}>Inspect hold notice</button>}
          {(["tracking-held","payment-page"].includes(stage)) && <button onClick={() => inspect("fee", "A small fee still asks for sensitive payment data.")}>Examine ₹49 fee</button>}
          {!submitted.current && stage !== "ordinary" && <button onClick={() => { setReceiptOpen(true); record("Opened original order", "Visitor chose the independent fictional order record."); }}>Open my original order</button>}
          {observation && <p className="flagship-observation" role="status">{observation}</p>}
          <p>{flagsDiscovered.length} / 4 observations · No real delivery or payment.</p>
        </div>
      </div>

      {/* RIGHT COLUMN: SIMULATOR CANVAS */}
      <div className="flex flex-col min-h-[740px] relative border-[3px] border-black rounded-none overflow-hidden bg-[#0c0c0e] shadow-[6px_6px_0px_#000] items-center justify-center">
        {/* Ambient desk surface */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a12] via-[#08080e] to-[#04040a]" />

        {/* Ambient Phone Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[700px] bg-indigo-500/[0.03] rounded-full blur-[100px] animate-pulse pointer-events-none" />

        {/* The Phone Container */}
        <div className="relative w-[360px] max-w-full h-[700px] bg-black rounded-[3rem] border-[12px] border-zinc-900 overflow-hidden shadow-2xl flex flex-col transform transition-all duration-700">
          {/* Hardware notch */}
          <div className="absolute top-0 inset-x-0 h-6 bg-zinc-900 rounded-b-xl w-40 mx-auto z-50" />

          {/* Phone Status Bar */}
          <div className="h-12 bg-black/90 w-full flex items-end justify-between px-6 pb-2 text-[11px] font-medium text-white relative z-40">
            <span>11:15</span>
            <div className="flex items-center gap-1.5">
              <Signal className="size-3" />
              <Wifi className="size-3" />
              <Battery className="size-3" />
            </div>
          </div>

          {/* App Content */}
          <div className="flex-1 bg-zinc-50 relative overflow-hidden flex flex-col">
            {receiptOpen ? <section className="parcel-receipt" aria-label="Original order receipt">
              <div className="parcel-receipt-top"><Package className="size-8"/><span>MY ORDERS / LOCAL DEMO</span></div><h3>Original order.</h3><p>Opened independently, not from the text message.</p>
              <dl><dt>Item</dt><dd>{ORDER_RECORD.item}</dd><dt>Courier</dt><dd>{ORDER_RECORD.courier}</dd><dt>Tracking</dt><dd>{ORDER_RECORD.tracking}</dd><dt>Outstanding fee</dt><dd>₹{ORDER_RECORD.balance}</dd></dl>
              <button onClick={() => { if (!compared) record("Compared parcel records", "The tracking reference in the message did not match the original order."); setCompared(true); }}>Compare message reference</button>
              {compared && <div className="parcel-mismatch" role="status">{CLAIMED_TRACKING} ≠ {ORDER_RECORD.tracking}<br/>{matchesOrder(CLAIMED_TRACKING) ? "Match" : "Different reference and courier. No outstanding fee in the original order."}</div>}
              <button onClick={() => setReceiptOpen(false)}>Return to message / page</button><button onClick={finish}>Leave unverified link & review</button>
            </section> : <>
            {(stage === "ordinary" || stage === "sms-arrives" || stage === "memory") && (
              <SMSApp stage={stage} onLinkClick={handleLinkClick} />
            )}

            {(stage === "tracking-load" || stage === "tracking-active" || stage === "tracking-held") && (
              <TrackingApp stage={stage} trackingProgress={trackingProgress} onPayFee={handlePayFee} />
            )}

            {(stage === "payment-load" || stage === "payment-page" || stage === "payment-processing") && (
              <PaymentApp stage={stage} onSubmit={handleSubmit} />
            )}

            {(stage === "the-time-jump" || stage === "bank-notifications") && (
              <TimeJumpApp stage={stage} onFinish={finish} />
            )}
            </>}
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
          <div className="size-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-lg">M</div>
          <div className="flex-1">
            <div className="flex justify-between items-baseline mb-1">
              <span className="font-semibold text-zinc-800 text-sm">Mom</span>
              <span className="text-xs text-zinc-400">Yesterday</span>
            </div>
            <p className="text-sm text-zinc-600 line-clamp-1">Don't forget to call your sister.</p>
          </div>
        </div>

        {/* Ordinary Message 2 */}
        <div className="flex items-start gap-3 opacity-60">
          <div className="size-10 rounded-full bg-green-100 flex items-center justify-center text-green-600 font-bold text-lg">J</div>
          <div className="flex-1">
            <div className="flex justify-between items-baseline mb-1">
              <span className="font-semibold text-zinc-800 text-sm">Jason (Work)</span>
              <span className="text-xs text-zinc-400">Tue</span>
            </div>
            <p className="text-sm text-zinc-600 line-clamp-1">Can you send over the Q3 report?</p>
          </div>
        </div>

        {/* The Scam SMS */}
        {(stage === "sms-arrives" || stage === "memory") && (
          <div className="flex items-start gap-3 animate-slide-up-fade">
            <div className="size-10 rounded-full bg-zinc-200 flex items-center justify-center text-zinc-600">
              <Smartphone className="size-5" />
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-baseline mb-1">
                <span className="font-semibold text-zinc-900 text-sm">+91 ••••• •••••</span>
                <span className="text-xs text-blue-500 font-medium">11:15 AM</span>
              </div>
              <div className="bg-zinc-100 p-3 rounded-2xl rounded-tl-sm text-sm text-zinc-800 shadow-sm border border-zinc-200 relative">
                <p className="mb-2">
                  <span className="font-bold text-orange-600">GlobalPost:</span> Your package <span className="font-mono text-xs">#GP-889420</span> has been held at our sorting facility.
                </p>
                <p className="mb-3">
                  Action is required to complete delivery. Please update your delivery preferences:
                </p>
                <button 
                  onClick={onLinkClick}
                  className="text-blue-600 underline font-medium hover:text-blue-800 transition-colors break-all text-xs"
                >
                  https://tracking-demo.invalid/ref/889420
                </button>
                
                {stage === "memory" && (
                  <div className="relative mt-3 bg-white border-2 border-primary rounded-xl p-3 shadow-xl animate-scale-up z-20 max-w-full rotate-1">
                    <p className="font-hand text-sm text-primary leading-tight">
                      "Wait... I did order that new jacket on Tuesday. It must be arriving today."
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

function TrackingApp({ stage, trackingProgress, onPayFee }: { stage: string, trackingProgress: number, onPayFee: () => void }) {
  return (
    <div className="flex-1 flex flex-col bg-[#F9FAFB] w-full h-full relative">
      {/* Browser Bar */}
      <div className="bg-zinc-100 border-b border-zinc-300 px-4 py-2 flex items-center gap-2 relative z-20">
        <Globe className="size-4 text-zinc-500" />
        <div className="flex-1 bg-zinc-200 rounded-md py-1.5 px-3 flex items-center gap-2">
          <Lock className="size-3 text-zinc-500" />
          <span className="text-xs font-mono text-zinc-700 truncate">tracking-demo.invalid</span>
        </div>
      </div>

      {stage === "tracking-load" ? (
        <div className="flex-1 flex items-center justify-center">
          <div className="size-8 border-4 border-orange-500 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto pb-10 animate-fade-in relative">
          {/* Courier Header */}
          <div className="bg-gradient-to-r from-orange-600 to-orange-500 text-white p-6 shadow-md">
            <div className="flex items-center gap-2 mb-6">
              <Package className="size-6" />
              <span className="font-bold text-xl tracking-tight">GlobalPost</span>
            </div>
            
            <p className="text-orange-100 text-sm mb-1 uppercase tracking-wide font-medium">Tracking Number</p>
            <h2 className="text-3xl font-mono font-bold tracking-wider mb-2">GP-889420</h2>
            
            {stage === "tracking-held" ? (
              <div className="flex items-center gap-2 text-white bg-red-500/20 px-3 py-1.5 rounded-lg border border-red-400/30 w-fit animate-pulse">
                <AlertCircle className="size-4 text-red-200" />
                <span className="font-semibold text-sm">Action Required</span>
              </div>
            ) : (
              <div className="flex items-center gap-2 text-orange-50">
                <Truck className="size-4" />
                <span className="font-medium text-sm">In Transit</span>
              </div>
            )}
          </div>

          <div className="p-4 space-y-4 relative z-10 -mt-4">
            {/* Progress Card */}
            <div className="bg-white rounded-xl shadow-sm border border-zinc-200 p-5">
              <div className="flex justify-between items-end mb-4">
                <div>
                  <p className="text-zinc-500 text-xs font-medium uppercase tracking-wider mb-1">Estimated Delivery</p>
                  <p className="font-bold text-zinc-800 text-lg">Today, by 8:00 PM</p>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="relative pt-2 pb-6">
                <div className="h-2 w-full bg-zinc-100 rounded-full overflow-hidden">
                  <div 
                    className={cn(
                      "h-full transition-all duration-300 rounded-full",
                      stage === "tracking-held" ? "bg-red-500" : "bg-orange-500"
                    )}
                    style={{ width: `${stage === "tracking-held" ? 85 : trackingProgress}%` }}
                  />
                </div>
                
                {/* Dots */}
                <div className="absolute top-1 left-0 size-4 bg-orange-500 rounded-full border-2 border-white shadow-sm" />
                <div className="absolute top-1 left-[40%] size-4 bg-orange-500 rounded-full border-2 border-white shadow-sm" />
                <div 
                     className={cn("absolute top-1 left-[85%] size-4 rounded-full border-2 border-white shadow-sm transition-colors duration-300", stage === "tracking-held" ? "bg-red-500 animate-pulse" : (trackingProgress >= 85 ? "bg-orange-500" : "bg-zinc-300"))} 
                />
                
                <div className="absolute top-6 left-0 text-[10px] font-bold text-zinc-500">Dispatched</div>
                <div className="absolute top-6 left-[35%] text-[10px] font-bold text-zinc-500">In Transit</div>
                <div className={cn("absolute top-6 left-[78%] text-[10px] font-bold", stage === "tracking-held" ? "text-red-500" : "text-zinc-500")}>Local Hub</div>
              </div>
            </div>

            {/* Hold Notice (Only appears in stage 5) */}
            {stage === "tracking-held" && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-5 shadow-sm animate-slide-up-fade relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-red-500" />
                <div className="flex items-start gap-3 mb-3">
                  <AlertCircle className="size-5 text-red-600 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-bold text-red-900 text-sm">Delivery Exception</h3>
                    <p className="text-red-700 text-xs mt-1 leading-relaxed">
                      Your package has been placed on hold at the final sorting facility due to an unpaid import/handling fee.
                    </p>
                  </div>
                </div>
                
                <div className="bg-white rounded-lg border border-red-100 p-3 mb-4 mt-4">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-zinc-600 font-medium">Pending Fee:</span>
                    <span className="font-bold text-zinc-900">₹49.00</span>
                  </div>
                </div>

                <button 
                  onClick={onPayFee}
                  className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-lg shadow-sm transition-colors flex items-center justify-center gap-2 active:scale-[0.98]">
                  Pay Fee & Release Package
                  <ChevronRight className="size-4" />
                </button>
              </div>
            )}

            {/* Shipment Details */}
            <div className="bg-white rounded-xl shadow-sm border border-zinc-200 p-5 space-y-4">
              <h3 className="font-bold text-zinc-800 text-sm border-b border-zinc-100 pb-2">Shipment Details</h3>
              
              <div className="flex items-start gap-3">
                <Box className="size-4 text-zinc-400 mt-0.5" />
                <div>
                  <p className="text-xs text-zinc-500 font-medium">Weight</p>
                  <p className="text-sm font-semibold text-zinc-800">1.2 kg</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <MapPin className="size-4 text-zinc-400 mt-0.5" />
                <div>
                  <p className="text-xs text-zinc-500 font-medium">Destination</p>
                  <p className="text-sm font-semibold text-zinc-800">Local Area Hub</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Subcomponents for the phone apps

function PaymentApp({ stage, onSubmit }: { stage: string, onSubmit: () => void }) {
  return (
    <div className="flex-1 flex flex-col bg-white w-full h-full relative animate-fade-in">
      <div className="bg-zinc-100 border-b border-zinc-300 px-4 py-2 flex items-center gap-2">
        <Globe className="size-4 text-green-600" />
        <div className="flex-1 bg-zinc-200 rounded-md py-1.5 px-3 flex items-center gap-2">
          <Lock className="size-3 text-green-600" />
          <span className="text-xs font-mono text-green-700 truncate">payment-demo.invalid</span>
        </div>
      </div>

      {stage === "payment-load" ? (
        <div className="flex-1 flex items-center justify-center">
          <div className="size-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : stage === "payment-processing" ? (
        <div className="flex-1 flex flex-col items-center justify-center p-6 space-y-4 animate-fade-in">
          <div className="size-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center animate-scale-up">
            <CheckCircle2 className="size-8" />
          </div>
          <h2 className="text-xl font-bold text-zinc-800">Payment Successful</h2>
          <p className="text-center text-zinc-500 text-sm">
            Your fee of ₹49 has been received. Your package will be dispatched shortly.
          </p>
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto p-5 animate-fade-in">
          <div className="flex justify-between items-end mb-6 border-b border-zinc-100 pb-4">
            <div>
              <p className="text-xs text-zinc-500 font-medium uppercase tracking-widest">Amount Due</p>
              <p className="text-2xl font-bold text-zinc-900">₹49.00</p>
            </div>
            <div className="bg-orange-100 text-orange-700 p-2 rounded-lg">
              <Package className="size-5" />
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-zinc-600 mb-1.5 uppercase tracking-wider">Card Number</label>
              <div className="relative">
                <div className="parcel-demo-value">DEMO •••• 1111</div>
                <CreditCardIcon className="absolute right-3 top-1/2 -translate-y-1/2 size-5 text-zinc-400" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-zinc-600 mb-1.5 uppercase tracking-wider">Expiry</label>
                <div className="parcel-demo-value">DEMO</div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-zinc-600 mb-1.5 uppercase tracking-wider">CVV</label>
                <div className="parcel-demo-value">•••</div>
              </div>
            </div>

            <button 
              onClick={onSubmit}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-lg shadow-sm transition-colors mt-6 active:scale-[0.98]">
              Submit sample card
            </button>
            <div className="flex items-center justify-center gap-1.5 text-zinc-400 mt-4">
              <Lock className="size-3" />
              <span className="text-[10px] uppercase font-semibold tracking-widest">Training values only</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function TimeJumpApp({ stage, onFinish }: { stage: string, onFinish: () => void }) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center bg-zinc-950 w-full h-full relative overflow-hidden animate-fade-in">
      {stage === "the-time-jump" ? (
        <div className="text-center animate-pulse">
          <h2 className="font-display text-4xl text-white tracking-widest uppercase opacity-50">8 Hours Later</h2>
          <p className="font-mono text-xs text-zinc-500 mt-4 uppercase tracking-widest">Time Advanced</p>
        </div>
      ) : (
        <div className="w-full h-full flex flex-col bg-black">
          <div className="flex-1 p-4 space-y-3 pt-12 overflow-hidden">
            {/* Bank Notification 1 */}
            <div className="bg-zinc-900/90 backdrop-blur-md border border-zinc-800 rounded-2xl p-4 shadow-2xl animate-slide-in">
              <div className="flex items-center gap-2 mb-2">
                <div className="size-6 bg-red-600 rounded flex items-center justify-center">
                  <span className="text-white text-[10px] font-bold">BANK</span>
                </div>
                <span className="text-zinc-300 font-medium text-sm">Demo bank alerts</span>
                <span className="text-zinc-500 text-xs ml-auto">Now</span>
              </div>
              <p className="text-zinc-200 text-sm leading-relaxed">
                Alert: Txn of <span className="font-bold text-red-400">₹20,000</span> made on Credit Card ending 1111 at an unfamiliar merchant. Illustrative alert.
              </p>
            </div>

            {/* Bank Notification 2 */}
            <div className="bg-zinc-900/90 backdrop-blur-md border border-zinc-800 rounded-2xl p-4 shadow-2xl animate-slide-in" style={{ animationDelay: "800ms", animationFillMode: "both" }}>
              <div className="flex items-center gap-2 mb-2">
                <div className="size-6 bg-red-600 rounded flex items-center justify-center">
                  <span className="text-white text-[10px] font-bold">BANK</span>
                </div>
                <span className="text-zinc-300 font-medium text-sm">Demo bank alerts</span>
                <span className="text-zinc-500 text-xs ml-auto">Now</span>
              </div>
              <p className="text-zinc-200 text-sm leading-relaxed">
                Alert: Txn of <span className="font-bold text-red-400">₹22,500</span> made on Credit Card ending 1111 at an unfamiliar merchant. Card Blocked.
              </p>
            </div>
          </div>
          <button onClick={onFinish} className="parcel-finish">Review simulated card incident</button>
        </div>
      )}
    </div>
  );
}

// Temporary placeholder icons until they exist in lucide-react wrapper if missing
const CreditCardIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/></svg>
);
const MoreHorizontal = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/></svg>
);
const Signal = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M2 20h.01"/><path d="M7 20v-4"/><path d="M12 20v-8"/><path d="M17 20V8"/><path d="M22 4v16"/></svg>
);
const Battery = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="16" height="10" x="2" y="7" rx="2" ry="2"/><line x1="22" x2="22" y1="11" y2="13"/></svg>
);
const Lock = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
);
