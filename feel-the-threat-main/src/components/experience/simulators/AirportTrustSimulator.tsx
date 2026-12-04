import { useState } from "react";
import { Plane, Wifi, Signal, ShieldCheck, DoorOpen, Smartphone, Radio } from "lucide-react";
import type { OutcomeType, ReplayEvent } from "@/lib/simulation-content";
import {
  airportTransition,
  initialAirport,
  airportOutcome,
  type AirportAction,
} from "@/lib/network-room-model";
import { note, replayEvents, type CaseEvent } from "@/lib/impersonation-model";
type Props = {
  onFlagDiscovered: (id: string) => void;
  onComplete: (outcome: OutcomeType, timeline: ReplayEvent[]) => void;
};
export function AirportTrustSimulator({ onFlagDiscovered, onComplete }: Props) {
  const [s, setS] = useState(initialAirport);
  const [settings, setSettings] = useState(false);
  const [history, setHistory] = useState<CaseEvent[]>([
    note(
      "Waiting at the terminal",
      "Two similar network names are available in this fictional airport.",
      "system",
    ),
  ]);
  const act = (a: AirportAction) => {
    const n = airportTransition(s, a);
    if (n === s) return;
    setS(n);
    const labels: Record<AirportAction, string> = {
      check: "Airport directory checked",
      "join-lookalike": "Unverified network selected",
      "join-verified": "Directory-listed network selected",
      cellular: "Cellular service selected",
      inspect: "Unexpected account request inspected",
      "sample-disclosure": "Fictional disclosure recorded",
      disconnect: "Disconnected",
      finish: "Connection review complete",
    };
    setHistory((h) => [
      ...h,
      note(
        labels[a],
        `Connection: ${n.connection}; sample disclosure: ${n.disclosed ? "recorded" : "none"}.`,
      ),
    ]);
    if (a === "check") onFlagDiscovered("airport-directory");
    if (a === "join-lookalike") onFlagDiscovered("airport-name");
    if (a === "inspect") onFlagDiscovered("airport-portal");
  };
  return (
    <section
      className="airport-exhibit v2-airport"
      data-story-phase={settings ? "settings" : "gate"}
    >
      <div className="airport-board">
        <Plane size={30} />
        <div>
          <small>FIELD CASE 21 · DEPARTURES / DELHI</small>
          <h2>{settings ? "Looking for a connection." : "Waiting at Gate 12."}</h2>
        </div>
        <span>
          GATE 12
          <br />
          13:15
        </span>
      </div>
      <div className="airport-stage">
        <div className="airport-terminal">
          <svg viewBox="0 0 420 220" role="img" aria-label="Fictional airport departure lounge">
            <rect width="420" height="220" fill="#b0ced7" />
            <path d="M0 167 H420 V220 H0Z" fill="#607b86" />
            <path
              d="M0 20 H420 M0 110 H420 M105 0 V167 M210 0 V167 M315 0 V167"
              stroke="#536f80"
              strokeWidth="7"
            />
            <path
              d="M35 130 Q95 105 181 119 L293 128 L332 113 L340 117 L324 139 H75Z"
              fill="#eff4ef"
              stroke="#6b8892"
            />
            <path
              d="M155 125 L190 89 L215 92 L201 131 M176 134 L216 150 L246 148 L205 130"
              fill="#e6eeee"
            />
            <path d="M22 185 H149 M264 185 H396" stroke="#263b4a" strokeWidth="15" />
            <path
              d="M36 179 V205 M135 179 V205 M278 179 V205 M382 179 V205"
              stroke="#344e5e"
              strokeWidth="5"
            />
            <path d="M0 0 H420 V13 H0Z" fill="#334a59" />
          </svg>
          <div className="airport-directory">
            <Radio />
            <div>
              <b>Terminal information desk</b>
              <p>Find the guest network listed by the terminal.</p>
              {s.checked && (
                <p className="network-ok">
                  Directory lists “Terminal Guest · A”; no unrelated account password required.
                </p>
              )}
            </div>
            <button type="button" disabled={s.checked || s.closed} onClick={() => act("check")}>
              Check airport directory
            </button>
          </div>
          <div className="airport-ticket">
            <span>BOARDING PASS / DEMO</span>
            <strong>DEL → BOM</strong>
            <small>Gate 12 · Fictional flight</small>
          </div>
        </div>
        <div className="airport-device">
          <div className="airport-device-bar">
            <Smartphone size={15} /> 13:15 <Signal size={15} />
          </div>
          {!settings ? (
            <div className="v2-airport-wait">
              <Plane size={42} />
              <h3>Before boarding</h3>
              <p>There is time to check messages on the sample phone.</p>
              <button type="button" onClick={() => setSettings(true)}>
                <Wifi /> Open network settings
              </button>
            </div>
          ) : (
            <>
              <h3>Wi-Fi</h3>
              <p>Available sample networks</p>
              <button
                type="button"
                disabled={s.closed || s.connection === "lookalike"}
                onClick={() => act("join-lookalike")}
              >
                <Wifi />
                <span>
                  Terminal Guest · B<small>Strong signal · Open</small>
                </span>
                <b>{s.connection === "lookalike" ? "Connected" : "Join"}</b>
              </button>
              <button
                type="button"
                disabled={!s.checked || s.closed || s.connection === "verified"}
                onClick={() => act("join-verified")}
              >
                <Wifi />
                <span>
                  Terminal Guest · A
                  <small>{s.checked ? "Directory confirmed" : "Check directory first"}</small>
                </span>
                <b>{s.connection === "verified" ? "Connected" : "Join"}</b>
              </button>
              <button
                type="button"
                disabled={s.closed || s.connection === "cellular"}
                onClick={() => act("cellular")}
              >
                <Signal />
                <span>
                  Mobile data<small>Separate connection</small>
                </span>
                <b>{s.connection === "cellular" ? "Active" : "Switch"}</b>
              </button>
              {s.connection === "lookalike" && (
                <article className="airport-portal">
                  <b>Unverified guest portal</b>
                  <p>Unexpected request for an unrelated account secret.</p>
                  <button
                    type="button"
                    disabled={s.inspected || s.closed}
                    onClick={() => act("inspect")}
                  >
                    Inspect requested information
                  </button>
                  {s.inspected && (
                    <p>
                      Account secret · not required by the directory-listed service. No entry field
                      exists.
                    </p>
                  )}
                  {s.inspected && (
                    <button
                      type="button"
                      disabled={s.disclosed || s.closed}
                      onClick={() => act("sample-disclosure")}
                    >
                      Model fictional disclosure
                    </button>
                  )}
                </article>
              )}
              <button
                type="button"
                disabled={s.connection === "none" || s.closed}
                onClick={() => act("disconnect")}
              >
                <DoorOpen /> Disconnect
              </button>
            </>
          )}
        </div>
      </div>
      <footer className="network-report" aria-live="polite">
        <ShieldCheck />
        <div>
          <b>Connection: {s.connection}</b>
          <p>
            Sample disclosure: {s.disclosed ? "Recorded — disconnecting does not undo it" : "None"}{" "}
            · actual account access not established.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            const n = airportTransition(s, "finish");
            onComplete(
              airportOutcome(n),
              replayEvents([
                ...history,
                note(
                  "Final connection record",
                  `Connection ${n.connection}; fictional disclosure ${n.disclosed ? "recorded" : "none"}.`,
                  "system",
                ),
              ]),
            );
          }}
        >
          Open incident report
        </button>
      </footer>
    </section>
  );
}
