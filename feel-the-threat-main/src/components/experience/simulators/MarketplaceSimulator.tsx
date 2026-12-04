import { useState } from "react";
import {
  Package,
  MessageSquare,
  Receipt,
  Landmark,
  ShieldCheck,
  Truck,
  ArrowUpRight,
} from "lucide-react";
import type { OutcomeType, ReplayEvent } from "@/lib/simulation-content";
import {
  initialMarket,
  marketTransition,
  marketSnapshot,
  marketOutcome,
  type MarketAction,
} from "@/lib/financial-escalation-model";
import { note, replayEvents, type CaseEvent } from "@/lib/impersonation-model";
type Props = {
  onFlagDiscovered: (id: string) => void;
  onComplete: (outcome: OutcomeType, timeline: ReplayEvent[]) => void;
};
const money = (n: number) => `₹${n.toLocaleString("en-IN")}`;
export function MarketplaceSimulator({ onFlagDiscovered, onComplete }: Props) {
  const [s, setS] = useState(initialMarket);
  const [collection, setCollection] = useState(false);
  const [view, setView] = useState<"listing" | "messages" | "bank">("listing");
  const [history, setHistory] = useState<CaseEvent[]>([
    note("Listing published", "Fictional table listed for ₹4,500.", "system"),
  ]);
  const record = (label: string, detail: string) => setHistory((h) => [...h, note(label, detail)]);
  const act = (a: MarketAction) => {
    const n = marketTransition(s, a);
    if (n === s) return;
    setS(n);
    if (a === "inspect-proof") {
      onFlagDiscovered("market-proof");
      record(
        "Buyer claim inspected",
        "A claimed credit is not an independently confirmed payment.",
      );
    }
    if (a === "check-bank") {
      onFlagDiscovered("market-bank");
      record("Independent bank checked", "No incoming credit in the sample account.");
    }
    if (a === "model-debit") {
      record("Outgoing debit modeled", "₹4,500 left the sample account; no incoming credit.");
    }
    if (a === "handover") {
      record("Item released", "Fictional table handed over without verified payment.");
    }
    if (a === "stop") {
      setCollection(true);
      record("Negotiation ended", "Recorded cash and item movements remain unchanged.");
    }
  };
  const snap = marketSnapshot(s);
  return (
    <section
      className="market-exhibit v2-market"
      data-story-phase={s.stopped ? "review" : collection ? "collection" : view}
    >
      <header className="market-heading">
        <span>FIELD CASE 13 / MARKETPLACE</span>
        <h2>
          {s.stopped
            ? "The sale record."
            : view === "listing"
              ? "Making space at home."
              : view === "messages"
                ? "Someone wants the table."
                : "Your own account."}
        </h2>
        <p>Fictional afternoon sale · ₹4,500 · collection only</p>
      </header>
      <div className="market-workbench">
        <nav aria-label="Marketplace applications">
          {(
            [
              { id: "listing", label: "Your listing", Icon: Package },
              { id: "messages", label: "Buyer messages", Icon: MessageSquare },
              { id: "bank", label: "Own bank", Icon: Landmark },
            ] as const
          ).map(({ id, label, Icon }) => (
            <button
              type="button"
              key={id}
              aria-pressed={view === id}
              onClick={() => {
                setView(id);
                if (id === "bank") act("check-bank");
              }}
            >
              <Icon size={18} />
              {label}
            </button>
          ))}
        </nav>
        <div className="market-window">
          {view === "listing" ? (
            <>
              <div className="market-photo">
                <svg
                  viewBox="0 0 420 240"
                  role="img"
                  aria-label="Illustrated wooden table in a room"
                >
                  <rect width="420" height="240" fill="#e2dcca" />
                  <rect y="164" width="420" height="76" fill="#b6a588" />
                  <path
                    d="M0 164H420 M45 240L130 164 M185 240L207 164 M340 240L280 164"
                    stroke="#8b795e"
                    opacity=".5"
                  />
                  <rect
                    x="31"
                    y="20"
                    width="100"
                    height="113"
                    fill="#acc9c3"
                    stroke="#fff9eb"
                    strokeWidth="8"
                  />
                  <path d="M81 20V133 M31 75H131" stroke="#fff9eb" strokeWidth="5" />
                  <ellipse cx="234" cy="209" rx="147" ry="16" fill="#6b5947" opacity=".2" />
                  <path
                    d="M114 105L132 110V197L114 202Z M301 110L320 105V201L301 195Z M163 82L180 86V162L163 167Z M349 83L366 79V166L349 170Z"
                    fill="#654327"
                  />
                  <path
                    d="M99 98L162 63L371 73L321 110Z"
                    fill="#b88654"
                    stroke="#785332"
                    strokeWidth="3"
                  />
                  <path d="M99 98L321 110V123L99 111Z M321 110L371 73V86L321 123Z" fill="#895b36" />
                  <path
                    d="M125 99L185 69 M190 104L249 72 M255 108L314 76"
                    stroke="#d2a472"
                    opacity=".8"
                  />
                </svg>
              </div>
              <div className="market-listing">
                <span>USED FURNITURE · PUNE · DEMO</span>
                <h3>Solid wood study table</h3>
                <strong>{money(4500)}</strong>
                <p>Collection only. Listed this afternoon.</p>
                <button type="button" onClick={() => setView("messages")}>
                  Open buyer conversation <ArrowUpRight size={16} />
                </button>
              </div>
            </>
          ) : view === "messages" ? (
            <div className="market-conversation">
              <span>CASE TRANSCRIPT · FICTIONAL BUYER</span>
              <h3>Collection request</h3>
              <div className="market-bubble">
                The buyer claims the item has been paid for and requests collection. No independent
                confirmation accompanies the claim.
              </div>
              <button
                type="button"
                disabled={s.proof || s.stopped}
                onClick={() => act("inspect-proof")}
              >
                <Receipt size={18} /> Inspect claimed payment
              </button>
              {s.proof && (
                <div className="market-claim">
                  <b>CLAIMED CREDIT {money(4500)}</b>
                  <small>Evidence abstraction · not a valid receipt</small>
                  <p>
                    A separate authorization request would send money out. It cannot credit the
                    seller.
                  </p>
                  <button
                    type="button"
                    disabled={s.debit || s.stopped}
                    onClick={() => act("model-debit")}
                  >
                    Model outgoing debit
                  </button>
                </div>
              )}
              <button
                type="button"
                onClick={() => {
                  setView("bank");
                  act("check-bank");
                }}
              >
                Check independent bank record
              </button>
            </div>
          ) : (
            <div className="market-bank">
              <Landmark size={34} />
              <span>INDEPENDENT SAMPLE ACCOUNT</span>
              <h3>Transaction activity</h3>
              <div>
                <span>Incoming credit</span>
                <strong>{money(snap.actualCredit)}</strong>
              </div>
              <div>
                <span>Outgoing debit</span>
                <strong>{money(snap.debit)}</strong>
              </div>
              <p>
                {s.checked ? "No matching sale credit recorded." : "Open the record to compare."}
              </p>
            </div>
          )}
        </div>
        <aside className="market-collection">
          <div className="v2-scene-note">COLLECTION / FRONT DOOR</div>
          {!collection && !s.stopped ? (
            <>
              <div className="market-crate">
                <Package size={45} />
              </div>
              <p>The table is still at home.</p>
              {s.proof && (
                <button
                  type="button"
                  onClick={() => {
                    setCollection(true);
                    record(
                      "Collection considered",
                      "Visitor opened the separate item handover decision.",
                    );
                  }}
                >
                  Open collection decision
                </button>
              )}
            </>
          ) : (
            <>
              <Truck size={32} />
              <span>COLLECTION DESK</span>
              <h3>{snap.item}</h3>
              <div className={"market-crate " + (s.handed ? "released" : "")}>
                <Package size={45} />
              </div>
              <p>
                {s.handed
                  ? "The sample item has left your custody."
                  : "Keep possession until payment is independently verified."}
              </p>
              <button
                type="button"
                onClick={() => {
                  onFlagDiscovered("market-handover");
                  record(
                    "Handover condition inspected",
                    "Collection and settlement are independent events.",
                  );
                }}
                disabled={history.some((e) => e.label === "Handover condition inspected")}
              >
                Inspect handover condition
              </button>
              <button
                type="button"
                disabled={!s.proof || s.handed || s.stopped}
                onClick={() => act("handover")}
              >
                Model releasing item
              </button>
            </>
          )}
        </aside>
      </div>
      {s.stopped && (
        <>
          <div className="market-reconcile" aria-live="polite">
            <div>
              <span>Claimed credit</span>
              <b>{money(snap.claimedCredit)}</b>
            </div>
            <div>
              <span>Verified credit</span>
              <b>{money(snap.actualCredit)}</b>
            </div>
            <div>
              <span>Cash sent</span>
              <b>{money(snap.debit)}</b>
            </div>
            <div>
              <span>Unpaid item released</span>
              <b>{money(snap.unpaidItemValue)}</b>
            </div>
          </div>
        </>
      )}
      <footer>
        <ShieldCheck size={20} />
        <p>Local case reconstruction. No real receipt, QR, buyer contact or payment service.</p>
        {s.stopped ? (
          <button
            type="button"
            onClick={() =>
              onComplete(
                marketOutcome(s),
                replayEvents([
                  ...history,
                  note(
                    "Final reconciliation",
                    `Verified credit ${money(snap.actualCredit)}; debit ${money(snap.debit)}; unpaid item value ${money(snap.unpaidItemValue)}.`,
                    "system",
                  ),
                ]),
              )
            }
          >
            Review sale record
          </button>
        ) : (
          <button type="button" onClick={() => act("stop")}>
            End negotiation
          </button>
        )}
      </footer>
    </section>
  );
}
