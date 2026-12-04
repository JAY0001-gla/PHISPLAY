import { useState } from "react";
import { Coffee, Laptop, Router, Server, Eye, ShieldCheck, Send } from "lucide-react";
import type { OutcomeType, ReplayEvent } from "@/lib/simulation-content";
import {
  initialCafe,
  cafeTransition,
  cafeSnapshot,
  cafeOutcome,
  type CafeAction,
} from "@/lib/network-room-model";
import { note, replayEvents, type CaseEvent } from "@/lib/impersonation-model";
type Props = {
  onFlagDiscovered: (id: string) => void;
  onComplete: (outcome: OutcomeType, timeline: ReplayEvent[]) => void;
};
export function CafeTransportSimulator({ onFlagDiscovered, onComplete }: Props) {
  const [s, setS] = useState(initialCafe);
  const [lab, setLab] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);
  const [history, setHistory] = useState<CaseEvent[]>([
    note("Café transport lab", "All traffic is a local schematic; no live capture.", "system"),
  ]);
  const act = (a: CafeAction) => {
    const n = cafeTransition(s, a);
    if (n === s) return;
    setS(n);
    if (a === "send") {
      setSelected(n.frames.length - 1);
      onFlagDiscovered(
        n.transport === "http"
          ? "cafe-cleartext"
          : n.transport === "https"
            ? "cafe-tls"
            : "cafe-certificate",
      );
    }
    setHistory((h) => [
      ...h,
      note(
        a === "send"
          ? "Sample message sent"
          : a === "inspect"
            ? "Visibility examined"
            : "Transport mode changed",
        `${n.transport}; messages modeled: ${n.frames.length}.`,
      ),
    ]);
  };
  const snap = cafeSnapshot(s);
  const compared = new Set(s.frames.map((f) => f.kind)).size;
  const frame = selected === null ? undefined : s.frames[selected];
  const last = s.frames.at(-1);
  return (
    <section className="cafe-exhibit v2-cafe" data-story-phase={lab ? "experiment" : "table"}>
      <header className="cafe-heading">
        <Coffee size={32} />
        <div>
          <small>FIELD CASE 22 / TRANSPORT VISIBILITY</small>
          <h2>{lab ? "Between the tables." : "Coffee and a connection."}</h2>
          <p>Fictional café · one harmless sample message</p>
        </div>
      </header>
      {!lab ? (
        <div className="v2-cafe-table">
          <div className="v2-cafe-cup" aria-hidden="true">
            <Coffee size={44} />
            <i />
            <i />
          </div>
          <div className="v2-cafe-laptop">
            <Laptop size={58} />
            <b>Sample café workspace</b>
            <small>“Coffee order ready”</small>
            <button type="button" onClick={() => setLab(true)}>
              Open laptop / compare transport
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="cafe-controls">
            <span>Choose sample transport</span>
            {(["http", "https", "invalid-certificate"] as const).map((m) => (
              <button type="button" key={m} aria-pressed={s.transport === m} onClick={() => act(m)}>
                {m === "http"
                  ? "Plain HTTP"
                  : m === "https"
                    ? "Verified HTTPS"
                    : "Invalid certificate"}
              </button>
            ))}
            <button type="button" disabled={s.frames.length >= 12} onClick={() => act("send")}>
              <Send size={16} /> Send sample message
            </button>
          </div>
          <div className="cafe-network">
            <div className="cafe-node">
              <Laptop />
              <b>Your laptop</b>
              <small>Fictional message</small>
            </div>
            <div className="cafe-link">
              <i key={`left-${s.frames.length}`} className={last ? "cafe-pulse" : ""} />
            </div>
            <div className="cafe-node">
              <Router />
              <b>Shared network</b>
              <small>Intermediate path</small>
            </div>
            <div className="cafe-link">
              <i key={`right-${s.frames.length}`} className={last?.delivered ? "cafe-pulse" : ""} />
            </div>
            <div className="cafe-node">
              <Server />
              <b>Sample service</b>
              <small>{last && !last.delivered ? "Request blocked" : "Destination"}</small>
            </div>
          </div>
          <div className="cafe-observation">
            <div>
              <Eye />
              <h3>What can an observer see?</h3>
              <p>
                Timing and some connection metadata may remain visible even when content is
                encrypted.
              </p>
            </div>
            <div className="cafe-monitor" aria-live="polite">
              <span>LAST MESSAGE / SCHEMATIC</span>
              <strong>
                {!last
                  ? "Awaiting sample"
                  : last.visible
                    ? "Readable sample content"
                    : last.delivered
                      ? "Encrypted content"
                      : "No application message sent"}
              </strong>
              <small>
                {!last
                  ? "Choose a transport above."
                  : last.visible
                    ? "“Coffee order ready” — harmless sample."
                    : last.delivered
                      ? "Payload unavailable to passive network observer."
                      : "Certificate validation prevented delivery."}
              </small>
            </div>
          </div>
          <div className="cafe-history">
            <h3>Message journal</h3>
            <p className="qa-lab-hint">
              Compared {compared} of 3 transport types. Send a message under each setting to see the
              difference.
            </p>
            {s.frames.length === 0 ? (
              <p>No messages modeled yet.</p>
            ) : (
              s.frames.map((f, i) => (
                <button
                  type="button"
                  key={i}
                  aria-pressed={selected === i}
                  onClick={() => {
                    setSelected(i);
                    setS(cafeTransition(s, "inspect"));
                    setHistory((h) => [
                      ...h,
                      note(
                        "Message inspected",
                        `Message ${i + 1}: ${f.kind}; ${f.visible ? "readable" : f.delivered ? "encrypted" : "blocked"}.`,
                      ),
                    ]);
                  }}
                >
                  <span>
                    {String(i + 1).padStart(2, "0")} / {f.kind}
                  </span>
                  <b>{f.visible ? "Readable" : f.delivered ? "Encrypted" : "Blocked"}</b>
                </button>
              ))
            )}
            {frame && (
              <p className="cafe-frame-detail">
                Selected message: {frame.delivered ? "Delivered" : "Blocked"} ·{" "}
                {frame.visible
                  ? "Content visible to modeled observer"
                  : "No readable application content shown"}
              </p>
            )}
          </div>
        </>
      )}
      <footer className="network-report">
        <ShieldCheck />
        <div>
          <b>
            {snap.delivered} delivered · {snap.visible} readable · {snap.blocked} blocked
          </b>
          <p>
            Harmless sample messages only. HTTPS does not establish the legitimacy of a service.
          </p>
        </div>
        <button
          type="button"
          disabled={!s.frames.length}
          onClick={() =>
            onComplete(
              cafeOutcome(s),
              replayEvents([
                ...history,
                note(
                  "Final transport record",
                  `${snap.delivered} delivered, ${snap.visible} readable, ${snap.blocked} blocked.`,
                  "system",
                ),
              ]),
            )
          }
        >
          {s.frames.length ? "Review experiment" : "Send a sample first"}
        </button>
      </footer>
    </section>
  );
}
