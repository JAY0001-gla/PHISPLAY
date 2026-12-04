import { useState } from "react";
import {
  Wifi,
  RadioTower,
  Smartphone,
  Landmark,
  ShieldCheck,
  MessageSquare,
  Route,
} from "lucide-react";
import type { OutcomeType, ReplayEvent } from "@/lib/simulation-content";
import {
  initialChannel,
  channelTransition,
  channelSnapshot,
  channelOutcome,
  type ChannelAction,
} from "@/lib/network-room-model";
import { note, replayEvents, type CaseEvent } from "@/lib/impersonation-model";
type Props = {
  onFlagDiscovered: (id: string) => void;
  onComplete: (outcome: OutcomeType, timeline: ReplayEvent[]) => void;
};
export function ChannelSeparationSimulator({ onFlagDiscovered, onComplete }: Props) {
  const [s, setS] = useState(initialChannel);
  const [map, setMap] = useState(false);
  const [history, setHistory] = useState<CaseEvent[]>([
    note(
      "Two communication channels",
      "Fictional bank request and separate cellular SMS path.",
      "system",
    ),
  ]);
  const act = (a: ChannelAction) => {
    const n = channelTransition(s, a);
    if (n === s) return;
    setS(n);
    const details: Record<ChannelAction, [string, string]> = {
      join: [
        "Guest Wi-Fi joined",
        "A network connection alone does not reveal a cellular SMS code.",
      ],
      leave: ["Wi-Fi disconnected", "Separate cellular path remains conceptually distinct."],
      "inspect-paths": [
        "Channel boundaries examined",
        "Cellular SMS is not ordinary Wi-Fi application traffic.",
      ],
      "inspect-purpose": [
        "Request purpose examined",
        "Sample new-device approval was not initiated by the visitor.",
      ],
      "sample-disclosure": [
        "Fictional disclosure modeled",
        "Potential exposure only; actual access and charge not established.",
      ],
      cancel: ["Sample request cancelled", "No further sample disclosure on this request."],
      finish: ["Experiment closed", "Final channel record."],
    };
    setHistory((h) => [...h, note(...details[a])]);
    if (a === "inspect-paths") onFlagDiscovered("channels-separate");
    if (a === "inspect-purpose") onFlagDiscovered("channels-purpose");
    if (a === "cancel") onFlagDiscovered("channels-cancel");
  };
  const snap = channelSnapshot(s);
  return (
    <section className="channels-exhibit v2-channels" data-story-phase={map ? "paths" : "message"}>
      <header>
        <span>FIELD CASE 23 / AUTHENTICATION CHANNELS</span>
        <h2>{map ? "Two paths. One decision." : "A message while connected."}</h2>
        <p>Fictional phone · masked authorization · local experiment</p>
      </header>
      {!map ? (
        <div className="v2-channel-pocket">
          <Smartphone size={42} />
          <div>
            <small>SAMPLE PHONE</small>
            <h3>New authorization message</h3>
            <b>••• •••</b>
            <p>Code permanently masked. Compare the network and message paths.</p>
          </div>
          <button
            type="button"
            onClick={() => {
              setMap(true);
              act("inspect-paths");
            }}
          >
            <Route size={18} /> Inspect network and SMS paths
          </button>
        </div>
      ) : (
        <div className="channels-map">
          <div className="channels-service">
            <Landmark />
            <b>Sample account service</b>
            <small>Unexpected device request</small>
          </div>
          <div className="channels-tracks">
            <article className="channels-wifi">
              <Wifi />
              <h3>Wi-Fi path</h3>
              <div className={`channels-line ${s.wifi ? "channels-active" : ""}`}>
                <i />
              </div>
              <strong>{s.wifi ? "Connected" : "Disconnected"}</strong>
              <button type="button" onClick={() => act(s.wifi ? "leave" : "join")}>
                {s.wifi ? "Disconnect Wi-Fi" : "Join sample guest Wi-Fi"}
              </button>
            </article>
            <article className="channels-cell">
              <RadioTower />
              <h3>Cellular SMS path</h3>
              <div className="channels-line channels-active">
                <i />
              </div>
              <strong>Separate channel</strong>
              <span>No code shown or collected</span>
            </article>
          </div>
          <div className="channels-phone">
            <Smartphone />
            <div>
              <small>FICTIONAL PHONE</small>
              <b>Authorization message</b>
              <span>••• •••</span>
            </div>
          </div>
          <button
            type="button"
            className="channels-explain"
            disabled={s.examined}
            onClick={() => act("inspect-paths")}
          >
            <Route size={18} /> Inspect channel boundaries
          </button>
          {s.examined && (
            <p className="channels-explanation">
              Ordinary Wi-Fi observation does not itself expose cellular SMS. SMS and other
              authentication methods still have separate security risks. The illustration models
              standard cellular delivery, not Wi-Fi calling or a compromised device.
            </p>
          )}
        </div>
      )}
      <div className="channels-inbox">
        <MessageSquare />
        <div>
          <h3>Read the request, not the signal bars.</h3>
          <button type="button" disabled={s.purpose} onClick={() => act("inspect-purpose")}>
            Inspect authorization context
          </button>
          {s.purpose && (
            <p>
              New-device approval · not initiated by the visitor. No actual verification code exists
              here.
            </p>
          )}
        </div>
      </div>
      <div className="channels-actions">
        <button
          type="button"
          disabled={!s.purpose || s.cancelled || s.disclosed}
          onClick={() => act("sample-disclosure")}
        >
          Model fictional disclosure
        </button>
        <button type="button" disabled={s.cancelled} onClick={() => act("cancel")}>
          Cancel sample request
        </button>
      </div>
      <footer className="network-report" aria-live="polite">
        <ShieldCheck />
        <div>
          <b>{snap.authorization}</b>
          <p>
            Wi-Fi does not read modeled SMS · actual charge ₹0 ·{" "}
            {s.disclosed ? "earlier disclosure remains recorded" : "no sample disclosure"}.
          </p>
        </div>
        <button
          type="button"
          onClick={() =>
            onComplete(
              channelOutcome(s),
              replayEvents([
                ...history,
                note(
                  "Final channel record",
                  `Disclosure ${s.disclosed ? "recorded" : "none"}; no recorded charge.`,
                  "system",
                ),
              ]),
            )
          }
        >
          Read incident report
        </button>
      </footer>
    </section>
  );
}
