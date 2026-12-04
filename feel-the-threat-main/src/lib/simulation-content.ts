import {
  getAttack,
  getCategory,
  type Attack,
  type Category,
  type CategorySlug,
} from "./attacks-data";

export type SimPhase =
  | "intro"
  | "interact"
  | "decide"
  | "reveal"
  | "replay"
  | "investigation"
  | "consequence"
  | "debrief";

export type ReplayEvent = {
  at: string;
  actor: "user" | "attacker" | "system";
  label: string;
  detail: string;
};

export type RedFlag = {
  flag: string;
  psychology: string;
};

export type OutcomeType =
  | "Threat Avoided"
  | "Mostly Safe"
  | "Partial Exposure"
  | "High Risk"
  | "Account Compromised"
  | "Financial Loss Simulated"
  | "Pending";

export type SimulationContent = {
  slug: string;
  intro: {
    location: string;
    time: string;
    narrative: string;
    emotionalHook: string;
    sandboxNote: string;
  };

  // Legacy fields (optional for gradual migration)
  interact?: {
    fakeUrl: string;
    displayHost: string;
    uiTitle: string;
    uiSubtitle: string;
    primaryAction: string;
    pressureLabel: string;
    pressureLevel: string;
  };
  decision?: {
    prompt: string;
    legitLabel: string;
    scamLabel: string;
  };
  consequence?: {
    caughtTitle: string;
    caughtLead: string;
    safeTitle: string;
    safeLead: string;
    redFlags: RedFlag[];
    realWorldImpact: string;
    prevention: string[];
  };

  // New Investigation Fields
  investigation?: {
    totalFlags: number;
    flags: { id: string; description: string; psychology: string }[];
  };
  psychology?: {
    exploited: string[];
    resisted: string[];
  };

  replay: ReplayEvent[];
};

