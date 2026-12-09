import { useState } from "react";
import { Timer, MessageSquare, Lock, ShieldCheck, PhoneOff, Smartphone } from "lucide-react";
import type { OutcomeType, ReplayEvent } from "@/lib/simulation-content";
import {
  initialOtp,
  otpTransition,
  otpSnapshot,
  otpOutcome,
  type OtpAction,
} from "@/lib/human-room-model";
import { note, replayEvents, type CaseEvent } from "@/lib/impersonation-model";
type Props = {
  onFlagDiscovered: (id: string) => void;
  onComplete: (outcome: OutcomeType, timeline: ReplayEvent[]) => void;
};
export function OtpContextSimulator({ onFlagDiscovered, onComplete }: Props) {
  const [s, setS] = useState(initialOtp);
  const [answered, setAnswered] = useState(false);
  const [history, setHistory] = useState<CaseEvent[]>([
    note(
      "Authorization requested",
      "Unsolicited call and sample new-device authorization.",
      "system",
    ),
  ]);
  const act = (a: OtpAction) => {
    const n = otpTransition(s, a);
    if (n === s) return;
    setS(n);
    const info: Record<OtpAction, [string, string]> = {
      inspect: [
        "Purpose inspected",
        "The sample code concerns new-device access, not a cancellation.",
      ],
      verify: ["Known bank checked", "No visitor-initiated authorization."],
      advance: ["Time advanced", `${n.remaining} seconds remaining on sample request.`],
      share: [
        "Sample disclosure selected",
        "Potential authorization exposure; actual use not established.",
      ],
      end: ["Call ended", "No more disclosure on this call."],
    };
    setHistory((h) => [...h, note(...info[a])]);
    if (a === "inspect") onFlagDiscovered("otp-purpose");
    if (a === "verify") onFlagDiscovered("otp-independent");
    if (a === "advance" && n.expired) onFlagDiscovered("otp-expiry");
  };
  const snap = otpSnapshot(s);
  return (
    <section
      className="otp-exhibit v2-otp"
      data-story-phase={s.closed ? "review" : answered ? "call" : "ringing"}
    >
      <header>
        <span>EXHIBIT 18 / AUTHORIZATION CONTEXT</span>
        <h2>
          {s.closed
            ? "The call has ended."
            : answered
              ? "Sixty seconds."
              : "Your phone is ringing."}
        </h2>
        <p>Fictional incoming call · no actual code or phone access</p>
      </header>
      {!answered && !s.closed ? (
        <div className="v2-otp-ring">
          <div className="v2-notice-pulse">
            <PhoneOff size={45} />
            <b>Unknown caller</b>
          </div>
          <button
            type="button"
            onClick={() => {
              setAnswered(true);
              setHistory((h) => [
                ...h,
                note(
                  "Call answered",
                  "An unverified fictional call was opened; no disclosure occurred.",
                ),
              ]);
            }}
          >
            Answer training call
          </button>
          <button type="button" onClick={() => act("end")}>
            Decline incoming call
          </button>
        </div>
      ) : (
        <div className="otp-stage">
          <div className="otp-clock">
            <Timer size={30} />
            <svg viewBox="0 0 180 180" role="img" aria-label={`${s.remaining} seconds remaining`}>
              <circle cx="90" cy="90" r="76" fill="none" stroke="#344453" strokeWidth="7" />
              <circle
                cx="90"
                cy="90"
                r="76"
                fill="none"
                stroke="#f3b76a"
                strokeWidth="7"
                pathLength="60"
                strokeDasharray={`${s.remaining} 60`}
                transform="rotate(-90 90 90)"
              />
              <text
                x="90"
                y="104"
                fill="#ffdfad"
                textAnchor="middle"
                fontSize="59"
                fontFamily="monospace"
              >
                {String(s.remaining).padStart(2, "0")}
              </text>
              <text x="90" y="126" fill="#c8ad8e" textAnchor="middle" fontSize="10">
                SECONDS
              </text>
            </svg>
            <button type="button" disabled={s.expired || s.closed} onClick={() => act("advance")}>
              Advance 15 seconds
            </button>
            <small>Simulation clock · no real deadline</small>
          </div>
          <div className="otp-stack">
            <div className="otp-call">
              <PhoneOff size={20} />
              <div>
                <span>UNVERIFIED CALL · CASE SUMMARY</span>
                <p>A caller claims a bank security problem and requests a code.</p>
              </div>
            </div>
            <article className="otp-message">
              <MessageSquare size={23} />
              <span>INCOMING TRAINING AUTHORIZATION</span>
              <strong>••• •••</strong>
              <p>Code masked permanently. No input or copying.</p>
              <button type="button" disabled={s.inspected} onClick={() => act("inspect")}>
                Expand authorization context
              </button>
              {s.inspected && (
                <div className="otp-purpose">
                  <Lock size={20} />
                  <b>New-device sign-in</b>
                  <p>Not a transaction cancellation. You did not initiate this request.</p>
                </div>
              )}
            </article>
            <article className="otp-bank">
              <Smartphone size={22} />
              <span>INDEPENDENT BANK RECORD</span>
              <button type="button" disabled={s.verified} onClick={() => act("verify")}>
                Check own account
              </button>
              {s.verified && <p>You have no matching device request in the account record.</p>}
            </article>
          </div>
        </div>
      )}
      <div className="otp-outcome" aria-live="polite">
        {s.closed && (
          <>
            <ShieldCheck />
            <div>
              <b>{snap.authorization}</b>
              <p>Recorded charge: ₹{snap.cashOut}</p>
            </div>
          </>
        )}
        {s.closed ? (
          <button
            type="button"
            onClick={() =>
              onComplete(
                otpOutcome(s),
                replayEvents([
                  ...history,
                  note(
                    "Final authorization record",
                    `${snap.authorization}; no recorded charge.`,
                    "system",
                  ),
                ]),
              )
            }
          >
            Read incident report
          </button>
        ) : (
          <>
            <button
              type="button"
              disabled={!answered || !s.inspected || s.expired}
              onClick={() => act("share")}
            >
              Model sample disclosure
            </button>
            <button type="button" onClick={() => act("end")}>
              End call without disclosure
            </button>
          </>
        )}
      </div>
    </section>
  );
}
