import { useState, useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { Chiku3D } from "@/components/ui/Chiku3D";

/* ─────────────────────────────────────────────────────────────────────────────
   Guide dialogue database
   Rules:
   • Plain human language — no jargon
   • Short sentences — max 2-3 per message
   • Never preachy, always useful
   • Perspective shifts between phases
───────────────────────────────────────────────────────────────────────────── */
const DIALOGUE: Record<string, Partial<Record<string, string>>> = {
  "mirror-login": {
    intro:
      "Someone sent you a link claiming your account needs urgent verification. The page looks identical to the real one. But looks are the whole point — that's the trap.",
    interact:
      "Check the address bar. Not the logo. Not the colors. The actual web address. One wrong letter in the domain is all they need.",
    decide:
      "Your gut made a call. Now commit to it. Did anything feel rushed or off? Urgency is a weapon, not a feature.",
    caught:
      "The login you just filled went straight to a stranger's server, not Instagram. This is how accounts get hijacked in seconds.",
    safe: "You caught the domain trick. Most people miss it because the page looks perfect. The URL is always the first thing to check.",
    replay:
      "Here's the exact sequence of what happened — from the attacker setting the trap to the moment credentials would have been stolen.",
  },
  "recruiter-shortcut": {
    intro:
      "You've been applying for weeks. When a recruiter finally reaches out with the right role at the right company, the momentum of the process will do most of the attacker's work.",
    interact:
      "Nothing here should feel alarming yet. That's by design — trust is built before the ask.",
    decide:
      "The process feels normal. Check what the details actually say before you commit.",
    caught:
      "There was never a job. The offer letter, the portal, the interview — all scaffolding for one request: install the client and link your account.",
    safe: "You paused at the right moment. The job was the bait; the 'onboarding' client was the payload.",
    replay:
      "Here's the complete chain — from the first message to the moment access was handed over.",
  },
  "otp-60sec": {
    intro:
      "A voice on the phone says your bank noticed suspicious activity. They sound calm and professional. An OTP just landed in your messages. They want it to 'confirm it was you.'",
    interact:
      "Your real bank will never ask for an OTP over a call. Never. That code is your key — not theirs to ask for.",
    decide:
      "A person you've never met, on a number you can't verify, is asking for a code that controls your money. What do you do?",
    caught:
      "The moment you shared that code, the attacker used it to authorise a transaction from your account. The call was the distraction.",
    safe: "You didn't share the code. That's the whole defence. Banks ask you to log in — they never ask for the code they just sent you.",
    replay: "Let's trace exactly how the call was structured — and the second they used your OTP.",
  },
  "refund-ghost": {
    intro:
      "You're expecting a refund. A notification arrives asking you to approve a request so the money can be credited. It looks official. But approving a UPI request sends money — it doesn't receive it.",
    interact:
      "Read what the payment app screen actually says. 'Approve' and 'Pay' are different. Scammers flip the language on purpose.",
    decide: "Would you tap Approve to receive money? That's exactly what they're hoping for.",
    caught:
      "That approval was a payment, not a credit. The refund message was fake — the deduction was real.",
    safe: "You read the screen carefully. UPI collect requests always take money from you, never add it.",
    replay: "Here's how the fake refund flow was engineered to confuse you.",
  },
  "qr-overlay": {
    intro:
      "A small sticker placed over a shop's QR code routes every payment to a stranger. The cashier is busy. The queue is moving. You scan without thinking.",
    interact:
      "Look at the name shown after you scan. Does it match the shop? If it shows an individual's name on a shop counter — pause.",
    decide: "Would you have noticed the QR code belonged to a different person entirely?",
    caught:
      "The payment went to a scammer, not the shop. A sticker that took 30 seconds to place cost you real money.",
    safe: "You checked the recipient name before confirming. That one habit stops this scam completely.",
    replay: "See exactly how the QR overlay was placed — and where your payment would have landed.",
  },
  "screenshare-support": {
    intro:
      "A customer care agent says they need to connect remotely to fix a transaction error. They ask you to install a small tool and share a code. Once you do — your screen is theirs.",
    interact:
      "Legitimate support teams use official portals. They don't ask for screen-share codes through WhatsApp or unverified links.",
    decide: "Would you share your screen with someone you called — or someone who called you?",
    caught:
      "With screen access, they watched your banking app and initiated transfers while you were on the call with them.",
    safe: "Refusing remote access was exactly right. Never share your screen for financial support.",
    replay: "This is how remote access was used the moment you handed over screen control.",
  },
  "delivery-trap": {
    intro:
      "A message says your package is held at customs and needs a small fee — ₹15 or ₹49 — to be released. The link looks official. It isn't.",
    interact:
      "Genuine logistics companies never ask for payments through SMS links. Check the real tracking site directly.",
    decide:
      "Would you pay ₹49 to release a package — through a link from a message you weren't expecting?",
    caught:
      "The payment page captured your card number. The fee was a decoy — your card details were the real target.",
    safe: "Good instinct. Any unexpected payment link for a package should be verified on the courier's official app.",
    replay: "Watch how this scam harvests card details under the cover of a tiny, believable fee.",
  },
  "evil-twin-wifi": {
    intro:
      "The airport WiFi you just joined has the same name as the real one. But it's broadcasting from a laptop two seats away. Everything you do on it is visible to the operator.",
    interact:
      "Before connecting to public WiFi — check if there are two networks with the same name. Only one is from the airport.",
    decide: "Would you have noticed anything was wrong before you connected?",
    caught:
      "Every HTTP request — and some HTTPS ones — passed through a stranger's machine. Your session tokens were exposed.",
    safe: "You spotted the duplicate network. Always use mobile data for anything sensitive in public places.",
    replay: "Here's what was captured in the seconds you were connected.",
  },
  "mitm-cafe": {
    intro:
      "A café's router is being quietly monitored. Every device on the network sends its traffic through the same gateway — and someone is logging it.",
    interact:
      "Anything you do on HTTP (not HTTPS) is fully readable on a shared network. Look for the lock icon and 'https://' in the address bar.",
    decide: "If you were in this café — would you have checked before logging into anything?",
    caught:
      "Your session cookie was captured. The attacker now has a copy of your logged-in session — without ever knowing your password.",
    safe: "Checking for HTTPS saved you. A VPN adds another layer on networks you don't control.",
    replay: "This shows exactly what was visible to someone watching the router.",
  },
  "session-hijack": {
    intro:
      "After you logged in, a small piece of data called a session cookie proves you're you. If someone steals that cookie, they can walk into your account without a password.",
    interact:
      "Session cookies travel with every request your browser makes. On an insecure connection, they can be copied in transit.",
    decide:
      "Would you have known your session was stolen while everything looked completely normal?",
    caught:
      "Your session cookie was cloned. The attacker's browser now looks exactly like yours to the server.",
    safe: "You stayed on HTTPS and avoided the open network. That kept your session private.",
    replay: "Here's the moment the cookie was captured and replayed by the attacker.",
  },
  "fake-apk": {
    intro:
      "A WhatsApp message says your bank released a new security update — and shares a link to download it. It's not from your bank. It's malware wearing your bank's logo.",
    interact:
      "Banking apps only come from official app stores. Any APK shared via link or message is a risk — regardless of how official it looks.",
    decide: "Would you have installed it? Most people do — the logo and name match perfectly.",
    caught:
      "The APK granted itself SMS and notification access. It now intercepts OTPs and forwards them to the attacker.",
    safe: "You didn't install from an unofficial source. Always get banking apps from the Play Store or App Store only.",
    replay: "This is what happens in the background the moment that APK is installed.",
  },
  "macro-doc": {
    intro:
      "A document arrives — maybe a job offer, an invoice, a government notice. It asks you to 'Enable Editing' to view the blurred content. That one click runs hidden code.",
    interact:
      "The 'Enable Editing' and 'Enable Macros' prompts are exactly where the payload hides. The blurred content is just bait.",
    decide: "Would you click Enable Editing to see a document that looked important?",
    caught:
      "The macro ran immediately. A small program downloaded in the background and established a connection to a remote server.",
    safe: "You didn't enable macros. No macro should be needed to read a document. That prompt is almost always a trap.",
    replay: "Watch what the macro executed the moment you clicked Enable.",
  },
  "malicious-usb": {
    intro:
      "A USB drive was left in the office lobby. Someone picked it up and plugged it in to see what's inside. The drive ran a script before any folder even opened.",
    interact:
      "USB drives can execute code automatically on many systems before you see any files. Curiosity is the exploit.",
    decide: "Would you plug in a USB you found in a common area — just to check what's on it?",
    caught:
      "The drive deployed a payload the moment it was connected. The attacker had planned exactly where to leave it.",
    safe: "Correct instinct. Found hardware should never be connected to a work machine — report it to IT.",
    replay: "Here's the execution timeline from the moment the USB was inserted.",
  },
  "urgent-voice": {
    intro:
      "Your phone rings. It's your relative's voice — panicked, saying they're in trouble and need money transferred immediately. The voice is real. The person isn't.",
    interact:
      "AI can clone a voice from under 10 seconds of audio. The accent, the tone, the specific way they say your name — all replicated.",
    decide:
      "The voice sounds exactly like someone you trust. Would you transfer money first and ask questions later?",
    caught:
      "The money was sent before you verified. The real person had no idea a call was made in their name.",
    safe: "You called back on a known number before doing anything. That callback habit defeats voice cloning completely.",
    replay: "This is how the cloned voice call was constructed and delivered.",
  },
  "ai-video-call": {
    intro:
      "Your manager appears on a video call — face, voice, background all match. They need you to approve an urgent wire transfer for a vendor. The video is generated in real time by AI.",
    interact:
      "Live deepfakes glitch at the edges — hairline, ears, hands. Ask the person to touch their face or turn sideways quickly.",
    decide:
      "Would you authorise a transfer from a video call alone — even from someone you recognise?",
    caught:
      "The transfer was authorised based on a fake video. The request bypassed every financial control.",
    safe: "Good call. Any financial instruction from a video call needs secondary verification through a known phone number.",
    replay: "Here's how the real-time deepfake was rendered during the call.",
  },
  "digital-arrest": {
    intro:
      "A video call comes from someone in a police uniform behind an official-looking backdrop. They say you're implicated in a money laundering case and must stay on the call — or be arrested.",
    interact:
      "Real law enforcement never arrests people over video calls. The uniform and backdrop are props, bought online.",
    decide:
      "If a person in a uniform told you your account would be seized in minutes — what would you do?",
    caught:
      "Terror made you comply. You stayed on the call, shared sensitive details, and transferred money to 'clear your name.'",
    safe: "You hung up. No genuine investigation begins with a surprise video call demanding instant compliance.",
    replay: "This is how the psychological script of a Digital Arrest call unfolds.",
  },
  "instagram-copyright": {
    intro:
      "A DM arrives from 'Instagram Support' saying a copyright complaint was filed on your post. Your account will be disabled in 24 hours unless you verify through a link.",
    interact:
      "Instagram doesn't contact users through DMs for policy issues. Any link asking you to log in from a DM is suspicious.",
    decide:
      "24-hour deadlines exist to stop you from thinking clearly. Would the urgency have made you click?",
    caught:
      "The fake verification form collected your username, password, and phone number — all at once.",
    safe: "You didn't click the link. Any account issue from Instagram appears inside the app's notification centre — not a DM.",
    replay: "Here's how the fake copyright appeal was designed to harvest your account details.",
  },
  "olx-scam": {
    intro:
      "A buyer on OLX says they've already transferred the payment and sends a screenshot as proof. Then they share a QR code — 'Scan to receive your money.' Scanning sends money, not receives it.",
    interact:
      "Payment screenshots can be fabricated in seconds. The only way to confirm payment is to check your own bank account.",
    decide:
      "The screenshot looks real. The buyer is friendly and seems trustworthy. Would you scan the QR to receive?",
    caught:
      "The QR was a collect request. You authorised a payment instead of receiving one — the screenshot was fake.",
    safe: "Smart. You verified your bank balance before doing anything. That's the only proof that matters.",
    replay:
      "Here's how the fake screenshot and QR code were used together to create a convincing trap.",
  },
  "kbc-lottery": {
    intro:
      "A WhatsApp message arrives: 'You've won ₹25 Lakh in KBC! Claim before 11 PM.' There's an official-looking banner, Amitabh Bachchan's photo, and a contact number for a 'KBC agent.'",
    interact:
      "You can't win a lottery you never entered. The fee they ask for to 'release your prize' is the entire scam.",
    decide:
      "₹25 Lakh feels real. The message looks official. Would the excitement have made you call the number?",
    caught:
      "The agent collected a 'processing fee' — and then asked for more to cover taxes, then customs. The prize doesn't exist.",
    safe: "You didn't engage. KBC selects contestants on-show — not through WhatsApp. No real lottery charges fees to claim prizes.",
    replay: "This is how the KBC lottery scam escalates from excitement to repeated payments.",
  },
  "telegram-investment": {
    intro:
      "You're added to a Telegram group showing live investment profits, motivational traders, and a 'VIP signal channel' with guaranteed returns. Hundreds of members. Daily wins. The whole thing is staged.",
    interact:
      "Every 'member' posting profit screenshots is a fake account. The trading graphs are manually fabricated. The FOMO is the product.",
    decide:
      "The returns look extraordinary. People are posting wins daily. Would you have transferred to join the VIP group?",
    caught:
      "Once you transferred to the group admin, the money was gone. Withdrawals are always blocked with new fee requests.",
    safe: "You didn't send money based on a Telegram group. Any investment promising guaranteed daily returns is not real.",
    replay: "Here's how the group was designed to manufacture trust and trigger investment.",
  },
  "fake-support": {
    intro:
      "You searched for Amazon customer care online. The top result shows a number. You call it — but it's not Amazon. It's a scammer with a convincing script.",
    interact:
      "Fake support numbers rank high on search engines through paid ads. Always go through the app or official website directly.",
    decide:
      "The person sounds professional and knows your order history. Would you follow their instructions?",
    caught:
      "They asked you to install a remote tool. With access to your screen, they opened your banking app and initiated a transfer while you watched.",
    safe: "You went to Amazon's official app instead of calling a search result. That's the safest path.",
    replay: "This is how fake support calls escalate from a refund request to full account access.",
  },
  "wifi-otp-intercept": {
    intro:
      "Open hotel WiFi captures your bank session. Then the network intercepts the SMS OTP sent to your phone. All of it happens silently while you think you're just browsing.",
    interact:
      "SMS OTPs sent over cellular networks can be intercepted if someone controls the WiFi layer. Use only mobile data for banking.",
    decide:
      "You've been on hotel WiFi for an hour. Would you realise your bank session was being monitored the whole time?",
    caught:
      "Your banking session token and OTP were both captured. A transaction was authorised without you touching the app.",
    safe: "Using mobile data instead of hotel WiFi kept your session isolated. Banking over unknown networks is always a risk.",
    replay: "Watch how the session capture and OTP interception happened in sequence.",
  },
  "browser-in-browser": {
    intro:
      "A 'Sign in with Google' popup appears inside the webpage itself. It looks identical to the real Google window — same font, same buttons, same URL in the bar. But that URL is painted on, not real.",
    interact:
      "A real browser popup can be dragged outside the browser window. A fake one — drawn inside the page — cannot move past the edge.",
    decide:
      "Everything looked exactly like the real Google sign-in. Would you have spotted it was drawn inside the page?",
    caught:
      "The credentials you entered went directly to the attacker. The popup was an HTML element, not a real OS window.",
    safe: "You tried to drag the popup outside the browser. When it got stuck at the edge, you knew it was fake.",
    replay:
      "Here's exactly how the fake browser-in-browser popup was constructed and how it captured credentials.",
  },
  "ceo-email-spoof": {
    intro:
      "An email from your CEO asks you to process an urgent wire transfer before close of business. The email address looks right. The tone is exactly theirs. But the reply-to is different.",
    interact:
      "Check the actual reply-to address, not just the display name. Anyone can set a display name to say anything.",
    decide:
      "The CEO's name is on it. The request is urgent. Would you process the transfer first and confirm later?",
    caught:
      "The reply-to routed to an attacker's inbox. The transfer went through before anyone could stop it.",
    safe: "You called the CEO directly on a known number before acting. Email alone is not authorisation for financial transfers.",
    replay: "This is how the spoofed email was crafted and how the urgency pressure worked.",
  },
  "fake-recruiter": {
    intro:
      "A recruiter on LinkedIn reaches out with a dream job. Excellent package, remote, top company. Just pay a small registration or background check fee first to process your application.",
    interact:
      "Legitimate companies never charge candidates to apply. The fee is the scam — there is no job.",
    decide:
      "The opportunity looks real. The recruiter has a profile and references. Would the excitement have made you pay?",
    caught:
      "Once you paid, the recruiter went silent. The job, the company contact, and the profile all disappeared.",
    safe: "Good instinct. No real company charges candidates. Verify the recruiter through the company's official LinkedIn page.",
    replay: "This is how fake recruiter profiles build credibility before the fee request.",
  },
  "urgency-trap": {
    intro:
      "A message says your account will be closed in 5 minutes unless you verify immediately. Every second feels like money slipping away. That feeling is the trap — not the message.",
    interact:
      "Real services don't close accounts in 5 minutes with no prior warning. Urgency like this is manufactured specifically to stop you thinking clearly.",
    decide: "5 minutes. Account closure. Money on the line. What would your instinct have been?",
    caught:
      "The urgency worked exactly as designed. You acted before verifying — and handed over your details.",
    safe: "You paused. That's the single most effective defence against urgency attacks — just stopping for 10 seconds.",
    replay: "Here's how urgency is engineered to trigger impulsive action.",
  },
};

const FALLBACK: Record<string, string> = {
  intro:
    "You're about to step into a real-world scenario. Look past the surface — the trap is usually in the detail you'd normally skip.",
  interact:
    "Pay attention to anything that feels rushed or out of place. Real services don't pressure you.",
  decide: "Trust your read of the situation. What felt off?",
  caught:
    "The trap worked because it was built to look exactly right. Now let's understand exactly how.",
  safe: "You spotted it. Most people don't — which is why this attack keeps working.",
  replay: "Here's the full sequence of how this attack was executed.",
};

/* ─────────────────────────────────────────────────────────────────────────────
   Holographic Investigator Avatar — refined, non-mascot
───────────────────────────────────────────────────────────────────────────── */
function InvestigatorAvatar({ state }: { state: "default" | "alert" | "safe" }) {
  const color = state === "alert" ? "#ef4444" : state === "safe" ? "#10b981" : "#a1a1aa";

  return (
    <div className="relative shrink-0">
      {/* Outer glow ring */}
      <div
        className={cn(
          "absolute -inset-1 opacity-20 blur-sm transition-colors duration-700",
          state === "alert" ? "bg-danger" : state === "safe" ? "bg-info" : "bg-zinc-400",
        )}
      />

      <div className="relative size-24 bg-zinc-950 border-[2px] border-black overflow-hidden shadow-[2px_2px_0px_#000] flex items-center justify-center">
        <Chiku3D size="sm" accent={color} />
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   Typing animation hook
───────────────────────────────────────────────────────────────────────────── */
function useTyping(text: string, speed = 18) {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    setDisplayed("");
    setDone(false);
    let i = 0;
    const iv = setInterval(() => {
      if (i < text.length) {
        setDisplayed(text.substring(0, i + 1));
        i++;
      } else {
        setDone(true);
        clearInterval(iv);
      }
    }, speed);
    return () => clearInterval(iv);
  }, [text, speed]);

  return { displayed, done };
}

/* ─────────────────────────────────────────────────────────────────────────────
   Main Guide component
───────────────────────────────────────────────────────────────────────────── */
type GuideProps = {
  phase: import("@/lib/simulation-content").SimPhase;
  slug: string;
  categoryName: string;
  caught?: boolean;
};

export function Guide({ phase, slug, categoryName, caught }: GuideProps) {
  const [dismissed, setDismissed] = useState(false);
  const [minimised, setMinimised] = useState(false);
  const prevPhaseRef = useRef(phase);

  // Re-show and reset dismiss when phase changes
  useEffect(() => {
    if (prevPhaseRef.current !== phase) {
      setDismissed(false);
      setMinimised(false);
      prevPhaseRef.current = phase;
    }
  }, [phase]);

  const roomDialogue: any = DIALOGUE[slug] ?? {};

  const text = (() => {
    if (phase === "intro") return roomDialogue.intro ?? FALLBACK.intro;
    if (phase === "interact" || phase === "investigation")
      return roomDialogue.interact ?? FALLBACK.interact;
    if (phase === "decide" || phase === "consequence")
      return roomDialogue.decide ?? FALLBACK.decide;
    if (phase === "reveal" || phase === "debrief") {
      return caught
        ? (roomDialogue.caught ?? FALLBACK.caught)
        : (roomDialogue.safe ?? FALLBACK.safe);
    }
    if (phase === "replay") return roomDialogue.replay ?? FALLBACK.replay;
    return `Observing ${categoryName} threat vectors…`;
  })();

  const { displayed, done } = useTyping(text, 16);

  const avatarState =
    phase === "reveal" && caught ? "alert" : phase === "reveal" && !caught ? "safe" : "default";

  const borderColor =
    avatarState === "alert"
      ? "border-red-500/30 bg-red-950/10"
      : avatarState === "safe"
        ? "border-emerald-500/25 bg-emerald-950/8"
        : "border-zinc-700/50 bg-zinc-950/60";

  const labelColor =
    avatarState === "alert"
      ? "text-red-400"
      : avatarState === "safe"
        ? "text-emerald-400"
        : "text-zinc-400";

  const phaseLabel = (
    {
      intro: "Briefing",
      interact: "Observation",
      investigation: "Investigation",
      decide: "Assessment",
      consequence: "Consequences",
      reveal: caught ? "Incident Report" : "Debrief",
      debrief: "Analysis",
      replay: "Timeline Review",
    } as Record<string, string>
  )[phase];

  if (dismissed) return null;

  return (
    <div
      className={cn("rounded-none border-[3px] border-black shadow-[6px_6px_0px_#000] transition-all duration-500 overflow-hidden", borderColor)}
    >
      {/* Header bar — always visible */}
      <div
        className="flex items-center justify-between px-4 py-3 cursor-pointer select-none"
        onClick={() => setMinimised((m) => !m)}
      >
        <div className="flex items-center gap-3">
          <InvestigatorAvatar state={avatarState} />
          <div>
            <div className="flex items-center gap-2">
              <span
                className={cn(
                  "font-mono text-[12px] uppercase tracking-[0.2em] font-black",
                  labelColor,
                )}
              >
                CHIKU
              </span>
              <span className="font-mono text-[8px] text-zinc-600 uppercase tracking-widest">
                · {phaseLabel}
              </span>
            </div>
            {minimised && (
              <p className="font-hand text-xs text-zinc-500 mt-0.5 line-clamp-1 max-w-xs">
                {text.substring(0, 60)}…
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setDismissed(true);
            }}
            className="rounded px-2 py-1 font-mono text-[9px] uppercase tracking-widest text-zinc-600 hover:text-zinc-400 transition-colors"
            aria-label="Dismiss guide"
          >
            dismiss
          </button>
          <span className="text-zinc-600 font-mono text-xs">{minimised ? "▾" : "▴"}</span>
        </div>
      </div>

      {/* Message body — collapses */}
      {!minimised && (
        <div className="px-4 pb-4 pt-0">
          {/* Top accent line */}
          <div
            className={cn(
              "h-[3px] mb-4 w-12",
              avatarState === "alert"
                ? "bg-danger"
                : avatarState === "safe"
                  ? "bg-info"
                  : "bg-foreground",
            )}
          />

          <p className="font-hand text-base leading-relaxed text-zinc-200">
            {displayed}
            {!done && (
              <span className="inline-block w-1 h-4 bg-zinc-400 ml-0.5 align-text-bottom animate-pulse" />
            )}
          </p>

          {/* Phase-contextual hint pill — shown after typing is done */}
          {done && phase === "interact" && (
            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-zinc-700/60 bg-zinc-900 px-3 py-1.5 font-mono text-[9px] uppercase tracking-widest text-zinc-400">
              <span className="size-1.5 rounded-full bg-zinc-500 animate-pulse" />
              Interact first — judge second
            </div>
          )}

          {done && phase === "decide" && (
            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-zinc-700/60 bg-zinc-900 px-3 py-1.5 font-mono text-[9px] uppercase tracking-widest text-zinc-400">
              <span className="size-1.5 rounded-full bg-zinc-500 animate-pulse" />
              Trust your first instinct
            </div>
          )}

          {done && phase === "reveal" && (
            <div
              className={cn(
                "mt-4 inline-flex items-center gap-2 rounded-full border px-3 py-1.5 font-mono text-[9px] uppercase tracking-widest",
                caught
                  ? "border-red-500/30 bg-red-950/20 text-red-400"
                  : "border-emerald-500/25 bg-emerald-950/15 text-emerald-400",
              )}
            >
              <span
                className={cn(
                  "size-1.5 rounded-full animate-pulse",
                  caught ? "bg-red-500" : "bg-emerald-500",
                )}
              />
              {caught
                ? "Compromised — learn what you missed"
                : "Secured — see how the trap was built"}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
