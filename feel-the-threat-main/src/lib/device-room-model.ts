import type { OutcomeType } from "./simulation-content";

// All devices, files, permissions, and observations are fictional state only.
export type Screen = "support" | "orders" | "private";
export type ShareMode = "none" | "window" | "display";
export type ShareState = {
  screen: Screen;
  mode: ShareMode;
  requested: boolean;
  verified: boolean;
  control: boolean;
  everShared: boolean;
  everControl: boolean;
  privateSeen: boolean;
  ended: boolean;
  closed: boolean;
};
export type ShareAction =
  | "inspect"
  | "verify"
  | "support"
  | "orders"
  | "private"
  | "share-window"
  | "share-display"
  | "grant-control"
  | "revoke-control"
  | "stop"
  | "finish";
export const initialShare: ShareState = {
  screen: "support",
  mode: "none",
  requested: false,
  verified: false,
  control: false,
  everShared: false,
  everControl: false,
  privateSeen: false,
  ended: false,
  closed: false,
};
export function shareTransition(s: ShareState, a: ShareAction): ShareState {
  if (s.closed) return s;
  let n: ShareState = s;
  if (a === "inspect" && !s.requested) n = { ...s, requested: true };
  if (a === "verify" && !s.verified) n = { ...s, verified: true };
  if (["support", "orders", "private"].includes(a) && s.screen !== a)
    n = { ...s, screen: a as Screen };
  if (!s.ended && s.requested && (a === "share-window" || a === "share-display")) {
    const mode = a === "share-window" ? "window" : "display";
    if (s.mode !== mode) n = { ...s, mode, control: false, everShared: true };
  }
  if (a === "grant-control" && s.mode === "display" && !s.control && !s.ended)
    n = { ...s, control: true, everControl: true };
  if (a === "revoke-control" && s.control) n = { ...s, control: false };
  if (a === "stop" && !s.ended) n = { ...s, mode: "none", control: false, ended: true };
  if (a === "finish") n = { ...s, mode: "none", control: false, ended: true, closed: true };
  if (n.mode === "display" && n.screen === "private" && !n.privateSeen)
    n = { ...n, privateSeen: true };
  return n;
}
export const shareSnapshot = (s: ShareState) => ({
  visible: s.mode === "none" ? "nothing" : s.mode === "window" ? "support" : s.screen,
  control: s.control,
  privateSeen: s.privateSeen,
  everControl: s.everControl,
  cashOut: 0,
});
export const shareOutcome = (s: ShareState): OutcomeType =>
  s.privateSeen || s.everControl
    ? "Partial Exposure"
    : s.everShared
      ? "Mostly Safe"
      : "Threat Avoided";

export type AppPermission = "notifications" | "accessibility";
export type ApkState = {
  inspected: boolean;
  verified: boolean;
  stage: "notice" | "review" | "installed" | "removed" | "discarded";
  permissions: AppPermission[];
  everGranted: AppPermission[];
  everInstalled: boolean;
  closed: boolean;
};
export type ApkAction =
  | "inspect"
  | "verify"
  | "review"
  | "model-install"
  | "grant-notifications"
  | "grant-accessibility"
  | "revoke-notifications"
  | "revoke-accessibility"
  | "remove"
  | "discard"
  | "finish";
export const initialApk: ApkState = {
  inspected: false,
  verified: false,
  stage: "notice",
  permissions: [],
  everGranted: [],
  everInstalled: false,
  closed: false,
};
export function apkTransition(s: ApkState, a: ApkAction): ApkState {
  if (s.closed) return s;
  if (a === "inspect" && !s.inspected) return { ...s, inspected: true };
  if (a === "verify" && !s.verified) return { ...s, verified: true };
  if (a === "review" && s.stage === "notice") return { ...s, stage: "review" };
  if (a === "model-install" && s.stage === "review" && s.inspected)
    return { ...s, stage: "installed", everInstalled: true };
  if (a === "discard" && (s.stage === "notice" || s.stage === "review"))
    return { ...s, stage: "discarded" };
  if (a === "remove" && s.stage === "installed") return { ...s, stage: "removed", permissions: [] };
  if (a === "finish") return { ...s, closed: true };
  if (s.stage === "installed") {
    const p = a.endsWith("notifications")
      ? "notifications"
      : a.endsWith("accessibility")
        ? "accessibility"
        : null;
    if (p && a.startsWith("grant-") && !s.permissions.includes(p))
      return {
        ...s,
        permissions: [...s.permissions, p],
        everGranted: s.everGranted.includes(p) ? s.everGranted : [...s.everGranted, p],
      };
    if (p && a.startsWith("revoke-") && s.permissions.includes(p))
      return { ...s, permissions: s.permissions.filter((x) => x !== p) };
  }
  return s;
}
export const apkSnapshot = (s: ApkState) => ({
  installed: s.stage === "installed",
  notificationAccess: s.permissions.includes("notifications"),
  accessibilityAccess: s.permissions.includes("accessibility"),
  historical: s.everGranted.length,
  cashOut: 0,
});
export const apkOutcome = (s: ApkState): OutcomeType =>
  s.everGranted.length
    ? "High Risk"
    : s.everInstalled
      ? "Partial Exposure"
      : s.stage === "review" || s.inspected
        ? "Mostly Safe"
        : "Threat Avoided";

