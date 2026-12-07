/** Public search metadata; intentionally prevention-focused and separate from simulation logic. */
export const ROOM_SEARCH: Readonly<Record<string, readonly [string, string]>> = {
  "awaiting-delivery": [
    "Package Delivery Scam",
    "Recognize suspicious parcel delivery messages, unexpected requests for action and the importance of verifying shipment status independently."
  ],
  "mirror-login": [
    "Instagram Phishing and Fake Login",
    "Practice identifying suspicious Instagram login pages and checking the real website address before entering any account details."
  ],
  "browser-in-browser": [
    "Browser-in-Browser Phishing",
    "Learn to distinguish a simulated sign-in window from a genuine browser window and examine the trust signals before signing in."
  ],
  "ceo-email-spoof": [
    "CEO Email Fraud and Business Email Compromise",
    "Examine a simulated executive payment request and learn why independent confirmation matters when an email demands an urgent transfer."
  ],
  "refund-ghost": [
    "UPI Refund Scam",
    "Explore a simulated refund request and learn to distinguish requests to send money from legitimate incoming payments."
  ],
  "qr-overlay": [
    "QR Code Payment Fraud",
    "Examine a simulated tampered payment QR code and practice verifying the intended recipient before authorizing a payment."
  ],
  "delivery-trap": [
    "Parcel Customs Fee Scam",
    "Recognize suspicious parcel customs fee demands and learn to verify delivery charges through official channels."
  ],
  "screenshare-support": [
    "Remote Support and Screen Sharing Scam",
    "Learn how fraudulent support requests can expose private information and how to evaluate screen sharing and remote access permissions."
  ],
  "otp-60sec": [
    "Bank OTP Scam",
    "Experience a simulated urgent bank call and practice recognizing pressure to disclose a one-time password."
  ],
  "fake-recruiter": [
    "Fake Job Offer and Recruitment Fee Scam",
    "Identify suspicious job offers, advance registration fees and warning signs that call for independent employer verification."
  ],
  "recruiter-shortcut": [
    "Recruitment Social Engineering",
    "Examine a convincing recruiter message and practice verifying the opportunity instead of relying on appearances."
  ],
  "urgency-trap": [
    "Urgent Account Closure Scam",
    "Recognize artificial deadlines and threatening account messages that pressure people into acting without verification."
  ],
  "evil-twin-wifi": [
    "Evil Twin Wi-Fi Awareness",
    "Compare simulated Wi-Fi networks and learn why a familiar network name alone cannot establish trust."
  ],
  "mitm-cafe": [
    "Public Wi-Fi and HTTPS Awareness",
    "Explore how transport protection affects information exposure on a simulated shared network."
  ],
  "session-hijack": [
    "Account Session Hijacking Awareness",
    "Recognize an unfamiliar account session and explore defensive decisions for reviewing and terminating suspicious sessions."
  ],
  "fake-apk": [
    "Fake Banking App and APK Scam",
    "Recognize an unexpected banking app installation request and practice checking the source of a claimed security update."
  ],
  "macro-doc": [
    "Malicious Document and Macro Awareness",
    "Understand the difference between viewing a document, editing it and allowing embedded execution in a controlled exercise."
  ],
  "malicious-usb": [
    "Unknown USB Device Security",
    "Explore why an unfamiliar USB device should not be trusted simply because it looks recognizable."
  ],
  "familiar-voice": [
    "AI Voice Cloning Scam",
    "Recognize a simulated emergency call using a familiar voice and learn why independent identity verification matters."
  ],
  "ai-video-call": [
    "Deepfake Video Call Fraud",
    "Examine a simulated video call involving a payment request and practice verifying identity and authorization independently."
  ],
  "account-under-review": [
    "KYC Verification Scam",
    "Recognize threats of account restrictions and suspicious verification requests presented as routine KYC updates."
  ],
  "digital-arrest": [
    "Digital Arrest Scam Awareness",
    "Experience a simulated police impersonation call and learn to recognize intimidation, false authority and fraudulent payment demands."
  ],
  "instagram-copyright": [
    "Instagram Copyright Notice Phishing",
    "Recognize a simulated account suspension notice and practice verifying copyright warnings through official account channels."
  ],
  "olx-scam": [
    "OLX Marketplace QR Payment Scam",
    "Examine a simulated marketplace buyer, misleading payment evidence and suspicious QR requests before making a decision."
  ],
  "kbc-lottery": [
    "KBC Fake Lottery Scam",
    "Recognize unexpected lottery winnings and advance processing fee demands in a simulated messaging exchange."
  ],
  "telegram-investment": [
    "Telegram Investment Scam",
    "Examine simulated investment promises, apparent profits and pressure to join a private group before trusting financial claims."
  ],
  "fake-support": [
    "Fake Customer Support Scam",
    "Recognize a simulated account-lock support message and learn to verify customer support channels independently."
  ],
  "wifi-otp-intercept": [
    "Wi-Fi and OTP Security Awareness",
    "Explore the differences between communication channels and what each can expose in a controlled security exercise."
  ]
};

export const WING_SEARCH: Readonly<Record<string, readonly [string, string]>> = {
  "phishing": [
    "Phishing Awareness",
    "Explore fake login pages, suspicious notices and Wi-Fi security through interactive phishing awareness exercises."
  ],
  "social-engineering": [
    "Social Engineering Awareness",
    "Practice recognizing impersonation, urgency, fake recruitment, OTP requests and digital arrest scams."
  ],
  "financial-fraud": [
    "Online Financial Fraud Awareness",
    "Explore simulated refund scams, QR payment fraud, lottery messages and investment deception."
  ],
  "malware": [
    "Malware and Device Security Awareness",
    "Learn about suspicious apps, document macros, remote support, unknown USB devices and account sessions."
  ],
  "deepfake": [
    "AI Deepfake and Voice Scam Awareness",
    "Explore simulated voice cloning and video impersonation to practice independent identity verification."
  ]
};

const origin = "https://phisplay.vercel.app";
export function searchPage(slug: string, name: string, fallback: string, kind: "a" | "c") {
  const entry = (kind === "a" ? ROOM_SEARCH : WING_SEARCH)[slug];
  const topic = entry?.[0] ?? name;
  const description = entry?.[1] ?? fallback;
  const title = topic + (kind === "a" ? " Simulation | PhisPlay" : " | PhisPlay");
  const url = origin + "/" + kind + "/" + slug;
  return { title, description, url };
}

export function searchSchema(page: ReturnType<typeof searchPage>, wing?: {name: string; slug: string}) {
  const trail = [{ name: "PhisPlay", item: origin + "/" }];
  if (wing) trail.push({ name: wing.name, item: origin + "/c/" + wing.slug });
  trail.push({ name: page.title.split(" | ")[0], item: page.url });
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebPage", "@id": page.url + "#page", url: page.url, name: page.title, description: page.description,
        isPartOf: { "@id": origin + "/#website" }, inLanguage: "en", breadcrumb: { "@id": page.url + "#breadcrumb" } },
      { "@type": "BreadcrumbList", "@id": page.url + "#breadcrumb", itemListElement: trail.map((item, index) => ({ "@type": "ListItem", position: index + 1, ...item })) },
    ],
  };
}
