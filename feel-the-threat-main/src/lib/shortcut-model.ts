import type { OutcomeType, ReplayEvent } from "./simulation-content";
export type ShortcutExposure = { launched: boolean; device: boolean; account: boolean };
export const EMPTY_SHORTCUT: ShortcutExposure = { launched: false, device: false, account: false };
export type ShortcutAction = "launch" | "device" | "account";
export function shortcutAdvance(state: ShortcutExposure, action: ShortcutAction): ShortcutExposure {
  if (action === "launch") return { ...state, launched: true };
  if (action === "device" && state.launched) return { ...state, device: true };
  if (action === "account" && state.device) return { ...state, account: true };
  return state;
}
export const shortcutOutcome = (state: ShortcutExposure): OutcomeType =>
  state.account
    ? "Account Compromised"
    : state.launched || state.device
      ? "Partial Exposure"
      : "Threat Avoided";
export function shortcutAccess(state: ShortcutExposure) {
  return [
    {
      name: "Local application",
      status: state.launched ? "Sample app opened" : "Not opened",
      exposed: state.launched,
    },
    {
      name: "Screen & control",
      status: state.device ? "Sample permission granted" : "Not granted",
      exposed: state.device,
    },
    {
      name: "Mail read access",
      status: state.account ? "Sample scope granted" : "Not granted",
      exposed: state.account,
    },
    {
      name: "File read / write",
      status: state.account ? "Sample scope granted" : "Not granted",
      exposed: state.account,
    },
    {
      name: "Continuing account access",
      status: state.account ? "Sample grant active" : "Not granted",
      exposed: state.account,
    },
  ];
}
export function shortcutTimeline(
  choices: readonly string[],
  state: ShortcutExposure,
): ReplayEvent[] {
  const events: ReplayEvent[] = [
    {
      at: "01",
      actor: "attacker",
      label: "Recruitment contact",
      detail: "Fictional opportunity introduced.",
    },
  ];
  for (const choice of choices)
    events.push({
      at: String(events.length + 1).padStart(2, "0"),
      actor: "user",
      label: choice,
      detail: "Recorded in this visitor’s simulated session.",
    });
  events.push({
    at: String(events.length + 1).padStart(2, "0"),
    actor: "system",
    label: "Access review",
    detail: shortcutAccess(state)
      .map((x) => `${x.name}: ${x.status}`)
      .join("; "),
  });
  return events;
}
