import { useState } from "react";
import {
  ArrowLeft,
  Bell,
  ChartNoAxesCombined,
  Check,
  ChevronRight,
  Clock3,
  FileSearch,
  Landmark,
  LockKeyhole,
  MessageCircle,
  ShieldCheck,
  Smartphone,
  Wallet,
} from "lucide-react";
import type { OutcomeType, ReplayEvent } from "@/lib/simulation-content";
import {
  initialInvest,
  investTransition,
  investSnapshot,
  investOutcome,
  type InvestAction,
} from "@/lib/financial-escalation-model";
import { note, replayEvents, type CaseEvent } from "@/lib/impersonation-model";
import "../../../styles/investment-story.css";

type Props = {
  onFlagDiscovered: (id: string) => void;
  onComplete: (outcome: OutcomeType, timeline: ReplayEvent[]) => void;
};
type Screen =
  | "lock"
  | "invite"
  | "group"
  | "account"
  | "portfolio"
  | "withdrawal"
  | "registry"
  | "bank"
  | "closed";
const money = (n: number) => "₹" + n.toLocaleString("en-IN");

export function InvestmentLedgerSimulator({ onFlagDiscovered, onComplete }: Props) {
  const [s, setS] = useState(initialInvest);
  const [screen, setScreen] = useState<Screen>("lock");
  const [returnTo, setReturnTo] = useState<Screen>("group");
  const [audit, setAudit] = useState(false);
  const [history, setHistory] = useState<CaseEvent[]>([
    note(
      "Group invitation received",
      "A fictional investment community sent an unsolicited invitation.",
      "system",
    ),
  ]);
  const snap = investSnapshot(s);
  const record = (label: string, detail: string, actor: CaseEvent["actor"] = "user") =>
    setHistory((h) => [...h, note(label, detail, actor)]);
  const act = (a: InvestAction) => {
    const next = investTransition(s, a);
    if (next === s) return;
    setS(next);
    switch (a) {
      case "join":
        onFlagDiscovered("invest-social");
        record("Community opened", "Visitor viewed an unverified sample community.");
        setScreen("group");
        break;
      case "verify":
        onFlagDiscovered("invest-register");
        record("Independent registry checked", "No verified registration in this exercise.");
        break;
      case "model-deposit":
        record(
          "Sample capital committed",
          money(investSnapshot(next).deposit) + " modeled outflow; no real payment.",
        );
        setScreen("portfolio");
        break;
      case "show-mark":
        record(
          "Displayed value changed",
          "The sample screen added a claimed ₹68,000; no cash arrived.",
          "system",
        );
        break;
      case "request-withdrawal":
        onFlagDiscovered("invest-withdrawal");
        record(
          "Withdrawal requested",
          "No cash received in this sample; an additional fee appeared.",
          "system",
        );
        setScreen("withdrawal");
        break;
      case "model-fee":
        record("Additional sample fee committed", "₹10,000 modeled outflow. No cash received.");
        break;
      case "stop":
        record("Further outflows stopped", "Earlier modeled movements remain recorded.");
        setScreen("closed");
        break;
    }
  };
  const inspect = (target: "registry" | "bank") => {
    if (s.stopped) return;
    setReturnTo(screen === "registry" || screen === "bank" ? returnTo : screen);
    setScreen(target);
    if (target === "registry") act("verify");
    if (target === "bank" && !audit) {
      setAudit(true);
      onFlagDiscovered("invest-display");
      record(
        "Independent cash record opened",
        "Compared displayed claims with actual fictional cash movement.",
      );
    }
  };
  const reconcile = () => {
    if (!audit) {
      setAudit(true);
      onFlagDiscovered("invest-display");
      record("Records reconciled", "Displayed value and actual cash are separate.");
    }
  };
  const day = s.requested ? "DAY 07" : s.marked ? "DAY 04" : s.deposit ? "DAY 02" : "DAY 01";
  const headline =
    screen === "closed"
      ? "The record remains."
      : screen === "lock"
        ? "An ordinary evening."
        : screen === "invite" || screen === "group"
          ? "An unexpected invitation."
          : screen === "registry" || screen === "bank"
            ? "A second source."
            : screen === "withdrawal"
              ? "A balance you cannot access."
              : "Numbers on a screen.";
  const back = () => setScreen(returnTo);
  return (
    <section className="invest-story" data-invest-screen={screen}>
      <div className="invest-story-world">
        <div className="invest-story-window" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
          <i />
          <i />
        </div>
        <div className="invest-story-lamp" aria-hidden="true">
          <div />
        </div>
        <div className="invest-story-desk" aria-hidden="true" />
        <div className="invest-story-prologue">
          <span className="invest-story-kicker">
            <span className="invest-story-dot" /> CASE 15 / {day}
          </span>
          <h2>{headline}</h2>
          <p>
            {screen === "lock"
              ? "Your phone lights up while you are sitting at your desk."
              : screen === "closed"
                ? "Compare what the screen claimed with the cash that actually moved in this fictional case."
                : "Explore the fictional situation at your own pace. You can stop at any point."}
          </p>
          <div className="invest-story-object" aria-hidden="true">
            <div className="invest-story-mug" />
            <div className="invest-story-notebook">
              <i />
              <i />
              <i />
            </div>
          </div>
          <div className="invest-story-context">
            <Clock3 size={15} /> EVENING DESK · LOCAL RECONSTRUCTION
          </div>
          {screen !== "closed" && (
            <div className="invest-story-tools">
              <button type="button" onClick={() => inspect("registry")}>
                <FileSearch size={17} /> Independent operator register <ChevronRight size={15} />
              </button>
              <button type="button" onClick={() => inspect("bank")}>
                <Landmark size={17} /> My sample account <ChevronRight size={15} />
              </button>
            </div>
          )}
        </div>
        <div className="invest-story-phone-wrap">
          <div className="invest-story-phone">
            <div className="invest-story-status">
              <span>20:42</span>
              <span>FICTIONAL DEVICE</span>
              <span>▰ 86%</span>
            </div>
            <div className="invest-story-screen" key={screen}>
              {screen === "lock" && (
                <div className="invest-story-lock">
                  <div className="invest-story-locktime">20:42</div>
                  <p>Evening · {day}</p>
                  <button
                    className="invest-story-notification"
                    type="button"
                    onClick={() => {
                      record("Invitation opened", "Visitor opened a local notification.");
                      setScreen("invite");
                    }}
                  >
                    <span className="invest-story-app">
                      <MessageCircle size={23} />
                    </span>
                    <span>
                      <small>MESSAGES · NOW</small>
                      <strong>New group invitation</strong>
                      <span>Open the sample notification</span>
                    </span>
                    <Bell size={15} />
                  </button>
                  <span className="invest-story-hint">
                    <Smartphone size={16} /> Tap the notification to begin
                  </span>
                </div>
              )}
              {screen === "invite" && (
                <div className="invest-story-appscreen">
                  <div className="invest-story-apphead">
                    <MessageCircle size={22} />
                    <div>
                      <strong>Messages</strong>
                      <small>LOCAL MESSAGE SAMPLE</small>
                    </div>
                  </div>
                  <div className="invest-story-date">Today, 20:42</div>
                  <div className="invest-story-bubble">
                    You received an invitation to a fictional investment community.
                  </div>
                  <div className="invest-story-invitation">
                    <span className="invest-story-avatar">G</span>
                    <h3>Market discussion group</h3>
                    <p>Sample group invitation · no real contacts</p>
                  </div>
                  <button
                    className="invest-story-primary"
                    type="button"
                    onClick={() => act("join")}
                  >
                    Open sample community
                  </button>
                  <button
                    className="invest-story-secondary"
                    type="button"
                    onClick={() => act("stop")}
                  >
                    Decline invitation
                  </button>
                </div>
              )}
              {screen === "group" && (
                <div className="invest-story-appscreen">
                  <div className="invest-story-apphead">
                    <MessageCircle size={22} />
                    <div>
                      <strong>Market discussion</strong>
                      <small>FICTIONAL COMMUNITY</small>
                    </div>
                  </div>
                  <div className="invest-story-date">Community record</div>
                  <div className="invest-story-bubble">
                    <small>EXHIBIT MESSAGE 01</small>Members have posted claimed investment results.
                  </div>
                  <div className="invest-story-bubble invest-story-claim">
                    <small>SAMPLE CLAIM · NOT VERIFIED</small>
                    <ChartNoAxesCombined size={26} />
                    <strong>Reported performance</strong>
                    <span>Independent confirmation not supplied.</span>
                  </div>
                  <div className="invest-story-bubble">
                    <small>EXHIBIT MESSAGE 02</small>A sample portfolio link is available.
                  </div>
                  <button
                    className="invest-story-primary"
                    type="button"
                    onClick={() => {
                      record("Portfolio preview opened", "No funds committed.");
                      setScreen("account");
                    }}
                  >
                    Open portfolio preview
                  </button>
                  <button
                    className="invest-story-secondary"
                    type="button"
                    onClick={() => inspect("registry")}
                  >
                    Check sample operator
                  </button>
                </div>
              )}
              {screen === "account" && (
                <div className="invest-story-appscreen">
                  <div className="invest-story-apphead">
                    <Wallet size={22} />
                    <div>
                      <strong>Portfolio preview</strong>
                      <small>INERT SAMPLE ACCOUNT</small>
                    </div>
                  </div>
                  <div className="invest-story-balance">
                    <small>DISPLAYED BALANCE</small>
                    <strong>{money(snap.displayedBalance)}</strong>
                  </div>
                  <div className="invest-story-ticket">
                    <span>Fixed sample capital</span>
                    <strong>₹15,000</strong>
                    <p>
                      Only a local model. Confirming changes the fictional ledger; no payment
                      information is requested.
                    </p>
                  </div>
                  <button
                    className="invest-story-primary"
                    type="button"
                    onClick={() => act("model-deposit")}
                  >
                    Confirm fictional ₹15,000 deposit
                  </button>
                  <button
                    className="invest-story-secondary"
                    type="button"
                    onClick={() => inspect("registry")}
                  >
                    Verify operator independently
                  </button>
                  <button
                    className="invest-story-secondary"
                    type="button"
                    onClick={() => setScreen("group")}
                  >
                    Back to community
                  </button>
                </div>
              )}
              {screen === "portfolio" && (
                <div className="invest-story-appscreen">
                  <div className="invest-story-apphead">
                    <ChartNoAxesCombined size={22} />
                    <div>
                      <strong>Sample portfolio</strong>
                      <small>DISPLAY ONLY · NOT MARKET DATA</small>
                    </div>
                  </div>
                  <div className="invest-story-balance" aria-live="polite">
                    <small>DISPLAYED BALANCE</small>
                    <strong>{money(snap.displayedBalance)}</strong>
                    <span>Claimed change {money(snap.displayedProfit)}</span>
                  </div>
                  <svg
                    className="invest-story-chart"
                    viewBox="0 0 300 140"
                    role="img"
                    aria-label={
                      s.marked ? "Illustrative display increased" : "Illustrative display unchanged"
                    }
                  >
                    {[25, 55, 85, 115].map((y) => (
                      <path key={y} d={"M8 " + y + "H292"} stroke="#29464d" strokeDasharray="3 6" />
                    ))}
                    <path
                      key={String(s.marked)}
                      className="invest-story-chartline"
                      pathLength="1"
                      d={
                        s.marked ? "M8 120L55 111L100 90L145 96L190 58L235 49L292 12" : "M8 120H292"
                      }
                      fill="none"
                      stroke="#64d5b3"
                      strokeWidth="3"
                    />
                  </svg>
                  <div className="invest-story-date">{day} · recorded sample display</div>
                  {!s.marked ? (
                    <button
                      className="invest-story-primary"
                      type="button"
                      onClick={() => act("show-mark")}
                    >
                      Continue to Day 04
                    </button>
                  ) : (
                    <button
                      className="invest-story-primary"
                      type="button"
                      onClick={() => act("request-withdrawal")}
                    >
                      Request sample withdrawal
                    </button>
                  )}
                  <button
                    className="invest-story-secondary"
                    type="button"
                    onClick={() => inspect("bank")}
                  >
                    Check actual cash movement
                  </button>
                </div>
              )}
              {screen === "withdrawal" && (
                <div className="invest-story-appscreen">
                  <div className="invest-story-apphead">
                    <LockKeyhole size={22} />
                    <div>
                      <strong>Withdrawal desk</strong>
                      <small>FICTIONAL SERVICE</small>
                    </div>
                  </div>
                  <div className="invest-story-blocked" role="status">
                    <LockKeyhole size={35} />
                    <h3>Withdrawal unavailable</h3>
                    <p>No receipt has been recorded.</p>
                  </div>
                  <div className="invest-story-ticket">
                    <small>ADDITIONAL SAMPLE REQUEST</small>
                    <strong>₹10,000</strong>
                    <p>
                      {s.fee
                        ? "The further outflow is recorded. The withdrawal remains blocked."
                        : "The sample service requests another fee. You may decline or examine the independent record."}
                    </p>
                  </div>
                  {!s.fee && (
                    <button
                      className="invest-story-secondary"
                      type="button"
                      onClick={() => act("model-fee")}
                    >
                      Model additional ₹10,000 outflow
                    </button>
                  )}
                  <button
                    className="invest-story-primary"
                    type="button"
                    onClick={() => act("stop")}
                  >
                    Decline further payments
                  </button>
                  <button
                    className="invest-story-secondary"
                    type="button"
                    onClick={() => inspect("bank")}
                  >
                    Open independent account
                  </button>
                </div>
              )}
              {screen === "registry" && (
                <div className="invest-story-appscreen">
                  <div className="invest-story-apphead">
                    <FileSearch size={22} />
                    <div>
                      <strong>Operator register</strong>
                      <small>INDEPENDENT FICTIONAL RECORD</small>
                    </div>
                  </div>
                  <div className="invest-story-blocked">
                    <FileSearch size={34} />
                    <h3>No verified record</h3>
                    <p>The fictional operator has no confirmed registration in this exercise.</p>
                  </div>
                  <button
                    className="invest-story-primary"
                    type="button"
                    onClick={() => act("stop")}
                  >
                    Leave this opportunity
                  </button>
                  <button className="invest-story-secondary" type="button" onClick={back}>
                    <ArrowLeft size={16} /> Return to previous screen
                  </button>
                </div>
              )}
              {screen === "bank" && (
                <div className="invest-story-appscreen">
                  <div className="invest-story-apphead">
                    <Landmark size={22} />
                    <div>
                      <strong>My sample account</strong>
                      <small>INDEPENDENT LOCAL RECORD</small>
                    </div>
                  </div>
                  <div className="invest-story-balance">
                    <small>CASH RECEIVED</small>
                    <strong>{money(snap.cashIn)}</strong>
                  </div>
                  <div className="invest-story-receipt">
                    <div>
                      <span>Capital outflow</span>
                      <b>{money(snap.deposit)}</b>
                    </div>
                    <div>
                      <span>Further fee</span>
                      <b>{money(snap.fee)}</b>
                    </div>
                    <div>
                      <span>Total outflow</span>
                      <b>{money(snap.cashOut)}</b>
                    </div>
                  </div>
                  <button
                    className="invest-story-primary"
                    type="button"
                    onClick={() => act("stop")}
                  >
                    Stop and keep the record
                  </button>
                  <button className="invest-story-secondary" type="button" onClick={back}>
                    <ArrowLeft size={16} /> Return to previous screen
                  </button>
                </div>
              )}
              {screen === "closed" && (
                <div className="invest-story-appscreen">
                  <div className="invest-story-apphead">
                    <ShieldCheck size={22} />
                    <div>
                      <strong>Session closed</strong>
                      <small>LOCAL INCIDENT RECORD</small>
                    </div>
                  </div>
                  <div className="invest-story-blocked">
                    <Check size={38} />
                    <h3>No further outflows</h3>
                    <p>
                      {s.deposit
                        ? "Previous sample payments remain in the record."
                        : "No sample funds were committed."}
                    </p>
                  </div>
                  <div className="invest-story-receipt">
                    <div>
                      <span>Displayed value</span>
                      <b>{money(snap.displayedBalance)}</b>
                    </div>
                    <div>
                      <span>Cash sent</span>
                      <b>{money(snap.cashOut)}</b>
                    </div>
                    <div>
                      <span>Cash received</span>
                      <b>{money(snap.cashIn)}</b>
                    </div>
                  </div>
                  {!audit && (
                    <button className="invest-story-secondary" type="button" onClick={reconcile}>
                      Reconcile both records
                    </button>
                  )}
                  {audit && (
                    <p className="invest-story-explain">
                      Displayed value is not a cash receipt. Stopping does not erase prior modeled
                      outflows.
                    </p>
                  )}
                  <button
                    className="invest-story-primary"
                    type="button"
                    onClick={() =>
                      onComplete(
                        investOutcome(s),
                        replayEvents([
                          ...history,
                          note(
                            "Final cash reconciliation",
                            "Unverified displayed balance " +
                              money(snap.displayedBalance) +
                              "; cash out " +
                              money(snap.cashOut) +
                              "; cash in " +
                              money(snap.cashIn) +
                              ".",
                            "system",
                          ),
                        ]),
                      )
                    }
                  >
                    Review cash history
                  </button>
                </div>
              )}
            </div>
            <div className="invest-story-homebar" />
          </div>
        </div>
      </div>
      <footer className="invest-story-footer">
        <span>
          <ShieldCheck size={18} /> Educational fiction · no real trading or payment
        </span>
        {!s.stopped && (
          <button type="button" onClick={() => act("stop")}>
            Stop further outflows
          </button>
        )}
      </footer>
    </section>
  );
}
