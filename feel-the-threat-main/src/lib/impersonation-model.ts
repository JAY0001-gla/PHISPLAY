import type { OutcomeType, ReplayEvent } from "./simulation-content";

export type CaseEvent = { actor: ReplayEvent["actor"]; label: string; detail: string };
export const replayEvents = (events: readonly CaseEvent[]): ReplayEvent[] =>
  events.map((event, i) => ({ ...event, at: String(i + 1).padStart(2, "0") }));
export const note = (
  label: string,
  detail: string,
  actor: CaseEvent["actor"] = "user",
): CaseEvent => ({ label, detail, actor });

// A schematic coordinate system, not a native window or authentication service.
export type Point = { x: number; y: number };
export const LAB = {
  width: 100,
  height: 100,
  windowWidth: 36,
  windowHeight: 35,
  left: 13,
  right: 84,
  top: 20,
  bottom: 85,
};
export function moveLabWindow(point: Point, independent: boolean) {
  const clamp = (v: number, min: number, max: number) =>
    Math.min(max, Math.max(min, Number.isFinite(v) ? v : min));
  const bounds = independent ? { left: 0, right: LAB.width, top: 0, bottom: LAB.height } : LAB;
  const position = {
    x: clamp(point.x, bounds.left, bounds.right - LAB.windowWidth),
    y: clamp(point.y, bounds.top, bounds.bottom - LAB.windowHeight),
  };
  return { position, blocked: position.x !== point.x || position.y !== point.y };
}
export type BrowserStage = "forum" | "window" | "disclosed" | "ended";
export type BrowserAction = "open" | "sample-disclosure" | "stop";
export function browserTransition(stage: BrowserStage, action: BrowserAction): BrowserStage {
  if (stage === "forum" && action === "open") return "window";
  if (stage === "window" && action === "sample-disclosure") return "disclosed";
  if ((stage === "forum" || stage === "window") && action === "stop") return "ended";
  return stage;
}
export const browserOutcome = (stage: BrowserStage, opened: boolean): OutcomeType =>
  stage === "disclosed" ? "Partial Exposure" : opened ? "Mostly Safe" : "Threat Avoided";

export const INVOICE_AMOUNT = 350000;
export type InvoiceStage = "inbox" | "review" | "prepared" | "released" | "held";
export type InvoiceAction = "review" | "prepare" | "release" | "hold";
export function invoiceTransition(stage: InvoiceStage, action: InvoiceAction): InvoiceStage {
  if (stage === "inbox" && action === "review") return "review";
  if (stage === "review" && action === "prepare") return "prepared";
  if (stage === "prepared" && action === "release") return "released";
  if (["inbox", "review", "prepared"].includes(stage) && action === "hold") return "held";
  return stage;
}
export const invoiceSnapshot = (stage: InvoiceStage) => ({
  committed: stage === "released" ? INVOICE_AMOUNT : 0,
  queued: stage === "prepared" ? INVOICE_AMOUNT : 0,
  approval:
    stage === "released"
      ? "Released in simulation"
      : stage === "held"
        ? "Held for confirmation"
        : stage === "prepared"
          ? "Prepared, not released"
          : "Not prepared",
});
export const invoiceOutcome = (stage: InvoiceStage, reviewed: boolean): OutcomeType =>
  stage === "released" ? "Financial Loss Simulated" : reviewed ? "Mostly Safe" : "Threat Avoided";

export type CreatorStage = "notice" | "appeal" | "disclosed" | "authorized" | "ended";
export type CreatorAction = "appeal" | "share-sample" | "approve-sample" | "stop";
export function creatorTransition(stage: CreatorStage, action: CreatorAction): CreatorStage {
  if (stage === "notice" && action === "appeal") return "appeal";
  if (stage === "appeal" && action === "share-sample") return "disclosed";
  if (stage === "disclosed" && action === "approve-sample") return "authorized";
  if ((stage === "notice" || stage === "appeal") && action === "stop") return "ended";
  return stage;
}
export const creatorOutcome = (stage: CreatorStage, opened: boolean): OutcomeType =>
  stage === "authorized"
    ? "Account Compromised"
    : stage === "disclosed"
      ? "Partial Exposure"
      : opened
        ? "Mostly Safe"
        : "Threat Avoided";
export const creatorSnapshot = (stage: CreatorStage) => ({
  sampleShared: stage === "disclosed" || stage === "authorized",
  session: stage === "authorized" ? "Additional fictional session" : "Original session only",
  moderation: "No active strike in sample account",
  recovery:
    stage === "authorized" ? "Review and revoke unknown session" : "Original recovery record",
});
