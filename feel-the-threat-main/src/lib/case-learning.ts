/** Post-experience reflection only: no score, no disclosure fields, no new attack paths. */
export type CaseLearning = { lens: string; question: string; takeaway: string; habit: string };
export const CASE_LEARNING: Record<string, CaseLearning> = {
  "mirror-login": {
    lens: "Appearance versus origin",
    question: "What made the sign-in page feel trustworthy?",
    takeaway:
      "A familiar logo and an encrypted connection do not establish who owns the destination. The modeled account changes depend on disclosure, not simply opening a page.",
    habit: "Open the service from a saved bookmark or known app instead of the message.",
  },
  "digital-arrest": {
    lens: "Authority and isolation",
    question: "Why did the call make independent verification feel difficult?",
    takeaway:
      "A caller can claim official authority without possessing it. Answering does not move funds; committing a payment does.",
    habit: "End unexpected coercive calls and contact the relevant authority independently.",
  },
  "fake-recruiter": {
    lens: "Trust through opportunity",
    question: "At what point did the job opportunity become a request for access?",
    takeaway:
      "A convincing interview or offer cannot establish the provenance of a tool or the legitimacy of an account grant.",
    habit: "Verify the employer and the software through separate trusted channels.",
  },
  "awaiting-delivery": {
    lens: "Coincidence and convenience",
    question:
      "Would the delivery message have seemed as credible if you had not been expecting a parcel?",
    takeaway:
      "A small fee can conceal a broader data request. The original order record is more useful than the unsolicited message.",
    habit: "Check the order inside the shopping app or known carrier site.",
  },
  "account-under-review": {
    lens: "Identity versus authorization",
    question: "Did the requested authorization match the claimed account review?",
    takeaway:
      "Customer identifiers, identity data and new-device authorization are different exposures. Device access does not establish a transfer.",
    habit: "Use the known banking app and read the purpose of any approval.",
  },
  "recruiter-shortcut": {
    lens: "Commitment and permission",
    question:
      "Did investing time in the recruitment process make it harder to refuse the software?",
    takeaway:
      "Opening an application, granting device access and granting account scopes create different risks. Refusal at any boundary can prevent further exposure.",
    habit: "Review the source and every requested permission independently.",
  },
  "browser-in-browser": {
    lens: "Visual boundaries",
    question: "What changed when the parent document was hidden or the window moved?",
    takeaway:
      "A page-contained object and an independent window can behave differently. These are clues, not a reliable authentication test by themselves.",
    habit: "Close unexpected prompts and start sign-in from the known service.",
  },
  "ceo-email-spoof": {
    lens: "Authority versus approval",
    question: "Which independent record mattered more than the executive message?",
    takeaway:
      "Preparing a payment does not release it. A changed recipient and missing approval require independent confirmation.",
    habit: "Keep established payment and dual-approval controls even for urgent requests.",
  },
  "instagram-copyright": {
    lens: "Identity and loss aversion",
    question: "Did the prospect of losing the portfolio make the warning more persuasive?",
    takeaway:
      "The value of an account does not establish the authenticity of a warning. Check account status, recent communications and sessions independently.",
    habit: "Use the platform’s own account tools and known support channels.",
  },
  "qr-overlay": {
    lens: "Payment success versus recipient",
    question: "Can a successful payment leave the merchant’s bill unpaid?",
    takeaway:
      "Yes. The payer’s debit and the merchant’s receipt are separate records. Confirm the intended recipient before committing funds.",
    habit: "Check the recipient and amount with the merchant.",
  },
  "refund-ghost": {
    lens: "Direction of money",
    question: "Was the modeled request an incoming credit or outgoing debit?",
    takeaway:
      "A collect approval can debit the payer; a promised refund is not an actual credit. Compare the balance with the original order.",
    habit: "Reject unexpected payment requests and check refunds independently.",
  },
  "delivery-trap": {
    lens: "Small fee, large disclosure",
    question: "Was the requested information proportionate to the claimed fee?",
    takeaway:
      "Visiting a page, disclosing data and authorizing a charge are separate events. None proves a parcel was released.",
    habit: "Check the shipment through a known carrier or customs channel.",
  },
  "olx-scam": {
    lens: "Cash and physical custody",
    question: "Did the claimed payment establish that the item was paid for?",
    takeaway:
      "A screenshot or message is not verified settlement. Cash movement and item handover must be reconciled separately.",
    habit: "Confirm receipt in your own payment account before releasing goods.",
  },
  "kbc-lottery": {
    lens: "Reward and sunk cost",
    question: "How did the promised prize change the way the fees felt?",
    takeaway:
      "A promised reward is not an asset. Fees already paid are not a reason to send more money.",
    habit: "Verify the competition and your entry independently; stop unverified fees.",
  },
  "telegram-investment": {
    lens: "Displayed value versus cash",
    question: "What evidence established an actual cash receipt rather than a displayed gain?",
    takeaway:
      "An unverified balance or chart does not establish investment performance or withdrawable funds.",
    habit:
      "Verify the operator through the regulator and do not send extra money to unlock unverified funds.",
  },
  "familiar-voice": {
    lens: "Recognition versus identity",
    question: "Would a familiar voice be enough to confirm an emergency?",
    takeaway:
      "Recognition can be mistaken. The independent contact is a different source of evidence from the incoming call.",
    habit: "Disconnect and call a saved number or another trusted person.",
  },
  "ai-video-call": {
    lens: "Visual trust and procedure",
    question: "Could a convincing video frame replace a missing approval?",
    takeaway:
      "Visual artifacts are not definitive evidence of manipulation. Even a genuine-looking meeting cannot replace independent authorization.",
    habit: "Confirm unusual financial instructions through established channels.",
  },
  "otp-60sec": {
    lens: "Time pressure and authorization",
    question: "What was the code actually intended to authorize?",
    takeaway:
      "A deadline does not change the purpose of a verification request. Disclosure is potential exposure, not proof of a transfer.",
    habit: "Read the authorization context and do not share codes with callers.",
  },
  "urgency-trap": {
    lens: "Threatened versus actual state",
    question: "What happened to the modeled service when the claimed deadline passed?",
    takeaway:
      "The warning and the independently verified service record are different evidence sources. This specific fictional deadline does not control the lights.",
    habit: "Check the original utility account instead of rushing to a supplied link.",
  },
  "fake-support": {
    lens: "Provenance of help",
    question: "Did the original order history support the alleged charge?",
    takeaway:
      "A prominent support result or confident agent does not establish an official relationship. Sensitive disclosures can create risk without a recorded charge.",
    habit: "Start with the known service app and its own support channel.",
  },
  "evil-twin-wifi": {
    lens: "Network name versus identity",
    question: "Was the strongest signal enough to establish the network owner?",
    takeaway:
      "A network name is not authentication. Joining a network does not automatically disclose all application data.",
    habit: "Check the venue’s official network information or use cellular data.",
  },
  "mitm-cafe": {
    lens: "Transport protection",
    question: "Which sample messages were readable, encrypted or blocked?",
    takeaway:
      "The modeled observer can read cleartext content but not verified HTTPS application content. Metadata and service identity remain separate concerns.",
    habit: "Prefer verified HTTPS and respect certificate warnings.",
  },
  "wifi-otp-intercept": {
    lens: "Separate communication channels",
    question: "Did changing Wi-Fi connectivity change the modeled cellular SMS channel?",
    takeaway:
      "Ordinary Wi-Fi observation is not cellular SMS interception. Unexpected authorization still needs independent verification.",
    habit:
      "Do not disclose verification codes; use phishing-resistant authentication when available.",
  },
  "session-hijack": {
    lens: "Window versus server-side access",
    question: "Did closing the local window terminate every server-side session?",
    takeaway:
      "Window closure, local sign-out, revocation and expiry are distinct. Revoking access cannot erase previous exposure.",
    habit: "Review active sessions and revoke unfamiliar access in the official account settings.",
  },
  "screenshare-support": {
    lens: "Visibility versus control",
    question: "Which content became visible when the share scope changed?",
    takeaway:
      "Sharing one window differs from sharing the display. Remote control is a separate grant; ending a share does not erase previous visibility.",
    habit: "Avoid unexpected remote support and limit sharing to the required content.",
  },
  "fake-apk": {
    lens: "Install versus permission",
    question: "Which modeled capabilities appeared only after a permission was granted?",
    takeaway:
      "Installation and special access grants are distinct. Removal ends current modeled grants but does not establish that past exposure is undone.",
    habit: "Use verified distribution channels and avoid unnecessary special permissions.",
  },
  "macro-doc": {
    lens: "Reading versus execution",
    question: "How did the security policy change the outcome of the embedded-content test?",
    takeaway:
      "Viewing and editing are not execution. Modern blocking policies and permissive legacy comparisons behave differently.",
    habit: "Keep document security protections enabled and verify unexpected attachments.",
  },
  "malicious-usb": {
    lens: "Physical recognition versus authorization",
    question: "Did recognition of the unknown peripheral establish that it was trusted?",
    takeaway:
      "Recognition, authorization and execution are separate. Removing an unknown device does not prove recovery.",
    habit: "Do not connect found hardware; hand it to the appropriate security team.",
  },
};
export function outcomePresentation(outcome: string) {
  switch (outcome) {
    case "Threat Avoided":
      return {
        label: "No harmful action recorded",
        tone: "neutral",
        description:
          "This run recorded no modeled harmful action. It does not measure your overall security ability.",
      };
    case "Mostly Safe":
      return {
        label: "No harmful outcome recorded",
        tone: "neutral",
        description:
          "Interaction was recorded, but this run did not establish a modeled harmful outcome.",
      };
    case "Partial Exposure":
      return {
        label: "Potential exposure",
        tone: "caution",
        description:
          "A modeled disclosure or access event was recorded. Check the case result for its exact scope.",
      };
    case "High Risk":
      return {
        label: "Elevated modeled risk",
        tone: "caution",
        description:
          "The modeled permission or execution boundary was crossed. No real compromise is established.",
      };
    case "Account Compromised":
      return {
        label: "Simulated account incident",
        tone: "incident",
        description:
          "The fictional scenario recorded an account-access incident. This is not a real account event.",
      };
    case "Financial Loss Simulated":
      return {
        label: "Simulated financial loss",
        tone: "incident",
        description: "The fictional ledger recorded a loss. No real money moved.",
      };
    default:
      return {
        label: "Case reviewed",
        tone: "neutral",
        description: "Read the recorded events to understand this fictional scenario.",
      };
  }
}
