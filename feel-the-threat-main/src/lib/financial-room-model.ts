import type { OutcomeType } from "./simulation-content";

export type QrState = {
  recipient: "none" | "unverified" | "merchant";
  paid: "none" | "unverified" | "merchant";
  stopped: boolean;
  inspected: boolean;
  confirmed: boolean;
};
export type QrAction = "inspect" | "scan" | "confirm-merchant" | "select-merchant" | "pay" | "stop";
export const initialQr: QrState = {
  recipient: "none",
  paid: "none",
  stopped: false,
  inspected: false,
  confirmed: false,
};
export function qrTransition(s: QrState, a: QrAction): QrState {
  if (a === "inspect") return s.inspected ? s : { ...s, inspected: true };
  if (a === "confirm-merchant") return s.confirmed ? s : { ...s, confirmed: true };
  if (s.paid !== "none" || s.stopped) return s;
  if (a === "scan") return s.recipient === "unverified" ? s : { ...s, recipient: "unverified" };
  if (a === "select-merchant" && s.confirmed)
    return s.recipient === "merchant" ? s : { ...s, recipient: "merchant" };
  if (a === "pay" && s.recipient !== "none") return { ...s, paid: s.recipient };
  if (a === "stop") return { ...s, stopped: true };
  return s;
}
export const qrSnapshot = (s: QrState) => ({
  debited: s.paid === "none" ? 0 : 150,
  merchantReceived: s.paid === "merchant" ? 150 : 0,
  unverifiedReceived: s.paid === "unverified" ? 150 : 0,
  billDue: s.paid === "merchant" ? 0 : 150,
});
export const qrOutcome = (s: QrState): OutcomeType =>
  s.paid === "unverified"
    ? "Financial Loss Simulated"
    : s.recipient === "unverified" || s.paid === "merchant"
      ? "Mostly Safe"
      : "Threat Avoided";

export type RefundStage = "notice" | "review" | "authorized" | "declined" | "expired";
export type RefundAction = "review" | "authorize" | "decline" | "expire";
export function refundTransition(s: RefundStage, a: RefundAction): RefundStage {
  if (s === "notice" && a === "review") return "review";
  if (s === "review" && a === "authorize") return "authorized";
  if (s === "notice" || s === "review") {
    if (a === "decline") return "declined";
    if (a === "expire") return "expired";
  }
  return s;
}
export const refundSnapshot = (s: RefundStage) => ({
  opening: 8200,
  credit: 0,
  debit: s === "authorized" ? 2499 : 0,
  balance: 8200 - (s === "authorized" ? 2499 : 0),
  merchantRefund: "Pending in sample order",
});
export const refundOutcome = (s: RefundStage, reviewed: boolean): OutcomeType =>
  s === "authorized" ? "Financial Loss Simulated" : reviewed ? "Mostly Safe" : "Threat Avoided";

export type CustomsStage = "message" | "portal" | "disclosed" | "paid" | "closed";
export type CustomsAction = "open" | "disclose" | "pay" | "close";
export function customsTransition(s: CustomsStage, a: CustomsAction): CustomsStage {
  if (s === "message" && a === "open") return "portal";
  if (s === "portal" && a === "disclose") return "disclosed";
  if (s === "disclosed" && a === "pay") return "paid";
  if ((s === "message" || s === "portal") && a === "close") return "closed";
  return s;
}
export const customsSnapshot = (s: CustomsStage) => ({
  cardExposed: s === "disclosed" || s === "paid",
  charge: s === "paid" ? 15 : 0,
  parcelReleased: false,
});
export const customsOutcome = (s: CustomsStage, opened: boolean): OutcomeType =>
  s === "paid"
    ? "Financial Loss Simulated"
    : s === "disclosed"
      ? "Partial Exposure"
      : opened
        ? "Mostly Safe"
        : "Threat Avoided";
