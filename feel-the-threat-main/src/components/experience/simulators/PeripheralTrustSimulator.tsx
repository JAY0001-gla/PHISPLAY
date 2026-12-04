import { useState } from "react";
import {
  Usb,
  Monitor,
  ShieldCheck,
  ShieldAlert,
  ClipboardList,
  Cable,
  Lock,
  PackageCheck,
} from "lucide-react";
import type { OutcomeType, ReplayEvent } from "@/lib/simulation-content";
import {
  initialUsb,
  usbTransition,
  usbSnapshot,
  usbOutcome,
  type UsbAction,
} from "@/lib/device-room-model";
import { note, replayEvents, type CaseEvent } from "@/lib/impersonation-model";
type Props = {
  onFlagDiscovered: (id: string) => void;
  onComplete: (outcome: OutcomeType, timeline: ReplayEvent[]) => void;
};
export function PeripheralTrustSimulator({ onFlagDiscovered, onComplete }: Props) {
  const [s, setS] = useState(initialUsb);
  const [history, setHistory] = useState<CaseEvent[]>([
    note("Unknown peripheral found", "No physical device is accessed by this exhibit.", "system"),
  ]);
  const snap = usbSnapshot(s);
  const act = (a: UsbAction) => {
    const n = usbTransition(s, a);
    if (n === s) return;
    setS(n);
    const p = usbSnapshot(n);
    setHistory((h) => [
      ...h,
      note(
        a,
        `Port ${p.port}; ${p.recognition}; ${p.access}; historical grant ${p.pastGrant ? "yes" : "no"}.`,
      ),
    ]);
    if (a === "inspect") onFlagDiscovered("usb-origin");
    if (a === "recognize") onFlagDiscovered("usb-class");
    if (a === "report" || a === "disconnect" || a === "managed") onFlagDiscovered("usb-policy");
  };
  return (
    <section
      className="device-exhibit usb-exhibit v2-usb"
      data-story-phase={s.reported ? "isolated" : s.everConnected ? "device" : "object"}
    >
      <header>
        <span>FIELD CASE 28 / PERIPHERAL TRUST</span>
        <h2>
          {s.reported
            ? "The object is isolated."
            : s.connected
              ? "The port recognizes something."
              : "Something left in the lobby."}
        </h2>
        <p>08:30 · fictional office · no physical device access</p>
      </header>
      <div className="usb-workbench">
        <div className="usb-desk">
          <div className="usb-evidence-label">EVIDENCE / OFFICE LOBBY / 08:30</div>
          <svg
            viewBox="0 0 420 210"
            role="img"
            aria-label="Illustrated unknown USB device beside a fictional computer port"
          >
            <defs>
              <linearGradient id="usbmetal">
                <stop stopColor="#a8b1b5" />
                <stop offset=".5" stopColor="#e1ded1" />
                <stop offset="1" stopColor="#6c767e" />
              </linearGradient>
            </defs>
            <rect width="420" height="210" rx="9" fill="#352c26" />
            {[24, 65, 106, 147, 188].map((y) => (
              <path key={y} d={`M0 ${y} H420`} stroke="#8b6b4a" opacity=".2" />
            ))}
            <rect
              x="290"
              y="22"
              width="116"
              height="166"
              rx="8"
              fill="#222b2e"
              stroke="#788582"
              strokeWidth="3"
            />
            <rect x="298" y="87" width="25" height="35" rx="3" fill="#0e1417" stroke="#959d98" />
            <circle cx="386" cy="42" r="5" fill={s.connected ? "#e9ba70" : "#698e7b"} />
            <path d="M345 153 H395 M345 160 H395 M345 167 H395" stroke="#53615d" strokeWidth="3" />
            <g className="usb-object" transform={`translate(${s.connected ? 190 : 52} 83)`}>
              <rect x="91" y="7" width="42" height="28" rx="2" fill="url(#usbmetal)" />
              <rect x="2" width="100" height="42" rx="6" fill="#9d6b46" stroke="#e0b78b" />
              <rect x="11" y="8" width="62" height="26" rx="3" fill="#43392f" />
              <text x="42" y="24" fontSize="9" textAnchor="middle" fill="#f6deb3">
                FOUND
              </text>
              <circle cx="88" cy="21" r="4" fill="#e5c49b" />
            </g>
            <text x="15" y="196" fontSize="10" fill="#d2bb97">
              SCHEMATIC OBJECT · NO HARDWARE ACCESS
            </text>
          </svg>
          <div className="device-actions">
            <button disabled={s.examined} onClick={() => act("inspect")}>
              Inspect found object
            </button>
            <button disabled={s.everConnected || s.reported} onClick={() => act("connect")}>
              Model connection
            </button>
            <button disabled={!s.connected} onClick={() => act("disconnect")}>
              Disconnect model
            </button>
          </div>
          {s.examined && (
            <p>
              No owner or authorization is known. Appearance alone does not establish device
              function.
            </p>
          )}
        </div>
        <div className="usb-monitor">
          <div className="device-chrome">
            <Monitor size={16} /> PERIPHERAL CONTROL
          </div>
          <div className="usb-policy">
            <Lock />
            <b>Fictional device policy</b>
            <div className="device-actions">
              <button
                aria-pressed={s.policy === "managed"}
                disabled={s.everConnected || s.reported}
                onClick={() => act("managed")}
              >
                Managed / deny unknown
              </button>
              <button
                aria-pressed={s.policy === "unrestricted"}
                disabled={s.everConnected || s.reported}
                onClick={() => act("unrestricted")}
              >
                Unrestricted comparison
              </button>
            </div>
          </div>
          {(s.everConnected || s.reported) && (
            <div className="usb-flow">
              <div>
                <Usb />
                <b>Port</b>
                <small>{snap.port}</small>
              </div>
              <Cable />
              <div>
                <ClipboardList />
                <b>Recognition</b>
                <small>{s.recognized ? "Unapproved" : "Not evaluated"}</small>
              </div>
              <Cable />
              <div>
                {s.allowed ? <ShieldAlert /> : <ShieldCheck />}
                <b>Policy</b>
                <small>{snap.access}</small>
              </div>
            </div>
          )}
          <button disabled={!s.connected || s.recognized} onClick={() => act("recognize")}>
            Inspect modeled recognition
          </button>
          {s.recognized && (
            <p>
              USB peripherals can identify as different device classes; recognition is not proof of
              trust. No commands or payloads are modeled.
            </p>
          )}
          <button disabled={s.reported} onClick={() => act("report")}>
            <PackageCheck size={16} /> Hand to security / isolate sample
          </button>
        </div>
      </div>
      <footer className="device-report" aria-live="polite">
        <ShieldCheck />
        <div>
          <b>
            {snap.port} · {snap.access}
          </b>
          <p>
            Historical unrestricted grant: {s.everAllowed ? "recorded" : "none"}. Removing a device
            does not prove an actual computer is clean.
          </p>
        </div>
        <button
          onClick={() => {
            const n = usbTransition(s, "finish");
            onComplete(
              usbOutcome(n),
              replayEvents([
                ...history,
                note(
                  "Peripheral record closed",
                  `Past unrestricted grant: ${n.everAllowed ? "yes" : "no"}; no physical device or code accessed.`,
                  "system",
                ),
              ]),
            );
          }}
        >
          Open evidence file
        </button>
      </footer>
    </section>
  );
}