const DETAILED: Record<string, SimulationContent> = {
  "session-hijack": {
    "slug": "session-hijack",
    "intro": {
      "location": "Account security center · session inventory",
      "time": "19:30",
      "narrative": "Review fictional active sessions, import a hypothetical unfamiliar-access incident, and compare local sign-out, server revocation and expiry.",
      "emotionalHook": "Assuming closing a window ends all account access",
      "sandboxNote": "Local fictional reconstruction only. No actual network access, credentials, codes, or session tokens."
    },
    "investigation": {
      "totalFlags": 3,
      "flags": [
        {
          "id": "session-inventory",
          "description": "Server-side session inventory",
          "psychology": "An account may have multiple active sessions."
        },
        {
          "id": "session-local",
          "description": "Local window or sign-out",
          "psychology": "Closing a window need not invalidate access. Local sign-out may affect only one session."
        },
        {
          "id": "session-revoke",
          "description": "Server-side invalidation",
          "psychology": "Revocation or expiry can terminate active access without erasing historical exposure."
        }
      ]
    },
    "psychology": {
      "exploited": [
        "Assuming closing a window ends all account access"
      ],
      "resisted": [
        "Independent verification",
        "Explicit access boundaries"
      ]
    },
    "replay": []
  },
  "mitm-cafe": {
    "slug": "mitm-cafe",
    "intro": {
      "location": "Café · shared network",
      "time": "15:20",
      "narrative": "Compare three ways a harmless sample message travels between a laptop and a service.",
      "emotionalHook": "Assuming all network traffic has the same protection",
      "sandboxNote": "Local fictional reconstruction only. No actual network access, credentials, codes, or session tokens."
    },
    "investigation": {
      "totalFlags": 3,
      "flags": [
        {
          "id": "cafe-cleartext",
          "description": "Cleartext sample",
          "psychology": "Unencrypted application content may be readable along its path."
        },
        {
          "id": "cafe-tls",
          "description": "Verified encrypted transport",
          "psychology": "Correct TLS validation protects application content from ordinary passive observation."
        },
        {
          "id": "cafe-certificate",
          "description": "Invalid certificate blocked",
          "psychology": "Do not ignore unexpected certificate warnings."
        }
      ]
    },
    "psychology": {
      "exploited": [
        "Assuming all network traffic has the same protection"
      ],
      "resisted": [
        "Independent verification",
        "Explicit access boundaries"
      ]
    },
    "replay": []
  },
  "awaiting-delivery": {
    slug: "awaiting-delivery",
    intro: {
      location: "Your Smartphone",
      time: "11:15 AM · Busy Workday",
      narrative: "You receive an SMS notification about a package delivery. The timing is perfect—you actually ordered something recently. But the package has been held at the final sorting facility.",
      emotionalHook: "Trust built on coincidence. The mundane reality of online shopping makes this attack invisible.",
      sandboxNote: "Simulated tracking portal. No real package exists.",
    },
    investigation: {
      totalFlags: 4,
      flags: [
        { id: "url", description: "Spoofed Tracking Domain", psychology: "A familiar-looking address does not establish courier identity." },
        { id: "pressure", description: "Artificial Urgency", psychology: "Threatening to return the package if a small fee isn't paid." },
        { id: "fee", description: "The Sunk Cost Trap", psychology: "A small ₹49 fee seems easier to pay than investigating the issue." },
        { id: "sms", description: "Sender ID Mismatch", psychology: "The sender is unfamiliar and not independently authenticated." },
      ],
    },
    psychology: { exploited: ["Coincidence", "Convenience", "Small-fee framing"], resisted: ["Independent verification", "Pause before disclosure"] },
    replay: [
      { at: "T+0s", actor: "attacker", label: "Phishing SMS Sent", detail: "Broadcasted generic 'package delayed' SMS to thousands of numbers." },
      { at: "T+5m", actor: "user", label: "Clicked Tracking Link", detail: "The coincidence of a recent real order bypassed your skepticism." },
      { at: "T+6m", actor: "system", label: "Fake Portal Loaded", detail: "Served a high-fidelity clone of a tracking page." },
      { at: "T+8m", actor: "user", label: "Payment Submitted", detail: "Paid the fake 'handling fee', handing over card details." },
    ],
  },
  "account-under-review": {
    slug: "account-under-review",
    intro: {
      location: "Your Smartphone",
      time: "09:41 AM · Ordinary Morning",
      narrative: "You receive an urgent message from your bank. Your account is flagged for review and will be frozen in 24 hours if your KYC isn't updated immediately via the provided link.",
      emotionalHook: "Authority + Inconvenience. The sheer panic of losing access to your funds overrides your normal skepticism.",
      sandboxNote: "Simulated NetBanking portal. No real credentials or OTPs are captured.",
    },
    investigation: {
      totalFlags: 3,
      flags: [
        { id: "sms", description: "Vague Threat", psychology: "Creating a high-pressure compliance environment." },
        { id: "link", description: "Suspicious Domain", psychology: "Using a domain that looks official but is an external clone." },
        { id: "otp", description: "OTP Handover", psychology: "The requested authorization is for a new device, not the stated KYC update." },
      ],
    },
    psychology: { exploited: ["Authority", "Fear of account restrictions", "False reassurance"], resisted: ["Independent verification", "Authorization review"] },
    replay: [
      { at: "T+0s", actor: "attacker", label: "Bait Delivered", detail: "Sent fake banking KYC alert via SMS." },
      { at: "T+1m", actor: "user", label: "Clicked Link", detail: "Fear of account freeze drove impulsive action." },
      { at: "T+3m", actor: "user", label: "Submitted PII", detail: "Entered personal banking details." },
      { at: "T+4m", actor: "user", label: "Provided OTP", detail: "Authorized device linkage for the attacker." },
      { at: "T+4h", actor: "attacker", label: "Possible Device Exposure", detail: "Illustrative risk of unauthorized account access; no transfer is demonstrated." },
    ],
  },
  "familiar-voice": {
    "slug": "familiar-voice",
    "intro": {
      "location": "Living room",
      "time": "8:42 PM",
      "narrative": "An unexpected caller claims a family emergency. Explore voice familiarity, disconnect, and check a saved contact.",
      "emotionalHook": "That sounds like home.",
      "sandboxNote": "Two generic local educational narrations; no cloned or uploaded voice."
    },
    "investigation": {
      "totalFlags": 3,
      "flags": [
        {
          "id": "voice-recognition",
          "description": "Familiarity is not authentication",
          "psychology": "Recognition can make an unverified claim feel credible."
        },
        {
          "id": "voice-isolation",
          "description": "Separate the call from verification",
          "psychology": "Leaving the call restores an independent channel."
        },
        {
          "id": "voice-known-contact",
          "description": "Saved contact confirmation",
          "psychology": "A known contact is a stronger source than an unexpected caller."
        }
      ]
    },
    "psychology": {
      "exploited": [
        "Emotional recognition"
      ],
      "resisted": [
        "Independent callback"
      ]
    },
    "replay": []
  },
  "mirror-login": {
    slug: "mirror-login",
    intro: {
      location: "Your phone · fictional nighttime scene",
      time: "11:42 PM · Security email",
      narrative: "A notification wakes your phone. An unexpected message claims that your social account has a suspicious login. You can explore the device, inspect the message or check the service independently.",
      emotionalHook: "A familiar screen. An unexpected warning. Who is really asking you to act?",
      sandboxNote: "Local reconstruction. Only fixed demonstration values are used; no real account is accessed.",
    },
    investigation: {
      totalFlags: 7,
      flags: [
        { id: "sender", description: "Sender address is not the trusted service domain", psychology: "A familiar display name is easy to imitate." },
        { id: "urgency", description: "The message threatens suspension within 24 hours", psychology: "Fear of loss can hurry a decision." },
        { id: "link", description: "The displayed destination is outside the trusted service", psychology: "A button label does not identify its destination." },
        { id: "domain", description: "The browser address contains a look-alike brand name", psychology: "Readers may recognize the brand rather than inspect the domain." },
        { id: "ssl", description: "Encryption is not evidence of brand ownership", psychology: "A lock symbol can create misplaced confidence." },
        { id: "branding", description: "The copied footer cannot authenticate a service", psychology: "Familiar presentation is not proof of identity." },
        { id: "form", description: "The login fields ask for information in an untrusted context", psychology: "A familiar login ritual can make disclosure feel routine." },
      ],
    },
    psychology: { exploited: ["Urgency", "Impersonation", "Fear of Loss"], resisted: [] },
    interact: {
      fakeUrl: "https://instagrarn-security.verify-login.invalid/auth", displayHost: "instagrarn-security.verify-login.invalid",
      uiTitle: "Confirm it's you", uiSubtitle: "Illustrative security warning", primaryAction: "Simulate login", pressureLabel: "Fear of loss", pressureLevel: "HIGH",
    },
    decision: { prompt: "How would you verify the message?", legitLabel: "Continue to the portal", scamLabel: "Verify independently" },
    consequence: {
      caughtTitle: "A fictional account takeover.",
      caughtLead: "This reconstruction assumes that disclosed credentials are sufficient to start a new account session. Actual outcomes depend on account protections and other circumstances. No real credentials were submitted.",
      safeTitle: "You stopped before disclosure.",
      safeLead: "Checking a trusted app or independently opened website is safer than acting through an unexpected message.",
      redFlags: [
        { flag: "Unexpected security message", psychology: "Impersonation and urgency encourage immediate action." },
        { flag: "Untrusted sender and destination", psychology: "A familiar name can conceal a different origin." },
        { flag: "Familiar branding and encryption", psychology: "Neither proves who operates a website." },
      ],
      realWorldImpact: "A stolen account can be used to impersonate its owner, target contacts and alter recovery settings. This room illustrates a possible sequence, not an inevitable result.",
      prevention: ["Open the trusted service independently and check its security notices.", "If you entered a real password on a suspicious site, change it through the trusted service and any other account where you reused it.", "Review active sessions and recovery details, enable multifactor authentication, and report the suspicious message."],
    },
    replay: [], // Mirror Login produces its own actual session timeline.
  },
  "qr-overlay": {
    "slug": "qr-overlay",
    "intro": {
      "location": "Local Market, India",
      "time": "6:45 PM · Tea Stall",
      "narrative": "A busy tea stall presents a ₹150 bill. A layered payment stand may point to a different recipient.",
      "emotionalHook": "A payment confirmation is not proof the intended merchant was paid.",
      "sandboxNote": "No real QR, camera or payment connection."
    },
    "investigation": {
      "totalFlags": 4,
      "flags": [
        {
          "id": "f-qr-overlay",
          "description": "The payment label is a separate layer over the stand.",
          "psychology": "Visual familiarity and clutter."
        },
        {
          "id": "f-qr-receiver",
          "description": "The app preview exposes the sample recipient.",
          "psychology": "Automatic trust in the physical location."
        },
        {
          "id": "f-qr-merchant",
          "description": "Independent merchant record identifies the expected recipient.",
          "psychology": "Pause and confirm before paying."
        },
        {
          "id": "f-qr-ledger",
          "description": "Payer and merchant records can disagree.",
          "psychology": "A success screen does not establish intended settlement."
        }
      ]
    },
    "psychology": {
      "exploited": [
        "Convenience",
        "Trust",
        "Urgency"
      ],
      "resisted": [
        "Independent confirmation",
        "Reconciliation"
      ]
    },
    "replay": []
  },
  "otp-60sec": {
    "slug": "otp-60sec",
    "intro": {
      "location": "Bank authorization desk",
      "time": "60 simulated seconds",
      "narrative": "An unsolicited call coincides with a sample authorization request. Read its purpose and observe expiry.",
      "emotionalHook": "Sixty seconds.",
      "sandboxNote": "Code permanently masked. No real OTP, login or payment."
    },
    "investigation": {
      "totalFlags": 3,
      "flags": [
        {
          "id": "otp-purpose",
          "description": "Authorization purpose mismatch",
          "psychology": "A code may authorize a different action than the caller claims."
        },
        {
          "id": "otp-independent",
          "description": "Known bank record",
          "psychology": "Independent account activity helps establish what was requested."
        },
        {
          "id": "otp-expiry",
          "description": "Sample request expired",
          "psychology": "A deadline is not a reason to disclose a secret."
        }
      ]
    },
    "psychology": {
      "exploited": [
        "Time pressure"
      ],
      "resisted": [
        "Authorization context"
      ]
    },
    "replay": []
  },
  "refund-ghost": {
    "slug": "refund-ghost",
    "intro": {
      "location": "Delhi NCR, India",
      "time": "6:33 PM · Refund notification",
      "narrative": "A sample message promises a ₹2,499 refund, matching a recently returned order.",
      "emotionalHook": "The promised refund and the direction of money movement are separate.",
      "sandboxNote": "No PIN entry or real payment."
    },
    "investigation": {
      "totalFlags": 3,
      "flags": [
        {
          "id": "refund-direction",
          "description": "The sample request authorizes a debit, not a refund credit.",
          "psychology": "Framing a loss as a gain."
        },
        {
          "id": "refund-order",
          "description": "The original order still shows a pending refund.",
          "psychology": "Familiar amounts create false confidence."
        },
        {
          "id": "refund-expiry",
          "description": "The request can expire without any debit.",
          "psychology": "Urgency discourages independent verification."
        }
      ]
    },
    "psychology": {
      "exploited": [
        "Loss aversion",
        "Familiarity",
        "Urgency"
      ],
      "resisted": [
        "Transaction direction",
        "Independent order record"
      ]
    },
    "replay": []
  },
  "screenshare-support": {
    "slug": "screenshare-support",
    "intro": {
      "location": "Unverified support \u00b7 sample desktop",
      "time": "11:30",
      "narrative": "Compare the local desktop and a fictional remote viewer as sharing scopes and permissions change.",
      "emotionalHook": "The urge to accept help without checking access boundaries",
      "sandboxNote": "Local fictional reconstruction only. No actual hardware, screen capture, software installation, code execution, credentials or transactions."
    },
    "investigation": {
      "totalFlags": 3,
      "flags": [
        {
          "id": "share-scope",
          "description": "Sharing scope",
          "psychology": "Window sharing and display sharing may reveal different content."
        },
        {
          "id": "share-private",
          "description": "Private content boundary",
          "psychology": "Private windows can become visible when the entire display is shared."
        },
        {
          "id": "share-stop",
          "description": "Independent verification and revocation",
          "psychology": "View-only and control grants are different; ending the session does not erase earlier visibility."
        }
      ]
    },
    "psychology": {
      "exploited": [
        "The urge to accept help without checking access boundaries"
      ],
      "resisted": [
        "Independent verification",
        "Explicit access boundaries"
      ]
    },
    "replay": []
  },
  "browser-in-browser": {
    "slug": "browser-in-browser",
    "intro": {
      "location": "Developer workstation",
      "time": "9:45 AM · Resource library",
      "narrative": "A developer resource asks for identity verification. Explore the difference between a page-contained object and an independently managed window.",
      "emotionalHook": "Familiar visual cues can make an untrusted request seem legitimate.",
      "sandboxNote": "Fictional, local-only reconstruction. No real credentials, payment or account access."
    },
    "investigation": {
      "totalFlags": 4,
      "flags": [
        {
          "id": "window-boundary",
          "description": "Page boundary",
          "psychology": "A page-drawn object is constrained by the document in this simplified model."
        },
        {
          "id": "parent-dependency",
          "description": "Parent visibility",
          "psychology": "A page object depends on its parent document; actual browser window behavior varies."
        },
        {
          "id": "outer-origin",
          "description": "Containing origin",
          "psychology": "Trusted browser chrome is distinct from text drawn by the page."
        },
        {
          "id": "trusted-path",
          "description": "Independent sign-in path",
          "psychology": "Known bookmarks and origin-bound passkeys reduce dependence on visual inspection."
        }
      ]
    },
    "psychology": {
      "exploited": [
        "Visual familiarity",
        "Convenience",
        "Borrowed trust"
      ],
      "resisted": []
    },
    "replay": []
  },
  "ceo-email-spoof": {
    "slug": "ceo-email-spoof",
    "intro": {
      "location": "Fictional accounts office",
      "time": "11:15 AM · Vendor payment",
      "narrative": "A message claims an urgent exception to the payment policy. Compare the request with procurement records and a separately maintained staff directory.",
      "emotionalHook": "Obedience to authority can make routine safeguards feel like obstacles.",
      "sandboxNote": "Fictional, local-only reconstruction. No real credentials, payment or account access."
    },
    "investigation": {
      "totalFlags": 4,
      "flags": [
        {
          "id": "sender",
          "description": "Sender and reply identity",
          "psychology": "Display names are not independent proof of sender identity."
        },
        {
          "id": "approval-bypass",
          "description": "Requested policy exception",
          "psychology": "Urgency is not a reason to bypass dual approval."
        },
        {
          "id": "recipient-change",
          "description": "Recipient mismatch",
          "psychology": "Changes to vendor payment details require independent confirmation."
        },
        {
          "id": "independent-confirmation",
          "description": "Known staff channel",
          "psychology": "Use a previously established contact, not a number supplied in the suspicious request."
        }
      ]
    },
    "psychology": {
      "exploited": [
        "Authority",
        "Time pressure",
        "Fear of business interruption"
      ],
      "resisted": []
    },
    "replay": []
  },
  "delivery-trap": {
    "slug": "delivery-trap",
    "intro": {
      "location": "New Delhi, India",
      "time": "3:05 PM · Customs notification",
      "narrative": "A fictional delivery notice claims a ₹15 customs fee for an expected package.",
      "emotionalHook": "A tiny fee can mask a request for much more sensitive information.",
      "sandboxNote": "No real card data, carrier connection or transaction."
    },
    "investigation": {
      "totalFlags": 3,
      "flags": [
        {
          "id": "customs-origin",
          "description": "The notice arrived through an unverified channel.",
          "psychology": "Borrowed logistics authority."
        },
        {
          "id": "customs-record",
          "description": "The known sample shipment has no recorded duty hold.",
          "psychology": "Verification breaks the assumed link."
        },
        {
          "id": "customs-data",
          "description": "A complete card-data set is requested for the tiny fee.",
          "psychology": "Small monetary stakes distract from information exposure."
        }
      ]
    },
    "psychology": {
      "exploited": [
        "Convenience",
        "Urgency",
        "Authority"
      ],
      "resisted": [
        "Independent tracking",
        "Data minimization"
      ]
    },
    "replay": []
  },
  "fake-recruiter": {
    slug: "fake-recruiter",
    intro: {
      location: "San Francisco, CA (Remote)",
      time: "2:15 PM · Professional Network",
      narrative:
        "A recruiter from a major tech firm reaches out with an opportunity that seems perfect. You pass a quick 'culture fit' interview, receive overwhelmingly positive feedback, and are offered a salary well above market rate. To onboard, you just need to sign the offer and download their 'Secure Assessment Tool'.",
      emotionalHook: "Ego validation and financial greed. The offer is intentionally placed above market rate to blind you to red flags.",
      sandboxNote: "Simulated corporate recruitment pipeline. The assessment tool is a simulated credential harvester.",
    },
    interact: {
      fakeUrl: "https://nexustech-careers.secure-onboard.com",
      displayHost: "NexusTech HR Portal",
      uiTitle: "Recruiter Message Thread & Onboarding",
      uiSubtitle: "Review Offer: NexusTech_Offer_Letter_Signed.pdf",
      primaryAction: "Download Assessment Tool",
      pressureLabel: "Opportunity Lure",
      pressureLevel: "HIGH",
    },
    decision: {
      prompt: "You've been asked to download a custom HR tool and log in with your primary Microsoft 365 / Google workspace account. What is your choice?",
      legitLabel: "Download the client and link my primary account",
      scamLabel: "Verify the recruiter's identity and refuse to run unknown executables",
    },
    consequence: {
      caughtTitle: "System infected and SSO credentials compromised.",
      caughtLead:
        "Attackers use fake job offers to bypass your logical defenses. By inflating your ego and offering a massive salary, they convince you to bypass standard security friction. The 'Secure Assessment Tool' was a Trojan that harvested your session tokens and captured your primary SSO credentials, leading to lateral movement across your accounts.",
      safeTitle: "You avoided the Phantom Offer.",
      safeLead:
        "You recognized the 'too good to be true' nature of the sudden high-paying offer, refused to download untrusted binaries, and avoided a massive credential compromise.",
      redFlags: [
        {
          flag: "Extremely high salary and signing bonus with zero technical interviews.",
          psychology: "Greed and ego validation blind targets to the reality that companies rarely hire without rigorous vetting.",
        },
        {
          flag: "Requirement to download a standalone executable (.dmg/.exe) for 'assessment' or 'onboarding'.",
          psychology: "Commitment bias. After you sign the fake offer, you feel obligated to comply with their technical requests.",
        },
        {
          flag: "The onboarding portal asks for your primary Microsoft 365 or Google Workspace credentials.",
          psychology: "Attackers exploit familiarity. By asking you to 'Link your account', they steal the keys to your digital life.",
        },
      ],
      realWorldImpact:
        "Consumer protection agencies document fake recruiter offers used to obtain money or personal information.",
      prevention: [
        "Never download or execute files from unsolicited recruiters.",
        "Verify recruiter identities via their official company directory, not just LinkedIn.",
        "Independently verify the vacancy and employer before authorizing software or accounts.",
      ],
    },
    investigation: {
      totalFlags: 3,
      flags: [
        { id: "salary", description: "Suspiciously High Salary", psychology: "Greed overrules logic" },
        { id: "executable", description: "Executable Download", psychology: "Commitment bias" },
        { id: "sso", description: "Primary Account Login", psychology: "Familiarity exploitation" },
      ],
    },
    psychology: { exploited: ["Opportunity", "Authority cues", "Commitment"], resisted: ["Independent verification", "Pause before disclosure"] },
    replay: [
      {
        at: "T+0s",
        actor: "attacker",
        label: "Created fake HR identity",
        detail: "Forged LinkedIn account with corporate logos.",
      },
      {
        at: "T+1d",
        actor: "attacker",
        label: "Contacted engineer",
        detail: "Sent highly personalized job opening bait.",
      },
      {
        at: "T+1d 10m",
        actor: "user",
        label: "Downloaded zip payload",
        detail: "Unpacked local payload onto laptop.",
      },
      {
        at: "T+1d 11m",
        actor: "attacker",
        label: "Active backdoor opened",
        detail: "Malware starts uploading local password stores.",
      },
    ],
  },
  "urgency-trap": {
    "slug": "urgency-trap",
    "intro": {
      "location": "Home utility meter",
      "time": "8:45 PM",
      "narrative": "A notice claims an imminent service cutoff. Compare the original statement and observe the fictional lights as time advances.",
      "emotionalHook": "Five minutes to darkness?",
      "sandboxNote": "No real utility account, phone number or fee; manual simulation clock."
    },
    "investigation": {
      "totalFlags": 3,
      "flags": [
        {
          "id": "utility-claim",
          "description": "Unverified deadline",
          "psychology": "Urgency may distract from checking a claim."
        },
        {
          "id": "utility-bill",
          "description": "Original statement",
          "psychology": "An independent statement shows whether money is due."
        },
        {
          "id": "utility-deadline",
          "description": "Claimed deadline passed",
          "psychology": "In this fictional case the actual service state did not change."
        }
      ]
    },
    "psychology": {
      "exploited": [
        "Fear of disconnection"
      ],
      "resisted": [
        "Independent billing record"
      ]
    },
    "replay": []
  },
  "evil-twin-wifi": {
    "slug": "evil-twin-wifi",
    "intro": {
      "location": "Delhi airport · departure lounge",
      "time": "13:15",
      "narrative": "Two similar guest network names appear while you wait for your flight.",
      "emotionalHook": "Convenience and familiar network names",
      "sandboxNote": "Local fictional reconstruction only. No actual network access, credentials, codes, or session tokens."
    },
    "investigation": {
      "totalFlags": 3,
      "flags": [
        {
          "id": "airport-directory",
          "description": "Independent network directory",
          "psychology": "Confirm the network with a trusted venue source."
        },
        {
          "id": "airport-name",
          "description": "Lookalike network selected",
          "psychology": "Names and signal strength do not establish identity."
        },
        {
          "id": "airport-portal",
          "description": "Unexpected account request",
          "psychology": "Do not disclose unrelated account secrets to guest portals."
        }
      ]
    },
    "psychology": {
      "exploited": [
        "Convenience and familiar network names"
      ],
      "resisted": [
        "Independent verification",
        "Explicit access boundaries"
      ]
    },
    "replay": []
  },
  "fake-apk": {
    "slug": "fake-apk",
    "intro": {
      "location": "Fictional Android device \u00b7 bank update",
      "time": "13:15",
      "narrative": "Compare an unexpected update notice with an independent bank record. Inspect the sample publisher and separate permission grants.",
      "emotionalHook": "Trust in familiar bank branding",
      "sandboxNote": "Local fictional reconstruction only. No actual hardware, screen capture, software installation, code execution, credentials or transactions."
    },
    "investigation": {
      "totalFlags": 3,
      "flags": [
        {
          "id": "apk-publisher",
          "description": "Publisher provenance",
          "psychology": "A familiar app name is not verified publisher identity."
        },
        {
          "id": "apk-official",
          "description": "Independent update record",
          "psychology": "Check a bank update through the original verified distribution channel."
        },
        {
          "id": "apk-access",
          "description": "Special access ledger",
          "psychology": "Installation and special permissions are separate; grants may expose data depending on capabilities."
        }
      ]
    },
    "psychology": {
      "exploited": [
        "Trust in familiar bank branding"
      ],
      "resisted": [
        "Independent verification",
        "Explicit access boundaries"
      ]
    },
    "replay": []
  },
  "macro-doc": {
    "slug": "macro-doc",
    "intro": {
      "location": "Office \u00b7 quarterly report",
      "time": "09:20",
      "narrative": "Inspect an inert report and compare modern blocking policy with a hypothetical legacy policy.",
      "emotionalHook": "Pressure to unlock a familiar-looking document",
      "sandboxNote": "Local fictional reconstruction only. No actual hardware, screen capture, software installation, code execution, credentials or transactions."
    },
    "investigation": {
      "totalFlags": 3,
      "flags": [
        {
          "id": "doc-source",
          "description": "Attachment provenance",
          "psychology": "An expected-looking document may come from an unexpected source."
        },
        {
          "id": "doc-boundary",
          "description": "Editing versus execution",
          "psychology": "Viewing, editing and executable content are separate boundaries."
        },
        {
          "id": "doc-verify",
          "description": "Independent sender confirmation",
          "psychology": "Verify unexpected documents before trusting them; report suspicious attachments."
        }
      ]
    },
    "psychology": {
      "exploited": [
        "Pressure to unlock a familiar-looking document"
      ],
      "resisted": [
        "Independent verification",
        "Explicit access boundaries"
      ]
    },
    "replay": []
  },
  "malicious-usb": {
    "slug": "malicious-usb",
    "intro": {
      "location": "Office lobby \u00b7 evidence workbench",
      "time": "08:30",
      "narrative": "Examine a schematic unknown USB device and compare fictional managed and unrestricted peripheral policies.",
      "emotionalHook": "Curiosity about an unclaimed object",
      "sandboxNote": "Local fictional reconstruction only. No actual hardware, screen capture, software installation, code execution, credentials or transactions."
    },
    "investigation": {
      "totalFlags": 3,
      "flags": [
        {
          "id": "usb-origin",
          "description": "Unknown ownership",
          "psychology": "A physical object may look familiar without being authorized."
        },
        {
          "id": "usb-class",
          "description": "Peripheral recognition",
          "psychology": "USB devices can expose different classes of capabilities."
        },
        {
          "id": "usb-policy",
          "description": "Device policy and isolation",
          "psychology": "Deny unapproved peripherals and report found hardware; removal is not proof of recovery."
        }
      ]
    },
    "psychology": {
      "exploited": [
        "Curiosity about an unclaimed object"
      ],
      "resisted": [
        "Independent verification",
        "Explicit access boundaries"
      ]
    },
    "replay": []
  },
  "urgent-voice": {
    slug: "urgent-voice",
    intro: {
      location: "Hyderabad, India",
      time: "9:15 PM · Home Call",
      narrative:
        "An urgent call from your brother Rohan. The voice sounds exactly like him, complete with his unique vocal tone and minor stammer. He is sobbing: 'Please help, I had a severe accident and the police are threatening to lock me up. Send ₹50,000 for settlement now to this UPI ID.' The call quality is slightly crackly.",
      emotionalHook: "Extreme emotional stress and anxiety for family safety.",
      sandboxNote: "Simulated voice call. Waveform shows mock frequency outputs.",
    },
    interact: {
      fakeUrl: "whatsapp-call://rohan-brother",
      displayHost: "Incoming Voice Stream",
      uiTitle: "Rohan (Brother)",
      uiSubtitle: "Active Call · LIVE",
      primaryAction: "Send UPI Security Deposit",
      pressureLabel: "Emotional Leverage",
      pressureLevel: "CRITICAL",
    },
    decision: {
      prompt: "The voice is crying. What do you do?",
      legitLabel: "Send ₹50,000 immediately to clear my brother's name",
      scamLabel: "Hang up and dial Rohan's standard phone number directly",
    },
    consequence: {
      caughtTitle: "Fell for AI Voice clone scam.",
      caughtLead:
        "Scammers scrape short audio clips of your relatives from social media reels and use AI models (ElevenLabs/VALL-E) to generate cloned voices that speak custom text transcripts. They simulate accidents or kidnappings to extract immediate cash.",
      safeTitle: "You checked the voice identity.",
      safeLead:
        "You refused to let panic dictate your actions. Hanging up and calling the actual contact number broke the spoof loop and confirmed they were safe.",
      redFlags: [
        {
          flag: "Urgent demand for funds via unverified UPI addresses",
          psychology: "Anxiety for family safety halts critical verification.",
        },
        {
          flag: "Minor metallic or robotic artifacts in speech patterns",
          psychology:
            "Voice cloning models struggle with background noise and complex emotion transitions.",
        },
      ],
      realWorldImpact:
        "AI voice clones have exploded worldwide, targeting elderly family members and extracting massive panic payments.",
      prevention: [
        "Create a secret 'Family Safe Word' to verify identities during calls.",
        "Hang up and call back on the contact number saved in your phonebook.",
        "Do not share high-quality voice clips in public social platforms.",
      ],
    },
    replay: [
      {
        at: "T+0s",
        actor: "attacker",
        label: "Scraped audio profile",
        detail: "Harvested voice reels from Instagram profile.",
      },
      {
        at: "T+10h",
        actor: "attacker",
        label: "Generated custom script",
        detail: "Compiled accident dialogue model via voice cloner.",
      },
      {
        at: "T+1d",
        actor: "user",
        label: "Answers call",
        detail: "AI voice playback streams to user.",
      },
      {
        at: "T+1d 1m",
        actor: "user",
        label: "Sends UPI transfer",
        detail: "Transfers ₹50k to mule wallet.",
      },
    ],
  },
  "ai-video-call": {
    "slug": "ai-video-call",
    "intro": {
      "location": "Corporate boardroom",
      "time": "2:30 PM",
      "narrative": "An unscheduled meeting presents a payout request. Inspect illustrated participant tiles and compare independent approval records.",
      "emotionalHook": "Seeing is not knowing.",
      "sandboxNote": "Schematic video only; no webcam, face manipulation or actual payments."
    },
    "investigation": {
      "totalFlags": 3,
      "flags": [
        {
          "id": "video-unexpected",
          "description": "Unexpected meeting",
          "psychology": "Familiar appearance can create misplaced trust."
        },
        {
          "id": "video-artifacts",
          "description": "Ambiguous visual artifacts",
          "psychology": "Compression or delay can affect genuine and manipulated footage."
        },
        {
          "id": "video-approval",
          "description": "Missing independent approval",
          "psychology": "Payment controls should not depend on a face or voice."
        }
      ]
    },
    "psychology": {
      "exploited": [
        "Visual authority"
      ],
      "resisted": [
        "Independent approval"
      ]
    },
    "replay": []
  },
  "digital-arrest": {
    slug: "digital-arrest",
    intro: {
      location: "New Delhi, India",
      time: "10:30 AM · WhatsApp Video",
      narrative:
        "An incoming video call. A person in a police uniform appears. A seal is shown: 'CBI Crime Branch'. The officer claims your ID was found linked to a money laundering case. He says you are under 'digital arrest' and must transfer ₹1,50,000 security bond immediately to clear your status.",
      emotionalHook: "Terror. Authority threat. Facing legal action creates panic.",
      sandboxNote: "Mock police call simulation. No legal or financial data is shared.",
    },
    interact: {
      fakeUrl: "whatsapp-call://cbi-cyber-cell",
      displayHost: "CBI Investigation Line",
      uiTitle: "Digital Custody Cell #04",
      uiSubtitle: "comply to avoid instant physical detention",
      primaryAction: "Pay Legal Security Bond (₹1,50,000)",
      pressureLabel: "Authority Fear",
      pressureLevel: "CRITICAL",
    },
    decision: {
      prompt: "The officer demands you transfer the security bond. What do you do?",
      legitLabel: "Pay the bond now to avoid instant police arrest",
      scamLabel: "Hang up, ignore the threats, and report to local police station",
    },
    consequence: {
      caughtTitle: "Bond payments stolen by fake cell.",
      caughtLead:
        "Digital Arrest scams coerce victims by mimicking CBI/police video chambers. They keep victims isolated on calls for hours, threatening them with immediate jail unless they transfer security deposits which are pocketed immediately.",
      safeTitle: "You broke the coercion bubble.",
      safeLead:
        "You realized that government agencies do not place citizens under 'digital arrest' over video calls or demand instant financial transfers.",
      redFlags: [
        {
          flag: "Threats of 'arrest' over WhatsApp video calls",
          psychology:
            "Fear of legal charges stops victims from talking to family or checking official notices.",
        },
        {
          flag: "Demanding instant security deposit transfer to private bank accounts",
          psychology: "Using official branding/uniforms creates fake legal authority.",
        },
      ],
      realWorldImpact:
        "India reports massive digital arrest scams where victims are kept isolated in their homes for days, transferring life savings to fraudsters.",
      prevention: [
        "A call or message is not proof of authority. End coercive calls and verify genuine notices through independently obtained official contacts.",
        "There is no concept of 'digital arrest' in Indian law.",
        "Hang up and contact local police independently. If money was sent, contact your bank immediately, call 1930 and report at cybercrime.gov.in.",
      ],
    },
    investigation: {
      totalFlags: 4,
      flags: [
        {
          id: "fake_formatting",
          description: "Unverified document provenance",
          psychology: "Official-looking formatting is not proof of authority.",
        },
        { id: "caller", description: "Unverified caller identity", psychology: "A display name is not proof of identity." },
        { id: "isolation", description: "Isolation demand", psychology: "Discouraging independent advice increases pressure." },
        { id: "payment", description: "Unverified security transfer", psychology: "Fear does not establish payment legitimacy." },
      ],
    },
    psychology: {
      exploited: ["Fear", "Authority", "Isolation"],
      resisted: ["Logical Thinking", "Independent Verification"],
    },
    replay: [
      {
        at: "T+0s",
        actor: "attacker",
        label: "Setup fake CBI setup",
        detail: "Assembled uniform and mock station backdrop.",
      },
      {
        at: "T+1h",
        actor: "attacker",
        label: "Contacted target",
        detail: "Falsely accused user of passport/Aadhaar crime.",
      },
      {
        at: "T+2h",
        actor: "user",
        label: "Maintains video connection",
        detail: "Victim is kept isolated under legal threats.",
      },
      {
        at: "T+3h",
        actor: "user",
        label: "Transferred ₹3,0,000",
        detail: "Transfers funds to fake registry registry account.",
      },
    ],
  },
  "instagram-copyright": {
    "slug": "instagram-copyright",
    "intro": {
      "location": "Creator studio",
      "time": "8:20 PM · External notice",
      "narrative": "A fictional creator receives a copyright warning. Explore the portfolio, external notice and separate account tools before deciding whether to model disclosure.",
      "emotionalHook": "Fear of losing an established identity encourages rushed decisions.",
      "sandboxNote": "Fictional, local-only reconstruction. No real credentials, payment or account access."
    },
    "investigation": {
      "totalFlags": 4,
      "flags": [
        {
          "id": "notice-origin",
          "description": "External notice origin",
          "psychology": "Logos and display names can be misleading."
        },
        {
          "id": "account-status",
          "description": "Independent account status",
          "psychology": "A missing record is a useful clue, not conclusive proof."
        },
        {
          "id": "recent-emails",
          "description": "Recent email comparison",
          "psychology": "Compare current messages with official in-app records."
        },
        {
          "id": "session-review",
          "description": "Session activity",
          "psychology": "Review unfamiliar sessions using independently opened account settings."
        }
      ]
    },
    "psychology": {
      "exploited": [
        "Loss aversion",
        "Time pressure",
        "Platform authority"
      ],
      "resisted": []
    },
    "replay": []
  },
  "olx-scam": {
    "slug": "olx-scam",
    "intro": {
      "location": "Pune, India",
      "time": "Afternoon · Marketplace collection",
      "narrative": "You listed a used table for ₹4,500. A fictional buyer claims payment has been made and requests collection. Compare that claim with your independent account and custody records.",
      "emotionalHook": "Convenience and eagerness to complete the sale can make a claimed receipt feel like settlement.",
      "sandboxNote": "Local case reconstruction; no real buyer, receipt, payment or collection."
    },
    "investigation": {
      "totalFlags": 3,
      "flags": [
        {
          "id": "market-proof",
          "description": "The buyer’s payment claim is not independent evidence of credit.",
          "psychology": "Visual trust and convenience."
        },
        {
          "id": "market-bank",
          "description": "No corresponding incoming payment appears in the independent sample account.",
          "psychology": "Independent verification interrupts assumption."
        },
        {
          "id": "market-handover",
          "description": "Releasing the item before payment is verified creates a separate loss.",
          "psychology": "Momentum and commitment."
        }
      ]
    },
    "psychology": {
      "exploited": [
        "Convenience",
        "Commitment",
        "Visual trust"
      ],
      "resisted": [
        "Independent verification",
        "Custody control"
      ]
    },
    "replay": []
  },
  "kbc-lottery": {
    "slug": "kbc-lottery",
    "intro": {
      "location": "Patna, Bihar",
      "time": "Morning · Unsolicited prize notice",
      "narrative": "A fictional KBC-themed message claims you won ₹25 lakh despite no recorded entry. Examine the claim and compare promised value with fees actually paid.",
      "emotionalHook": "An imagined reward and prior expenditure can distort judgment about further fees.",
      "sandboxNote": "Educational reconstruction; no affiliation, valid prize claim or real payment."
    },
    "investigation": {
      "totalFlags": 3,
      "flags": [
        {
          "id": "prize-fee",
          "description": "An unsolicited prize claim requests an upfront fee.",
          "psychology": "Reward anticipation can obscure the cost."
        },
        {
          "id": "prize-entry",
          "description": "No entry or selection is recorded in the independent sample register.",
          "psychology": "Authority cues are not proof of entitlement."
        },
        {
          "id": "prize-sunk-cost",
          "description": "Paying one fee does not justify another or establish a prize.",
          "psychology": "Sunk-cost pressure."
        }
      ]
    },
    "psychology": {
      "exploited": [
        "Reward anticipation",
        "Authority cues",
        "Sunk cost"
      ],
      "resisted": [
        "Entry verification",
        "Stopping further loss"
      ]
    },
    "replay": []
  },
  "telegram-investment": {
    "slug": "telegram-investment",
    "intro": {
      "location": "Kochi, Kerala",
      "time": "Afternoon · Investment group",
      "narrative": "A fictional investment group displays unverified success claims. Compare its displayed account value with independent cash records and the result of a withdrawal request.",
      "emotionalHook": "Social proof, fear of missing out and sunk costs can make unverifiable screen values feel real.",
      "sandboxNote": "Schematic educational model; no actual securities, trading, payments or accounts."
    },
    "investigation": {
      "totalFlags": 4,
      "flags": [
        {
          "id": "invest-social",
          "description": "Selective positive claims are not independently verified performance.",
          "psychology": "Social proof and fear of missing out."
        },
        {
          "id": "invest-register",
          "description": "No verified registration appears in the independent sample register.",
          "psychology": "Independent checks reduce misplaced trust."
        },
        {
          "id": "invest-display",
          "description": "Displayed profits are not independently confirmed cash receipts.",
          "psychology": "Anchoring on a screen value."
        },
        {
          "id": "invest-withdrawal",
          "description": "Withdrawal is blocked in this sample case and a further fee is requested.",
          "psychology": "Sunk-cost pressure can encourage further loss."
        }
      ]
    },
    "psychology": {
      "exploited": [
        "Social proof",
        "FOMO",
        "Sunk cost"
      ],
      "resisted": [
        "Registry verification",
        "Cash reconciliation",
        "Stopping outflows"
      ]
    },
    "replay": []
  },
  "fake-support": {
    "slug": "fake-support",
    "intro": {
      "location": "Support discovery desk",
      "time": "11:00 AM",
      "narrative": "An unexpected purchase warning leads to competing support channels. Check the original order and the scope of a sample disclosure.",
      "emotionalHook": "Who is helping whom?",
      "sandboxNote": "Fictional service only; no real contact, card information or credentials."
    },
    "investigation": {
      "totalFlags": 3,
      "flags": [
        {
          "id": "support-source",
          "description": "Unverified support provenance",
          "psychology": "Search prominence is not proof of official identity."
        },
        {
          "id": "support-scope",
          "description": "Unnecessary sensitive data",
          "psychology": "Cancellation does not justify disclosing secrets to an unverified channel."
        },
        {
          "id": "support-order",
          "description": "Independent order record",
          "psychology": "Check the original account for the order and ticket."
        }
      ]
    },
    "psychology": {
      "exploited": [
        "Fear of an unexpected charge"
      ],
      "resisted": [
        "Known service channel"
      ]
    },
    "replay": []
  },
  "wifi-otp-intercept": {
    "slug": "wifi-otp-intercept",
    "intro": {
      "location": "Airport · dual-channel phone",
      "time": "18:10",
      "narrative": "A guest network and a separate cellular message arrive on the same fictional phone. Explore what each channel can expose.",
      "emotionalHook": "Confusing network access with authentication access",
      "sandboxNote": "Local fictional reconstruction only. No actual network access, credentials, codes, or session tokens."
    },
    "investigation": {
      "totalFlags": 3,
      "flags": [
        {
          "id": "channels-separate",
          "description": "Separate cellular channel",
          "psychology": "Ordinary Wi-Fi observation does not by itself expose cellular SMS."
        },
        {
          "id": "channels-purpose",
          "description": "Authorization purpose",
          "psychology": "An unsolicited approval request is not proof of a legitimate account action."
        },
        {
          "id": "channels-cancel",
          "description": "Request cancelled",
          "psychology": "Cancel an unexpected request and check the service independently."
        }
      ]
    },
    "psychology": {
      "exploited": [
        "Confusing network access with authentication access"
      ],
      "resisted": [
        "Independent verification",
        "Explicit access boundaries"
      ]
    },
    "replay": []
  },
  "recruiter-shortcut": {
    slug: "recruiter-shortcut",
    intro: {
      location: "Home Office · Job Search Evening",
      time: "8:14 PM · Active Job Hunt",
      narrative:
        "You've been applying for weeks. Then a recruiter message lands that finally looks right — right role, right company, right pay. The process that follows feels exactly like a real hiring pipeline. That is the point.",
      emotionalHook:
        "Opportunity is the bait. The job offer itself is the delivery mechanism.",
      sandboxNote:
        "Simulated job platform, portal, and desktop. No real company, software, or account is touched.",
    },
    investigation: {
      totalFlags: 8,
      flags: [
        {
          id: "badge",
          description: "The 'Verified' badge links to a staffing authority that doesn't exist",
          psychology: "Fake trust markers trade on the authority of the real thing.",
        },
        {
          id: "sender-domain",
          description: "The recruiter's email is nexustech-join.invalid — the real company is nexustech.example",
          psychology: "A near-match domain exploits visual scanning habits.",
        },
        {
          id: "attendee",
          description: "The 'VP' on the call uses a personal email, not a corporate address",
          psychology: "Personal email is a reason to verify independently, not proof of fraud.",
        },
        {
          id: "salary-anchor",
          description: "The offer is above market rate and expires in 24 hours",
          psychology: "Above-market anchors blind judgment; deadlines stop comparison.",
        },
        {
          id: "documents",
          description: "Onboarding documents are generic templates with placeholder text",
          psychology: "Legitimacy theater — enough polish to pass, not enough to be real.",
        },
        {
          id: "publisher",
          description: "The installer's publisher is 'Nexa Systems Ltd', not NexusTech",
          psychology: "Brand adjacency is cheaper than the real thing.",
        },
        {
          id: "permissions",
          description: "The install asks for Screen Recording + Accessibility for 'verification'",
          psychology: "Scope creep is normalised by a legitimate-sounding reason.",
        },
        {
          id: "oauth-scope",
          description: "'Link your work account' grants mail-read and file read/write scopes",
          psychology: "Consent screens are the new phishing page.",
        },
      ],
    },
    psychology: {
      exploited: ["Opportunity", "Emotional Investment", "Process Momentum", "Sunk Cost"],
      resisted: ["Domain Checking", "Permission Review"],
    },
    replay: [
      {
        at: "Day -14",
        actor: "attacker",
        label: "Initial Contact",
        detail: "Recruiter outreach on the job platform targeted an actively searching candidate.",
      },
      {
        at: "Day -10",
        actor: "attacker",
        label: "Trust Building",
        detail: "Tailored, professional conversation. Flattery matched the candidate's real project history.",
      },
      {
        at: "Day -6",
        actor: "user",
        label: "Interview",
        detail: "A convincing culture-fit call. The positive outcome manufactured emotional investment.",
      },
      {
        at: "Day -3",
        actor: "attacker",
        label: "Offer & Acceptance",
        detail: "Above-market offer letter with a 24-hour deadline. The candidate signed.",
      },
      {
        at: "Day 0",
        actor: "system",
        label: "Onboarding Portal",
        detail: "Legitimate-looking employee portal. One task remained: device verification.",
      },
      {
        at: "Day 0",
        actor: "user",
        label: "Malicious Install",
        detail: "'Secure workspace client' installed and granted screen & accessibility access.",
      },
      {
        at: "Day 0",
        actor: "user",
        label: "Account Linked",
        detail: "OAuth consent granted read/write access to Mail and Drive.",
      },
      {
        at: "+2 Hours",
        actor: "attacker",
        label: "Access Exploited",
        detail: "Possible misuse of sample account scopes, not an observed event.",
      },
    ],
  },
};

