import { useState } from "react";
import {
  Package,
  Truck,
  MapPin,
  ScanBarcode,
  CreditCard,
  FileCheck2,
  ShieldAlert,
  MessageSquare,
} from "lucide-react";
import type { OutcomeType, ReplayEvent } from "@/lib/simulation-content";
import {
  customsTransition,
  customsSnapshot,
  customsOutcome,
  type CustomsStage,
  type CustomsAction,
} from "@/lib/financial-room-model";
import { note, replayEvents, type CaseEvent } from "@/lib/impersonation-model";
type Props = {
  onFlagDiscovered: (id: string) => void;
  onComplete: (outcome: OutcomeType, timeline: ReplayEvent[]) => void;
};
export function CustomsDeliverySimulator({ onFlagDiscovered, onComplete }: Props) {
  const [stage, setStage] = useState<CustomsStage>("message");
  const [notice, setNotice] = useState(false);
  const [opened, setOpened] = useState(false);
  const [checked, setChecked] = useState(false);
  const [flags, setFlags] = useState<string[]>([]);
  const [history, setHistory] = useState<CaseEvent[]>([
    note("Unexpected customs notice", "A fictional delivery message claims a ₹15 fee.", "attacker"),
  ]);
  const record = (label: string, detail: string) => setHistory((h) => [...h, note(label, detail)]);
  const evidence = (id: string, label: string, detail: string) => {
    if (flags.includes(id)) return;
    setFlags((f) => [...f, id]);
    onFlagDiscovered(id);
    record(label, detail);
  };
  const act = (a: CustomsAction) => {
    const next = customsTransition(stage, a);
    if (next === stage) return;
    setStage(next);
    if (a === "open") {
      setOpened(true);
      record("Sample portal opened", "No information sent.");
    }
    if (a === "disclose")
      record("Sample card disclosure", "The fictional card-data specimen was shared.");
    if (a === "pay")
      record("Sample charge authorized", "₹15 illustrative charge recorded; parcel not released.");
    if (a === "close") record("Portal closed", "No information was disclosed.");
  };
  const snapshot = customsSnapshot(stage);
  const terminal = stage === "closed" || stage === "paid";
  const check = () => {
    setChecked(true);
    evidence(
      "customs-record",
      "Independent shipment record",
      "The known sample shipment has no recorded duty hold.",
    );
  };
  const finish = () =>
    onComplete(
      customsOutcome(stage, opened),
      replayEvents([
        ...history,
        note(
          "Case closed",
          `Sample card disclosure: ${snapshot.cardExposed ? "yes" : "no"}; charge ₹${snapshot.charge}; no parcel released by this flow.`,
          "system",
        ),
      ]),
    );
  return (
    <section className="customs-desk finance-exhibit v2-customs" data-story-phase={stage}>
      <header>
        <span className="finance-kicker">FIELD CASE / 12 · SMALL FEE, LARGE EXPOSURE</span>
        <h2>
          {terminal
            ? "The shipment record."
            : notice
              ? "A delivery interruption."
              : "Your parcel is in transit."}
        </h2>
        <p>Fictional parcel · shipping desk · no real postal service</p>
      </header>
      <div className="customs-grid">
        <div className="customs-shipment">
          <div className="customs-label">
            <Package />
            <b>SHIPMENT 9482 / DEMO</b>
            <small>Original parcel record</small>
          </div>
          <div className="customs-box" aria-hidden="true">
            <div className="customs-tape" />
            <div className="customs-stamp">
              <ScanBarcode />
              <span>DEMO ONLY</span>
            </div>
            <Package size={54} />
          </div>
          <div className="customs-route">
            <div>
              <Package />
              <span>Dispatched</span>
            </div>
            <div>
              <Truck />
              <span>In transit</span>
            </div>
            <div>
              <MapPin />
              <span>{checked ? "In transit" : "Unverified claim"}</span>
            </div>
          </div>
          <button type="button" onClick={check} disabled={checked}>
            <FileCheck2 /> {checked ? "Known record checked" : "Open independent tracking record"}
          </button>
          {checked && (
            <div className="customs-record" role="status">
              <b>Known shipment · in transit</b>
              <p>
                No duty hold or outstanding fee appears in the shipment record. Real fees must be
                checked with the carrier or customs through a known channel.
              </p>
            </div>
          )}
        </div>
        <div className="customs-papers">
          <article className="customs-message">
            {!notice && !terminal ? (
              <>
                <div className="v2-notice-pulse">
                  <MessageSquare size={32} />
                  <b>New shipment notification</b>
                </div>
                <button type="button" onClick={() => setNotice(true)}>
                  Read shipment notification
                </button>
              </>
            ) : (
              <>
                <MessageSquare />
                <span>UNVERIFIED MESSAGE</span>
                <h3>₹15 customs fee claimed</h3>
                <p>A message says a parcel cannot move until a small fee is paid.</p>
                <button
                  type="button"
                  onClick={() =>
                    evidence(
                      "customs-origin",
                      "Message origin inspected",
                      "The sample notice came from an unverified channel, not the independent tracking record.",
                    )
                  }
                >
                  Inspect notice origin
                </button>
                {stage === "message" && (
                  <button type="button" onClick={() => act("open")}>
                    Examine schematic fee request
                  </button>
                )}
              </>
            )}
          </article>
          {opened && (
            <article className="customs-portal">
              <span>FEE REQUEST / TRAINING</span>
              <h3>Claimed charge: ₹15</h3>
              <div className="customs-card-specimen">
                <CreditCard />
                <b>FICTIONAL CARD DATA</b>
                <small>Number · expiry · security code (labels only)</small>
              </div>
              <button
                type="button"
                onClick={() =>
                  evidence(
                    "customs-data",
                    "Data scope inspected",
                    "The small fee request asks for a complete card-data set.",
                  )
                }
              >
                Inspect requested data scope
              </button>
              {stage === "portal" && (
                <button type="button" onClick={() => act("disclose")}>
                  Model disclosure of sample card data
                </button>
              )}
              {stage === "disclosed" && (
                <>
                  <p role="status">
                    The training card record has already been disclosed. No charge has been recorded.
                  </p>
                  <button type="button" onClick={() => act("pay")}>
                    Model authorizing the ₹15 charge
                  </button>
                  <button type="button" onClick={finish}>
                    Stop after disclosure / review incident
                  </button>
                </>
              )}
              {stage === "paid" && <p>Charge recorded in the training ledger. Delivery status unchanged.</p>}
            </article>
          )}
          {!terminal && stage !== "disclosed" && (
            <button type="button" onClick={() => act("close")}>
              Close suspicious request without disclosure
            </button>
          )}
        </div>
      </div>
      {(terminal || stage === "disclosed") && (
        <>
          <div className="customs-audit">
            <ShieldAlert />
            <div>
              <span>DATA EXPOSURE</span>
              <strong>{snapshot.cardExposed ? "Sample disclosed" : "None"}</strong>
            </div>
            <div>
              <span>RECORDED CHARGE</span>
              <strong>₹{snapshot.charge}</strong>
            </div>
            <div>
              <span>PARCEL RELEASE</span>
              <strong>Not established</strong>
            </div>
            {terminal && (
              <button type="button" onClick={finish}>
                Review shipment incident
              </button>
            )}
          </div>
        </>
      )}
    </section>
  );
}
