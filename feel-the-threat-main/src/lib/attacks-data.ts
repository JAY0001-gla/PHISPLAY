import {
  type IconProps,
  KeyRound,
  QrCode,
  Megaphone,
  Phone,
  Fingerprint,
  Wifi,
  Radio,
  Ghost,
  Bug,
  Mail,
  CreditCard,
  Bot,
  ShieldAlert,
  Network,
  Lock,
  FileWarning,
  Package,
  Briefcase,
} from "@/components/ui/PhisPlayIcons";
import React from "react";

export type Difficulty = "Beginner" | "Intermediate" | "Advanced";
export type Tone = "red" | "blue" | "amber";

export type EmotionSlug = "fear" | "greed" | "trust" | "authority" | "urgency" | "ai";

export type CategorySlug =
  "phishing" | "social-engineering" | "financial-fraud" | "malware" | "deepfake";

export type Category = {
  slug: CategorySlug | EmotionSlug;
  name: string;
  short: string;
  description: string;
  tone: Tone;
  chamberName: string;
  atmosphere: string;
  emotion: string;
};

export const EMOTIONS: Category[] = [
  {
    slug: "fear",
    name: "Fear Wing",
    short: "Extortion & Panic",
    description:
      "Explore the cold mechanics of digital extortion, fake arrests, and panic-inducing malware.",
    tone: "blue",
    chamberName: "The Subzero Chamber",
    atmosphere: "Harsh shadows · creeping dread · cold panic",
    emotion: "fear",
  },
  {
    slug: "greed",
    name: "Greed Wing",
    short: "Lotteries & Crypto",
    description:
      "Witness how the promise of sudden wealth dismantles critical thinking in real-time.",
    tone: "amber",
    chamberName: "The Golden Mirage",
    atmosphere: "Fast motion · seductive ambers · manufactured success",
    emotion: "greed",
  },
  {
    slug: "trust",
    name: "Trust Wing",
    short: "Spoofing & Impersonation",
    description:
      "Familiar faces and exact replicas. Feel what happens when your digital anchors are compromised.",
    tone: "blue",
    chamberName: "The Mirror Maze",
    atmosphere: "Deceptive warmth · familiar interfaces · silent betrayal",
    emotion: "betrayal",
  },
  {
    slug: "authority",
    name: "Authority Wing",
    short: "Police & Executive Traps",
    description:
      "When the boss demands a wire, or the 'police' lock your screen, the instinct is to obey. Break the habit.",
    tone: "red",
    chamberName: "The Command Room",
    atmosphere: "Sterile greys · aggressive reds · absolute compliance",
    emotion: "submission",
  },
  {
    slug: "urgency",
    name: "Urgency Wing",
    short: "OTPs & Countdowns",
    description:
      "Time is a weapon. Experience the adrenaline of ticking clocks designed to force mistakes.",
    tone: "red",
    chamberName: "The Pressure Chamber",
    atmosphere: "Flashing indicators · tight constraints · ticking clocks",
    emotion: "panic",
  },
  {
    slug: "ai",
    name: "AI Manipulation Wing",
    short: "Deepfakes & Voice Clones",
    description:
      "The Uncanny Valley is weaponized. Face the reality of synthetic voices and generated video calls.",
    tone: "amber",
    chamberName: "The Synthetic Gallery",
    atmosphere: "Glitch artifacts · digital distortion · the uncanny",
    emotion: "paranoia",
  },
];

export const CATEGORIES: Category[] = [
  {
    slug: "phishing",
    name: "Phishing Wing",
    short: "Spoofs & Clones",
    description:
      "Familiar interfaces and exact replicas. Witness how URLs and logins are weaponized.",
    tone: "blue",
    chamberName: "The Mirror Maze",
    atmosphere: "Deceptive warmth · familiar interfaces · silent betrayal",
    emotion: "Vector: Web/Email",
  },
  {
    slug: "social-engineering",
    name: "Social Engineering Wing",
    short: "Vishing & Extortion",
    description:
      "When the 'police' or 'recruiter' calls, the instinct is to obey. Break the habit.",
    tone: "red",
    chamberName: "The Command Room",
    atmosphere: "Sterile greys · aggressive reds · absolute compliance",
    emotion: "Vector: Human/Voice",
  },
  {
    slug: "financial-fraud",
    name: "Financial Fraud Wing",
    short: "Scams & Drains",
    description:
      "Witness how the promise of sudden wealth or quick payments dismantles critical thinking.",
    tone: "amber",
    chamberName: "The Golden Mirage",
    atmosphere: "Fast motion · seductive ambers · manufactured success",
    emotion: "Vector: Payment/QR",
  },
  {
    slug: "malware",
    name: "Malware Wing",
    short: "Trojans & Access",
    description: "Explore the mechanics of remote tools and payloads that hijack your system.",
    tone: "blue",
    chamberName: "The Subzero Chamber",
    atmosphere: "Harsh shadows · creeping dread · system compromise",
    emotion: "Vector: Software",
  },
  {
    slug: "deepfake",
    name: "AI & Deepfake Wing",
    short: "Synthetic Clones",
    description:
      "The Uncanny Valley is weaponized. Face the reality of synthetic voices and generated video calls.",
    tone: "amber",
    chamberName: "The Synthetic Gallery",
    atmosphere: "Glitch artifacts · digital distortion · the uncanny",
    emotion: "Vector: Synthetic Media",
  },
];

