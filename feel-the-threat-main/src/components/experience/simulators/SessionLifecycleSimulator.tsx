import { useState } from "react";
import { Laptop, Monitor, Server, Clock, ShieldCheck, LogOut, History, Lock } from "lucide-react";
import type { OutcomeType, ReplayEvent } from "@/lib/simulation-content";
import {
  initialSession,
  sessionTransition,
  sessionSnapshot,
  sessionOutcome,
  type SessionAction,
} from "@/lib/network-room-model";
import { note, replayEvents, type CaseEvent } from "@/lib/impersonation-model";
type Props = {
  onFlagDiscovered: (id: string) => void;
  onComplete: (outcome: OutcomeType, timeline: ReplayEvent[]) => void;
};
export function SessionLifecycleSimulator({ onFlagDiscovered, onComplete }: Props) {
  const [s, setS] = useState(initialSession);
  const [inventory, setInventory] = useState(false);
  const [history, setHistory] = useState<CaseEvent[]>([
    note("Session inventory opened", "One fictional trusted session exists.", "system"),
  ]);
  const act = (a: SessionAction) => {
    const n = sessionTransition(s, a);
    if (n === s) return;
    setS(n);
    const details: Record<SessionAction, [string, string]> = {
      review: [
        "Session inventory reviewed",
        "Compare device labels with server-side access status.",
      ],
      "model-incident": [
        "Hypothetical incident imported",
        "An unfamiliar session is already active in the fictional record. No method of obtaining access is modeled.",
      ],
      "close-window": [
        "Local window closed",
        "Closing a window does not necessarily invalidate server-side sessions.",
      ],
      "sign-out-local": [
        "Local session signed out",
        "In this model only the trusted session is invalidated.",
      ],
      "revoke-unknown": [
        "Unfamiliar session revoked",
        "Server-side access removed; historical incident remains.",
      ],
      "revoke-all": ["All sessions revoked", "Both fictional server-side grants invalidated."],
      advance: [
        "Simulation clock advanced",
        `${n.minutes} minutes elapsed. Sample sessions expire at 30 minutes.`,
      ],
      finish: ["Session review closed", "Final session inventory."],
    };
    setHistory((h) => [...h, note(...details[a])]);
    if (a === "review") onFlagDiscovered("session-inventory");
    if (a === "close-window" || a === "sign-out-local") onFlagDiscovered("session-local");
    if (a === "revoke-unknown" || a === "revoke-all" || n.minutes === 30)
      onFlagDiscovered("session-revoke");
  };
  const snap = sessionSnapshot(s);
  return (
    <section
      className="sessions-exhibit v2-sessions"
      data-story-phase={inventory ? "inventory" : "notice"}
    >
      <header>
        <div>
          <small>FIELD CASE 24 / AUTHENTICATED STATE</small>
          <h2>{inventory ? "Who is still signed in?" : "A new account activity notice."}</h2>
          <p>Fictional signed-in workspace · no usable tokens</p>
        </div>
        <Lock size={36} />
      </header>
      {!inventory ? (
        <div className="v2-session-desk">
          <div>
            <Laptop size={48} />
            <h3>Your signed-in account</h3>
            <p>Review a hypothetical unfamiliar session already present in a local record.</p>
          </div>
          <button
            type="button"
            onClick={() => {
              setInventory(true);
              act("model-incident");
            }}
          >
            Load hypothetical incident
          </button>
          <button
            type="button"
            onClick={() => {
              setInventory(true);
              act("review");
            }}
          >
            Open sample session settings
          </button>
        </div>
      ) : (
        <>
          <div className="sessions-board">
            <div className="sessions-device">
              <Laptop size={36} />
              <h3>Your device</h3>
              <span>{s.localOpen ? "Window open" : "Window closed"}</span>
              <strong className={s.trustedActive ? "session-active" : "session-inactive"}>
                {s.trustedActive ? "Server session active" : "Server session ended"}
              </strong>
              <button type="button" disabled={!s.localOpen} onClick={() => act("close-window")}>
                Close local window
              </button>
              <button
                type="button"
                disabled={!s.trustedActive}
                onClick={() => act("sign-out-local")}
              >
                <LogOut size={14} /> Sign out local session
              </button>
            </div>
            <div className="sessions-server">
              <Server size={35} />
              <small>FICTIONAL SERVER</small>
              <strong>{snap.active}</strong>
              <span>Active access grants</span>
              <div className="sessions-clock">
                <Clock size={14} /> {s.minutes} / 30 min
              </div>
              <progress value={s.minutes} max={30} aria-label="Sample absolute session expiry" />
              <button type="button" disabled={s.minutes === 30} onClick={() => act("advance")}>
                Advance 10 minutes
              </button>
            </div>
            <div className="sessions-device sessions-unknown">
              <Monitor size={36} />
              <h3>Unfamiliar device</h3>
              <span>{s.unknownEver ? "Incident recorded" : "No incident imported"}</span>
              <strong className={s.unknownActive ? "session-warning" : "session-inactive"}>
                {s.unknownActive ? "Access active" : "No active access"}
              </strong>
              <button
                type="button"
                disabled={s.unknownEver || !s.trustedActive || s.minutes === 30}
                onClick={() => act("model-incident")}
              >
                Load hypothetical incident
              </button>
              <button
                type="button"
                disabled={!s.unknownActive}
                onClick={() => act("revoke-unknown")}
              >
                Revoke unfamiliar session
              </button>
            </div>
          </div>
          <div className="sessions-inventory">
            <div>
              <History />
              <h3>Server session inventory</h3>
              <button type="button" disabled={s.reviewed} onClick={() => act("review")}>
                Inspect inventory
              </button>
            </div>
            {s.reviewed && (
              <>
                <div>
                  <span>Trusted session / DEMO-A</span>
                  <b>{s.trustedActive ? "Active" : "Invalidated"}</b>
                </div>
                <div>
                  <span>Unfamiliar session / DEMO-B</span>
                  <b>
                    {s.unknownActive ? "Active" : s.unknownEver ? "Invalidated" : "Not present"}
                  </b>
                </div>
                <p>No usable token values exist. These labels are not credentials.</p>
              </>
            )}
            <button
              type="button"
              disabled={!s.trustedActive && !s.unknownActive}
              onClick={() => act("revoke-all")}
            >
              Revoke all sample sessions
            </button>
          </div>
        </>
      )}
      <footer className="network-report" aria-live="polite">
        <ShieldCheck />
        <div>
          <b>{snap.active} active session(s)</b>
          <p>
            {snap.recordedIncident
              ? "Past simulated account incident remains in history."
              : "No unfamiliar session incident recorded."}{" "}
            {snap.expired ? "Sample absolute expiry reached." : ""}
          </p>
        </div>
        <button
          type="button"
          onClick={() =>
            onComplete(
              sessionOutcome(s),
              replayEvents([
                ...history,
                note(
                  "Final access record",
                  `${snap.active} active grants; historical unfamiliar access ${snap.recordedIncident ? "recorded" : "none"}.`,
                  "system",
                ),
              ]),
            )
          }
        >
          Open reconstruction
        </button>
      </footer>
    </section>
  );
}
