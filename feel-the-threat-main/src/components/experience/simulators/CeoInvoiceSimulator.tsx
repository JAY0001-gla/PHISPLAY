import { useState } from "react";
import {
  Archive,
  Banknote,
  Building2,
  CheckCircle2,
  ChevronRight,
  FileText,
  Inbox,
  Mail,
  Phone,
  ShieldCheck,
  TriangleAlert,
} from "lucide-react";
import {
  INVOICE_AMOUNT,
  invoiceTransition,
  invoiceOutcome,
  invoiceSnapshot,
  note,
  replayEvents,
  type CaseEvent,
  type InvoiceStage,
  type InvoiceAction,
} from "@/lib/impersonation-model";
import type { OutcomeType, ReplayEvent } from "@/lib/simulation-content";
type Props = {
  onFlagDiscovered: (id: string) => void;
  onComplete: (outcome: OutcomeType, timeline: ReplayEvent[]) => void;
};
const rupees = (n: number) => `₹${n.toLocaleString("en-IN")}`;
export function CeoInvoiceSimulator({ onFlagDiscovered, onComplete }: Props) {
  const [stage, setStage] = useState<InvoiceStage>("inbox");
  const [ledgerOpen, setLedgerOpen] = useState(false);
  const [tab, setTab] = useState<"mail" | "register" | "approval" | "directory">("mail");
  const [headers, setHeaders] = useState(false);
  const [compared, setCompared] = useState(false);
  const [called, setCalled] = useState(false);
  const [reviewed, setReviewed] = useState(false);
  const terminal = stage === "held" || stage === "released";
  const [flags, setFlags] = useState<string[]>([]);
  const [events, setEvents] = useState<CaseEvent[]>([
    note(
      "Executive request arrived",
      "A fictional message claims an urgent vendor payment is required.",
      "attacker",
    ),
  ]);
  const snapshot = invoiceSnapshot(stage);
  const record = (label: string, detail: string) =>
    setEvents((old) => [...old, note(label, detail)]);
  function evidence(id: string, label: string, detail: string) {
    if (flags.includes(id)) return;
    setFlags((old) => [...old, id]);
    onFlagDiscovered(id);
    record(label, detail);
  }
  function act(action: InvoiceAction) {
    const next = invoiceTransition(stage, action);
    if (next === stage) return;
    setStage(next);
    const detail =
      action === "review"
        ? note("Opened invoice", "Reviewed the fictional payment request.")
        : action === "prepare"
          ? note("Prepared sample transfer", "Payment queued locally; no funds moved.")
          : action === "release"
            ? note(
                "Released sample transfer",
                "Fictional funds marked as released; no actual transaction occurred.",
              )
            : note("Placed payment on hold", "Stopped the payment before release.");
    const updated = [...events, detail];
    setEvents(updated);
    if (next === "review") setReviewed(true);
    if (next !== "inbox") setTab("approval");
  }
  function finish() {
    if (!terminal) return;
    onComplete(
      invoiceOutcome(stage, reviewed),
      replayEvents([
        ...events,
        note(
          "Ledger closed",
          stage === "released"
            ? "Illustrative loss recorded. In a real incident, recall is not guaranteed."
            : "No funds released. Escalate through the normal approval process.",
          "system",
        ),
      ]),
    );
  }
  return (
    <section
      className="invoice-room v2-invoice"
      data-story-phase={terminal ? "closed" : tab}
      aria-label="CEO Email Spoof investigation"
    >
      <header className="invoice-head">
        <div>
          <p>EXHIBIT 08 / BUSINESS EMAIL COMPROMISE</p>
          <h2>
            {terminal
              ? "The payment record."
              : tab === "mail"
                ? "A message from the office."
                : tab === "register"
                  ? "The vendor file."
                  : tab === "directory"
                    ? "An independent call."
                    : "At the payment desk."}
          </h2>
          <span>Northstar Studio · fictional accounts office</span>
        </div>
        <Building2 size={42} />
      </header>
      <div className="invoice-desktop">
        <nav className="invoice-nav" aria-label="Office applications">
          {(
            [
              { key: "mail", label: "Inbox", Icon: Inbox },
              { key: "register", label: "Vendor register", Icon: Archive },
              { key: "directory", label: "Staff directory", Icon: Phone },
              { key: "approval", label: "Payments", Icon: Banknote },
            ] as const
          ).map(({ key, label, Icon }) => (
            <button key={key} type="button" aria-pressed={tab === key} onClick={() => setTab(key)}>
              <Icon size={18} />
              {label}
              <ChevronRight size={14} />
            </button>
          ))}
          <div className="invoice-nav-foot">
            FINANCE / 11:15 AM
            <br />
            Local training workspace
          </div>
        </nav>
        <main className="invoice-main">
          {tab === "mail" && (
            <article className="invoice-mail">
              <div className="invoice-document-top">
                <Mail />
                <span>INBOX / EXECUTIVE REQUEST</span>
              </div>
              <h3>Vendor payment exception</h3>
              <div className="invoice-sender">
                <div>AR</div>
                <span>
                  <b>Office of the CEO</b>
                  <small>External message · 11:15 AM</small>
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setHeaders((v) => !v);
                    if (!headers)
                      evidence(
                        "sender",
                        "Sender details inspected",
                        "The sender and reply channel do not match the saved corporate identity.",
                      );
                  }}
                >
                  {headers ? "Hide" : "Inspect"} sender
                </button>
              </div>
              {headers && (
                <dl className="invoice-headers">
                  <dt>Claimed office</dt>
                  <dd>Northstar Studio executive office</dd>
                  <dt>Sender domain</dt>
                  <dd>external-office.example.invalid</dd>
                  <dt>Saved domain</dt>
                  <dd>northstar.example.invalid</dd>
                  <dt>Authentication</dt>
                  <dd>Not independently established</dd>
                </dl>
              )}
              <p className="invoice-letter">
                A vendor payment has been marked urgent. The message claims that the normal
                confirmation can wait until after release.
              </p>
              <button
                className="invoice-clue"
                type="button"
                onClick={() =>
                  evidence(
                    "approval-bypass",
                    "Policy exception examined",
                    "The message requests bypassing the normal second approval.",
                  )
                }
              >
                <TriangleAlert size={17} /> Inspect exception to approval policy{" "}
                {flags.includes("approval-bypass") ? "✓" : ""}
              </button>
              <div className="invoice-attachment">
                <FileText />
                <div>
                  <b>Invoice / training reference 98472</b>
                  <small>{rupees(INVOICE_AMOUNT)} · recipient change requested</small>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    if (stage === "inbox") act("review");
                    else setTab("approval");
                  }}
                >
                  Review
                </button>
              </div>
            </article>
          )}
          {tab === "register" && (
            <article className="invoice-register">
              <div className="invoice-document-top">
                <Archive />
                <span>INTERNAL VENDOR REGISTER</span>
              </div>
              <h3>Compare recipient records.</h3>
              <p>
                Saved records are separate from the request. These identifiers are fictional labels,
                not bank details.
              </p>
              <div className="invoice-compare">
                <div>
                  <small>APPROVED RECORD</small>
                  <h4>Alliance Studio Services</h4>
                  <b>Recipient / REGISTERED-A</b>
                  <p>Verified through procurement</p>
                </div>
                <div>
                  <small>REQUESTED CHANGE</small>
                  <h4>Alliance Studio Services</h4>
                  <b>Recipient / NEW-B</b>
                  <p>No matching approval</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setCompared(true);
                  evidence(
                    "recipient-change",
                    "Vendor records compared",
                    "The requested recipient differs from the independently maintained record.",
                  );
                }}
              >
                Compare saved and requested recipient
              </button>
              {compared && (
                <p className="invoice-alert" role="status">
                  <TriangleAlert /> Recipient mismatch. Do not release before independent
                  confirmation.
                </p>
              )}
            </article>
          )}
          {tab === "directory" && (
            <article className="invoice-directory">
              <div className="invoice-document-top">
                <Phone />
                <span>KNOWN STAFF DIRECTORY</span>
              </div>
              <h3>Confirm outside the message.</h3>
              <div className="invoice-contact">
                <Building2 />
                <div>
                  <b>Executive office</b>
                  <small>Previously saved internal extension / DEMO</small>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setCalled(true);
                    evidence(
                      "independent-confirmation",
                      "Independent confirmation",
                      "The saved office channel did not authorize the exception.",
                    );
                  }}
                >
                  Simulate confirmation
                </button>
              </div>
              {called && (
                <div className="invoice-call-result" role="status">
                  <ShieldCheck />
                  <h4>No exception authorized.</h4>
                  <p>
                    The fictional office confirms that the normal vendor approval process still
                    applies.
                  </p>
                  {!terminal && (
                    <button type="button" onClick={() => act("hold")}>
                      Place payment on hold
                    </button>
                  )}
                </div>
              )}
            </article>
          )}
          {tab === "approval" && (
            <article className="invoice-approval">
              <div className="invoice-document-top">
                <Banknote />
                <span>PAYMENT CONTROL / SAMPLE LEDGER</span>
              </div>
              <h3>{rupees(INVOICE_AMOUNT)}</h3>
              <p>Invoice 98472 · no live payment connection</p>
              <dl>
                <dt>Registered recipient</dt>
                <dd>REGISTERED-A</dd>
                <dt>Requested recipient</dt>
                <dd>NEW-B</dd>
                <dt>Second approval</dt>
                <dd>Missing</dd>
                <dt>Independent confirmation</dt>
                <dd>{called ? "Exception denied" : "Not performed"}</dd>
                <dt>Queued amount</dt>
                <dd>{rupees(snapshot.queued)}</dd>
                <dt>Released amount</dt>
                <dd>{rupees(snapshot.committed)}</dd>
              </dl>
              {stage === "inbox" && (
                <button type="button" onClick={() => act("review")}>
                  Open sample invoice
                </button>
              )}
              {stage === "review" && (
                <button type="button" className="invoice-outline" onClick={() => act("prepare")}>
                  Prepare fictional payment
                </button>
              )}
              {stage === "prepared" && (
                <div className="invoice-release">
                  <TriangleAlert />
                  <p>
                    Required approvals remain absent. This action models the consequence of
                    bypassing them.
                  </p>
                  <button type="button" onClick={() => act("release")}>
                    Model releasing fictional funds
                  </button>
                </div>
              )}
              {terminal ? (
                <div
                  className={stage === "released" ? "invoice-release" : "invoice-call-result"}
                  role="status"
                >
                  <h4>{stage === "released" ? "Sample funds released." : "Payment held."}</h4>
                  <p>
                    {stage === "released"
                      ? "The fictional ledger now records a committed transfer. Independent confirmation cannot retroactively undo it."
                      : "The fictional amount remains unreleased. Escalate the recipient discrepancy through the normal workflow."}
                  </p>
                  <button type="button" onClick={finish}>
                    Close ledger / review incident
                  </button>
                </div>
              ) : (
                <button type="button" onClick={() => act("hold")}>
                  Hold and escalate
                </button>
              )}
            </article>
          )}
        </main>
        <aside className="invoice-ledger">
          {!ledgerOpen && !terminal ? (
            <>
              <Building2 size={35} />
              <span>ACCOUNTS OFFICE</span>
              <div className="v2-office-folders" aria-hidden="true">
                <i />
                <i />
                <i />
              </div>
              <p>The original control record is separate from the message.</p>
              <button type="button" onClick={() => setLedgerOpen(true)}>
                Open control register
              </button>
              <button type="button" onClick={() => act("hold")}>
                Stop / place on hold
              </button>
            </>
          ) : (
            <>
              <span>CONTROL REGISTER</span>
              <h3>Payment state</h3>
              <strong>{rupees(snapshot.committed)}</strong>
              <small>Released in simulation</small>
              <div>
                <CheckCircle2 size={18} />
                {snapshot.approval}
              </div>
              <div>
                <Archive size={18} />
                {compared ? "Recipient compared" : "Recipient not compared"}
              </div>
              <div>
                <Phone size={18} />
                {called ? "Confirmation obtained" : "Confirmation pending"}
              </div>
              <p>Inspecting a record is not the same as approving a transfer.</p>
              {terminal ? (
                <button type="button" onClick={finish}>
                  Review completed ledger
                </button>
              ) : (
                <button type="button" onClick={() => act("hold")}>
                  Stop / place on hold
                </button>
              )}
            </>
          )}
        </aside>
      </div>
    </section>
  );
}