export type DocPolicy = "modern" | "legacy";
export type DocState = {
  policy: DocPolicy;
  opened: boolean;
  inspected: boolean;
  verified: boolean;
  editing: boolean;
  ran: boolean;
  blocked: boolean;
  documentClosed: boolean;
  reported: boolean;
  closed: boolean;
};
export type DocAction =
  | "modern"
  | "legacy"
  | "open"
  | "inspect"
  | "verify"
  | "edit"
  | "model-content"
  | "close-document"
  | "report"
  | "finish";
export const initialDoc: DocState = {
  policy: "modern",
  opened: false,
  inspected: false,
  verified: false,
  editing: false,
  ran: false,
  blocked: false,
  documentClosed: false,
  reported: false,
  closed: false,
};
export function docTransition(s: DocState, a: DocAction): DocState {
  if (s.closed) return s;
  if ((a === "modern" || a === "legacy") && !s.opened && !s.documentClosed && s.policy !== a)
    return { ...s, policy: a };
  if (a === "open" && !s.opened && !s.documentClosed) return { ...s, opened: true };
  if (a === "inspect" && !s.inspected) return { ...s, inspected: true };
  if (a === "verify" && !s.verified) return { ...s, verified: true };
  if (a === "report" && !s.reported)
    return { ...s, reported: true, documentClosed: true, editing: false };
  if (a === "close-document" && !s.documentClosed)
    return { ...s, documentClosed: true, editing: false };
  if (a === "finish") return { ...s, documentClosed: true, editing: false, closed: true };
  if (!s.opened || s.documentClosed) return s;
  if (a === "edit" && !s.editing) return { ...s, editing: true };
  if (a === "model-content") {
    if (s.policy === "modern" && !s.blocked) return { ...s, blocked: true };
    if (s.policy === "legacy" && s.editing && !s.ran) return { ...s, ran: true };
  }
  return s;
}
export const docSnapshot = (s: DocState) => ({
  view: s.documentClosed
    ? "Closed"
    : !s.opened
      ? "Inbox"
      : s.editing
        ? "Editing"
        : "Protected view",
  macro: s.ran ? "Modeled execution" : s.blocked ? "Blocked by policy" : "Not executed",
  historicalExecution: s.ran,
  actualCodeExecuted: false,
});
export const docOutcome = (s: DocState): OutcomeType =>
  s.ran ? "High Risk" : s.opened ? "Mostly Safe" : "Threat Avoided";

export type UsbPolicy = "managed" | "unrestricted";
export type UsbState = {
  policy: UsbPolicy;
  examined: boolean;
  connected: boolean;
  everConnected: boolean;
  recognized: boolean;
  allowed: boolean;
  everAllowed: boolean;
  reported: boolean;
  removed: boolean;
  closed: boolean;
};
export type UsbAction =
  | "managed"
  | "unrestricted"
  | "inspect"
  | "connect"
  | "recognize"
  | "disconnect"
  | "report"
  | "finish";
export const initialUsb: UsbState = {
  policy: "managed",
  examined: false,
  connected: false,
  everConnected: false,
  recognized: false,
  allowed: false,
  everAllowed: false,
  reported: false,
  removed: false,
  closed: false,
};
export function usbTransition(s: UsbState, a: UsbAction): UsbState {
  if (s.closed) return s;
  if (
    (a === "managed" || a === "unrestricted") &&
    !s.everConnected &&
    !s.reported &&
    s.policy !== a
  )
    return { ...s, policy: a };
  if (a === "inspect" && !s.examined) return { ...s, examined: true };
  if (a === "connect" && !s.everConnected && !s.reported)
    return { ...s, connected: true, everConnected: true };
  if (a === "recognize" && s.connected && !s.recognized)
    return {
      ...s,
      recognized: true,
      allowed: s.policy === "unrestricted",
      everAllowed: s.policy === "unrestricted",
    };
  if (a === "disconnect" && s.connected)
    return { ...s, connected: false, allowed: false, removed: true };
  if (a === "report" && !s.reported)
    return { ...s, reported: true, connected: false, allowed: false, removed: s.everConnected };
  if (a === "finish")
    return { ...s, connected: false, allowed: false, removed: s.everConnected, closed: true };
  return s;
}
export const usbSnapshot = (s: UsbState) => ({
  port: s.connected ? "Connected" : "Disconnected",
  recognition: s.recognized ? "Unapproved peripheral class" : "Not identified",
  access: s.allowed ? "Allowed in model" : s.recognized ? "No active grant" : "Not evaluated",
  pastGrant: s.everAllowed,
  actualDeviceAccess: false,
});
export const usbOutcome = (s: UsbState): OutcomeType =>
  s.everAllowed ? "High Risk" : s.everConnected ? "Mostly Safe" : "Threat Avoided";