function defaultSimulation(attack: Attack, cat: Category): SimulationContent {
  return {
    slug: attack.slug,
    intro: {
      location: "India · everyday device",
      time: "Now · notification",
      narrative: `${attack.hook} This is how ${cat.name.toLowerCase()} attacks feel when they land on a normal day — not in a textbook.`,
      emotionalHook: "The trap is designed for how you actually behave when you're busy.",
      sandboxNote: "Controlled simulation. No real data is collected.",
    },
    interact: {
      fakeUrl: `https://secure-${cat.slug}.verify-login.in`,
      displayHost: `secure-${cat.slug}.verify-login.in`,
      uiTitle: "Action required",
      uiSubtitle: "Confirm your details to continue.",
      primaryAction: "Continue",
      pressureLabel: "Manipulation pressure",
      pressureLevel: attack.level === "Advanced" ? "CRITICAL" : "RISING",
    },
    decision: {
      prompt: "After seeing this, what would you do in real life?",
      legitLabel: "Trust it — proceed",
      scamLabel: "Reject — it's suspicious",
    },
    consequence: {
      caughtTitle: "You walked into the trap.",
      caughtLead: `This ${cat.name.toLowerCase()} scenario uses real psychological pressure seen in India and globally.`,
      safeTitle: "You stayed skeptical.",
      safeLead: "Pausing to verify cost the attacker nothing — and saved you everything.",
      redFlags: [
        {
          flag: "Unexpected contact pushing immediate action",
          psychology: "Urgency disables slow thinking.",
        },
        {
          flag: "Request for secrets (password, OTP, UPI approve)",
          psychology: "Legitimate services rarely ask this way.",
        },
        {
          flag: "Story doesn't match official channels",
          psychology: "Verify through app or known number.",
        },
      ],
      realWorldImpact:
        "These attacks scale because they feel personal and timely — one mistake can mean financial or identity loss.",
      prevention: [
        "Pause — urgency is often manufactured.",
        "Verify through official app or website you open yourself.",
        "Tell someone nearby; social pressure breaks isolation.",
      ],
    },
    replay: [
      { at: "T+0s", actor: "attacker", label: "Lure delivered", detail: attack.hook },
      {
        at: "T+10s",
        actor: "user",
        label: "Engaged with trap",
        detail: "Opened message or page without verifying source.",
      },
      {
        at: "T+25s",
        actor: "user",
        label: "Supplied trust signal",
        detail: "Clicked, approved, or shared sensitive info (simulated).",
      },
      {
        at: "T+26s",
        actor: "attacker",
        label: "Exploit completed",
        detail: "Attacker gains access, money, or control.",
      },
      {
        at: "T+5m",
        actor: "system",
        label: "Damage spreads",
        detail: "Follow-on fraud, contacts targeted, or account resale.",
      },
    ],
  };
}