export type Attack = {
  slug: string;
  name: string;
  category: CategorySlug;
  emotionCategory: EmotionSlug;
  level: Difficulty;
  hook: string;
  trapped: string;
  Icon: React.ComponentType<IconProps>;
};

export const ATTACKS: Attack[] = [
  {
    slug: "awaiting-delivery",
    name: "Awaiting Delivery",
    category: "social-engineering",
    emotionCategory: "urgency",
    level: "Intermediate",
    hook: "Package delivery delayed. Action required.",
    trapped: "18,492",
    Icon: Package,
  },
  {
    slug: "mirror-login",
    name: "Mirror Login",
    category: "phishing",
    emotionCategory: "trust",
    level: "Beginner",
    hook: "A pixel-perfect Instagram login. The URL has one tiny lie.",
    trapped: "12,482",
    Icon: KeyRound,
  },
  {
    slug: "browser-in-browser",
    name: "Browser-in-Browser",
    category: "phishing",
    emotionCategory: "trust",
    level: "Advanced",
    hook: "An identity window drawn inside a page. Can you find its real boundary?",
    trapped: "988",
    Icon: Ghost,
  },
  {
    slug: "ceo-email-spoof",
    name: "CEO Email Spoof",
    category: "social-engineering",
    emotionCategory: "authority",
    level: "Intermediate",
    hook: "A perfectly written email from 'your CEO'. Wire it now.",
    trapped: "2,140",
    Icon: Mail,
  },

  {
    slug: "refund-ghost",
    name: "Refund Ghost",
    category: "financial-fraud",
    emotionCategory: "greed",
    level: "Beginner",
    hook: "'Approve this request to receive your ₹2,499 refund.'",
    trapped: "8,114",
    Icon: QrCode,
  },
  {
    slug: "qr-overlay",
    name: "QR Overlay",
    category: "financial-fraud",
    emotionCategory: "urgency",
    level: "Intermediate",
    hook: "A sticker over the shop's QR routes money to the attacker.",
    trapped: "3,560",
    Icon: CreditCard,
  },
  {
    slug: "delivery-trap",
    name: "Delivery Trap",
    category: "social-engineering",
    emotionCategory: "urgency",
    level: "Beginner",
    hook: "Your package needs ₹15 customs. Pay now or it returns.",
    trapped: "6,902",
    Icon: Megaphone,
  },
  {
    slug: "screenshare-support",
    name: "Screen Share Support",
    category: "malware",
    emotionCategory: "trust",
    level: "Intermediate",
    hook: "Install a remote support tool so 'customer care' can credit your refund.",
    trapped: "1,940",
    Icon: Phone,
  },

  {
    slug: "otp-60sec",
    name: "The 60-Second OTP",
    category: "social-engineering",
    emotionCategory: "urgency",
    level: "Intermediate",
    hook: "A calm voice from 'the bank' needs the code. Right now.",
    trapped: "4,571",
    Icon: Phone,
  },
  {
    slug: "fake-recruiter",
    name: "Fake Recruiter",
    category: "social-engineering",
    emotionCategory: "greed",
    level: "Intermediate",
    hook: "Dream offer. Just pay a small 'registration fee' first.",
    trapped: "3,290",
    Icon: Fingerprint,
  },
  {
    slug: "recruiter-shortcut",
    name: "The Recruiter's Shortcut",
    category: "social-engineering",
    emotionCategory: "trust",
    level: "Beginner",
    hook: "A recruiter message that feels completely real. The job offer itself is the bait.",
    trapped: "6,870",
    Icon: Briefcase,
  },
  {
    slug: "urgency-trap",
    name: "Urgency Trap",
    category: "social-engineering",
    emotionCategory: "urgency",
    level: "Beginner",
    hook: "'Your account will be closed in 5 minutes.' Tick. Tick.",
    trapped: "5,012",
    Icon: ShieldAlert,
  },

  {
    slug: "evil-twin-wifi",
    name: "Evil Twin WiFi",
    category: "phishing",
    emotionCategory: "trust",
    level: "Advanced",
    hook: "Two familiar network names. Which one belongs to the terminal?",
    trapped: "1,847",
    Icon: Wifi,
  },
  {
    slug: "mitm-cafe",
    name: "Café MITM",
    category: "phishing",
    emotionCategory: "trust",
    level: "Advanced",
    hook: "Same shared network, different transport protection.",
    trapped: "742",
    Icon: Network,
  },
  {
    slug: "session-hijack",
    name: "Session Hijack",
    category: "malware",
    emotionCategory: "trust",
    level: "Advanced",
    hook: "An unfamiliar session is still active. Can you terminate it?",
    trapped: "612",
    Icon: Lock,
  },

  {
    slug: "fake-apk",
    name: "Fake Banking APK",
    category: "malware",
    emotionCategory: "fear",
    level: "Intermediate",
    hook: "A 'security update' from your bank. It is not from your bank.",
    trapped: "2,985",
    Icon: Bug,
  },
  {
    slug: "macro-doc",
    name: "Macro Document",
    category: "malware",
    emotionCategory: "trust",
    level: "Intermediate",
    hook: "Viewing, editing, and embedded execution are different decisions.",
    trapped: "1,420",
    Icon: FileWarning,
  },
  {
    slug: "malicious-usb",
    name: "Malicious USB",
    category: "malware",
    emotionCategory: "trust",
    level: "Intermediate",
    hook: "An unknown USB device in the office lobby. Recognition is not authorization.",
    trapped: "1,104",
    Icon: ShieldAlert,
  },

  {
    slug: "familiar-voice",
    name: "Familiar Voice",
    category: "deepfake",
    emotionCategory: "trust",
    level: "Advanced",
    hook: "Your relative is in trouble. The voice is theirs. It isn't.",
    trapped: "12,410",
    Icon: Radio,
  },
  {
    slug: "ai-video-call",
    name: "AI Video Call",
    category: "deepfake",
    emotionCategory: "ai",
    level: "Advanced",
    hook: "Your boss is on camera approving the wire. It's a model.",
    trapped: "880",
    Icon: Bot,
  },
  {
    slug: "account-under-review",
    category: "social-engineering",
    emotionCategory: "authority",
    name: "Account Under Review",
    hook: "Your KYC verification is pending. Action required to prevent account freeze.",
    level: "Intermediate",
    trapped: "28,491",
    Icon: ShieldAlert,
  },
  {
    slug: "digital-arrest",
    name: "Digital Arrest",
    category: "social-engineering",
    emotionCategory: "fear",
    level: "Advanced",
    hook: "A fake police video call claiming you are under 'digital arrest' for money laundering.",
    trapped: "4,291",
    Icon: Phone,
  },

  {
    slug: "instagram-copyright",
    name: "Instagram Copyright",
    category: "phishing",
    emotionCategory: "fear",
    level: "Intermediate",
    hook: "Fake copyright notice claiming your account will be disabled in 24 hours.",
    trapped: "3,114",
    Icon: ShieldAlert,
  },
  {
    slug: "olx-scam",
    name: "OLX Marketplace Scam",
    category: "financial-fraud",
    emotionCategory: "greed",
    level: "Beginner",
    hook: "A buyer sends a fake QR code and payment screenshot. 'Scan to receive cash.'",
    trapped: "7,842",
    Icon: QrCode,
  },
  {
    slug: "kbc-lottery",
    name: "KBC Fake Lottery",
    category: "financial-fraud",
    emotionCategory: "greed",
    level: "Beginner",
    hook: "A WhatsApp message: 'You won ₹25 Lakh KBC Lottery.' Just pay the processing fee.",
    trapped: "9,120",
    Icon: Megaphone,
  },
  {
    slug: "telegram-investment",
    name: "Telegram Investment",
    category: "financial-fraud",
    emotionCategory: "greed",
    level: "Intermediate",
    hook: "High-yield crypto group shows live investor profits. Join the VIP channel.",
    trapped: "6,412",
    Icon: Phone,
  },
  {
    slug: "fake-support",
    name: "Fake Customer Support",
    category: "social-engineering",
    emotionCategory: "trust",
    level: "Beginner",
    hook: "'Your Amazon account has a lock request.' Support ticket dashboard takeover.",
    trapped: "4,198",
    Icon: Phone,
  },
  {
    slug: "wifi-otp-intercept",
    name: "WiFi + OTP Intercept",
    category: "phishing",
    emotionCategory: "trust",
    level: "Advanced",
    hook: "One phone, two communication channels. What can each actually expose?",
    trapped: "1,608",
    Icon: Wifi,
  },
];

export const TONE_MAP: Record<Tone, { bg: string; text: string; ring: string }> = {
  red: { bg: "bg-danger/10", text: "text-danger", ring: "ring-danger/30" },
  blue: { bg: "bg-info/10", text: "text-info", ring: "ring-info/30" },
  amber: { bg: "bg-warning/10", text: "text-warning", ring: "ring-warning/30" },
};

export function getCategory(slug: string): Category | undefined {
  return [...CATEGORIES, ...EMOTIONS].find((c) => c.slug === slug);
}
export function getAttack(slug: string): Attack | undefined {
  return ATTACKS.find((a) => a.slug === slug);
}
export function attacksByCategory(slug: CategorySlug | EmotionSlug): Attack[] {
  return ATTACKS.filter((a) => a.category === slug || a.emotionCategory === slug);
}
