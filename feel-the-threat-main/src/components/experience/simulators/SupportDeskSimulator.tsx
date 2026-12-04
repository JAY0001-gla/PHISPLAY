import { useState } from "react";
import { Headset, Package, Search, FileText, ShieldCheck, AlertTriangle } from "lucide-react";
import type { OutcomeType, ReplayEvent } from "@/lib/simulation-content";
import {
  initialSupport,
  supportTransition,
  supportSnapshot,
  supportOutcome,
  type SupportAction,
} from "@/lib/human-room-model";
import { note, replayEvents, type CaseEvent } from "@/lib/impersonation-model";
type Props = {
  onFlagDiscovered: (id: string) => void;
  onComplete: (outcome: OutcomeType, timeline: ReplayEvent[]) => void;
};
export function SupportDeskSimulator({ onFlagDiscovered, onComplete }: Props) {
  const [s, setS] = useState(initialSupport);
  const [notice, setNotice] = useState(false);
  const [tab, setTab] = useState<"search" | "orders" | "ticket">("search");
  const [history, setHistory] = useState<CaseEvent[]>([
    note("Purchase warning", "Unverified support claim for fictional order.", "system"),
  ]);
  const act = (a: SupportAction) => {
    const n = supportTransition(s, a);
    if (n === s) return;
    setS(n);
    const info: Record<SupportAction, [string, string]> = {
      open: ["Unverified support opened", "Search prominence does not authenticate support."],
      inspect: [
        "Requested scope examined",
        "Sensitive sample data is requested for an unrelated cancellation.",
      ],
      check: [
        "Original order checked",
        "No matching purchase or support case in the independent record.",
      ],
      share: ["Sample disclosure recorded", "Possible card-data exposure; no charge established."],
      stop: ["Support interaction ended", "No further disclosure allowed."],
    };
    setHistory((h) => [...h, note(...info[a])]);
    if (a === "open") onFlagDiscovered("support-source");
    if (a === "inspect") onFlagDiscovered("support-scope");
    if (a === "check") onFlagDiscovered("support-order");
  };
  const snap = supportSnapshot(s);
  return (
    <section
      className="support-exhibit v2-support"
      data-story-phase={s.closed ? "review" : notice ? tab : "notice"}
    >
      <header>
        <span>EXHIBIT 20 / SUPPORT PROVENANCE</span>
        <h2>
          {s.closed
            ? "The support record."
            : notice
              ? "Looking for help."
              : "A purchase you do not recognize."}
        </h2>
        <p>Fictional shopping account · local reconstruction</p>
      </header>
      {!notice && !s.closed ? (
        <div className="v2-support-notice">
          <Package size={48} />
          <span>UNEXPECTED SAMPLE PURCHASE NOTICE</span>
          <h3>₹84,999</h3>
          <p>A notification reports an unfamiliar purchase.</p>
          <button
            type="button"
            onClick={() => {
              setNotice(true);
              setTab("search");
            }}
          >
            Look for support
          </button>
          <button
            type="button"
            onClick={() => {
              setNotice(true);
              setTab("orders");
              act("check");
            }}
          >
            Open known account
          </button>
        </div>
      ) : (
        <div className="support-desktop">
          <nav aria-label="Support applications">
            {(
              [
                { id: "search", label: "Search results", Icon: Search },
                { id: "orders", label: "My orders", Icon: Package },
                { id: "ticket", label: "Support centre", Icon: Headset },
              ] as const
            ).map(({ id, label, Icon }) => (
              <button
                type="button"
                key={id}
                aria-pressed={tab === id}
                onClick={() => {
                  setTab(id);
                  if (id === "orders") act("check");
                }}
              >
                <Icon size={19} />
                {label}
              </button>
            ))}
          </nav>
          <div className="support-content">
            {tab === "search" ? (
              <>
                <div className="support-search">
                  <Search size={21} />
                  <span>Sample shop — purchase dispute</span>
                </div>
                <h3>Find a channel</h3>
                <article className="support-result suspect">
                  <span>UNVERIFIED RESULT · SCHEMATIC</span>
                  <h4>Third-party cancellation desk</h4>
                  <p>
                    A result claims it can cancel an unexpected purchase. Its identity is not
                    established.
                  </p>
                  <button
                    type="button"
                    disabled={s.closed}
                    onClick={() => {
                      act("open");
                      setTab("ticket");
                    }}
                  >
                    Inspect this support claim
                  </button>
                </article>
                <article className="support-result known">
                  <span>INDEPENDENTLY SAVED APPLICATION</span>
                  <h4>Sample shop order history</h4>
                  <p>Open your known account directly rather than using the claim.</p>
                  <button
                    type="button"
                    onClick={() => {
                      setTab("orders");
                      act("check");
                    }}
                  >
                    Open known account
                  </button>
                </article>
              </>
            ) : tab === "orders" ? (
              <div className="support-orders">
                <Package size={42} />
                <h3>Your sample orders</h3>
                <div>
                  <span>Order 042 · Notebook</span>
                  <b>Delivered · ₹320</b>
                </div>
                <div>
                  <span>Claimed ₹84,999 purchase</span>
                  <b>No matching order</b>
                </div>
                <p>No matching official case or recorded charge in this scenario.</p>
              </div>
            ) : (
              <div className="support-ticket">
                <Headset size={38} />
                <h3>Support ticket inspection</h3>
                {s.opened ? (
                  <>
                    <span>UNVERIFIED CHANNEL</span>
                    <p>The sample request seeks card details to cancel a claimed order.</p>
                    <button
                      type="button"
                      disabled={s.inspected || s.closed}
                      onClick={() => act("inspect")}
                    >
                      Inspect requested data scope
                    </button>
                    {s.inspected && (
                      <div className="support-scope">
                        <FileText />
                        <b>Sample card-data set</b>
                        <p>
                          Fixed abstract record only. No actual card field or secret is available.
                        </p>
                        <button type="button" disabled={s.closed} onClick={() => act("share")}>
                          Model sample disclosure
                        </button>
                      </div>
                    )}
                  </>
                ) : (
                  <p>No unverified ticket opened. Use your known order record to verify.</p>
                )}
              </div>
            )}
          </div>
          {s.closed && (
            <aside className="support-audit">
              <ShieldCheck size={29} />
              <span>INDEPENDENT AUDIT</span>
              <h3>Claim vs record</h3>
              <div>
                <small>Claimed charge</small>
                <b>₹{snap.claimedCharge.toLocaleString("en-IN")}</b>
              </div>
              <div>
                <small>Recorded charge</small>
                <b>₹{snap.actualCharge}</b>
              </div>
              <div>
                <small>Sample data</small>
                <b>{s.disclosed ? "Disclosed" : "Not disclosed"}</b>
              </div>
              {s.checked && (
                <p>
                  {snap.order}. {snap.ticket}.
                </p>
              )}
              <AlertTriangle size={18} />
              <p>Never provide secrets to cancel an unverified order.</p>
            </aside>
          )}
        </div>
      )}
      <footer className="support-footer">
        {s.closed ? (
          <button
            type="button"
            onClick={() =>
              onComplete(
                supportOutcome(s),
                replayEvents([
                  ...history,
                  note(
                    "Support reconstruction",
                    `Sample disclosure: ${s.disclosed ? "yes" : "no"}; actual charge ₹0.`,
                    "system",
                  ),
                ]),
              )
            }
          >
            Review support incident
          </button>
        ) : (
          <button type="button" onClick={() => act("stop")}>
            Close support interaction
          </button>
        )}
      </footer>
    </section>
  );
}
