export type RoomBriefing = {
  overview: string;
  theBait: string;
  realWorldExample: string;
  emotionalTarget: string;
};

export const BRIEFINGS: Record<string, RoomBriefing> = {
  "browser-in-browser": {
    overview:
      "A visual trust laboratory compares a page-contained object with an independent-window model. Neither is a real login window.",
    theBait: "A developer resource asks for identity verification.",
    realWorldExample:
      "Documented pattern: page-drawn authentication windows can imitate familiar browser controls. Source: Kaspersky, What is a browser-in-the-browser attack? (kaspersky.com/blog/browser-in-the-browser-attack/44163/). The room uses a schematic, fictional reconstruction.",
    emotionalTarget: "VISUAL TRUST. Familiar appearance may be mistaken for evidence of origin.",
  },
  "ceo-email-spoof": {
    overview:
      "A fictional accounts office separates an urgent executive request from the vendor register, staff directory and payment control process.",
    theBait: "An unexpected request asks for a payment policy exception.",
    realWorldExample:
      "Documented pattern: business email compromise can redirect legitimate vendor payments. Source: FBI, Business Email Compromise (fbi.gov/how-we-can-help-you/common-frauds-and-scams/business-email-compromise). No historical loss is claimed here.",
    emotionalTarget:
      "AUTHORITY PRESSURE. A request from leadership does not eliminate ordinary verification duties.",
  },
  "instagram-copyright": {
    overview:
      "A fictional creator inspects an external copyright warning and independently opens account records before deciding how to respond.",
    theBait:
      "A claim that an established account may be disabled unless an external appeal is completed.",
    realWorldExample:
      "Documented pattern: scammers impersonate Meta and send deceptive communications. Meta recommends comparing messages with Recent emails in Accounts Center. This exhibit is fictional, not an official interface or real incident.",
    emotionalTarget:
      "LOSS AVERSION. The fear of losing an audience and professional identity can lead to rushed decisions.",
  },

  "mirror-login": {
    overview:
      "A simulated security notification tests whether familiar branding and time pressure can override an independent check of a message and its destination.",
    theBait: "An unexpected security email claims that your account needs immediate attention.",
    realWorldExample:
      "Documented pattern: phishing messages impersonate familiar companies and claim suspicious activity or account problems. Source: FTC, How To Recognize and Avoid Phishing Scams (consumer.ftc.gov/articles/how-recognize-avoid-phishing-scams). This room is a fictional reconstruction, not a named historical incident.",
    emotionalTarget:
      "FEAR OF LOSS. The prospect of losing an account can make verification feel less urgent than compliance.",
  },
  "digital-arrest": {
    overview:
      "A fictional call from an alleged authority creates fear and pressure to comply. The visitor can disconnect and verify independently.",
    theBait:
      "Inbound communication from 'Customs' or 'Cyber Cell' indicating intercept of illegal narcotics linked to target's identity.",
    realWorldExample:
      "The room depicts an illustrative impersonation and coercion scenario. It does not document a named historical case.",
    emotionalTarget:
      "AUTHORITY COMPLIANCE. Human instinct to submit to uniform and legal threats overrides logical verification.",
  },
  "olx-scam": {
    overview:
      "PAYMENT AND CUSTODY. A seller may receive a claimed payment confirmation without an actual credit. A fictional outgoing debit and unpaid item handover are separate consequences.",
    theBait: "A buyer claims settlement and requests collection of a used table.",
    realWorldExample:
      "OLX India warns about advance payment requests, fake payment screenshots and requests to scan QR codes before verification. This is a fictional case.",
    emotionalTarget:
      "CONVENIENCE & MOMENTUM. The desire to finish a sale can discourage independent verification.",
  },
  "kbc-lottery": {
    overview:
      "ADVANCE-FEE MANIPULATION. A promised prize is used to justify an unexpected fee, with further losses possible if additional fees are paid.",
    theBait:
      "An unsolicited fictional KBC-themed notice claims a ₹25 lakh prize without a recorded entry.",
    realWorldExample:
      "The FTC documents fake prize and lottery schemes that request upfront fees. This reconstruction does not represent a particular incident or an official KBC communication.",
    emotionalTarget:
      "REWARD ANTICIPATION & SUNK COST. A large promised reward may make each smaller expense feel insignificant.",
  },
  "telegram-investment": {
    overview:
      "DISPLAY VALUE VS CASH. Unverified groups may promote fraudulent investment platforms that show apparent gains without corresponding independently verified assets or withdrawals.",
    theBait:
      "Unsolicited group invitation and selective success claims. This room models a fictional deposit, apparent gain and blocked withdrawal.",
    realWorldExample:
      "SEBI has published investor warnings about fraudulent trading platforms and social-media investment scams. The room is a fictional reconstruction, not a particular documented incident.",
    emotionalTarget:
      "SOCIAL PROOF & SUNK COST. A displayed gain can make stopping feel like losing an opportunity, even when no money has been received.",
  },
  "qr-overlay": {
    overview:
      "A fictional merchant payment stand illustrates why checking the actual recipient matters.",
    theBait:
      "A completely normal, everyday transaction. The victim intends to pay a merchant and scans the nearest visible QR code, assuming the physical environment is secure.",
    realWorldExample:
      "The room illustrates payment-recipient substitution. Its order and payment records are fictional, not a historical fraud report.",
    emotionalTarget:
      "TRUST & CONVENIENCE. The mundane nature of daily digital payments causes 'security fatigue', leading victims to blindly authorize payments without verifying the receiver handle.",
  },
  "fake-recruiter": {
    overview:
      "A fictional recruitment process demonstrates misplaced professional trust and unverified software or account requests.",
    theBait:
      "A highly professional outreach from a 'Recruiter' at a prestigious tech firm, leading to an incredibly easy interview process and an immediate, massive salary offer.",
    realWorldExample:
      "The room illustrates recruitment fraud and excessive access requests. It does not claim a specific incident or financial total.",
    emotionalTarget:
      "EGO & GREED. The extreme financial upside and professional validation completely override the target's normal threat detection mechanisms.",
  },
  "recruiter-shortcut": {
    overview:
      "FAKE EMPLOYMENT PIPELINE. Threat actors build a complete fake recruitment process — profile, chat, interview, offer letter, and onboarding portal — to deliver a remote-access 'onboarding client' and harvest an OAuth-linked work identity. The job offer itself is the delivery mechanism.",
    theBait:
      "A credible recruiter message offering a fully remote role with above-market pay and an easy interview. Everything feels professional. Nothing is real.",
    realWorldExample:
      "The FTC and FBI document fake recruitment and interview schemes. This fictional room combines that trust-building pattern with the distinct risks of untrusted software and overbroad account permissions.",
    emotionalTarget:
      "OPPORTUNITY & MOMENTUM. Hope, excitement, and the sunk cost of a long process suppress the instinct to verify.",
  },
  "familiar-voice": {
    overview:
      "A fictional family emergency call demonstrates the difference between voice familiarity and independently verified identity. Audio clips are generic narration, not voice clones.",
    theBait:
      "A sudden phone call from an unknown number claiming to be a loved one in a severe emergency (accident, arrest, kidnapping), demanding an immediate and untraceable fund transfer.",
    realWorldExample:
      "The room illustrates family emergency impersonation. It is a fictional reconstruction and does not model an actual cloned voice or specific incident.",
    emotionalTarget:
      "LOVE & PANIC. The visceral reaction to hearing a loved one in distress completely bypasses the brain's threat detection mechanisms.",
  },
  "awaiting-delivery": {
    overview:
      "An unexpected delivery notice invites the visitor to compare its claims with an original order and decide whether to disclose sample information.",
    theBait:
      "A highly realistic SMS or email stating 'Your package delivery is held. Please pay a ₹49 fee to release it.' The extreme coincidence that the target likely ordered something recently online provides the perfect hook.",
    realWorldExample:
      "The room illustrates unexpected parcel-fee phishing. All charges and order records are fictional; no named historical incident is claimed.",
    emotionalTarget:
      "CONVENIENCE & SUNK COST. The fee is so small that the brain categorizes it as a minor inconvenience rather than a threat, bypassing critical thinking.",
  },
  "account-under-review": {
    overview:
      "COMPLIANCE & AUTHORITY SPOOFING. Threat actors exploit the rigid, bureaucratic nature of banking and government institutions. By threatening immediate account restriction due to 'KYC/PAN verification failure', they force victims into a high-stress compliance state, driving them to hand over PII and OTPs.",
    theBait:
      "An urgent SMS or email from a recognized banking authority warning that the account will be frozen within 24 hours unless mandatory KYC updates are completed via the provided portal.",
    realWorldExample:
      "RBI has warned about unsolicited KYC-update communications that solicit personal details, account credentials or unauthorized app installation. This room is a fictional reconstruction, not a specific reported incident.",
    emotionalTarget:
      "AUTHORITY & INCONVENIENCE. Fear of losing access to personal funds can discourage independent verification.",
  },
};
