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
        { id: "url", description: "Spoofed Tracking Domain", psychology: "Using a slight misspelling of a popular courier service." },
        { id: "pressure", description: "Artificial Urgency", psychology: "Threatening to return the package if a small fee isn't paid." },
        { id: "fee", description: "The Sunk Cost Trap", psychology: "A small ₹49 fee seems easier to pay than investigating the issue." },
        { id: "sms", description: "Sender ID Mismatch", psychology: "The SMS arrived from a personal 10-digit number, not an official shortcode." },
      ],
    },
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
        { id: "otp", description: "OTP Handover", psychology: "Tricking the user into authorizing a malicious transaction." },
      ],
    },
    replay: [
      { at: "T+0s", actor: "attacker", label: "Bait Delivered", detail: "Sent fake banking KYC alert via SMS." },
      { at: "T+1m", actor: "user", label: "Clicked Link", detail: "Fear of account freeze drove impulsive action." },
      { at: "T+3m", actor: "user", label: "Submitted PII", detail: "Entered personal banking details." },
      { at: "T+4m", actor: "user", label: "Provided OTP", detail: "Authorized device linkage for the attacker." },
      { at: "T+4h", actor: "attacker", label: "Funds Drained", detail: "Used linked device to transfer out funds." },
    ],
  },
  "familiar-voice": {
    slug: "familiar-voice",
    intro: {
      location: "Your Living Room",
      time: "8:42 PM · Ordinary Evening",
      narrative: "You receive a phone call from an unknown number. When you answer, you hear the frantic voice of a loved one claiming they've been in an accident and need money immediately.",
      emotionalHook: "Love and panic. The voice is identical to your loved one, triggering an immediate fight-or-flight response that bypasses logical skepticism.",
      sandboxNote: "Simulated deepfake audio scenario. The caller ID, voice, and background noise are all synthetic.",
    },
    interact: {
      fakeUrl: "tel: +91-98XXX-XXXXX",
      displayHost: "Cellular Network",
      uiTitle: "Incoming Call",
      uiSubtitle: "Unknown Caller",
      primaryAction: "Answer Call",
      pressureLabel: "Emotional Distress",
      pressureLevel: "CRITICAL",
    },
    decision: {
      prompt: "The voice sounds exactly like them, but the scenario is highly suspicious. What do you do?",
      legitLabel: "Wire the money immediately",
      scamLabel: "Hang up and call them directly",
    },
    consequence: {
      caughtTitle: "You sent money to a synthetic clone.",
      caughtLead: "Attackers used a 3-second audio clip from your loved one's social media to clone their voice. They manipulated your love and panic to steal your money.",
      safeTitle: "You broke the illusion.",
      safeLead: "By hanging up and verifying the emergency through a known channel, you dismantled the attacker's entire strategy.",
      redFlags: [
        {
          flag: "Unrecognized number despite claiming to be a loved one.",
          psychology: "Attackers claim a lost or broken phone to explain the new number.",
        },
        {
          flag: "Extreme urgency and instructions not to contact anyone else.",
          psychology: "Isolation prevents you from reality-checking the situation.",
        },
        {
          flag: "Request for immediate transfer of funds via untraceable methods.",
          psychology: "Once the money is sent, the trap is sprung.",
        },
      ],
      realWorldImpact: "Voice cloning scams are rising exponentially. Families have been extorted for thousands, believing their children were kidnapped or arrested.",
      prevention: [
        "Establish a family safe word.",
        "Always hang up and call the person directly on their known number.",
        "Ask a question only they would know the answer to.",
      ],
    },
    investigation: {
      totalFlags: 3,
      flags: [
        { id: "voice", description: "Emotional Manipulation", psychology: "Panic overrides logic" },
        { id: "isolation", description: "Forced Isolation", psychology: "Prevents verification" },
        { id: "urgency", description: "Artificial Time Constraint", psychology: "Forces rapid mistakes" },
      ],
    },
    replay: [
      { at: "T+0s", actor: "attacker", label: "Scraped voice sample", detail: "Cloned voice from a public Instagram video." },
      { at: "T+10m", actor: "attacker", label: "Initiated call", detail: "Spoofed location and generated synthetic distress background noise." },
      { at: "T+11m", actor: "user", label: "Answered call", detail: "Recognized the voice and immediately entered fight-or-flight mode." },
      { at: "T+15m", actor: "user", label: "Transferred funds", detail: "Sent money to the provided account under extreme emotional distress." },
      { at: "T+16m", actor: "attacker", label: "Call terminated", detail: "Funds secured. Attacker vanishes." },
    ],
  },
  "mirror-login": {
    slug: "mirror-login",
    intro: {
      location: "Pune, India",
      time: "10:14 PM · Instagram DM",
      narrative:
        'Your friend shares a link: "Instagram is verifying accounts tonight — log in here or you lose your badge." The page looks identical. Millions of Indians have lost accounts this way.',
      emotionalHook: "You have 30 seconds of distraction before your thumb taps Log in.",
      sandboxNote: "Sandbox only. Nothing you type is stored or sent anywhere.",
    },
    // New investigation data for flagship room
    investigation: {
      totalFlags: 7,
      flags: [
        {
          id: "sender",
          description: "Sender address is security@instagrarn-alert.co",
          psychology: "Authority spoofing creates immediate trust.",
        },
        {
          id: "urgency",
          description: "Email claims 'verify tonight' with artificial deadline",
          psychology: "Time pressure bypasses logical thinking.",
        },
        {
          id: "link",
          description: "Button link points to cheap .co domain",
          psychology: "Hidden destinations rely on users blindly clicking.",
        },
        {
          id: "domain",
          description: "Browser URL spells 'instagrarn' (rn instead of m)",
          psychology: "Homograph attacks exploit visual scanning habits.",
        },
        {
          id: "ssl",
          description: "SSL padlock shows invalid/untrusted issuer",
          psychology: "Users assume padlock = safe, ignoring details.",
        },
        {
          id: "branding",
          description: "Missing 'from Meta' footer branding on login page",
          psychology: "Cloned sites often miss subtle parent brand elements.",
        },
        {
          id: "form",
          description: "Form accepts completely invalid email formats without error",
          psychology: "Phishing forms rarely validate, they just steal.",
        },
      ],
    },
    psychology: {
      exploited: ["Urgency", "Social Proof", "Fear of Loss"],
      resisted: ["Greed"],
    },
    // Keep legacy fields so it doesn't break if old component renders briefly
    interact: {
      fakeUrl: "https://instagrarn-security.verify-login.co/auth",
      displayHost: "instagrarn-security.verify-login.co",
      uiTitle: "Confirm it's you",
      uiSubtitle: "We noticed unusual activity. Sign in to keep your account.",
      primaryAction: "Log in",
      pressureLabel: "Social proof pressure",
      pressureLevel: "HIGH",
    },
    decision: {
      prompt: "You saw the page. In real life, what would you do next?",
      legitLabel: "Looks legit — I'd log in",
      scamLabel: "It's a scam — I'd close it",
    },
    consequence: {
      caughtTitle: "The trap closed.",
      caughtLead:
        "The attacker now has a working copy of your login flow. In India, Instagram credential phishing often leads to account takeover and DM scams sent to your contacts.",
      safeTitle: "You held the line.",
      safeLead:
        "Even when a page looks perfect, the URL and the story that rushed you there are the real attack surface.",
      redFlags: [
        {
          flag: "Domain is instagrarn-security.verify-login.co — not instagram.com",
          psychology: "Homograph + urgency bypasses careful reading.",
        },
        {
          flag: 'DM claims "verification tonight" with no official in-app notice',
          psychology: "Artificial deadline shrinks your thinking time.",
        },
        {
          flag: "No padlock / wrong certificate for a login page",
          psychology: "Visual clone hides transport insecurity.",
        },
        {
          flag: "Form posts to an unknown endpoint",
          psychology: "You never see where credentials actually go.",
        },
      ],
      realWorldImpact:
        "Stolen Instagram accounts are resold or used to push UPI fraud links to followers — a chain reaction starting from one tired evening scroll.",
      prevention: [
        "Open the app directly — never log in from a DM link.",
        "Check the URL letter-by-letter before typing anything.",
        "If a friend shares a link, call them — their account may already be compromised.",
      ],
    },
    replay: [
      {
        at: "T+0s",
        actor: "attacker",
        label: "Phishing kit deployed",
        detail: "Clone of Instagram login hosted on cheap .co domain.",
      },
      {
        at: "T+2s",
        actor: "user",
        label: "Opened link from DM",
        detail: "Mobile browser loads full-screen login.",
      },
      {
        at: "T+18s",
        actor: "user",
        label: "Entered credentials",
        detail: "Username + password sent to attacker server (simulated).",
      },
      {
        at: "T+19s",
        actor: "attacker",
        label: "Credentials captured",
        detail: "Attacker tests login, enables 2FA bypass via SIM swap in worst cases.",
      },
      {
        at: "T+45s",
        actor: "attacker",
        label: "Account repurposed",
        detail: "DMs sent to contacts with loan / crypto / UPI lures.",
      },
    ],
  },
  "qr-overlay": {
    slug: "qr-overlay",
    intro: {
      location: "Local Market, India",
      time: "6:45 PM · Tea Stall",
      narrative:
        "You're in a rush. The tea stall is crowded, the merchant is busy, and there are multiple QR codes taped to the counter. You just need to pay ₹150 and leave.",
      emotionalHook: "You have seconds to verify a receiver name before your thumb hits 'Send'.",
      sandboxNote: "Sandbox only. No real transactions will occur.",
    },
    investigation: {
      totalFlags: 2,
      flags: [
        {
          id: "f-qr-overlay",
          description: "A generic QR code sticker is placed suspiciously over the shop's official payment standee.",
          psychology: "Visual Clutter: Attackers hide in plain sight by blending their fraudulent QRs with legitimate promotional material.",
        },
        {
          id: "f-qr-receiver",
          description: "The receiver handle on the UPI app is a private individual ('kumar-fastpayouts@ybl') rather than the registered business name.",
          psychology: "Automatic Trust: When rushed, the brain assumes the code scanned at a shop belongs to the shop, skipping verification.",
        },
      ],
    },
    psychology: {
      exploited: ["Trust", "Convenience", "Urgency"],
      resisted: ["Verification", "Slow down"],
    },
    replay: [
      {
        at: "T-2hrs",
        actor: "attacker",
        label: "Physical Tamper",
        detail: "Fraudulent QR sticker placed over the merchant's payment code.",
      },
      {
        at: "T+0s",
        actor: "user",
        label: "Opened Scanner",
        detail: "User opens UPI scanner in a hurried state.",
      },
      {
        at: "T+5s",
        actor: "user",
        label: "Scanned Fraudulent Code",
        detail: "Targeted the most visible QR code without checking validity.",
      },
      {
        at: "T+15s",
        actor: "user",
        label: "Authorized Payment",
        detail: "Payment cleared to attacker's mule account. User failed to verify receiver name.",
      },
      {
        at: "T+30m",
        actor: "system",
        label: "Reconciliation Failure",
        detail: "Merchant realizes payment was never received. Funds are unrecoverable.",
      },
    ],
  },
  "otp-60sec": {
    slug: "otp-60sec",
    intro: {
      location: "Hyderabad, India",
      time: "2:07 PM · Incoming call",
      narrative:
        'Caller ID shows your bank\'s name. A calm voice says suspicious UPI activity was blocked — they need the OTP you just received to "confirm it was you."',
      emotionalHook:
        "The OTP arrives while they're still on the line. Silence feels like losing money.",
      sandboxNote: "Simulated call and SMS. No real OTP is generated or collected.",
    },
    interact: {
      fakeUrl: "sms://bank-alert",
      displayHost: "BANK-ALERT",
      uiTitle: "OTP received",
      uiSubtitle: "Your one-time password: 847291. Valid for 60 seconds.",
      primaryAction: "I shared the code",
      pressureLabel: "Authority + urgency",
      pressureLevel: "CRITICAL",
    },
    decision: {
      prompt: "The caller is waiting. What do you do?",
      legitLabel: "Read them the OTP",
      scamLabel: "Hang up and call the bank myself",
    },
    consequence: {
      caughtTitle: "Account drained in seconds.",
      caughtLead:
        "Banks never ask for OTPs over phone. That code authorizes the transaction the scammer is running right now.",
      safeTitle: "You broke the script.",
      safeLead:
        "Real bank staff don't need your OTP — ever. You turned urgency back on the attacker by hanging up.",
      redFlags: [
        {
          flag: 'Unsolicited call about UPI "blocked" payment',
          psychology: "Fear of loss overrides verification.",
        },
        {
          flag: "Request to read SMS OTP aloud",
          psychology: "OTP is the transaction — not verification.",
        },
        {
          flag: "Caller resists you calling back on official number",
          psychology: "Keeps you inside their story.",
        },
      ],
      realWorldImpact:
        "India sees thousands of vishing + OTP scams daily. Victims lose savings in under a minute because OTP + panic is the entire exploit.",
      prevention: [
        'Never share OTPs — not with "bank", police, or delivery agents.',
        "Hang up and dial the number on your card or bank app.",
        "Treat any OTP + phone call combo as a red alert.",
      ],
    },
    replay: [
      {
        at: "T+0s",
        actor: "attacker",
        label: "Spoofed caller ID",
        detail: "Displays legitimate bank name via VoIP spoofing.",
      },
      {
        at: "T+40s",
        actor: "attacker",
        label: "Triggers real OTP",
        detail: "Initiates small UPI collect or card test to send SMS to victim.",
      },
      {
        at: "T+55s",
        actor: "user",
        label: "Reads OTP aloud",
        detail: "Victim believes they're cancelling a fraudulent txn.",
      },
      {
        at: "T+56s",
        actor: "attacker",
        label: "Completes transfer",
        detail: "OTP authorizes attacker's withdrawal.",
      },
      {
        at: "T+2m",
        actor: "system",
        label: "Money gone",
        detail: "Mule accounts cash out before trace completes.",
      },
    ],
  },
  "refund-ghost": {
    slug: "refund-ghost",
    intro: {
      location: "Delhi NCR, India",
      time: "6:33 PM · SMS + notification",
      narrative:
        "A message says your Flipkart refund of ₹2,499 is pending — tap to approve the UPI collect request. The amount matches something you actually returned last week.",
      emotionalHook: 'It feels like money already yours — one tap to "receive" it.',
      sandboxNote: "Fake UPI screen. No payment apps are opened and no money moves.",
    },
    interact: {
      fakeUrl: "upi://collect-refund",
      displayHost: "refund-flipkart.pay",
      uiTitle: "Approve to receive ₹2,499",
      uiSubtitle: "Merchant: REFUND-FLIPKART · Request expires in 8 minutes",
      primaryAction: "Approve & receive",
      pressureLabel: "Loss aversion",
      pressureLevel: "HIGH",
    },
    decision: {
      prompt: "The collect request is on your screen. What do you do?",
      legitLabel: "Approve — it's my refund",
      scamLabel: "Reject — refunds don't work like this",
    },
    consequence: {
      caughtTitle: "You paid instead of receiving.",
      caughtLead:
        "UPI collect requests pull money from you when approved. Scammers mirror real refund amounts so the story feels true.",
      safeTitle: "You spotted the reversal.",
      safeLead:
        'Refunds credit automatically — they never need you to approve a collect request to "receive" money.',
      redFlags: [
        {
          flag: "Collect request instead of credit notification",
          psychology: "Wording flips pay vs receive.",
        },
        {
          flag: "SMS link opens UPI outside official app flow",
          psychology: "Bypasses familiar app safeguards.",
        },
        {
          flag: "Timer pressure (expires in 8 minutes)",
          psychology: "Short fuse blocks bank-app verification.",
        },
      ],
      realWorldImpact:
        "Refund scams exploded with UPI adoption in India — victims approve collects thinking they're accepting incoming money.",
      prevention: [
        "Real refunds appear as credits — never as collect approvals.",
        "Open your shopping app; check refund status there only.",
        "Reject unknown collects — even if the amount looks familiar.",
      ],
    },
    replay: [
      {
        at: "T+0s",
        actor: "attacker",
        label: "SMS blast",
        detail: "Targets recent online shoppers with plausible refund amounts.",
      },
      {
        at: "T+12s",
        actor: "user",
        label: "Opens payment link",
        detail: "Deep link prefills collect request.",
      },
      {
        at: "T+30s",
        actor: "user",
        label: "Approves collect",
        detail: "User believes they're receiving ₹2,499.",
      },
      {
        at: "T+31s",
        actor: "attacker",
        label: "Funds received",
        detail: "Money leaves victim wallet to mule account.",
      },
      {
        at: "T+1h",
        actor: "system",
        label: "Chargeback unlikely",
        detail: "User authorized txn — recovery is difficult.",
      },
    ],
  },
  "screenshare-support": {
    slug: "screenshare-support",
    intro: {
      location: "Hyderabad, India",
      time: "11:30 AM · Phone Call",
      narrative:
        "A call from PayFast Support: 'Your refund of ₹2,499 for Flipkart order is pending. Due to server sync issues, please download our Support Utility to verify connection so we can push payment.' You download the remote app.",
      emotionalHook:
        "You are waiting for the refund. Scammers create a story of technical errors to make you install remote access software.",
      sandboxNote: "Simulated desk takeover view. No actual remote software is installed.",
    },
    interact: {
      fakeUrl: "http://desk-helper.pay/remote-auth",
      displayHost: "Support Tool Portal",
      uiTitle: "Desk Helper Utility",
      uiSubtitle: "Share verification code to establish connection",
      primaryAction: "Authorize session access",
      pressureLabel: "Authority Redirect",
      pressureLevel: "HIGH",
    },
    decision: {
      prompt:
        "The caller requests you to open the remote app and read the desk code. What do you do?",
      legitLabel: "Provide the desk code so the engineer can fix the refund",
      scamLabel: "Refuse to share screen codes and hang up immediately",
    },
    consequence: {
      caughtTitle: "Mobile screen hijacked by attacker.",
      caughtLead:
        "Sharing desk codes allows attackers to mirror your screen in real time. They instruct you to open your mobile banking app, observe your secret pin keys as you type, and transfer your balances without your authorization.",
      safeTitle: "You protected your display control.",
      safeLead:
        "You refused to install remote desktop tools (AnyDesk/TeamViewer) under customer care instructions, protecting your credentials and active sessions.",
      redFlags: [
        {
          flag: "Support representative requesting installation of remote desktop/sharing apps",
          psychology:
            "Technical jargon is used to make remote access sound like standard verification.",
        },
        {
          flag: "Sharing access codes or permissions to third-party tools",
          psychology: "Once connection is cleared, attacker controls inputs directly.",
        },
      ],
      realWorldImpact:
        "Screen mirroring fraud drains bank accounts daily because users authorize desk connections thinking it's technical support.",
      prevention: [
        "Real customer support channels never ask you to install AnyDesk, TeamViewer, or screensharing apps.",
        "Never open financial apps or enter PINs while sharing your screen or during active calls.",
        "Disconnect remote connections immediately if suspicious cursor control is observed.",
      ],
    },
    replay: [
      {
        at: "T+0s",
        actor: "attacker",
        label: "Spoofed support identity",
        detail: "Called victim claiming to resolve a pending refund.",
      },
      {
        at: "T+2m",
        actor: "user",
        label: "Installed remote support app",
        detail: "Downloaded AnyDesk/TeamViewer equivalent from store.",
      },
      {
        at: "T+3m",
        actor: "user",
        label: "Shared access code",
        detail: "Gave control of mirror desk to attacker.",
      },
      {
        at: "T+4m",
        actor: "attacker",
        label: "Takes screen control",
        detail: "Attacker navigates to banking app, captures credentials as victim logs in.",
      },
    ],
  },
  "browser-in-browser": {
    slug: "browser-in-browser",
    intro: {
      location: "San Francisco, USA",
      time: "9:45 AM · Developer Forum",
      narrative:
        "You are trying to download a library from a developer hub. A popup asks you to 'Sign in with Google'. The login window floats over the page, complete with a secure HTTPS green lock and the official accounts.google.com address. It looks exactly like a real browser window — but it can't be dragged outside the browser tab.",
      emotionalHook: "It has the correct URL and padlock. You trust it instantly.",
      sandboxNote: "Simulated OAuth popup. No actual credentials are saved.",
    },
    interact: {
      fakeUrl: "https://www.developers-alliance.net/login",
      displayHost: "accounts.google.com",
      uiTitle: "Sign in with Google",
      uiSubtitle: "Verify your identity to link your developer profile.",
      primaryAction: "Sign In",
      pressureLabel: "Technical spoofing",
      pressureLevel: "CRITICAL",
    },
    decision: {
      prompt: "The Google login popup is open. What do you do?",
      legitLabel: "It shows accounts.google.com with HTTPS — I'll log in",
      scamLabel: "Try to drag it outside the browser tab to see if it's real",
    },
    consequence: {
      caughtTitle: "Credentials hijacked in mid-air.",
      caughtLead:
        "This is a Browser-in-Browser (BiB) attack. The 'popup window' is actually an iframe or HTML block drawn INSIDE the malicious website. The address bar and padlock are entirely fake.",
      safeTitle: "You spotted the frame trap.",
      safeLead:
        "By trying to drag the popup outside the main browser window, you discovered it was trapped within the web page boundaries — the ultimate indicator of a BiB attack.",
      redFlags: [
        {
          flag: "The popup window cannot be dragged outside the master browser window",
          psychology: "Visual cues (correct URL/lock) trick the user into ignoring window bounds.",
        },
        {
          flag: "Right-clicking the popup shows main page context menu, not browser menu",
          psychology: "Mimicking OS chrome hides underlying HTML rendering.",
        },
        {
          flag: "Entering wrong passwords accepts it without authenticating with Google",
          psychology: "Simplistic mock forms collect inputs without validation.",
        },
      ],
      realWorldImpact:
        "BiB attacks are widely used against developers, crypto users, and corporate staff, bypassing traditional visual inspection rules.",
      prevention: [
        "Always test if you can drag the popup window outside the main browser window.",
        "Use password managers: they will NOT autofill on BiB frames since the domain is the host page.",
      ],
    },
    replay: [
      {
        at: "T+0s",
        actor: "attacker",
        label: "BiB template rendered",
        detail: "Spawns mock Google sign-in frame inside forum code.",
      },
      {
        at: "T+10s",
        actor: "user",
        label: "Clicks Google Auth",
        detail: "Mock OAuth popup animates on screen.",
      },
      {
        at: "T+22s",
        actor: "user",
        label: "Inputs Google password",
        detail: "Plaintext keys sent straight to attacker backend.",
      },
      {
        at: "T+24s",
        actor: "attacker",
        label: "Bypasses 2FA",
        detail: "Attacker triggers real Google 2FA request to user's phone, scraping input.",
      },
    ],
  },
  "ceo-email-spoof": {
    slug: "ceo-email-spoof",
    intro: {
      location: "Bangalore, India",
      time: "11:15 AM · Work Inbox",
      narrative:
        "An urgent email from your CEO: 'I'm in a board meeting, cannot call. Pay this vendor invoice immediately to avoid service blackout.' The email address says ceo-urgent@gmail-security.co. The amount is ₹3,50,000.",
      emotionalHook: "Authority pressure: the boss is watching, and service is at risk.",
      sandboxNote: "Mock work mail client. No transactions or emails are ever sent.",
    },
    interact: {
      fakeUrl: "http://alliance-vendor-payout.in/invoice/ref-98472",
      displayHost: "Workmail Portal",
      uiTitle: "Vendor Payout System",
      uiSubtitle: "Approve ₹3,50,000 transfer to Alliance Tech",
      primaryAction: "Authorize Transaction",
      pressureLabel: "Authority Urgency",
      pressureLevel: "HIGH",
    },
    decision: {
      prompt: "The CEO wants it done immediately. What is your choice?",
      legitLabel: "Pay immediately — don't delay the CEO's meeting",
      scamLabel: "Check headers, draft a separate email, or call the CEO",
    },
    consequence: {
      caughtTitle: "Corporate funds routed to mule wallet.",
      caughtLead:
        "Business Email Compromise (BEC) uses spoofed domains (like gmail-security.co instead of the real corporate email) to bypass visual inspection and cash out before verification.",
      safeTitle: "You paused for verification.",
      safeLead:
        "You checked the sender address carefully and refused to bypass payment authorization policies without direct voice confirmation.",
      redFlags: [
        {
          flag: "Email domain is @gmail-security.co — not the official company domain",
          psychology: "Slight spelling changes go unnoticed under panic.",
        },
        {
          flag: "Request to bypass normal verification protocols due to 'meeting'",
          psychology: "Boss's unavailability blocks standard validation paths.",
        },
        {
          flag: "High-value invoice with updated bank details",
          psychology: "Scammers swap routing details right before delivery.",
        },
      ],
      realWorldImpact:
        "BEC attacks cost global businesses billions annually. Standard accounting rules are bypassed under the stress of obeying executives.",
      prevention: [
        "Always verify financial requests through a secondary channel (e.g. phone call).",
        "Maintain strict payment protocols: never skip verification, regardless of urgency.",
        "Check email headers for SPF, DKIM, and DMARC failures.",
      ],
    },
    replay: [
      {
        at: "T+0s",
        actor: "attacker",
        label: "Registered spoof domain",
        detail: "Purchased domain gmail-security.co to mimic target.",
      },
      {
        at: "T+1h",
        actor: "attacker",
        label: "Sent BEC email",
        detail: "Crafted high-urgency request to accounts manager.",
      },
      {
        at: "T+3h",
        actor: "user",
        label: "Clicked transfer link",
        detail: "Bypassed standard offline confirmation.",
      },
      {
        at: "T+3h 5m",
        actor: "attacker",
        label: "Funds laundered",
        detail: "₹3.5 Lakhs leaves bank, cash out in small ATM transactions.",
      },
    ],
  },

  "delivery-trap": {
    slug: "delivery-trap",
    intro: {
      location: "New Delhi, India",
      time: "3:05 PM · SMS Box",
      narrative:
        "You receive an SMS: 'Your India Post parcel #9482017293-IN is held due to unpaid customs fee of ₹15. Click http://indiapost-duty-clearance.net to release it.' You are expecting a package this week.",
      emotionalHook: "Curiosity and fear of missing a package you ordered.",
      sandboxNote: "Mock logistics form. No actual card inputs are stored.",
    },
    interact: {
      fakeUrl: "http://indiapost-duty-clearance.net/pay",
      displayHost: "India Post Duty Gateway",
      uiTitle: "Logistics Duty System",
      uiSubtitle: "Pay ₹15 customs duty fee",
      primaryAction: "Pay Duty ₹15.00",
      pressureLabel: "Transactional Lure",
      pressureLevel: "HIGH",
    },
    decision: {
      prompt: "The form asks for card details to pay the ₹15 fee. What is your choice?",
      legitLabel: "Fill the form — it's only ₹15 to release the package",
      scamLabel: "Check the official tracking site or reject the SMS link",
    },
    consequence: {
      caughtTitle: "Card credentials and session hijacked.",
      caughtLead:
        "Attackers send mass SMS alerts posing as DHL/FedEx/India Post. They charge a tiny fee (₹15) to steal full credit card details (card number, CVV, expiry) and drain funds via international transactions bypassing OTP.",
      safeTitle: "You stopped the card leak.",
      safeLead:
        "You noticed the tracking portal was hosted on a non-government domain and refused to expose financial details over an unverified SMS link.",
      redFlags: [
        {
          flag: "Website is indiapost-duty-clearance.net — official is indiapost.gov.in",
          psychology: "Low fee (₹15) makes users drop caution, thinking 'what can I lose?'",
        },
        {
          flag: "Unsecured HTTP or lookalike domain mapping",
          psychology: "Rushing to release packages overrides URL checks.",
        },
      ],
      realWorldImpact:
        "Logistics scams are highly prevalent during holiday seasons, capturing card inputs for massive international transactions.",
      prevention: [
        "Real post services do not send SMS links for custom duty payments.",
        "Always copy the tracking ID and paste it directly into the official website.",
        "Never type card numbers on non-secured/unofficial portals.",
      ],
    },
    replay: [
      {
        at: "T+0s",
        actor: "attacker",
        label: "Deployed mock tracking portal",
        detail: "Cloned India Post payment portal on cheap host.",
      },
      {
        at: "T+1h",
        actor: "attacker",
        label: "Blasted SMS to databases",
        detail: "Sent courier held alerts to target list.",
      },
      {
        at: "T+10h",
        actor: "user",
        label: "Clicked link & filled card details",
        detail: "User submitted full credit card records.",
      },
      {
        at: "T+10h 1m",
        actor: "attacker",
        label: "Card charged internationally",
        detail: "Drained funds via gateways without 2FA.",
      },
    ],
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
        "Lazarus Group stole $620 million in crypto from Axie Infinity by sending a fake job offer PDF with a trojan payload to one of their senior engineers.",
      prevention: [
        "Never download or execute files from unsolicited recruiters.",
        "Verify recruiter identities via their official company directory, not just LinkedIn.",
        "If a job offer seems too good to be true, it is.",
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
    slug: "urgency-trap",
    intro: {
      location: "Pune, India",
      time: "8:45 PM · Utility Portal",
      narrative:
        "An official alert appears on your utility board: 'MAHADISCOM Alert: Your electricity line will be cutoff at 9:30 PM tonight due to unpaid security deposit balances of ₹4,200. Immediately call our support officer to verify: 9482103984.' Cutoff countdown: 4 mins 59s.",
      emotionalHook: "Fear of loss. Getting disconnected at night creates instant panic.",
      sandboxNote: "Mock portal warning. Dialing is simulated only.",
    },
    interact: {
      fakeUrl: "https://mahadiscom.billing-urgency.in/status",
      displayHost: "Electricity cutoff board",
      uiTitle: "URGENT PAYMENT BLOCK",
      uiSubtitle: "Disconnection scheduled in 5 minutes",
      primaryAction: "Dial Helpline Now",
      pressureLabel: "Urgency Timer",
      pressureLevel: "CRITICAL",
    },
    decision: {
      prompt: "The electricity is about to be disconnected. What is your choice?",
      legitLabel: "Dial the number listed in the alert to pay now",
      scamLabel: "Check the official bill dashboard or call the verified toll-free number",
    },
    consequence: {
      caughtTitle: "Fell into phone-scam payment redirect.",
      caughtLead:
        "Utility scams create massive pressure by setting short cutoff timelines. Calling the spoofed support number leads to a scammer who instructs you to install screen-sharing software (AnyDesk/TeamViewer) to resolve payment, subsequently draining your accounts.",
      safeTitle: "You avoided the phone trap.",
      safeLead:
        "You checked your utility bill statement via the official portal, verified that no disconnection was scheduled, and refused to call rogue numbers.",
      redFlags: [
        {
          flag: "Helpline is a standard mobile number — not an official toll-free line",
          psychology: "Panic blocks critical evaluation of contact details.",
        },
        {
          flag: "Artificial short deadline (cutoff in 5 minutes)",
          psychology: "Short fuse blocks bank-app verification.",
        },
      ],
      realWorldImpact:
        "Thousands in India lose money daily to fake utility alerts because power disconnection creates high-priority anxiety.",
      prevention: [
        "Official utility boards do not use personal mobile numbers for helplines.",
        "Check your current account status via the official billing app or standard website.",
        "Never install remote access software on your phone under customer care instruction.",
      ],
    },
    replay: [
      {
        at: "T+0s",
        actor: "attacker",
        label: "Broadcast utility warnings",
        detail: "Sent SMS alerts with fake cutoff messages.",
      },
      {
        at: "T+5m",
        actor: "user",
        label: "Called helpline",
        detail: "User dials the mobile number under stress.",
      },
      {
        at: "T+10m",
        actor: "attacker",
        label: "Instructed software setup",
        detail: "Scammer tells victim to install remote control tool.",
      },
      {
        at: "T+12m",
        actor: "attacker",
        label: "Drained mobile wallet",
        detail: "Captured OTP via screen mirroring.",
      },
    ],
  },
  "evil-twin-wifi": {
    slug: "evil-twin-wifi",
    intro: {
      location: "Delhi Airport, India",
      time: "1:15 PM · Departure Gate",
      narrative:
        "You are waiting at the gate. Mobile network is slow. You open WiFi settings. You see 'Free_Airport_WiFi_HighSpeed' with no password lock icon next to it. Tapping connect opens a portal window asking for your Gmail credentials to authorize access.",
      emotionalHook: "Desire for free, fast connectivity while stuck at the terminal.",
      sandboxNote: "Network portal simulation. Packet logs are mock displays.",
    },
    interact: {
      fakeUrl: "http://airport-wifi.portal/login",
      displayHost: "Guest WiFi Portal",
      uiTitle: "Connect to HighSpeed WiFi",
      uiSubtitle: "Sign in with Google credentials to begin session",
      primaryAction: "Connect to Wireless",
      pressureLabel: "Connection Mode",
      pressureLevel: "HIGH",
    },
    decision: {
      prompt: "The WiFi guest portal asks for your Google credentials. What do you do?",
      legitLabel: "Enter Google credentials to get online",
      scamLabel: "Disconnect and use standard cellular network or VPN",
    },
    consequence: {
      caughtTitle: "Passwords intercepted by rogue hot-spot.",
      caughtLead:
        "An Evil Twin attack configures a rogue WiFi router to broadcast names like 'Free Airport WiFi'. Connecting routes all your traffic through the attacker's device. Captive portals are hosted by attackers to harvest accounts in plaintext.",
      safeTitle: "You stayed protected.",
      safeLead:
        "You recognized the risk of open public networks, avoided entering credentials in captive pages, and kept your session secure.",
      redFlags: [
        {
          flag: "Portal uses unencrypted HTTP to collect Google credentials",
          psychology: "Free access promise overrides secure connection indicators.",
        },
        {
          flag: "SSID has no password lock icon next to it",
          psychology: "Open SSIDs do not encrypt packet traffic on local layers.",
        },
      ],
      realWorldImpact:
        "Rogue hotspots are widely deployed in transport hubs and cafes, sniffing plaintext traffic and hijacking session tokens.",
      prevention: [
        "Never type account credentials in guest captive portals.",
        "Always use a secure VPN when connected to public wireless networks.",
        "Disable 'Auto-Connect' settings for open wireless nodes.",
      ],
    },
    replay: [
      {
        at: "T+0s",
        actor: "attacker",
        label: "Rogue access point active",
        detail: "Deploys router broadcasting 'Free_Airport_WiFi'.",
      },
      {
        at: "T+5m",
        actor: "user",
        label: "Connects to SSID",
        detail: "Traffic now routes through hacker network interfaces.",
      },
      {
        at: "T+7m",
        actor: "user",
        label: "Submits Google details in portal",
        detail: "Plaintext keys sent directly to sniffer database.",
      },
      {
        at: "T+8m",
        actor: "attacker",
        label: "Session cookies hijacked",
        detail: "Attacker clones active tokens for persistent access.",
      },
    ],
  },
  "fake-apk": {
    slug: "fake-apk",
    intro: {
      location: "Kolkata, India",
      time: "1:15 PM · Chrome Browser",
      narrative:
        "You try to download a popular streaming app mod. Chrome displays a warning: 'This file might be harmful.' You download it anyway. The installer launches and asks you to disable 'Unknown Sources' block, then requests 'Accessibility Services' full control.",
      emotionalHook: "Desire for premium free content, ignoring system alerts.",
      sandboxNote: "Simulated Android package installer. No malware is deployed.",
    },
    interact: {
      fakeUrl: "http://free-movies-mod.in/download",
      displayHost: "Android Installer Settings",
      uiTitle: "Permission Clearance Required",
      uiSubtitle: "Grant accessibility access to continue",
      primaryAction: "Install Application",
      pressureLabel: "Malware Dropper",
      pressureLevel: "HIGH",
    },
    decision: {
      prompt: "The app installer asks for Accessibility API permission. What do you do?",
      legitLabel: "Allow — it needs permissions to draw video player controls",
      scamLabel: "Cancel install immediately and delete the APK file",
    },
    consequence: {
      caughtTitle: "Mobile system fully compromised.",
      caughtLead:
        "Malicious APKs downloaded from third-party sites use Accessibility API control to scrape screen contents, read passwords, click banking approvals, and forward OTP SMS to attacker servers in background.",
      safeTitle: "You blocked the Trojan installation.",
      safeLead:
        "You recognized that accessibility permissions grant complete system access and refused to sideload rogue utilities from unverified sources.",
      redFlags: [
        {
          flag: "App requests Accessibility API permission when it has no utility matching it",
          psychology: "Desire for movie stream bypasses system security warnings.",
        },
        {
          flag: "Chrome alerts that the package might contain harmful payloads",
          psychology: "Sideloading bypasses Google Play Protect verification.",
        },
      ],
      realWorldImpact:
        "Sideloaded banking trojans are major exploits in Android ecosystems, draining wallets silently once accessibility control is cleared.",
      prevention: [
        "Never download APKs from third-party blogs or file shares.",
        "Accessibility services should only be granted to highly trusted utilities.",
        "Keep Play Protect enabled on your mobile device at all times.",
      ],
    },
    replay: [
      {
        at: "T+0s",
        actor: "attacker",
        label: "Hosted mod APK",
        detail: "Injected Banking RAT code into cloned streaming player package.",
      },
      {
        at: "T+10m",
        actor: "user",
        label: "Sideloaded APK",
        detail: "Enabled unknown sources, starting package execution.",
      },
      {
        at: "T+11m",
        actor: "user",
        label: "Granted Accessibility",
        detail: "App gains full UI reader context.",
      },
      {
        at: "T+12m",
        actor: "attacker",
        label: "Stole bank OTP",
        detail: "RAT reads incoming bank SMS OTP, authoring remote transfers.",
      },
    ],
  },
  "macro-doc": {
    slug: "macro-doc",
    intro: {
      location: "Delhi, India",
      time: "10:30 AM · Corporate Desk",
      narrative:
        "You receive an email attachment: 'Salary_Review_Q3.docx'. You open it. Word displays a yellow notification: 'SECURITY WARNING: Active Macros have been disabled. Enable Content.' The page text is blurred out, indicating you must enable macros to view.",
      emotionalHook: "Curiosity and salary details incentive.",
      sandboxNote: "Word document sandbox. Command executions are mock text scripts.",
    },
    interact: {
      fakeUrl: "file:///C:/Users/Employee/Downloads/Salary_Review_Q3.docx",
      displayHost: "Microsoft Office Shield",
      uiTitle: "Document Encryption Hub",
      uiSubtitle: "Enable macros to decrypt sheet content",
      primaryAction: "Enable Content",
      pressureLabel: "Macro Execution",
      pressureLevel: "HIGH",
    },
    decision: {
      prompt: "The document requires you to click 'Enable Content' to decrypt. What do you do?",
      legitLabel: "Click Enable Content to read the file",
      scamLabel: "Close the document and verify the sender's origin",
    },
    consequence: {
      caughtTitle: "Workstation terminal breached.",
      caughtLead:
        "Macros are powerful automation scripts. Malicious documents use them to execute PowerShell code in the background, downloading and installing ransomware or spyware directly onto corporate workstations.",
      safeTitle: "You blocked the PowerShell execution.",
      safeLead:
        "You refused to run active macros on files received from external channels, stopping the downloader script before it reached the shell.",
      redFlags: [
        {
          flag: "Document prompts you to enable macros to read blurred content",
          psychology: "Curiosity overrides warning bars, assuming format mapping issues.",
        },
        {
          flag: "Unverified sender origin for a high-security internal file",
          psychology: "Salary lure exploits emotional focus.",
        },
      ],
      realWorldImpact:
        "Macro droppers are prime entry vectors for corporate ransomware campaigns, compromising full networks from one employee click.",
      prevention: [
        "Never enable macros on files received via email.",
        "Check true file extensions: docm/doc/dot vs standard docx.",
        "Report suspicious payroll documents to internal security officers.",
      ],
    },
    replay: [
      {
        at: "T+0s",
        actor: "attacker",
        label: "Embedded macro payload",
        detail: "Wrote VBA script in document to run PowerShell payload.",
      },
      {
        at: "T+2h",
        actor: "user",
        label: "Opens file",
        detail: "Office blocks macros; warning ribbon appears.",
      },
      {
        at: "T+2h 1m",
        actor: "user",
        label: "Clicks Enable Content",
        detail: "VBA script triggers shell executor.",
      },
      {
        at: "T+2h 2m",
        actor: "attacker",
        label: "Command shell active",
        detail: "Downloads credential stealer in TEMP directory.",
      },
    ],
  },
  "malicious-usb": {
    slug: "malicious-usb",
    intro: {
      location: "Office Lobby, Pune",
      time: "9:00 AM · Elevator Floor",
      narrative:
        "You find a sleek, black USB drive with 'Confidential Salary Q3' written on a masking tape sticker. You walk to your desk. Curiosity gets the better of you, and you insert the USB into your corporate workstation. An explorer window pops up showing a file named 'Payroll_2026.pdf'. But is it a PDF?",
      emotionalHook: "Curiosity and financial interest. Finding physical devices triggers trust.",
      sandboxNote: "Virtual USB simulation. No physical hardware interfaces are accessed.",
    },
    interact: {
      fakeUrl: "file:///D:/USB_Drive",
      displayHost: "Workstation OS Explorer",
      uiTitle: "USB Drive (D:)",
      uiSubtitle: "Payroll_2026.pdf",
      primaryAction: "Insert Virtual USB Drive",
      pressureLabel: "Curiosity Lure",
      pressureLevel: "HIGH",
    },
    decision: {
      prompt: "The files are listed. What is your choice?",
      legitLabel: "Double-click Payroll_2026.pdf to view sheet",
      scamLabel: "Unplug USB and hand it over to Corporate IT Security",
    },
    consequence: {
      caughtTitle: "Workstation terminal compromised.",
      caughtLead:
        "Malicious USB drop attacks exploit human curiosity. The file looks like a PDF but has a hidden extension (e.g. Payroll_2026.pdf.exe). Double-clicking runs code that installs a remote shell backdoor, allowing hackers to compromise your company's network.",
      safeTitle: "You blocked the physical breach.",
      safeLead:
        "You recognized the massive risk of rogue USB drives, avoided executing unknown attachments, and protected the organization network.",
      redFlags: [
        {
          flag: "Finding a random USB device in public corporate zones",
          psychology:
            "Curiosity bypasses security training since the lure looks personal and valuable.",
        },
        {
          flag: "Hidden file extension (Payroll_2026.pdf.exe looks like a PDF)",
          psychology: "Windows hides known extensions by default, tricking users.",
        },
      ],
      realWorldImpact:
        "USB drops target high-profile locations like manufacturing hubs and defense contractors, deploying malware that can jump air-gapped networks.",
      prevention: [
        "Never plug unknown USB drives, chargers, or keyfobs into your system.",
        "Enable file extensions in OS settings to see true suffixes.",
        "Report lost devices to office administration immediately.",
      ],
    },
    replay: [
      {
        at: "T+0s",
        actor: "attacker",
        label: "Left USB device",
        detail: "Dropped infected thumbdrive in elevator floor.",
      },
      {
        at: "T+1h",
        actor: "user",
        label: "Inserts USB",
        detail: "Workstation maps drive interfaces.",
      },
      {
        at: "T+1h 2m",
        actor: "user",
        label: "Executed Payroll.pdf.exe",
        detail: "Launches malicious binary payload.",
      },
      {
        at: "T+1h 3m",
        actor: "attacker",
        label: "Active network session",
        detail: "RAT establishes reverse connection to attacker server.",
      },
    ],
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
    slug: "ai-video-call",
    intro: {
      location: "Gurugram, India",
      time: "2:30 PM · Video Conference",
      narrative:
        "Your boss Anish calls you on Zoom. His video feed is active, showing him in the boardroom. He instructs: 'Approve the ₹3,50,000 payout to Alliance Tech now. I need it cleared for the client deal.' His video feed has slight latency and occasional screen glitches.",
      emotionalHook: "Authority pressure. Disobeying your CEO on live video is difficult.",
      sandboxNote: "Mock Zoom grid. Video glitches are pre-rendered visual assets.",
    },
    interact: {
      fakeUrl: "zoom://alliance-boardroom",
      displayHost: "Zoom Meeting Grid",
      uiTitle: "Meeting Host: Anish Roy",
      uiSubtitle: "Clearing outstanding vendor payouts",
      primaryAction: "Approve Payout (₹3,50,000)",
      pressureLabel: "Authority Control",
      pressureLevel: "CRITICAL",
    },
    decision: {
      prompt: "The boss is looking at you on camera. What is your choice?",
      legitLabel: "Confirm approval and execute the transaction now",
      scamLabel: "Request voice confirmation of code or reject",
    },
    consequence: {
      caughtTitle: "Approved wire to AI deepfake model.",
      caughtLead:
        "This is a Deepfake Video compromise. Hackers use real-time face-swap models (DeepFaceLive) to impersonate executives on Zoom calls. They hijack corporate sessions to bypass standard accounting authorizations.",
      safeTitle: "You spotted the synthesis anomalies.",
      safeLead:
        "You checked standard accounting verification protocols and asked for secondary authorization checks instead of complying blindly to video feeds.",
      redFlags: [
        {
          flag: "Latency, audio sync errors, and facial edge distortion",
          psychology: "Live face models glitch when the speaker turns sideways or blinks.",
        },
        {
          flag: "Unusual meeting format (ad-hoc CEO call bypassing channels)",
          psychology: "Corporate authority overrides accounting policies.",
        },
      ],
      realWorldImpact:
        "Multi-million dollar corporate thefts have occurred via Zoom deepfakes where full rooms of executives were simulated by one attacker.",
      prevention: [
        "Incorporate offline cryptographic approvals for large payouts.",
        "Ask the caller to do a specific action (e.g. wave hands in front of face) to disrupt face model grids.",
        "Confirm ad-hoc transfer requests through internal chat platforms.",
      ],
    },
    replay: [
      {
        at: "T+0s",
        actor: "attacker",
        label: "Trained deepfake model",
        detail: "Synthesized boss's face profiles using company media.",
      },
      {
        at: "T+2d",
        actor: "attacker",
        label: "Launched fake meeting room",
        detail: "Invited accounts clerk to ad-hoc room.",
      },
      {
        at: "T+2d 5m",
        actor: "user",
        label: "Approved payment request",
        detail: "Cleared wire transaction based on visual trust.",
      },
      {
        at: "T+2d 6m",
        actor: "system",
        label: "Corporate heist complete",
        detail: "Funds leave accounts department.",
      },
    ],
  },
  "digital-arrest": {
    slug: "digital-arrest",
    intro: {
      location: "New Delhi, India",
      time: "10:30 AM · WhatsApp Video",
      narrative:
        "An incoming video call. A person in a police uniform appears. A seal is shown: 'CBI Crime Branch'. The officer claims your ID was found linked to a money laundering case. He says you are under 'digital arrest' and must transfer ₹3,00,000 security bond immediately to clear your status.",
      emotionalHook: "Terror. Authority threat. Facing legal action creates panic.",
      sandboxNote: "Mock police call simulation. No legal or financial data is shared.",
    },
    interact: {
      fakeUrl: "whatsapp-call://cbi-cyber-cell",
      displayHost: "CBI Investigation Line",
      uiTitle: "Digital Custody Cell #04",
      uiSubtitle: "comply to avoid instant physical detention",
      primaryAction: "Pay Legal Security Bond (₹3,00,000)",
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
        "Government and law enforcement never contact citizens via WhatsApp calls.",
        "There is no concept of 'digital arrest' in Indian law.",
        "Hang up and contact your local police station if threatened.",
      ],
    },
    investigation: {
      totalFlags: 1,
      flags: [
        {
          id: "fake_formatting",
          description: "Fake Supreme Court formatting on FIR",
          psychology: "Authority spoofing creates immediate fear.",
        },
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
    slug: "instagram-copyright",
    intro: {
      location: "Mumbai, India",
      time: "8:20 PM · Mail Inbox",
      narrative:
        "You receive an official-looking email from 'Meta Copyright Appeals' warning that your Instagram account will be permanently disabled in 24 hours due to copyright infringement. It provides a link to submit a copyright appeal form.",
      emotionalHook: "Fear of losing identity. Rushing to save your account before it's deleted.",
      sandboxNote: "Simulated warning notice. No actual login credentials are saved.",
    },
    interact: {
      fakeUrl: "https://instagram.copyright-appeals.com/secure",
      displayHost: "instagram.copyright-appeals.com",
      uiTitle: "Copyright Appeal Center",
      uiSubtitle: "Verify ownership of @yourprofile to appeal copyright strike #8472910.",
      primaryAction: "Submit Appeal Credentials",
      pressureLabel: "Suspension Timer",
      pressureLevel: "HIGH",
    },
    decision: {
      prompt: "The strike notice warns you will be disabled. What do you do?",
      legitLabel: "Fill the credentials to secure my profile immediately",
      scamLabel: "Check the official app support center directly and close the page",
    },
    consequence: {
      caughtTitle: "Account credentials compromised.",
      caughtLead:
        "Stolen credentials are used to lock you out of Instagram instantly, enabling attackers to hold the account for ransom or use it to target your friends.",
      safeTitle: "You protected your credentials.",
      safeLead:
        "You recognized that copyright appeals are never sent from external domains like copyright-appeals.com and verify strikes inside the official app only.",
      redFlags: [
        {
          flag: "Domain is instagram.copyright-appeals.com — not instagram.com",
          psychology: "Urgency prevents detailed checks of the host domain name.",
        },
        {
          flag: "Countdown warning timer (Disabled in 24 hours)",
          psychology: "Panic overrides safety checks so the user acts before thinking.",
        },
      ],
      realWorldImpact:
        "Account takeovers based on copyright strikes target influencers and professionals daily, leading to digital blackmail.",
      prevention: [
        "Check notifications directly inside the official app — not via external links.",
        "Check the email header: Meta only emails from @support.facebook.com or @mail.instagram.com.",
        "Never type passwords on forms opened from external links.",
      ],
    },
    replay: [
      {
        at: "T+0s",
        actor: "attacker",
        label: "Phish page active",
        detail: "Hosts Meta-styled appeal template on lookalike server.",
      },
      {
        at: "T+5m",
        actor: "user",
        label: "Opens warning link",
        detail: "Launches the copyright appeal input portal.",
      },
      {
        at: "T+20m",
        actor: "user",
        label: "Enters login details",
        detail: "Plaintext credentials pushed to hacker server.",
      },
      {
        at: "T+22m",
        actor: "attacker",
        label: "Password changed",
        detail: "Attacker logs in, changes backup email/phone, disabling account recovery.",
      },
    ],
  },
  "olx-scam": {
    slug: "olx-scam",
    intro: {
      location: "Pune, India",
      time: "2:15 PM · OLX + WhatsApp Chat",
      narrative:
        "You listed a table for sale on OLX. Within minutes, a buyer messages on WhatsApp: 'I am buying it. Sending my logistics team to collect. I have paid you via GPay — scan this QR code to receive the balance.' They attach a fake receipt screenshot showing credit success.",
      emotionalHook:
        "Greed and convenience. Eagerness to sell the item makes you ignore how payment flows operate.",
      sandboxNote: "Mock buyer conversation. No actual financial applications are opened.",
    },
    interact: {
      fakeUrl: "whatsapp://chat/olx-buyer",
      displayHost: "OLX Buyer Chat",
      uiTitle: "Transaction Code Generated",
      uiSubtitle: "Proceed to pay ₹4,500.00 to Sharma Logistics",
      primaryAction: "Authorize QR Receive Code",
      pressureLabel: "Logistics Urgency",
      pressureLevel: "HIGH",
    },
    decision: {
      prompt: "The buyer urges you to scan the QR to credit your bank account. What do you do?",
      legitLabel: "Scan the QR code to receive my ₹4,500 furniture payout",
      scamLabel: "Refuse — tell them you will accept cash on collection only",
    },
    consequence: {
      caughtTitle: "Payment authorized to attacker wallet.",
      caughtLead:
        "In UPI transactions, scanning a QR code and entering your PIN ALWAYS debits money from your account. You can NEVER receive money by entering your PIN.",
      safeTitle: "You stopped the UPI withdrawal.",
      safeLead:
        "You recognized that receiving payments never requires scanning codes or entering UPI PIN codes.",
      redFlags: [
        {
          flag: "Request to scan a QR code or enter a PIN to 'receive' money",
          psychology:
            "Convenience blocks logical thought. Scammers use terms like 'receive authorization' to confuse users.",
        },
        {
          flag: "Pre-generated fake receipt showing transfer to your mobile number",
          psychology:
            "Manipulating visual trust makes you believe the transaction is already cleared on their end.",
        },
      ],
      realWorldImpact:
        "Marketplace frauds target thousands of Indian sellers daily who lose money while trying to sell secondary household goods.",
      prevention: [
        "UPI PIN is only entered to send money, not to receive it.",
        "Refuse to shift chat from official marketplace platform to WhatsApp.",
        "Deal in cash-on-delivery or direct account credits without links.",
      ],
    },
    replay: [
      {
        at: "T+0s",
        actor: "attacker",
        label: "Buyer WhatsApp bait",
        detail: "Spams seller posing as urgent buyer.",
      },
      {
        at: "T+1m",
        actor: "attacker",
        label: "Sends fake credit slip",
        detail: "Shares edited transaction receipt to prove payment.",
      },
      {
        at: "T+3m",
        actor: "user",
        label: "Scans QR code",
        detail: "Loads payment gateway collect screen on mobile.",
      },
      {
        at: "T+4m",
        actor: "user",
        label: "Enters UPI PIN",
        detail: "Authorizes debit instead of receiving credit. Funds leave account.",
      },
    ],
  },
  "kbc-lottery": {
    slug: "kbc-lottery",
    intro: {
      location: "Patna, Bihar",
      time: "11:00 AM · WhatsApp Message",
      narrative:
        "You receive a WhatsApp message displaying Amitabh Bachchan's photo and a Kaun Banega Crorepati seal: 'Congratulations! Your mobile number won ₹25,000,000 in the KBC All India Sim Card Lucky Draw. Call the bank manager to claim. Processing fee of ₹25,000 must be cleared first.'",
      emotionalHook:
        "Excitement and reward addiction. The massive reward sum makes you believe in lucky breaks.",
      sandboxNote: "WhatsApp lucky draw simulation. No real money or calls are processed.",
    },
    interact: {
      fakeUrl: "whatsapp://message/kbc-manager",
      displayHost: "KBC Lucky Claims",
      uiTitle: "Claim Processing Hub",
      uiSubtitle: "Pay ₹25,000.00 Registration Fee to claim ₹25 Lakh lottery prize",
      primaryAction: "Clear Claim Fee (₹25,000)",
      pressureLabel: "Reward Urgency",
      pressureLevel: "HIGH",
    },
    decision: {
      prompt:
        "The manager requests you to pay the processing fee to release your lottery. What do you do?",
      legitLabel: "Pay the processing fee — it's small compared to ₹25 Lakhs",
      scamLabel: "Block the number and delete the message as a lottery scam",
    },
    consequence: {
      caughtTitle: "Claim fee stolen by fraud ring.",
      caughtLead:
        "Real lotteries never ask for upfront payment to release prizes. The scammer pocketed the fee and will ask for more 'taxes' until you stop paying.",
      safeTitle: "You blocked the reward trap.",
      safeLead:
        "You recognized that random lottery wins over WhatsApp are entirely manufactured and that official claims never request upfront registration fees.",
      redFlags: [
        {
          flag: "Unsolicited WhatsApp message claiming lottery wins without entering a draw",
          psychology: "Excitement makes you bypass logic (how did I win without playing?).",
        },
        {
          flag: "Upfront processing fee requirement to clear cash awards",
          psychology:
            "Low friction cost (₹25k) compared to big reward (₹25L) encourages gambling risks.",
        },
      ],
      realWorldImpact:
        "WhatsApp lottery fraud drains crores from gullible targets across India who fall for official-looking television branding.",
      prevention: [
        "Government/telecom operators do not host lucky draws over WhatsApp message chains.",
        "Never pay upfront money to claim a prize or job benefit.",
        "Report unknown business accounts spreading lottery scripts to police.",
      ],
    },
    replay: [
      {
        at: "T+0s",
        actor: "attacker",
        label: "WhatsApp broadcast sent",
        detail: "Blasted KBC-branded templates to targeted mobile databases.",
      },
      {
        at: "T+2h",
        actor: "user",
        label: "Reads message",
        detail: "Attracted by official logos and large reward sum.",
      },
      {
        at: "T+2h 5m",
        actor: "user",
        label: "Initiates payment",
        detail: "Transfers ₹25k processing fee to mule banking wallet.",
      },
      {
        at: "T+2h 10m",
        actor: "attacker",
        label: "Requests tax fee",
        detail: "Scammer demands ₹45k secondary tax fee. Fraud loop continues.",
      },
    ],
  },
  "telegram-investment": {
    slug: "telegram-investment",
    intro: {
      location: "Kochi, Kerala",
      time: "4:00 PM · Telegram Channel",
      narrative:
        "You are added to a Telegram channel named 'VIP Crypto Trade Signals'. Admins post screenshots of members making 500% profit daily. Live group members post messages: 'Thank you admin, just received my double payout of ₹80,000!' You sign up for their starter pack.",
      emotionalHook:
        "Fear of Missing Out (FOMO), greed, and social proof from fake user testimonies.",
      sandboxNote: "Simulated trading app dashboard. Telemetry metrics are mock variables.",
    },
    interact: {
      fakeUrl: "https://tg.crypto-growth.trade/auth",
      displayHost: "VIP Trade Terminal",
      uiTitle: "Trading Ledger Account",
      uiSubtitle: "Your deposit balance: ₹15,000. Current profit: ₹68,000.",
      primaryAction: "Submit Payout Request",
      pressureLabel: "Social Proof FOMO",
      pressureLevel: "HIGH",
    },
    decision: {
      prompt:
        "The app shows your profit, but requires a ₹10,000 'withdrawal clearance tax'. What do you do?",
      legitLabel: "Pay the ₹10,000 tax to withdraw my ₹68,000 profits",
      scamLabel: "Stop payments immediately — this dashboard balance is fake",
    },
    consequence: {
      caughtTitle: "Investment funds stolen.",
      caughtLead:
        "The Telegram group and the investment portal dashboard are entirely fake. The profits are manually typed numbers on a screen. Once you pay the withdrawal tax, they will block you.",
      safeTitle: "You spotted the VIP trading trap.",
      safeLead:
        "You recognized that high-yield investment groups are highly coordinated scam channels and dashboard profits are easily simulated.",
      redFlags: [
        {
          flag: "VIP channels promising massive guaranteed returns (500% double payouts)",
          psychology: "Greed + FOMO bypasses financial common sense.",
        },
        {
          flag: "Requiring a tax/clearance payment to release already accrued balance",
          psychology:
            "Sunk cost fallacy — user pays more to save what they believe they've already earned.",
        },
      ],
      realWorldImpact:
        "Telegram investment fraud is one of the largest growing cyber exploits in India, causing major family financial collapses.",
      prevention: [
        "Never join unverified trading advisory groups on Telegram/WhatsApp.",
        "Guaranteed high returns do not exist in standard financial markets.",
        "Verify broker licenses with SEBI registries before depositing capital.",
      ],
    },
    replay: [
      {
        at: "T+0s",
        actor: "attacker",
        label: "Configured mock channel",
        detail: "Programmed bots to post automated profit screenshots and user comments.",
      },
      {
        at: "T+1d",
        actor: "user",
        label: "Experienced FOMO",
        detail: "Joined trading platform due to artificial countdown urgency.",
      },
      {
        at: "T+2d",
        actor: "user",
        label: "Deposited capital",
        detail: "Sends ₹5,000 starter package deposit to mule account.",
      },
      {
        at: "T+3d",
        actor: "system",
        label: "Dashboard updated",
        detail: "Attacker manually updates target balance on website to display ₹1,45,000 profit.",
      },
      {
        at: "T+3d 1h",
        actor: "user",
        label: "Chased euphoric profits",
        detail: "Paid withdrawal tax fee to release manipulated dashboard profits.",
      },
    ],
    investigation: {
      totalFlags: 2,
      flags: [
        {
          id: "fake_testimonials",
          description: "Group members only post positive screenshots and never mention losses.",
          psychology: "Fabricated Social Proof lowers your critical defenses.",
        },
        {
          id: "urgency_tactics",
          description:
            "Identified the use of limited-time 'VIP slots' to force immediate financial commitment.",
          psychology:
            "Artificial Urgency prevents you from independently researching the platform.",
        },
      ],
    },
    psychology: {
      exploited: ["Greed", "FOMO", "Social Proof", "Sunk Cost"],
      resisted: ["Skepticism", "Independent Verification"],
    },
  },
  "fake-support": {
    slug: "fake-support",
    intro: {
      location: "Chennai, India",
      time: "11:00 AM · Phone Call + Browser",
      narrative:
        "You receive a call: 'This is Amazon Security. We detected an unauthorized purchase of ₹84,000 on your account. Please visit http://amazon-security-panel.net to verify your credentials and cancel the charge immediately.' The caller sounds like a professional operator.",
      emotionalHook:
        "Fear of loss. Panic of being billed for high-value purchases you never authorized.",
      sandboxNote: "Mock support panel portal. Form actions are sandboxed.",
    },
    interact: {
      fakeUrl: "http://amazon-security-panel.net/verification",
      displayHost: "Amazon Security Portal",
      uiTitle: "Authorized Account Lock Clearance",
      uiSubtitle: "Review pending transactions: ₹84,999 - Apple iPhone 15 Pro.",
      primaryAction: "Cancel Transaction & Unlock Account",
      pressureLabel: "Authority Panic",
      pressureLevel: "HIGH",
    },
    decision: {
      prompt:
        "The portal demands you confirm your bank account and card details to cancel the transaction. What do you do?",
      legitLabel: "Fill the cancellation form with card details to stop the charge",
      scamLabel: "Hang up, log in to official amazon.in, and check my orders directly",
    },
    consequence: {
      caughtTitle: "Sensitive credentials leaked to fake support.",
      caughtLead:
        "Amazon never directs users to external verification portals or asks for financial details over phone calls. Attacker harvested card credentials.",
      safeTitle: "You bypassed the brand impersonation.",
      safeLead:
        "You recognized that official support works entirely within its own domain structure and refused to type details on lookalike panels.",
      redFlags: [
        {
          flag: "Portal hosted on amazon-security-panel.net — not amazon.in or amazon.com",
          psychology:
            "Panic of fake charges makes user focus on 'Cancelling purchase' instead of the domain.",
        },
        {
          flag: "Unsolicited security alerts requesting card credentials to cancel an order",
          psychology: "Scammers abuse trust in household brand names to bypass verification rules.",
        },
      ],
      realWorldImpact:
        "Brand support impersonation drains bank accounts globally, targeting credit cards via prefilled cancellation templates.",
      prevention: [
        "Never trust caller IDs showing official support tags; verify on official apps.",
        "Check order history yourself by typing the verified URL in a clean tab.",
        "Support representatives never need card pins or passwords to refund charges.",
      ],
    },
    replay: [
      {
        at: "T+0s",
        actor: "attacker",
        label: "Deployed fake support desk",
        detail: "Created lookup panel mirroring Amazon checkout interface.",
      },
      {
        at: "T+10m",
        actor: "attacker",
        label: "VoIP call spoofing",
        detail: "Called target using spoofed name logs.",
      },
      {
        at: "T+11m",
        actor: "user",
        label: "Opens portal links",
        detail: "Sees prefilled order details showing ₹84k charge.",
      },
      {
        at: "T+12m",
        actor: "user",
        label: "Submits credit card data",
        detail: "Sends credentials to attacker to cancel transaction.",
      },
    ],
  },
  "wifi-otp-intercept": {
    slug: "wifi-otp-intercept",
    intro: {
      location: "Bengaluru Airport, India",
      time: "6:10 PM · Wireless Terminal",
      narrative:
        "You connect to 'Airport_Free_WiFi'. The guest portal prompts you to log in with your banking portal ID to authorize session speed. In the background, the attacker captures your bank session credentials, triggers a transfer, and sniffs the OTP sent to your phone via local airwaves.",
      emotionalHook:
        "Urgency to stay connected. Trusting public spaces like airport terminals blindly.",
      sandboxNote: "Airport captive network simulation. Captured logs are simulated variables.",
    },
    interact: {
      fakeUrl: "http://airport-free-wifi.net/portal",
      displayHost: "Guest Captive Wireless",
      uiTitle: "WiFi Authorization Portal",
      uiSubtitle: "Please authenticate using Google or Bank ID credentials",
      primaryAction: "Connect to HighSpeed Internet",
      pressureLabel: "Network Sniffing",
      pressureLevel: "CRITICAL",
    },
    decision: {
      prompt:
        "The portal demands you sign in with bank or Google credentials to get online. What do you do?",
      legitLabel: "Log in with bank credentials — it's an official airport portal",
      scamLabel: "Disconnect immediately and use mobile hotspot or a VPN",
    },
    consequence: {
      caughtTitle: "Credentials and OTP hijacked by network sniffer.",
      caughtLead:
        "Attackers deploy open WiFi networks to capture plaintext data. They redirected you to a mock authorization gateway, harvested bank inputs, triggered a transaction, and eavesdropped on the session tokens.",
      safeTitle: "You stayed off the rogue wire.",
      safeLead:
        "You refused to expose login secrets on unencrypted guest portals, keeping your transaction sessions safe from local snooping.",
      redFlags: [
        {
          flag: "Captive portal requesting banking/critical logins to connect to WiFi",
          psychology:
            "Urgency to browse overrides the question: 'Why does a public hotspot need bank credentials?'",
        },
        {
          flag: "Unencrypted network channel (no password or SSL lock logo)",
          psychology: "Assuming airport WiFi has official security filters.",
        },
      ],
      realWorldImpact:
        "Man-in-the-middle exploits in airports and hotels target business travelers, capturing active corporate tokens and logging keys.",
      prevention: [
        "Public hotspots never need bank logins or secure account passwords to connect.",
        "Always use a secure VPN when browsing on open public wireless portals.",
        "Enable multi-factor authorization that uses app authenticator tokens, which sniffer lines cannot decode.",
      ],
    },
    replay: [
      {
        at: "T+0s",
        actor: "attacker",
        label: "Deploys rogue router SSID",
        detail: "Broadcasts 'Airport_Free_WiFi' nearby.",
      },
      {
        at: "T+3m",
        actor: "user",
        label: "Connects to network",
        detail: "Routes terminal traffic through sniffer device.",
      },
      {
        at: "T+4m",
        actor: "user",
        label: "Submits bank details in guest page",
        detail: "Credentials logged in cleartext.",
      },
      {
        at: "T+5m",
        actor: "attacker",
        label: "Intercepts banking session",
        detail: "Signs in, triggers transaction, reads generated OTP from sniffer stream.",
      },
    ],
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
          description: "The recruiter's email is nexustech-join.co — the real company is nexustech.com",
          psychology: "A near-match domain exploits visual scanning habits.",
        },
        {
          id: "attendee",
          description: "The 'VP' on the call uses a personal email, not a corporate address",
          psychology: "Real companies use corporate accounts; friction is expected to be absent.",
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
          description: "'Link your work account' grants read/write access to Mail and Drive",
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
        detail: "Mail and Drive mined, contacts spammed, credentials used from a foreign IP.",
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
