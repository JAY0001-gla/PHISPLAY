import { useState } from "react";
import {
  ArrowDownLeft,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bell,
  CheckCircle2,
  Clock3,
  PackageCheck,
  Receipt,
  ShieldCheck,
  Wallet,
} from "lucide-react";
import type { OutcomeType, ReplayEvent } from "@/lib/simulation-content";
import {
  refundTransition,
  refundSnapshot,
  refundOutcome,
  type RefundStage,
  type RefundAction,
} from "@/lib/financial-room-model";
import { note, replayEvents, type CaseEvent } from "@/lib/impersonation-model";
import "../../../styles/refund-story.css";

type Props = {
  onFlagDiscovered: (id: string) => void;
  onComplete: (outcome: OutcomeType, timeline: ReplayEvent[]) => void;
};
type Screen = "return" | "notice" | "request" | "authorize" | "order" | "statement" | "reconcile";
const money = (value: number) => "₹" + value.toLocaleString("en-IN");

export function RefundGhostSimulator({ onFlagDiscovered, onComplete }: Props) {
  const [stage, setStage] = useState<RefundStage>("notice");
  const [screen, setScreen] = useState<Screen>("return");
  const [returnTo, setReturnTo] = useState<Screen>("notice");
  const [reviewed, setReviewed] = useState(false);
  const [order, setOrder] = useState(false);
  const [direction, setDirection] = useState(false);
  const [history, setHistory] = useState<CaseEvent[]>([
    note(
      "Returned headphones",
      "A fictional order was returned; the retailer has not yet issued a refund.",
      "system",
    ),
  ]);
  const record = (label: string, detail: string) => setHistory((h) => [...h, note(label, detail)]);
  const snap = refundSnapshot(stage);
  const terminal = stage === "authorized" || stage === "declined" || stage === "expired";
  const act = (action: RefundAction) => {
    const next = refundTransition(stage, action);
    if (next === stage) return;
    setStage(next);
    if (action === "review") {
      setReviewed(true);
      record(
        "Collect request reviewed",
        "The visitor opened an outgoing authorization preview; no debit occurred.",
      );
      setScreen("authorize");
    }
    if (action === "authorize") {
      record(
        "Sample debit authorized",
        "A fictional ₹2,499 debit is recorded; no refund credit arrived.",
      );
      setScreen("statement");
    }
    if (action === "decline") {
      record("Request declined", "No debit was authorized.");
      setScreen("statement");
    }
    if (action === "expire") {
      onFlagDiscovered("refund-expiry");
      record("Request expired", "The sample time advanced without authorizing a debit.");
      setScreen("statement");
    }
  };
  const inspectOrder = () => {
    if (!order) {
      setOrder(true);
      onFlagDiscovered("refund-order");
      record(
        "Original order checked",
        "The independent fictional retailer still shows refund pending.",
      );
    }
    if (screen !== "order") {
      setReturnTo(screen);
      setScreen("order");
    }
  };
  const inspectDirection = () => {
    if (direction) return;
    setDirection(true);
    onFlagDiscovered("refund-direction");
    record(
      "Payment direction inspected",
      "A collect approval is an outgoing payment, not an incoming refund.",
    );
  };
  const finish = () =>
    onComplete(
      refundOutcome(stage, reviewed),
      replayEvents([
        ...history,
        note(
          "Ledger closed",
          "Closing balance " + money(snap.balance) + "; no refund credit recorded.",
          "system",
        ),
      ]),
    );
  const openNotice = () => {
    record("Refund message opened", "The sample notice was read; no money moved.");
    setScreen("notice");
  };
  const settle = () => setScreen("reconcile");
  const headline =
    screen === "return"
      ? "Waiting for your refund."
      : screen === "notice"
        ? "A new notification."
        : screen === "order"
          ? "The original order."
          : screen === "statement"
            ? "What actually moved?"
            : screen === "reconcile"
              ? "One claim. Two records."
              : "A payment decision.";
  return (
    <section className="rg-story" data-refund-screen={screen}>
      <div className="rg-world">
        <header className="rg-heading">
          <div>
            <span className="rg-kicker">RETURN DESK / LOCAL FICTION</span>
            <h2>{headline}</h2>
          </div>
          <span className="rg-time">
            <Clock3 size={16} /> 14:28
          </span>
        </header>
        <div className="rg-layout">
          <aside className="rg-physical">
            <div className="rg-parcel-scene" aria-hidden="true">
              <div className="rg-light" />
              <div className="rg-box">
                <div className="rg-flap rg-flap-left" />
                <div className="rg-flap rg-flap-right" />
                <div className="rg-headphones">
                  <i />
                  <b />
                  <span />
                </div>
                <div className="rg-box-front">
                  <span>RETURN / SAMPLE ORDER</span>
                  <i />
                  <i />
                  <i />
                </div>
              </div>
              <div className="rg-envelope">
                <span>RETURN RECEIPT</span>
                <i />
                <i />
                <i />
                <i />
              </div>
            </div>
            <div className="rg-order-ticket">
              <PackageCheck size={27} />
              <div>
                <small>ORIGINAL ORDER · RETURNED</small>
                <h3>Wireless headphones</h3>
              </div>
              <strong>₹2,499</strong>
              <div className="rg-ticket-bottom">
                <span>Item returned</span>
                <span>Refund pending</span>
              </div>
            </div>
            {screen !== "order" && (
              <button className="rg-paper-button" type="button" onClick={inspectOrder}>
                <Receipt size={18} /> Open independent refund status <ArrowRight size={17} />
              </button>
            )}
            <p className="rg-physical-caption">
              Your original order and a new payment request are separate records.
            </p>
          </aside>
          <div className="rg-screen" key={screen}>
            {screen === "return" && (
              <div className="rg-idle">
                <span className="rg-screen-tag">
                  <PackageCheck size={18} /> AFTER THE RETURN
                </span>
                <div className="rg-return-mark">
                  <PackageCheck size={52} />
                </div>
                <h3>Return collected</h3>
                <p>The fictional headphones have been returned. You are waiting for the refund.</p>
                <button className="rg-notice" type="button" onClick={openNotice}>
                  <Bell size={23} />
                  <span>
                    <small>NEW SAMPLE NOTIFICATION</small>
                    <b>Refund message · ₹2,499</b>
                    <span>Tap to read</span>
                  </span>
                  <ArrowRight size={18} />
                </button>
                <button className="rg-secondary" type="button" onClick={() => act("decline")}>
                  Decline request
                </button>
              </div>
            )}
            {screen === "notice" && (
              <div className="rg-app">
                <div className="rg-apphead">
                  <Bell size={22} />
                  <div>
                    <b>Notifications</b>
                    <small>FICTIONAL MESSAGE</small>
                  </div>
                </div>
                <div className="rg-message">
                  <span>UNVERIFIED SAMPLE SENDER</span>
                  <h3>Refund update</h3>
                  <p>
                    A message claims the ₹2,499 refund is waiting. A separate wallet request
                    appears.
                  </p>
                </div>
                <div className="rg-amount">
                  <small>CLAIMED REFUND</small>
                  <strong>₹2,499</strong>
                </div>
                <button
                  className="rg-primary"
                  type="button"
                  onClick={() => {
                    record(
                      "Wallet request opened",
                      "The separate sample request was opened; no debit occurred.",
                    );
                    setScreen("request");
                  }}
                >
                  Open wallet request <ArrowRight size={18} />
                </button>
                <button className="rg-secondary" type="button" onClick={inspectOrder}>
                  Check original order instead
                </button>
                <button className="rg-secondary" type="button" onClick={() => act("decline")}>
                  Decline request
                </button>
              </div>
            )}
            {screen === "request" && (
              <div className="rg-app">
                <div className="rg-apphead">
                  <Wallet size={23} />
                  <div>
                    <b>Sample wallet</b>
                    <small>LOCAL TRANSACTION MODEL</small>
                  </div>
                </div>
                <div className="rg-amount">
                  <small>AVAILABLE BALANCE</small>
                  <strong>{money(snap.balance)}</strong>
                </div>
                <div className="rg-request">
                  <small>INCOMING COLLECT REQUEST</small>
                  <h3>₹2,499</h3>
                  <p>
                    From an unverified fictional sender. Review the purpose before making any
                    decision.
                  </p>
                </div>
                <button className="rg-primary" type="button" onClick={() => act("review")}>
                  Review collect request
                </button>
                <button className="rg-secondary" type="button" onClick={() => act("decline")}>
                  Decline request
                </button>
                <button className="rg-secondary" type="button" onClick={() => act("expire")}>
                  <Clock3 size={17} /> Advance sample time to expiry
                </button>
              </div>
            )}
            {screen === "authorize" && (
              <div className="rg-app">
                <div className="rg-apphead">
                  <Wallet size={23} />
                  <div>
                    <b>Review authorization</b>
                    <small>LOCAL TRANSACTION MODEL</small>
                  </div>
                </div>
                <div className="rg-request rg-outgoing">
                  <ArrowUpRight size={34} />
                  <small>OUTGOING PAYMENT</small>
                  <h3>−₹2,499</h3>
                  <p>
                    Authorizing this sample request moves fictional money out of your wallet. It
                    does not receive a refund.
                  </p>
                </div>
                <button
                  className="rg-secondary"
                  type="button"
                  onClick={inspectDirection}
                  disabled={direction}
                >
                  Compare credit and debit
                </button>
                {direction && (
                  <div className="rg-direction">
                    <div>
                      <ArrowDownLeft />
                      <b>Credit</b>
                      <span>Money enters</span>
                    </div>
                    <div>
                      <ArrowUpRight />
                      <b>Debit</b>
                      <span>Money leaves</span>
                    </div>
                  </div>
                )}
                <button className="rg-primary" type="button" onClick={() => act("authorize")}>
                  Model authorizing outgoing debit
                </button>
                <button className="rg-secondary" type="button" onClick={() => act("decline")}>
                  Decline request
                </button>
                <button className="rg-secondary" type="button" onClick={() => act("expire")}>
                  <Clock3 size={17} /> Advance sample time to expiry
                </button>
              </div>
            )}
            {screen === "order" && (
              <div className="rg-app">
                <div className="rg-apphead">
                  <PackageCheck size={23} />
                  <div>
                    <b>Original retailer record</b>
                    <small>INDEPENDENT SAMPLE ORDER</small>
                  </div>
                </div>
                <div className="rg-order-status">
                  <CheckCircle2 size={31} />
                  <h3>Return completed</h3>
                  <div>
                    <span>Order</span>
                    <b>Headphones</b>
                  </div>
                  <div>
                    <span>Amount</span>
                    <b>₹2,499</b>
                  </div>
                  <div>
                    <span>Refund</span>
                    <b>Pending</b>
                  </div>
                  <p>No action is requested by the fictional retailer.</p>
                </div>
                {!terminal && (
                  <button className="rg-primary" type="button" onClick={() => act("decline")}>
                    Decline request
                  </button>
                )}
                <button className="rg-secondary" type="button" onClick={() => setScreen(returnTo)}>
                  <ArrowLeft size={17} /> Return to previous screen
                </button>
              </div>
            )}
            {screen === "statement" && (
              <div className="rg-app">
                <div className="rg-apphead">
                  <Receipt size={23} />
                  <div>
                    <b>Wallet statement</b>
                    <small>ACTUAL MODELED MOVEMENT</small>
                  </div>
                </div>
                <div className="rg-amount" role="status">
                  <small>CLOSING BALANCE</small>
                  <strong>{money(snap.balance)}</strong>
                </div>
                <div
                  className={
                    "rg-transaction " + (stage === "authorized" ? "rg-transaction-debit" : "")
                  }
                >
                  <span>
                    {stage === "authorized"
                      ? "Sample payment sent"
                      : stage === "expired"
                        ? "Request expired"
                        : "Request declined"}
                  </span>
                  <strong>{stage === "authorized" ? "−₹2,499" : "₹0"}</strong>
                  <p>{stage === "authorized" ? "A debit has been recorded." : "No money moved."}</p>
                </div>
                <button className="rg-primary" type="button" onClick={settle}>
                  Reconcile wallet and refund <ArrowRight size={17} />
                </button>
                <button className="rg-secondary" type="button" onClick={inspectOrder}>
                  Check original order
                </button>
              </div>
            )}
            {screen === "reconcile" && (
              <div className="rg-app">
                <div className="rg-apphead">
                  <Receipt size={23} />
                  <div>
                    <b>Incident receipt</b>
                    <small>LOCAL CASE RECONSTRUCTION</small>
                  </div>
                </div>
                <div className="rg-ledger">
                  <div>
                    <span>Opening balance</span>
                    <b>{money(snap.opening)}</b>
                  </div>
                  <div>
                    <span>Actual refund credit</span>
                    <b>{money(snap.credit)}</b>
                  </div>
                  <div>
                    <span>Actual debit</span>
                    <b>{money(snap.debit)}</b>
                  </div>
                  <div className="rg-ledger-total">
                    <span>Closing balance</span>
                    <b>{money(snap.balance)}</b>
                  </div>
                </div>
                <div className="rg-order-status">
                  <b>Original order: refund pending</b>
                  <p>
                    {stage === "authorized"
                      ? "The separate debit did not resolve the original refund."
                      : "No debit occurred. The original refund remains pending."}
                  </p>
                  {stage === "expired" && (
                    <p>
                      In this run the request expired before authorization; expiry does not reverse
                      an already authorized payment.
                    </p>
                  )}
                </div>
                <button
                  className="rg-secondary"
                  type="button"
                  onClick={inspectDirection}
                  disabled={direction}
                >
                  Compare credit and debit
                </button>
                {direction && (
                  <div className="rg-direction">
                    <div>
                      <ArrowDownLeft />
                      <b>Credit</b>
                      <span>Money enters</span>
                    </div>
                    <div>
                      <ArrowUpRight />
                      <b>Debit</b>
                      <span>Money leaves</span>
                    </div>
                  </div>
                )}
                <button className="rg-primary" type="button" onClick={finish}>
                  Close ledger / review case
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
      <footer className="rg-footer">
        <span>
          <ShieldCheck size={18} /> Educational fiction · no PIN, payment details or actual
          transaction.
        </span>
        {!terminal && screen !== "return" && (
          <button type="button" onClick={() => act("decline")}>
            Stop this request
          </button>
        )}
      </footer>
    </section>
  );
}
