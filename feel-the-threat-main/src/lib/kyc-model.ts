import type { OutcomeType, ReplayEvent } from "./simulation-content";
export type BankExposure = "none" | "opened" | "customer-id" | "identity" | "device";
const levels: BankExposure[] = ["none", "opened", "customer-id", "identity", "device"];
export const advanceBank = (current: BankExposure, next: BankExposure): BankExposure =>
  levels.indexOf(next) === levels.indexOf(current) + 1 ? next : current;
export const bankOutcome = (state: BankExposure): OutcomeType =>
  state === "device"
    ? "Account Compromised"
    : state === "identity" || state === "customer-id"
      ? "Partial Exposure"
      : state === "opened"
        ? "Mostly Safe"
        : "Threat Avoided";
export const BANK_BALANCE = 184500;
export const bankSnapshot = (state: BankExposure) => ({
  identity: levels.indexOf(state) >= 2 ? "Sample information disclosed" : "Not disclosed",
  device: state === "device" ? "Unrecognized sample device authorized" : "Original device only",
  balance: BANK_BALANCE,
  transfer: "No transfer demonstrated",
});
export function bankTimeline(state: BankExposure, verified: boolean): ReplayEvent[] {
  const events: ReplayEvent[] = [
    {
      at: "01",
      actor: "attacker",
      label: "Account review notice",
      detail: "Unsolicited message threatened restrictions.",
    },
  ];
  const add = (label: string, detail: string, actor: ReplayEvent["actor"] = "user") =>
    events.push({ at: String(events.length + 1).padStart(2, "0"), actor, label, detail });
  if (levels.indexOf(state) >= 1)
    add("Opened sample portal", "Opening a link alone does not establish disclosure.");
  if (levels.indexOf(state) >= 2)
    add("Customer identifier", "Fixed fictional identifier submitted.");
  if (levels.indexOf(state) >= 3)
    add("Identity information", "Fixed sample identity record submitted.");
  if (state === "device") {
    add("Device authorization", "Approved fictional device request.");
    add("New device alert", "Hypothetical device access, not proof of a money transfer.", "system");
  }
  if (verified)
    add(
      "Independent bank check",
      "Compared account status and authorization history in the separate fictional bank app.",
    );
  add("Case review", "Interaction ended; no real bank account was accessed.", "system");
  return events;
}
