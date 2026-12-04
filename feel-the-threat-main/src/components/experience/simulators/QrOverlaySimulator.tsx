import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Coffee,
  Layers,
  Receipt,
  ScanLine,
  Smartphone,
  Store,
  TriangleAlert,
} from "lucide-react";
import type { OutcomeType, ReplayEvent } from "@/lib/simulation-content";
import {
  initialQr,
  qrTransition,
  qrSnapshot,
  qrOutcome,
  type QrAction,
} from "@/lib/financial-room-model";
import { note, replayEvents, type CaseEvent } from "@/lib/impersonation-model";
import "../../../styles/qr-counter-story.css";

type Props = {
  onFlagDiscovered: (id: string) => void;
  onComplete: (outcome: OutcomeType, timeline: ReplayEvent[]) => void;
};
type Scene = "order" | "counter" | "scanner" | "receipt" | "reconcile";

export function QrOverlaySimulator({ onFlagDiscovered, onComplete }: Props) {
  const [state, setState] = useState(initialQr);
  const [scene, setScene] = useState<Scene>("order");
  const [events, setEvents] = useState<CaseEvent[]>([
    note("Counter encounter", "A fictional tea stall presents an order costing ₹150.", "system"),
  ]);
  const [flags, setFlags] = useState<string[]>([]);
  const record = (label: string, detail: string) => setEvents((e) => [...e, note(label, detail)]);
  const evidence = (id: string, label: string, detail: string) => {
    if (flags.includes(id)) return;
    setFlags((f) => [...f, id]);
    onFlagDiscovered(id);
    record(label, detail);
  };
  const ledger = qrSnapshot(state);
  const terminal = state.stopped || state.paid !== "none";
  const act = (a: QrAction) => {
    const next = qrTransition(state, a);
    if (next === state) return;
    setState(next);
    if (a === "inspect")
      evidence(
        "f-qr-overlay",
        "Sticker layers",
        "A separate paper label covers an older merchant stand.",
      );
    if (a === "scan") {
      setScene("scanner");
      record("Sample scan", "Schematic recipient preview opened; no money moved.");
    }
    if (a === "confirm-merchant")
      evidence(
        "f-qr-merchant",
        "Merchant confirmation",
        "An independent fictional merchant register was checked.",
      );
    if (a === "select-merchant") {
      setScene("scanner");
      record("Verified recipient selected", "The independently confirmed merchant was selected.");
    }
    if (a === "pay") {
      setScene("receipt");
      record(
        "Fictional payment",
        next.paid === "merchant"
          ? "₹150 reached the expected merchant."
          : "₹150 reached the unverified sample recipient.",
      );
    }
    if (a === "stop") {
      setScene("receipt");
      record("Payment stopped", "No fictional transfer was made.");
    }
  };
  const scan = () => {
    if (terminal) return;
    if (state.recipient === "unverified") {
      setScene("scanner");
      return;
    }
    act("scan");
  };
  const selectMerchant = () => {
    if (terminal || !state.confirmed) return;
    if (state.recipient === "merchant") {
      setScene("scanner");
      return;
    }
    act("select-merchant");
  };
  const reconcile = () => {
    evidence(
      "f-qr-ledger",
      "Reconciled records",
      "Payer debited ₹" + ledger.debited + "; merchant received ₹" + ledger.merchantReceived + ".",
    );
    setScene("reconcile");
  };
  const finish = () =>
    onComplete(
      qrOutcome(state),
      replayEvents([
        ...events,
        note(
          "Case closed",
          "Merchant received ₹" +
            ledger.merchantReceived +
            "; original bill due ₹" +
            ledger.billDue +
            ".",
          "system",
        ),
      ]),
    );
  return (
    <section className="qr-market finance-exhibit qr-story" data-qr-scene={scene}>
      <div className="qrs-shop">
        <div className="qrs-awning" aria-hidden="true" />
        <header className="qrs-heading">
          <span className="finance-kicker">EVENING MARKET / 18:45</span>
          <h2>
            {scene === "order"
              ? "One more chai."
              : scene === "counter"
                ? "At the counter."
                : scene === "scanner"
                  ? "Check the recipient."
                  : scene === "receipt"
                    ? "Has the bill been settled?"
                    : "Two separate records."}
          </h2>
          <p>
            {scene === "order"
              ? "A familiar stop on the way home."
              : "A fictional shop encounter. No camera, payment app or real money is connected."}
          </p>
        </header>
        <div className="qr-stall-sign">
          <Coffee />
          <strong>SHARMA TEA STALL</strong>
          <span>CHAI • BUN MASKA • TAKEAWAY</span>
        </div>
        <div className="qrs-shelf" aria-hidden="true">
          <div className="qrs-jars">
            <i />
            <i />
            <i />
          </div>
          <div className="qrs-kettle">
            <Coffee size={32} />
          </div>
          <div className="qrs-menu-board">
            <b>Today's menu</b>
            <span>Chai</span>
            <span>Bun maska</span>
            <span>Evening special</span>
          </div>
        </div>
        {scene === "order" ? (
          <div className="qrs-order">
            <div className="qrs-bill">
              <span>ORDER 042</span>
              <h3>Tea &amp; bun-maska</h3>
              <strong>₹150</strong>
              <div className="qrs-order-lines">
                <span>Evening order</span>
                <span>Sample bill</span>
              </div>
            </div>
            <div className="qrs-served">
              <div className="qr-cup" aria-hidden="true">
                <i />
                <i />
                <i />
                <Coffee size={48} />
              </div>
              <div className="qrs-plate" aria-hidden="true">
                <i />
                <i />
              </div>
            </div>
            <div className="qrs-dialogue">
              <Store size={24} />
              <div>
                <b>Shopkeeper</b>
                <p>“Counter par payment kar dena.”</p>
                <small>Please settle the bill at the counter.</small>
              </div>
            </div>
            <button
              className="qrs-primary"
              type="button"
              onClick={() => {
                record("Order accepted", "A sample bill for ₹150 was accepted.");
                setScene("counter");
              }}
            >
              Walk to payment counter <ArrowRight />
            </button>
          </div>
        ) : (
          <div className={"qrs-counter-layout " + (scene === "reconcile" ? "qrs-reconciled" : "")}>
            <div className="qrs-counter-side">
              <div className="qr-menu">
                <span>ORDER 042</span>
                <b>Tea &amp; bun-maska</b>
                <strong>₹150</strong>
                <small>Original fictional bill</small>
              </div>
              <div className="qr-wood">
                <div className="qr-cup" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                  <Coffee size={48} />
                </div>
                <button
                  type="button"
                  className="qrs-stand-button"
                  onClick={() => act("inspect")}
                  disabled={state.inspected}
                  aria-label={state.inspected ? "Sticker layer inspected" : "Inspect sticker edge"}
                >
                  <span className="qr-stand">
                    <span>MERCHANT STAND / SCHEMATIC</span>
                    <span className="qr-base">
                      <Store size={36} />
                      <b>TEA STALL</b>
                    </span>
                    <span className={"qr-sticker " + (state.inspected ? "lifted" : "")}>
                      <Layers size={27} />
                      <b>PAYMENT LABEL</b>
                      <small>NOT SCANNABLE</small>
                    </span>
                  </span>
                </button>
              </div>
              {state.inspected && (
                <p className="qr-paper-note" role="status">
                  A separate label covers the older stand. This is a reason to verify the recipient.
                </p>
              )}
              <div className="qrs-dialogue">
                <Store size={24} />
                <div>
                  <b>Shopkeeper</b>
                  <p>
                    {scene === "receipt" || scene === "reconcile"
                      ? state.paid === "merchant"
                        ? "“Payment received.”"
                        : state.paid === "unverified"
                          ? "“I haven't received it.”"
                          : "“Your bill is still due.”"
                      : "“Your bill is ₹150.”"}
                  </p>
                </div>
              </div>
              {!terminal && (
                <div className="qrs-actions">
                  <button
                    type="button"
                    onClick={() => act("confirm-merchant")}
                    disabled={state.confirmed}
                  >
                    <Store />{" "}
                    {state.confirmed ? "Merchant confirmed" : "Ask merchant / check register"}
                  </button>
                  {state.confirmed && (
                    <p className="qr-paper-note">
                      Independent register: <b>TEA-STALL-DEMO</b>
                    </p>
                  )}
                  <button type="button" onClick={scan}>
                    <ScanLine /> Model scanning top label
                  </button>
                  {state.confirmed && (
                    <button type="button" onClick={selectMerchant}>
                      <CheckCircle2 /> Use confirmed merchant directly
                    </button>
                  )}
                </div>
              )}
            </div>
            <div className="qr-pocket">
              {scene === "counter" && (
                <div className="qrs-ready">
                  <Smartphone size={40} />
                  <h3>Payment counter</h3>
                  <p>Inspect the stand, ask the merchant or open the sample recipient preview.</p>
                </div>
              )}
              {scene === "scanner" && !terminal && (
                <div className="qr-phone qrs-phone-enter">
                  <div className="qr-phone-top">
                    <Smartphone size={15} /> LOCAL PAYMENT MODEL <span>6:46</span>
                  </div>
                  <div className="qr-phone-content">
                    <span>RECIPIENT PREVIEW</span>
                    <h3>₹150</h3>
                    <p>
                      To:{" "}
                      <b>{state.recipient === "merchant" ? "TEA-STALL-DEMO" : "UNVERIFIED-DEMO"}</b>
                    </p>
                    <div className="qrs-payment-note">
                      No payment has been made. This is a fixed fictional recipient, not a payment
                      address.
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        evidence(
                          "f-qr-receiver",
                          "Recipient inspected",
                          "The sample recipient was compared with the merchant name.",
                        )
                      }
                    >
                      <Receipt /> Inspect displayed recipient
                    </button>
                    {flags.includes("f-qr-receiver") && (
                      <p role="status">
                        {state.recipient === "merchant"
                          ? "Matches the independent merchant record."
                          : "The sample recipient differs from the stall record."}
                      </p>
                    )}
                    {state.confirmed && (
                      <button type="button" onClick={selectMerchant}>
                        <CheckCircle2 /> Select confirmed merchant
                      </button>
                    )}
                    <button type="button" onClick={() => act("pay")}>
                      Model sending ₹150 <ArrowRight />
                    </button>
                    <button type="button" onClick={() => setScene("counter")}>
                      <ArrowLeft /> Return to counter
                    </button>
                    <button type="button" onClick={() => act("stop")}>
                      Cancel payment
                    </button>
                  </div>
                </div>
              )}
              {(scene === "receipt" || scene === "reconcile") && (
                <div className="qr-phone qrs-phone-enter">
                  <div className="qr-phone-top">
                    <Receipt size={15} /> LOCAL TRANSACTION RECORD
                  </div>
                  <div className="qr-phone-content" aria-live="polite">
                    <span>
                      {state.paid === "none" ? "NO TRANSFER RECORDED" : "SAMPLE TRANSFER RECORDED"}
                    </span>
                    {state.paid !== "none" && <CheckCircle2 size={36} />}
                    <h3>−₹{ledger.debited}</h3>
                    <p>
                      {state.paid === "none"
                        ? "No transfer recorded"
                        : "Recipient: " +
                          (state.paid === "merchant" ? "TEA-STALL-DEMO" : "UNVERIFIED-DEMO")}
                    </p>
                    <p className="qrs-payment-note">
                      The payer record does not by itself establish merchant receipt.
                    </p>
                    <button type="button" onClick={reconcile}>
                      <Receipt /> Compare merchant receipt
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
      {terminal && scene === "reconcile" && (
        <div className="qr-reconcile qrs-receipt" role="status">
          <div>
            <span>PAYER RECORD</span>
            <strong>₹{ledger.debited}</strong>
            <small>Debited</small>
          </div>
          <div>
            <span>MERCHANT RECORD</span>
            <strong>₹{ledger.merchantReceived}</strong>
            <small>Received</small>
          </div>
          <div>
            <span>ORIGINAL BILL</span>
            <strong>₹{ledger.billDue}</strong>
            <small>Still due</small>
          </div>
          <p>
            {state.paid === "unverified" ? (
              <>
                <TriangleAlert /> The transfer did not settle the merchant's bill.
              </>
            ) : (
              <>
                <CheckCircle2 /> No sample funds went to the unverified recipient.
              </>
            )}
          </p>
          <button type="button" onClick={finish}>
            Close counter / reconstruct incident
          </button>
        </div>
      )}
      <footer className="qrs-footer">
        <span>LOCAL FICTION · NO SCANNABLE QR OR REAL PAYMENT</span>
        {!terminal && (
          <button type="button" onClick={() => act("stop")}>
            Settle later / stop simulation
          </button>
        )}
        {terminal && scene !== "reconcile" && (
          <button type="button" onClick={reconcile}>
            Close counter / reconstruct incident
          </button>
        )}
      </footer>
    </section>
  );
}
