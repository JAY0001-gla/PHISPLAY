/** Release candidate catalogue. All original exhibits are accessible; deployment still requires QA. */
export const PUBLIC_ROOM_SLUGS = [
  "awaiting-delivery",
  "mirror-login",
  "browser-in-browser",
  "ceo-email-spoof",
  "refund-ghost",
  "qr-overlay",
  "delivery-trap",
  "screenshare-support",
  "otp-60sec",
  "fake-recruiter",
  "recruiter-shortcut",
  "urgency-trap",
  "evil-twin-wifi",
  "mitm-cafe",
  "session-hijack",
  "fake-apk",
  "macro-doc",
  "malicious-usb",
  "familiar-voice",
  "ai-video-call",
  "account-under-review",
  "digital-arrest",
  "instagram-copyright",
  "olx-scam",
  "kbc-lottery",
  "telegram-investment",
  "fake-support",
  "wifi-otp-intercept",
] as const;
export const PUBLIC_WING_SLUGS = [
  "phishing",
  "social-engineering",
  "financial-fraud",
  "malware",
  "deepfake",
] as const;
export const PUBLIC_ROOM_COUNT = PUBLIC_ROOM_SLUGS.length;
const publicRooms = new Set<string>(PUBLIC_ROOM_SLUGS);
const publicWings = new Set<string>(PUBLIC_WING_SLUGS);
export function isPublicRoom(slug: string): boolean {
  return publicRooms.has(slug);
}
export function isPublicWing(slug: string): boolean {
  return publicWings.has(slug);
}
export const completionKey = (slug: string) => `phisplay_completed_${slug}`;
export function readCompletedRooms(read: (key: string) => string | null): Set<string> {
  return new Set(PUBLIC_ROOM_SLUGS.filter((slug) => read(completionKey(slug)) === "true"));
}
