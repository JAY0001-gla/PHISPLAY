import type { OutcomeType } from "./simulation-content";

// All state is fictional. No browser network, credentials, tokens or device APIs.
export type Hotspot = "none" | "lookalike" | "verified" | "cellular";
export type AirportState = {
  connection: Hotspot;
  checked: boolean;
  inspected: boolean;
  disclosed: boolean;
  joinedUnverified: boolean;
  closed: boolean;
};
export const initialAirport: AirportState = {
  connection: "none",
  checked: false,
  inspected: false,
  disclosed: false,
  joinedUnverified: false,
  closed: false,
};
export type AirportAction =
  | "check"
  | "join-lookalike"
  | "join-verified"
  | "cellular"
  | "inspect"
  | "sample-disclosure"
  | "disconnect"
  | "finish";
export function airportTransition(s: AirportState, a: AirportAction): AirportState {
  if (s.closed) return s;
  if (a === "check" && !s.checked) return { ...s, checked: true };
  if (a === "join-lookalike" && s.connection !== "lookalike")
    return { ...s, connection: "lookalike", joinedUnverified: true };
  if (a === "join-verified" && s.checked && s.connection !== "verified")
    return { ...s, connection: "verified" };
  if (a === "cellular" && s.connection !== "cellular") return { ...s, connection: "cellular" };
  if (a === "inspect" && s.connection === "lookalike" && !s.inspected)
    return { ...s, inspected: true };
  if (a === "sample-disclosure" && s.connection === "lookalike" && s.inspected && !s.disclosed)
    return { ...s, disclosed: true };
  if (a === "disconnect" && s.connection !== "none") return { ...s, connection: "none" };
  if (a === "finish") return { ...s, closed: true };
  return s;
}
export const airportOutcome = (s: AirportState): OutcomeType =>
  s.disclosed ? "Partial Exposure" : s.joinedUnverified ? "Mostly Safe" : "Threat Avoided";

export type Transport = "http" | "https" | "invalid-certificate";
export type Frame = { kind: Transport; delivered: boolean; visible: boolean };
export type CafeState = {
  transport: Transport;
  frames: Frame[];
  inspected: boolean;
  closed: boolean;
};
export const initialCafe: CafeState = {
  transport: "https",
  frames: [],
  inspected: false,
  closed: false,
};
export type CafeAction = "http" | "https" | "invalid-certificate" | "send" | "inspect" | "finish";
export function cafeTransition(s: CafeState, a: CafeAction): CafeState {
  if (s.closed) return s;
  if (a === "http" || a === "https" || a === "invalid-certificate")
    return a === s.transport ? s : { ...s, transport: a };
  if (a === "send" && s.frames.length < 12)
    return {
      ...s,
      frames: [
        ...s.frames,
        {
          kind: s.transport,
          delivered: s.transport !== "invalid-certificate",
          visible: s.transport === "http",
        },
      ],
    };
  if (a === "inspect" && s.frames.length && !s.inspected) return { ...s, inspected: true };
  if (a === "finish") return { ...s, closed: true };
  return s;
}
export const cafeSnapshot = (s: CafeState) => ({
  delivered: s.frames.filter((f) => f.delivered).length,
  visible: s.frames.filter((f) => f.visible).length,
  blocked: s.frames.filter((f) => !f.delivered).length,
});
export const cafeOutcome = (s: CafeState): OutcomeType =>
  cafeSnapshot(s).visible ? "Partial Exposure" : s.frames.length ? "Mostly Safe" : "Threat Avoided";

export type ChannelState = {
  wifi: boolean;
  everWifi: boolean;
  examined: boolean;
  purpose: boolean;
  disclosed: boolean;
  cancelled: boolean;
  closed: boolean;
};
export const initialChannel: ChannelState = {
  wifi: false,
  everWifi: false,
  examined: false,
  purpose: false,
  disclosed: false,
  cancelled: false,
  closed: false,
};
export type ChannelAction =
  | "join"
  | "leave"
  | "inspect-paths"
  | "inspect-purpose"
  | "sample-disclosure"
  | "cancel"
  | "finish";
export function channelTransition(s: ChannelState, a: ChannelAction): ChannelState {
  if (s.closed) return s;
  if (a === "join" && !s.wifi) return { ...s, wifi: true, everWifi: true };
  if (a === "leave" && s.wifi) return { ...s, wifi: false };
  if (a === "inspect-paths" && !s.examined) return { ...s, examined: true };
  if (a === "inspect-purpose" && !s.purpose) return { ...s, purpose: true };
  if (a === "sample-disclosure" && s.purpose && !s.cancelled && !s.disclosed)
    return { ...s, disclosed: true };
  if (a === "cancel" && !s.cancelled) return { ...s, cancelled: true };
  if (a === "finish") return { ...s, closed: true };
  return s;
}
export const channelSnapshot = (s: ChannelState) => ({
  wifi: s.wifi,
  cellularSms: "Separate modeled channel",
  wifiReadsSms: false,
  possibleExposure: s.disclosed,
  cashOut: 0,
  authorization: s.cancelled
    ? "Cancelled"
    : s.disclosed
      ? "Sample disclosed; use not established"
      : "Not disclosed",
});
export const channelOutcome = (s: ChannelState): OutcomeType =>
  s.disclosed ? "Partial Exposure" : s.everWifi ? "Mostly Safe" : "Threat Avoided";

export type SessionState = {
  minutes: number;
  localOpen: boolean;
  trustedActive: boolean;
  unknownActive: boolean;
  unknownEver: boolean;
  reviewed: boolean;
  historyRetained: boolean;
  closed: boolean;
};
export const initialSession: SessionState = {
  minutes: 0,
  localOpen: true,
  trustedActive: true,
  unknownActive: false,
  unknownEver: false,
  reviewed: false,
  historyRetained: false,
  closed: false,
};
export type SessionAction =
  | "review"
  | "model-incident"
  | "close-window"
  | "sign-out-local"
  | "revoke-unknown"
  | "revoke-all"
  | "advance"
  | "finish";
export function sessionTransition(s: SessionState, a: SessionAction): SessionState {
  if (s.closed) return s;
  if (a === "review" && !s.reviewed) return { ...s, reviewed: true };
  if (a === "model-incident" && !s.unknownEver && s.trustedActive && s.minutes < 30)
    return { ...s, unknownActive: true, unknownEver: true, historyRetained: true };
  if (a === "close-window" && s.localOpen) return { ...s, localOpen: false };
  if (a === "sign-out-local" && s.trustedActive)
    return { ...s, localOpen: false, trustedActive: false };
  if (a === "revoke-unknown" && s.unknownActive) return { ...s, unknownActive: false };
  if (a === "revoke-all" && (s.trustedActive || s.unknownActive))
    return { ...s, localOpen: false, trustedActive: false, unknownActive: false };
  if (a === "advance" && s.minutes < 30) {
    const minutes = Math.min(30, s.minutes + 10);
    return {
      ...s,
      minutes,
      ...(minutes === 30 ? { trustedActive: false, unknownActive: false } : {}),
    };
  }
  if (a === "finish") return { ...s, closed: true };
  return s;
}
export const sessionSnapshot = (s: SessionState) => ({
  active: Number(s.trustedActive) + Number(s.unknownActive),
  unfamiliar: s.unknownActive,
  recordedIncident: s.historyRetained,
  expired: s.minutes === 30,
});
export const sessionOutcome = (s: SessionState): OutcomeType =>
  s.unknownEver ? "Account Compromised" : s.reviewed ? "Mostly Safe" : "Threat Avoided";
