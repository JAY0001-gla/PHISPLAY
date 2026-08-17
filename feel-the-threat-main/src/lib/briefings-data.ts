export type RoomBriefing = {
  overview: string;
  theBait: string;
  realWorldExample: string;
  emotionalTarget: string;
};

export const BRIEFINGS: Record<string, RoomBriefing> = {
  "mirror-login": {
    overview:
      "CREDENTIAL HARVESTING. Threat actor deploys a 1:1 visual clone of a high-traffic authentication gateway. Traffic is driven via forced-urgency communications. Captured credentials are automatically tested and exfiltrated.",
    theBait:
      "Automated communication indicating imminent account termination, copyright strike, or unauthorized access. Contains a malicious tracking link.",
    realWorldExample:
      "OPERATION: PHANTOM STRIKE. 14,000 high-profile social accounts compromised in 48 hours. Threat actors leveraged spoofed 'Copyright Infringement' notices to capture 2FA tokens. Total ransom paid: Unknown.",
    emotionalTarget:
      "FEAR OF LOSS. Critical thinking pathways are suppressed by artificial urgency.",
  },
  "digital-arrest": {
    overview:
      "VISHING / DEEPFAKE EXPLOIT. Threat actors impersonate federal law enforcement using audio manipulation and falsified documents. Target is isolated in a continuous communication loop until capital is transferred to 'secure' drop accounts.",
    theBait:
      "Inbound communication from 'Customs' or 'Cyber Cell' indicating intercept of illegal narcotics linked to target's identity.",
    realWorldExample:
      "INCIDENT #8892. Target held on continuous video surveillance for 48 hours. Subject transferred ₹1.5 Crores to offshore mules believing they were participating in a 'Secret RBI Audit'.",
    emotionalTarget:
      "AUTHORITY COMPLIANCE. Human instinct to submit to uniform and legal threats overrides logical verification.",
  },
  "telegram-investment": {
    overview:
      "MANIPULATED SOCIAL PROOF. Threat actors establish highly active, bot-populated communication channels. Targets are exposed to continuous fabricated evidence of massive capital returns via a controlled trading platform.",
    theBait:
      "Unsolicited addition to a 'VIP Wealth Group' or compromised peer recommendation. Channel features continuous high-value withdrawal receipts.",
    realWorldExample:
      "SHA ZHU PAN (PIG BUTCHERING). Syndicate extracted $3.3 Billion globally in 2023. Victims are permitted small, successful withdrawals to build absolute trust before the platform locks capital and demands 'tax' fees.",
    emotionalTarget:
      "GREED & FOMO. The illusion of communal wealth generation neutralizes skepticism.",
  },
  "qr-overlay": {
    overview:
      "PHYSICAL-DIGITAL INTERCEPT (QUISHING). Threat actors physically place fraudulent QR code stickers over legitimate merchant payment codes in high-traffic physical environments. Funds are routed instantly to mule accounts.",
    theBait:
      "A completely normal, everyday transaction. The victim intends to pay a merchant and scans the nearest visible QR code, assuming the physical environment is secure.",
    realWorldExample:
      "OPERATION: STICKY FINGERS. Threat groups blanketed urban market districts, swapping thousands of merchant QRs overnight. The scam thrives on high-volume, low-value transactions that go unnoticed until end-of-day reconciliation.",
    emotionalTarget:
      "TRUST & CONVENIENCE. The mundane nature of daily digital payments causes 'security fatigue', leading victims to blindly authorize payments without verifying the receiver handle.",
  },
  "fake-recruiter": {
    overview:
      "PHANTOM OFFER PIPELINE. Threat actors construct elaborate fake corporate identities and recruitment processes. By offering drastically above-market compensation and ego-validating feedback, they compel targets to bypass standard security friction and download remote access trojans disguised as 'onboarding tools'.",
    theBait:
      "A highly professional outreach from a 'Recruiter' at a prestigious tech firm, leading to an incredibly easy interview process and an immediate, massive salary offer.",
    realWorldExample:
      "OPERATION: DREAM JOB. North Korean state-sponsored hackers (Lazarus Group) used fake recruiter profiles on LinkedIn to target blockchain engineers. The victims were sent macOS malware disguised as a PDF offer letter or coding assessment, resulting in millions of dollars in stolen crypto.",
    emotionalTarget:
      "EGO & GREED. The extreme financial upside and professional validation completely override the target's normal threat detection mechanisms.",
  },
  "recruiter-shortcut": {
    overview:
      "FAKE EMPLOYMENT PIPELINE. Threat actors build a complete fake recruitment process — profile, chat, interview, offer letter, and onboarding portal — to deliver a remote-access 'onboarding client' and harvest an OAuth-linked work identity. The job offer itself is the delivery mechanism.",
    theBait:
      "A credible recruiter message offering a fully remote role with above-market pay and an easy interview. Everything feels professional. Nothing is real.",
    realWorldExample:
      "OPERATION: DREAM JOB. State-sponsored groups posed as recruiters on LinkedIn, ran fake interviews, and shipped malware disguised as coding assessments and onboarding documents. Victims handed over corporate access — the 'job' was the weapon.",
    emotionalTarget:
      "OPPORTUNITY & MOMENTUM. Hope, excitement, and the sunk cost of a long process suppress the instinct to verify.",
  },
  "familiar-voice": {
    overview:
      "SYNTHETIC AUDIO CLONING. Threat actors scrape a 3-second audio snippet from public social media profiles and use AI to generate a highly accurate voice clone. They then spoof caller IDs and synthesize distress environments (sirens, background noise) to bypass logical reasoning.",
    theBait:
      "A sudden phone call from an unknown number claiming to be a loved one in a severe emergency (accident, arrest, kidnapping), demanding an immediate and untraceable fund transfer.",
    realWorldExample:
      "OPERATION: PHANTOM CRY. A global wave of virtual kidnappings extorted millions from families in 2023. Attackers cloned voices of students studying abroad, isolating panicked parents on the phone until funds were wired.",
    emotionalTarget:
      "LOVE & PANIC. The visceral reaction to hearing a loved one in distress completely bypasses the brain's threat detection mechanisms.",
  },
  "awaiting-delivery": {
    overview:
      "LOGISTICS & POSTAL IMITATION. Threat actors broadcast thousands of automated SMS and email messages mimicking major courier services (GlobalPost, FedEx, UPS). The messages claim a package delivery failure due to an unpaid 'handling' or 'import' fee, directing targets to a high-fidelity cloned tracking portal.",
    theBait:
      "A highly realistic SMS or email stating 'Your package delivery is held. Please pay a ₹49 fee to release it.' The extreme coincidence that the target likely ordered something recently online provides the perfect hook.",
    realWorldExample:
      "OPERATION: PARCEL PENDING. During the holiday season, a syndicate sent over 2 million 'Delivery Exception' texts per day. Due to the tiny fee (₹49), victims didn't hesitate to enter credit card details. The attackers immediately ran ₹40,000+ unauthorized transactions against the captured cards.",
    emotionalTarget:
      "CONVENIENCE & SUNK COST. The fee is so small that the brain categorizes it as a minor inconvenience rather than a threat, bypassing critical thinking.",
  },
  "account-under-review": {
    overview:
      "COMPLIANCE & AUTHORITY SPOOFING. Threat actors exploit the rigid, bureaucratic nature of banking and government institutions. By threatening immediate account restriction due to 'KYC/PAN verification failure', they force victims into a high-stress compliance state, driving them to hand over PII and OTPs.",
    theBait:
      "An urgent SMS or email from a recognized banking authority warning that the account will be frozen within 24 hours unless mandatory KYC updates are completed via the provided portal.",
    realWorldExample:
      "OPERATION: FREEZE FRAME. In 2023, a massive SMS campaign impersonating major Indian banks compromised over 15,000 accounts. The attackers built a hyper-realistic bank portal that captured PAN details and intercepted OTPs, allowing them to authorize massive fund transfers while the victim thought they were just 'updating records'.",
    emotionalTarget:
      "AUTHORITY & INCONVENIENCE. The fear of losing access to personal funds combined with the authoritative tone completely shuts down skepticism.",
  },
};
