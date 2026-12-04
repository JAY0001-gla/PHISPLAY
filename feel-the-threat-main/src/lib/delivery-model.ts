import type { OutcomeType } from "./simulation-content";
export const ORDER_RECORD = {
  item: "Canvas jacket",
  courier: "Parcel Studio",
  tracking: "DEMO-20481",
  balance: 0,
} as const;
export const CLAIMED_TRACKING = "GP-889420";
export function deliveryOutcome(opened: boolean, submitted: boolean): OutcomeType {
  return submitted ? "Financial Loss Simulated" : opened ? "Mostly Safe" : "Threat Avoided";
}
export function matchesOrder(tracking: string) {
  return tracking === ORDER_RECORD.tracking;
}
