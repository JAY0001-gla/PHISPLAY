/** Mirror Login has a specific causal model, not a generic quiz score. */
export const MIRROR_FLAGS = [
  "sender",
  "urgency",
  "link",
  "domain",
  "ssl",
  "branding",
  "form",
] as const;
export type MirrorStage =
  | "lockscreen"
  | "phone-home"
  | "inbox"
  | "email"
  | "browser"
  | "login"
  | "loading"
  | "notifications"
  | "timeline";
export const MIRROR_SCENES: Record<
  MirrorStage,
  { chapter: number; name: string; context: string }
> = {
  lockscreen: { chapter: 1, name: "11:42 PM", context: "A quiet desk. A phone wakes." },
  "phone-home": { chapter: 1, name: "Your device", context: "Choose which app to open." },
  inbox: { chapter: 2, name: "The inbox", context: "Read or inspect the messages." },
  email: { chapter: 3, name: "The warning", context: "A message asks you to act." },
  browser: { chapter: 4, name: "The destination", context: "Inspect the browser itself." },
  login: {
    chapter: 4,
    name: "The imitation",
    context: "Inspect or use the demonstration account.",
  },
  loading: {
    chapter: 5,
    name: "The handover",
    context: "A local reconstruction of credential exposure.",
  },
  notifications: {
    chapter: 6,
    name: "The aftermath",
    context: "Watch the fictional account change.",
  },
  timeline: { chapter: 6, name: "The incident", context: "Review your path." },
};
export function mirrorOutcome(exposed: boolean, visitedPortal: boolean) {
  return exposed ? "Account Compromised" : visitedPortal ? "Mostly Safe" : "Threat Avoided";
}
export function mirrorEvidenceCount(flags: readonly string[]) {
  return MIRROR_FLAGS.filter((flag) => flags.includes(flag)).length;
}
export const MIRROR_AFTERMATH = [
  {
    at: "T+15m",
    label: "New login detected",
    detail: "The fictional account accepts a new session in this scenario.",
  },
  {
    at: "T+30m",
    label: "Recovery email changed",
    detail: "The fictional account recovery contact changes.",
  },
  {
    at: "T+1h",
    label: "Account locked",
    detail: "The fictional password changes and the original session ends.",
  },
] as const;
