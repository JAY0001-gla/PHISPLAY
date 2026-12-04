import { useState } from "react";
import { Lightbulb, Receipt, Clock, AlertTriangle, CheckCircle } from "lucide-react";
import type { OutcomeType, ReplayEvent } from "@/lib/simulation-content";
import {
  initialUtility,
  utilityTransition,
  utilitySnapshot,
  utilityOutcome,
  type UtilityAction,
} from "@/lib/human-room-model";
import { note, replayEvents, type CaseEvent } from "@/lib/impersonation-model";
type Props = {
  onFlagDiscovered: (id: string) => void;
  onComplete: (outcome: OutcomeType, timeline: ReplayEvent[]) => void;
};
export function UtilityPressureSimulator({ onFlagDiscovered, onComplete }: Props) {
  const [s, setS] = useState(initialUtility);
  const [notice, setNotice] = useState(false);
  const [history, setHistory] = useState<CaseEvent[]>([
    note("Evening warning", "Unexpected fictional cutoff notice.", "system"),
  ]);
  const act = (a: UtilityAction) => {
    const n = utilityTransition(s, a);
    if (n === s) return;
    setS(n);
    const info: Record<UtilityAction, [string, string]> = {
      inspect: ["Warning inspected", "The claimed deadline is not an official record."],
      check: ["Original bill opened", "No amount due or scheduled cutoff in this case."],
      advance: [
        "Simulation clock advanced",
        `${n.remaining} seconds on claimed deadline; power still on.`,
      ],
      "model-fee": ["Sample fee recorded", "₹4,200 outflow; no actual utility balance settled."],
      stop: ["Warning dismissed", "No further fee can be authorized."],
    };
    setHistory((h) => [...h, note(...info[a])]);
    if (a === "inspect") onFlagDiscovered("utility-claim");
    if (a === "check") onFlagDiscovered("utility-bill");
    if (a === "advance" && n.remaining === 0) onFlagDiscovered("utility-deadline");
  };
  const snap = utilitySnapshot(s);
  return (
    <section
      className="utility-exhibit v2-utility"
      data-story-phase={s.closed ? "review" : notice ? "warning" : "home"}
    >
      <header>
        <span>EXHIBIT 19 · 20:45 · THE LIGHTS ARE ON</span>
        <h2>
          {s.closed
            ? "The lights are still on."
            : notice
              ? "An unexpected warning."
              : "A quiet evening at home."}
        </h2>
        <p>20:45 · illustrated home · fictional service</p>
      </header>
      <div className="utility-house">
        <div className="utility-scene">
          <svg
            viewBox="0 0 480 230"
            role="img"
            aria-label="Illustrated home at night with lit windows"
          >
            <rect width="480" height="230" fill="#121b2c" />
            <circle cx="400" cy="38" r="21" fill="#e5dfb2" />
            <path d="M0 180Q90 140 170 177T360 170T480 165V230H0Z" fill="#142824" />
            <path d="M103 106L232 28L360 106Z" fill="#2b3a4a" />
            <rect x="125" y="102" width="215" height="105" fill="#574d45" />
            <rect x="146" y="123" width="55" height="48" fill="#ffce7c" />
            <rect x="265" y="123" width="55" height="48" fill="#ffce7c" />
            <path
              d="M174 123V171 M146 147H201 M292 123V171 M265 147H320"
              stroke="#7e644b"
              strokeWidth="3"
            />
            <rect x="216" y="141" width="34" height="66" fill="#292d36" />
            <path d="M125 207H340" stroke="#9a8566" strokeWidth="4" />
            <circle cx="173" cy="147" r="45" fill="#f6b75e" opacity=".1" />
            <circle cx="292" cy="147" r="45" fill="#f6b75e" opacity=".1" />
          </svg>
          <div className="utility-meter">
            <Lightbulb size={26} />
            <div>
              <span>SIMULATED SERVICE</span>
              <b>POWER ON</b>
            </div>
            <span className="utility-dot" />
          </div>
        </div>
        <article className="utility-warning">
          {!notice && !s.closed ? (
            <>
              <div className="v2-notice-pulse">
                <AlertTriangle size={34} />
                <b>New message</b>
              </div>
              <button
                type="button"
                onClick={() => {
                  setNotice(true);
                  act("inspect");
                }}
              >
                Open utility notification
              </button>
            </>
          ) : (
            <>
              <AlertTriangle />
              <span>UNVERIFIED NOTICE</span>
              <h3>Claimed disconnection</h3>
              <div className="utility-time">
                <Clock size={20} />
                {Math.floor(s.remaining / 60)}:{String(s.remaining % 60).padStart(2, "0")}
              </div>
              <p>Claimed fee ₹4,200. No independent record attached.</p>
              <button type="button" disabled={s.inspected} onClick={() => act("inspect")}>
                Inspect warning
              </button>
              <button
                type="button"
                disabled={s.remaining === 0 || s.closed}
                onClick={() => act("advance")}
              >
                Advance one simulated minute
              </button>
              {s.remaining === 0 && (
                <p className="utility-expired">
                  Claimed deadline passed. The fictional lights remain on.
                </p>
              )}
            </>
          )}
        </article>
        <article className="utility-bill">
          <Receipt size={29} />
          <span>ORIGINAL UTILITY STATEMENT</span>
          <h3>Account 042 · sample</h3>
          <button type="button" disabled={s.checked} onClick={() => act("check")}>
            Open independent statement
          </button>
          {s.checked && (
            <>
              <div>
                <span>Amount due</span>
                <b>₹0</b>
              </div>
              <div>
                <span>Disconnection</span>
                <b>Not scheduled</b>
              </div>
              <CheckCircle size={24} />
            </>
          )}
        </article>
      </div>
      <div className="utility-footer">
        {s.closed && (
          <div>
            <span>Sample cash outflow</span>
            <b>₹{snap.cashOut.toLocaleString("en-IN")}</b>
          </div>
        )}
        {s.closed ? (
          <button
            type="button"
            onClick={() =>
              onComplete(
                utilityOutcome(s),
                replayEvents([
                  ...history,
                  note(
                    "Service reconstruction",
                    `Cash outflow ₹${snap.cashOut}; sample power remained on.`,
                    "system",
                  ),
                ]),
              )
            }
          >
            Compare claim and reality
          </button>
        ) : (
          <>
            <button
              type="button"
              disabled={!notice || !s.inspected || s.remaining === 0}
              onClick={() => act("model-fee")}
            >
              Model unverified fee
            </button>
            <button type="button" onClick={() => act("stop")}>
              Dismiss warning
            </button>
          </>
        )}
      </div>
    </section>
  );
}
