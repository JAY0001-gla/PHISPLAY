const fs = require("fs");
let code = fs.readFileSync("src/lib/attacks-data.ts", "utf8");

code = code.replace(
  /export type CategorySlug =[\s\S]*?export type Category = \{[\s\S]*?\};/,
  `export type EmotionSlug = 'fear' | 'greed' | 'trust' | 'authority' | 'urgency' | 'ai';

export type CategorySlug = 'phishing' | 'social-engineering' | 'financial-fraud' | 'malware' | 'deepfake';

export type Category = {
  slug: CategorySlug | EmotionSlug;
  name: string;
  short: string;
  description: string;
  tone: Tone;
  chamberName: string;
  atmosphere: string;
  emotion: string;
};`,
);

const emotionsArray = `export const EMOTIONS: Category[] = [
  { slug: 'fear', name: 'Fear Wing', short: 'Extortion & Panic', description: 'Explore the cold mechanics of digital extortion, fake arrests, and panic-inducing malware.', tone: 'blue', chamberName: 'The Subzero Chamber', atmosphere: 'Harsh shadows · creeping dread · cold panic', emotion: 'fear' },
  { slug: 'greed', name: 'Greed Wing', short: 'Lotteries & Crypto', description: 'Witness how the promise of sudden wealth dismantles critical thinking in real-time.', tone: 'amber', chamberName: 'The Golden Mirage', atmosphere: 'Fast motion · seductive ambers · manufactured success', emotion: 'greed' },
  { slug: 'trust', name: 'Trust Wing', short: 'Spoofing & Impersonation', description: 'Familiar faces and exact replicas. Feel what happens when your digital anchors are compromised.', tone: 'blue', chamberName: 'The Mirror Maze', atmosphere: 'Deceptive warmth · familiar interfaces · silent betrayal', emotion: 'betrayal' },
  { slug: 'authority', name: 'Authority Wing', short: 'Police & Executive Traps', description: 'When the boss demands a wire, or the \\'police\\' lock your screen, the instinct is to obey. Break the habit.', tone: 'red', chamberName: 'The Command Room', atmosphere: 'Sterile greys · aggressive reds · absolute compliance', emotion: 'submission' },
  { slug: 'urgency', name: 'Urgency Wing', short: 'OTPs & Countdowns', description: 'Time is a weapon. Experience the adrenaline of ticking clocks designed to force mistakes.', tone: 'red', chamberName: 'The Pressure Chamber', atmosphere: 'Flashing indicators · tight constraints · ticking clocks', emotion: 'panic' },
  { slug: 'ai', name: 'AI Manipulation Wing', short: 'Deepfakes & Voice Clones', description: 'The Uncanny Valley is weaponized. Face the reality of synthetic voices and generated video calls.', tone: 'amber', chamberName: 'The Synthetic Gallery', atmosphere: 'Glitch artifacts · digital distortion · the uncanny', emotion: 'paranoia' }
];

`;

code = code.replace("export const CATEGORIES:", emotionsArray + "export const CATEGORIES:");

code = code.replace(
  /export type Attack = \{[\s\S]*?\};/,
  `export type Attack = {
  slug: string;
  name: string;
  category: CategorySlug;
  emotionCategory: EmotionSlug;
  level: Difficulty;
  hook: string;
  trapped: string;
  Icon: React.ComponentType<any>;
};`,
);

const mapping = {
  "mirror-login": "trust",
  "browser-in-browser": "trust",
  "ceo-email-spoof": "authority",
  "refund-ghost": "greed",
  "qr-overlay": "urgency",
  "delivery-trap": "urgency",
  "screenshare-support": "trust",
  "otp-60sec": "urgency",
  "fake-recruiter": "greed",
  "urgency-trap": "urgency",
  "evil-twin-wifi": "trust",
  "mitm-cafe": "trust",
  "session-hijack": "trust",
  "fake-apk": "fear",
  "macro-doc": "trust",
  "malicious-usb": "trust",
  "urgent-voice": "ai",
  "ai-video-call": "ai",
  "digital-arrest": "fear",
  "instagram-copyright": "fear",
  "olx-scam": "greed",
  "kbc-lottery": "greed",
  "telegram-investment": "greed",
  "fake-support": "trust",
  "wifi-otp-intercept": "trust",
};

for (const [slug, emotion] of Object.entries(mapping)) {
  const regex = new RegExp(`(slug:\\s*["']${slug}["'][\\s\\S]*?category:\\s*["'][^"]+["'],)`);
  code = code.replace(regex, `$1\n    emotionCategory: "${emotion}",`);
}

code = code.replace(
  "CATEGORIES.find((c) => c.slug === slug)",
  "[...CATEGORIES, ...EMOTIONS].find((c) => c.slug === slug)",
);
code = code.replace(
  "export function attacksByCategory(slug: CategorySlug): Attack[] {",
  "export function attacksByCategory(slug: CategorySlug | EmotionSlug): Attack[] {",
);
code = code.replace(
  "ATTACKS.filter((a) => a.category === slug)",
  "ATTACKS.filter((a) => a.category === slug || a.emotionCategory === slug)",
);

fs.writeFileSync("src/lib/attacks-data.ts", code);
console.log("Successfully updated attacks-data.ts");
