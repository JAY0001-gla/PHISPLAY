/** Original prevention guidance, linked to official public references and existing experiences. */
export const AWARENESS_GUIDES = [
  {
    "id": "phishing",
    "title": "Recognize phishing before signing in",
    "summary": "A familiar logo or polished message is not evidence that the sender is legitimate. Phishing often asks you to resolve a problem by following a link.",
    "signals": [
      "An unexpected security warning or login request",
      "An unfamiliar domain or misleading sender address",
      "Pressure to reveal a password or verification code"
    ],
    "actions": [
      "Open the service from a saved bookmark or official app instead of the message.",
      "Use a unique password and enable multifactor authentication where available.",
      "If you entered credentials, change the password using a trusted device, review active sessions and report the message."
    ],
    "example": "A social media alert says your account is about to be disabled. Open the official app independently to check whether the warning is real.",
    "rooms": [
      {
        "slug": "mirror-login",
        "name": "Mirror Login"
      },
      {
        "slug": "instagram-copyright",
        "name": "Instagram Copyright"
      }
    ],
    "source": {
      "name": "Reserve Bank of India — safe digital banking",
      "url": "https://www.rbi.org.in/scripts/FS_PressRelease.aspx?prid=53185"
    }
  },
  {
    "id": "digital-arrest",
    "title": "Respond to digital arrest and impersonation scams",
    "summary": "Fraudsters may impersonate law enforcement and use allegations, intimidation or isolation to pressure someone into paying. A demand to transfer money during a video call is not a lawful arrest procedure.",
    "signals": [
      "Claims of arrest or investigation over a video call",
      "Demands to stay connected or keep the conversation secret",
      "Pressure to transfer funds to prove innocence"
    ],
    "actions": [
      "End the call; do not send money or share account details.",
      "Verify any claim using an independently obtained official contact number.",
      "Tell someone you trust and preserve messages, numbers and transaction records for reporting."
    ],
    "example": "A caller claiming to be an officer tells you to transfer your savings for verification. Refuse the payment, disconnect and contact the appropriate authorities independently.",
    "rooms": [
      {
        "slug": "digital-arrest",
        "name": "Digital Arrest"
      },
      {
        "slug": "urgency-trap",
        "name": "Urgency Trap"
      }
    ],
    "source": {
      "name": "Ministry of Home Affairs — digital arrest advisory",
      "url": "https://www.pib.gov.in/Pressreleaseshare.aspx?PRID=2020570&lang=2&reg=48"
    }
  },
  {
    "id": "payments",
    "title": "Protect UPI and QR payments",
    "summary": "A payment request and a payment receipt are different actions. Receiving a routine UPI transfer does not require entering a UPI PIN.",
    "signals": [
      "A request to scan a code or enter a PIN to receive money",
      "Payment screenshots instead of confirmed account credit",
      "An unexpected collect request or changed merchant name"
    ],
    "actions": [
      "Read the amount, recipient and transaction direction before authorizing.",
      "Verify incoming credit in your own bank or payment app.",
      "If money is lost, contact your bank or payment provider immediately and report the fraud."
    ],
    "example": "A marketplace buyer sends a QR code that supposedly credits your account. Do not authorize it; check your own account for an incoming transfer.",
    "rooms": [
      {
        "slug": "refund-ghost",
        "name": "Refund Ghost"
      },
      {
        "slug": "qr-overlay",
        "name": "QR Overlay"
      },
      {
        "slug": "olx-scam",
        "name": "OLX Marketplace Scam"
      }
    ],
    "source": {
      "name": "Reserve Bank of India — digital payment fraud warning",
      "url": "https://www.rbi.org.in/scripts/FS_PressRelease.aspx?prid=53185"
    }
  },
  {
    "id": "recruitment",
    "title": "Verify job offers and recruiters",
    "summary": "A job opportunity should be evaluated through independently verified employer channels. Unexpected fees, unverifiable contacts and promises of guaranteed selection are warning signs.",
    "signals": [
      "Advance payment demanded to secure a private-sector job",
      "Offers that arrive without a credible recruitment process",
      "Requests for sensitive financial information before verification"
    ],
    "actions": [
      "Find the employer's official careers page and contact information.",
      "Confirm the vacancy and recruiter's affiliation independently.",
      "Do not pay an unverified person or send sensitive documents through an untrusted channel."
    ],
    "example": "A recruiter promises immediate selection after a registration payment. Verify the role through the employer's actual careers site before sharing anything.",
    "rooms": [
      {
        "slug": "fake-recruiter",
        "name": "Fake Recruiter"
      },
      {
        "slug": "recruiter-shortcut",
        "name": "The Recruiter's Shortcut"
      }
    ],
    "source": {
      "name": "FTC — job scams",
      "url": "https://consumer.ftc.gov/articles/job-scams"
    }
  },
  {
    "id": "ai-deception",
    "title": "Verify AI voice and video impersonation",
    "summary": "Audio and video can be manipulated. Familiar voices and convincing faces should not be treated as sufficient proof of identity when money or sensitive information is involved.",
    "signals": [
      "An unexpected emergency request from a familiar voice",
      "Pressure to act without calling anyone else",
      "Unusual requests for transfers or confidential information"
    ],
    "actions": [
      "Call the person using a number you already know.",
      "Confirm the situation with a separate trusted contact or established approval process.",
      "Avoid transfers until the request and authorization have been verified."
    ],
    "example": "A voice resembling a relative asks for emergency funds. Contact the relative on their known number before responding to the request.",
    "rooms": [
      {
        "slug": "familiar-voice",
        "name": "Familiar Voice"
      },
      {
        "slug": "ai-video-call",
        "name": "AI Video Call"
      }
    ],
    "source": {
      "name": "FTC — AI-enhanced family emergency scams",
      "url": "https://consumer.ftc.gov/consumer-alerts/2023/03/scammers-use-ai-enhance-their-family-emergency-schemes"
    }
  },
  {
    "id": "device-security",
    "title": "Keep devices and accounts secure",
    "summary": "Unexpected apps and remote support requests can put personal information at risk. Treat new permissions and account access as separate decisions that need independent verification.",
    "signals": [
      "An unexpected app installation link from a supposed bank",
      "A caller asking for screen sharing or remote access",
      "Unrecognized sessions or security notifications"
    ],
    "actions": [
      "Install updates and apps through trusted official channels.",
      "Do not grant remote access to an unsolicited caller; review permissions and sessions regularly.",
      "If compromise is suspected, end the remote session, seek trusted assistance and secure affected accounts from a trusted device."
    ],
    "example": "Someone offering a refund asks you to install a support app. Contact the provider through its official channel rather than granting access.",
    "rooms": [
      {
        "slug": "fake-apk",
        "name": "Fake Banking APK"
      },
      {
        "slug": "screenshare-support",
        "name": "Screen Share Support"
      },
      {
        "slug": "session-hijack",
        "name": "Session Hijack"
      }
    ],
    "source": {
      "name": "FTC — unexpected calls claiming your money is at risk",
      "url": "https://consumer.ftc.gov/consumer-alerts/2026/01/how-handle-unexpected-calls-claim-your-money-risk"
    }
  }
] as const;
