import type { OutcomeType } from "./simulation-content";
// All state is fictional, local and deterministic. No external communications or credentials.
export type VoiceState = {
  answered: boolean;
  heard: boolean;
  verified: boolean;
  ended: boolean;
  sent: boolean;
};
export const initialVoice: VoiceState = {
  answered: false,
  heard: false,
  verified: false,
  ended: false,
  sent: false,
};
export type VoiceAction = "answer" | "hear" | "disconnect" | "verify" | "model-transfer";
export function voiceTransition(s: VoiceState, a: VoiceAction): VoiceState {
  if (a === "disconnect" && !s.ended) return { ...s, ended: true };
  if (a === "verify" && s.ended && !s.verified) return { ...s, verified: true };
  if (s.ended) return s;
  if (a === "answer" && !s.answered) return { ...s, answered: true };
  if (a === "hear" && s.answered && !s.heard) return { ...s, heard: true };
  if (a === "model-transfer" && s.heard && !s.sent) return { ...s, sent: true, ended: true };
  return s;
}
export const voiceOutcome = (s: VoiceState): OutcomeType =>
  s.sent ? "Financial Loss Simulated" : s.answered ? "Mostly Safe" : "Threat Avoided";
export const voiceSnapshot = (s: VoiceState) => ({
  cashOut: s.sent ? 25000 : 0,
  contact: s.verified ? "Known contact reached; emergency denied" : "Not independently confirmed",
  call: s.ended ? "Ended" : s.answered ? "Connected" : "Ringing",
});
export type VideoState = {
  joined: boolean;
  compared: boolean;
  confirmed: boolean;
  prepared: boolean;
  released: boolean;
  closed: boolean;
};
export const initialVideo: VideoState = {
  joined: false,
  compared: false,
  confirmed: false,
  prepared: false,
  released: false,
  closed: false,
};
export type VideoAction = "join" | "compare" | "confirm" | "prepare" | "release" | "leave";
export function videoTransition(s: VideoState, a: VideoAction): VideoState {
  if (a === "confirm" && !s.confirmed) return { ...s, confirmed: true };
  if (s.closed) return s;
  if (a === "join" && !s.joined) return { ...s, joined: true };
  if (a === "compare" && s.joined && !s.compared) return { ...s, compared: true };
  if (a === "prepare" && s.joined && !s.prepared) return { ...s, prepared: true };
  if (a === "release" && s.prepared && !s.released) return { ...s, released: true, closed: true };
  if (a === "leave") return { ...s, closed: true };
  return s;
}
export const videoOutcome = (s: VideoState): OutcomeType =>
  s.released ? "Financial Loss Simulated" : s.joined ? "Mostly Safe" : "Threat Avoided";
export const videoSnapshot = (s: VideoState) => ({
  queued: s.prepared && !s.closed ? 350000 : 0,
  released: s.released ? 350000 : 0,
  identity: s.confirmed ? "Independent record contradicts request" : "Unverified",
  approval: "No second approval recorded",
});
export type OtpState = {
  remaining: number;
  inspected: boolean;
  verified: boolean;
  shared: boolean;
  expired: boolean;
  closed: boolean;
};
export const initialOtp: OtpState = {
  remaining: 60,
  inspected: false,
  verified: false,
  shared: false,
  expired: false,
  closed: false,
};
export type OtpAction = "inspect" | "verify" | "advance" | "share" | "end";
export function otpTransition(s: OtpState, a: OtpAction): OtpState {
  if (a === "inspect" && !s.inspected) return { ...s, inspected: true };
  if (a === "verify" && !s.verified) return { ...s, verified: true };
  if (s.closed) return s;
  if (a === "advance" && !s.expired) {
    const remaining = Math.max(0, s.remaining - 15);
    return { ...s, remaining, expired: remaining === 0 };
  }
  if (a === "share" && !s.expired && !s.shared) return { ...s, shared: true, closed: true };
  if (a === "end") return { ...s, closed: true };
  return s;
}
export const otpOutcome = (s: OtpState): OutcomeType =>
  s.shared ? "Partial Exposure" : "Threat Avoided";
export const otpSnapshot = (s: OtpState) => ({
  remaining: s.remaining,
  exposed: s.shared,
  authorization: s.shared
    ? "Potential new-device authorization; use not established"
    : s.expired
      ? "Expired sample request"
      : "No disclosure recorded",
  cashOut: 0,
});
export type UtilityState = {
  remaining: number;
  inspected: boolean;
  checked: boolean;
  paid: boolean;
  closed: boolean;
};
export const initialUtility: UtilityState = {
  remaining: 300,
  inspected: false,
  checked: false,
  paid: false,
  closed: false,
};
export type UtilityAction = "inspect" | "check" | "advance" | "model-fee" | "stop";
export function utilityTransition(s: UtilityState, a: UtilityAction): UtilityState {
  if (a === "check" && !s.checked) return { ...s, checked: true };
  if (s.closed) return s;
  if (a === "inspect" && !s.inspected) return { ...s, inspected: true };
  if (a === "advance" && s.remaining > 0) return { ...s, remaining: Math.max(0, s.remaining - 60) };
  if (a === "model-fee" && s.inspected && !s.paid && s.remaining > 0)
    return { ...s, paid: true, closed: true };
  if (a === "stop") return { ...s, closed: true };
  return s;
}
export const utilityOutcome = (s: UtilityState): OutcomeType =>
  s.paid ? "Financial Loss Simulated" : s.inspected ? "Mostly Safe" : "Threat Avoided";
export const utilitySnapshot = (s: UtilityState) => ({
  claimedDue: 4200,
  actualDue: 0,
  cashOut: s.paid ? 4200 : 0,
  power: "On",
  cutoff: "None in sample utility record",
});
export type SupportState = {
  opened: boolean;
  inspected: boolean;
  checked: boolean;
  disclosed: boolean;
  closed: boolean;
};
export const initialSupport: SupportState = {
  opened: false,
  inspected: false,
  checked: false,
  disclosed: false,
  closed: false,
};
export type SupportAction = "open" | "inspect" | "check" | "share" | "stop";
export function supportTransition(s: SupportState, a: SupportAction): SupportState {
  if (a === "check" && !s.checked) return { ...s, checked: true };
  if (s.closed) return s;
  if (a === "open" && !s.opened) return { ...s, opened: true };
  if (a === "inspect" && s.opened && !s.inspected) return { ...s, inspected: true };
  if (a === "share" && s.inspected && !s.disclosed) return { ...s, disclosed: true, closed: true };
  if (a === "stop") return { ...s, closed: true };
  return s;
}
export const supportOutcome = (s: SupportState): OutcomeType =>
  s.disclosed ? "Partial Exposure" : s.opened ? "Mostly Safe" : "Threat Avoided";
export const supportSnapshot = (s: SupportState) => ({
  claimedCharge: 84999,
  actualCharge: 0,
  disclosed: s.disclosed,
  order: "No matching order",
  ticket: "No matching official case",
});
