import type { OutcomeType } from "./simulation-content";
export type ArrestTransfer = "none" | "committed";
export function arrestOutcome(transfer: ArrestTransfer): OutcomeType {
  return transfer === "committed" ? "Financial Loss Simulated" : "Threat Avoided";
}
export const ARREST_AMOUNT = 150000;
