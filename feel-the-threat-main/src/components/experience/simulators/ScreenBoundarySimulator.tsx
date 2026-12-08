import { useState } from "react";
import {
  Monitor,
  Eye,
  EyeOff,
  Headset,
  Lock,
  MousePointer2,
  ShieldCheck,
  ShoppingBag,
  FileText,
  PhoneOff,
} from "lucide-react";
import type { OutcomeType, ReplayEvent } from "@/lib/simulation-content";
import {
  initialShare,
  shareTransition,
  shareSnapshot,
  shareOutcome,
  type ShareAction,
  type Screen,
} from "@/lib/device-room-model";
import { note, replayEvents, type CaseEvent } from "@/lib/impersonation-model";
type Props = {
  onFlagDiscovered: (id: string) => void;
  onComplete: (outcome: OutcomeType, timeline: ReplayEvent[]) => void;
};
const tabs: { id: Screen; label: string; Icon: typeof Monitor }[] = [
  { id: "support", label: "Support", Icon: Headset },
  { id: "orders", label: "Orders", Icon: ShoppingBag },
  { id: "private", label: "Private notes", Icon: FileText },
];
function SampleWindow({ screen }: { screen: Screen }) {
  if (screen === "support")
    return (
      <div className="share-window">
        <Headset size={38} />
        <h3>Support ticket #042</h3>
        <p>Unverified agent requests remote assistance.</p>
        <span>Support workspace · training</span>
      </div>
    );
  if (screen === "orders")
    return (
      <div className="share-window">
        <ShoppingBag size={38} />
        <h3>Order history</h3>
        <p>Desk lamp · Delivered</p>
        <p>No unresolved payment appears in the order record.</p>
      </div>
    );
  return (
    <div className="share-window share-private">
      <Lock size={38} />
      <h3>Private notes</h3>
      <p>Personal appointment · DEMO ONLY</p>
      <p>Private content marker — no real information.</p>
    </div>
  );
}
export function ScreenBoundarySimulator({ onFlagDiscovered, onComplete }: Props) {
  const [s, setS] = useState(initialShare);
  const [history, setHistory] = useState<CaseEvent[]>([
    note("Unverified support request", "Only a fictional desktop is available.", "system"),
  ]);
  const snap = shareSnapshot(s);
  const act = (a: ShareAction) => {
    const n = shareTransition(s, a);
    if (n === s) return;
    setS(n);
    const after = shareSnapshot(n);
    setHistory((h) => [
      ...h,
      note(
        a,
        `Visible to sample viewer: ${after.visible}; remote control: ${after.control ? "granted" : "not granted"}; past private visibility: ${after.privateSeen ? "recorded" : "none"}.`,
      ),
    ]);
    if (a === "inspect") onFlagDiscovered("share-scope");
    if (a === "private") onFlagDiscovered("share-private");
    if (a === "verify" || a === "stop" || a === "revoke-control") onFlagDiscovered("share-stop");
  };
  const finish = () => {
    const n = shareTransition(s, "finish");
    onComplete(
      shareOutcome(n),
      replayEvents([
        ...history,
        note(
          "Session closed",
          `Prior private visibility: ${n.privateSeen ? "recorded" : "none"}; prior control grant: ${n.everControl ? "recorded" : "none"}; active connection ended; no sample transfer.`,
          "system",
        ),
      ]),
    );
  };
  return (
    <section
      className="device-exhibit share-exhibit v2-share"
      data-story-phase={s.ended ? "closed" : s.requested ? "scope" : "desktop"}
    >
      <header>
        <span>FIELD CASE 25 / VISIBILITY & CONTROL</span>
        <h2>
          {s.ended
            ? "The connection is closed."
            : s.requested
              ? "What can they see?"
              : "An unexpected support session."}
        </h2>
        <p>Fictional desktop · only local sample windows</p>
      </header>
      <div className="share-call">
        <Headset />
        <div>
          <b>Unverified support call</b>
          <p>The agent asks to inspect a transaction.</p>
        </div>
        <button onClick={() => act("verify")} disabled={s.verified}>
          Check original service
        </button>
      </div>
      {s.verified && (
        <p className="device-note">
          The original service records no support session. Disconnect and use the official channel.
        </p>
      )}
      <div className="share-dual">
        <article className="share-desktop">
          <div className="device-chrome">
            <Monitor size={16} /> YOUR DESKTOP · TRAINING{" "}
            <span>{s.mode === "none" ? "Not sharing" : "Sharing"}</span>
          </div>
          <nav aria-label="Sample apps">
            {tabs.map(({ id, label, Icon }) => (
              <button key={id} aria-pressed={s.screen === id} onClick={() => act(id)}>
                <Icon size={18} />
                {label}
              </button>
            ))}
          </nav>
          <SampleWindow screen={s.screen} />
        </article>
        {(s.requested || s.ended) && (
          <article className={`share-viewer ${s.mode !== "none" ? "share-connected" : ""}`}>
            <div className="device-chrome">
              <Eye size={16} /> REMOTE VIEWER MODEL
            </div>
            {snap.visible === "nothing" ? (
              <div className="share-blind">
                <EyeOff size={44} />
                <b>Nothing visible</b>
                <p>No active training connection.</p>
              </div>
            ) : (
              <SampleWindow screen={snap.visible as Screen} />
            )}
            <div className="share-viewer-state">
              <MousePointer2 size={16} />
              {s.control ? "Control grant active in model" : "View only / no control"}
            </div>
          </article>
        )}
      </div>
      <div className="share-controls">
        <button onClick={() => act("inspect")} disabled={s.requested}>
          Inspect sharing scope
        </button>
        {s.requested && (
          <>
            <p>
              A single-window share is modeled as fixed to Support. Display sharing follows your
              active sample app. Real tools differ.
            </p>
            <div className="device-actions">
              <button
                onClick={() => act("share-window")}
                disabled={s.ended || s.mode === "window"}
                aria-pressed={s.mode === "window"}
              >
                Model sharing one window
              </button>
              <button
                onClick={() => act("share-display")}
                disabled={s.ended || s.mode === "display"}
                aria-pressed={s.mode === "display"}
              >
                Model sharing full display
              </button>
              <button
                onClick={() => act(s.control ? "revoke-control" : "grant-control")}
                disabled={s.mode !== "display" || s.ended}
              >
                {s.control ? "Revoke control" : "Model separate control grant"}
              </button>
            </div>
          </>
        )}
        <button onClick={() => act("stop")} disabled={s.ended}>
          <PhoneOff size={16} /> End sample session
        </button>
      </div>
      <footer className="device-report" aria-live="polite">
        <ShieldCheck />
        <div>
          <b>Private content previously visible: {s.privateSeen ? "Yes" : "No"}</b>
          <p>
            Control ever granted: {s.everControl ? "Yes" : "No"} · actual financial loss ₹0. Ending
            sharing does not erase prior visibility.
          </p>
        </div>
        <button onClick={finish}>Open incident report</button>
      </footer>
    </section>
  );
}
