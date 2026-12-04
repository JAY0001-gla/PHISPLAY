import { useState } from "react";
import { Ticket, FileSearch, ShieldCheck, Receipt, LockKeyhole } from "lucide-react";
import type { OutcomeType, ReplayEvent } from "@/lib/simulation-content";
import {
  initialPrize,
  prizeTransition,
  prizeSnapshot,
  prizeOutcome,
  type PrizeAction,
} from "@/lib/financial-escalation-model";
import { note, replayEvents, type CaseEvent } from "@/lib/impersonation-model";
type Props = {
  onFlagDiscovered: (id: string) => void;
  onComplete: (outcome: OutcomeType, timeline: ReplayEvent[]) => void;
};
const money = (n: number) => `₹${n.toLocaleString("en-IN")}`;
export function PrizeClaimSimulator({ onFlagDiscovered, onComplete }: Props) {
  const [s, setS] = useState(initialPrize);
  const [register, setRegister] = useState(false);
  const [evidence, setEvidence] = useState(false);
  const [history, setHistory] = useState<CaseEvent[]>([
    note(
      "Unexpected prize notice",
      "An unsolicited fictional notice claims a ₹25 lakh award.",
      "attacker",
    ),
  ]);
  const record = (label: string, detail: string) => setHistory((h) => [...h, note(label, detail)]);
  const act = (a: PrizeAction) => {
    const n = prizeTransition(s, a);
    if (n === s) return;
    setS(n);
    if (a === "open") {
      onFlagDiscovered("prize-fee");
      record("Claim inspected", "An upfront fee is requested; no prize verified.");
    }
    if (a === "verify") {
      onFlagDiscovered("prize-entry");
      record(
        "Entry register checked",
        "No entry or selection is recorded in the independent sample register.",
      );
    }
    if (a === "model-fee")
      record(
        "Illustrative fee recorded",
        `Cumulative outflow ${money(prizeSnapshot(n).paid)}; prize received ₹0.`,
      );
    if (a === "stop") record("Claim closed", "No further fees can be modeled in this run.");
  };
  const snap = prizeSnapshot(s);
  return (
    <section
      className="prize-exhibit v2-prize"
      data-story-phase={s.stopped ? "review" : s.opened ? "claim" : "sealed"}
    >
      <header>
        <span>FIELD CASE 14 / ADVANCE-FEE MANIPULATION</span>
        <h2>
          {s.stopped
            ? "The claim is closed."
            : s.opened
              ? "An award on paper."
              : "An envelope arrives."}
        </h2>
        <p>Fictional prize notice · local reconstruction</p>
      </header>
      <div className="prize-stage">
        <div className="prize-envelope">
          <Ticket size={34} />
          <span>UNSOLICITED NOTICE · RECONSTRUCTION</span>
          {s.opened ? (
            <>
              <div className="prize-amount">
                25<span>LAKH</span>
              </div>
              <p>Claimed KBC-themed lottery award. No actual show affiliation.</p>
            </>
          ) : (
            <div className="v2-sealed-envelope" aria-hidden="true">
              <Ticket size={44} />
              <span>SEALED SAMPLE NOTICE</span>
            </div>
          )}
          <button type="button" disabled={s.opened || s.stopped} onClick={() => act("open")}>
            {s.opened ? "Claim record opened" : "Open case envelope"}
          </button>
          {s.opened && (
            <div className="prize-insert">
              <Receipt size={18} />
              <b>Advance-fee record</b>
              <p>
                {s.fees === 0
                  ? "First requested fee"
                  : s.fees === 1
                    ? "Additional requested fee"
                    : "No prize delivered in this scenario"}
              </p>
              {snap.nextFee !== null && <strong>{money(snap.nextFee)}</strong>}
              <button
                type="button"
                disabled={s.stopped || snap.nextFee === null}
                onClick={() => act("model-fee")}
              >
                Model fee outflow
              </button>
            </div>
          )}
        </div>
        <div className="prize-register">
          <FileSearch size={27} />
          <span>INDEPENDENT ENTRY REGISTER</span>
          <h3>Independent entry record</h3>
          {!register && !s.stopped ? (
            <button
              type="button"
              onClick={() => {
                setRegister(true);
                act("verify");
              }}
            >
              Check sample entry record
            </button>
          ) : (
            <p>
              {s.verified
                ? "No matching entry in this fictional record."
                : "Entry was not checked during this run."}
            </p>
          )}
          {s.verified && (
            <div className="prize-no-entry">
              <LockKeyhole size={18} /> No entry or selection recorded.
            </div>
          )}
          {(s.opened || s.stopped) && (
            <>
              <div className="prize-receipts">
                <span>FEE RECORDS / NOT PAYMENT INSTRUCTIONS</span>
                {[25000, 45000].map((v, i) => (
                  <div key={v} className={s.fees > i ? "posted" : ""}>
                    <small>Record 0{i + 1}</small>
                    <b>{money(v)}</b>
                    <em>{s.fees > i ? "Outflow modeled" : "Not paid"}</em>
                  </div>
                ))}
                <button
                  type="button"
                  disabled={evidence}
                  onClick={() => {
                    setEvidence(true);
                    onFlagDiscovered("prize-sunk-cost");
                    record(
                      "Fee history compared",
                      "Paying one fee does not establish a right to a prize.",
                    );
                  }}
                >
                  Compare cumulative fees
                </button>
                {evidence && (
                  <p>
                    Previous expenditure is not a reason to send more money. Each new outflow is a
                    separate decision.
                  </p>
                )}
              </div>
            </>
          )}
        </div>
      </div>
      {s.stopped && (
        <>
          <div className="prize-ledger" aria-live="polite">
            <div>
              <span>Claimed award</span>
              <b>{money(snap.promised)}</b>
            </div>
            <div>
              <span>Actual prize received</span>
              <b>{money(snap.received)}</b>
            </div>
            <div>
              <span>Cumulative sample outflow</span>
              <b>{money(snap.paid)}</b>
            </div>
          </div>
        </>
      )}
      <footer>
        <ShieldCheck size={20} />
        <p>Fictional case. No real lottery ticket, contact, claim or payment.</p>
        {s.stopped ? (
          <button
            type="button"
            onClick={() =>
              onComplete(
                prizeOutcome(s),
                replayEvents([
                  ...history,
                  note(
                    "Final claim ledger",
                    `Fees ${money(snap.paid)}; prize received ${money(snap.received)}.`,
                    "system",
                  ),
                ]),
              )
            }
          >
            Review claim history
          </button>
        ) : (
          <button type="button" onClick={() => act("stop")}>
            Close claim / stop fees
          </button>
        )}
      </footer>
    </section>
  );
}
