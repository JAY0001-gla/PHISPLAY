import type { OutcomeType } from "./simulation-content";
export type RecruiterExposure = "none" | "sample-tool" | "sample-account";
export function recruiterOutcome(exposure: RecruiterExposure): OutcomeType {
  return exposure === "sample-account"
    ? "Account Compromised"
    : exposure === "sample-tool"
      ? "Partial Exposure"
      : "Threat Avoided";
}