export function getSimulationContent(slug: string): SimulationContent {
  if (DETAILED[slug]) return DETAILED[slug];
  const attack = getAttack(slug);
  const cat = attack ? getCategory(attack.category) : undefined;
  if (attack && cat) return defaultSimulation(attack, cat);
  throw new Error(`Unknown simulation: ${slug}`);
}

export const SIM_PHASES: { id: SimPhase; label: string; purpose: string }[] = [
  { id: "intro", label: "Setup", purpose: "Context & story" },
  { id: "interact", label: "Interact", purpose: "Legacy interaction" },
  { id: "investigation", label: "Investigate", purpose: "Find the clues" },
  { id: "decide", label: "Decide", purpose: "Legacy decision" },
  { id: "consequence", label: "Consequence", purpose: "What happens next" },
  { id: "reveal", label: "Reveal", purpose: "Legacy reveal" },
  { id: "debrief", label: "Debrief", purpose: "Analysis & timeline" },
  { id: "replay", label: "Replay", purpose: "Legacy replay" },
];

export function categoryAtmosphere(slug: CategorySlug): {
  gradient: string;
  accent: string;
} {
  const map: Record<CategorySlug, { gradient: string; accent: string }> = {
    phishing: {
      gradient: "from-info/10 via-background to-background",
      accent: "border-info/25",
    },
    "social-engineering": {
      gradient: "from-danger/10 via-surface to-background",
      accent: "border-danger/20",
    },
    "financial-fraud": {
      gradient: "from-warning/15 via-background to-background",
      accent: "border-warning/25",
    },
    malware: {
      gradient: "from-info/15 via-background to-background",
      accent: "border-info/25",
    },
    deepfake: {
      gradient: "from-warning/12 via-surface to-background",
      accent: "border-warning/20",
    },
  };
  return map[slug];
}
