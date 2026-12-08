import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Clock3,
  Headphones,
  Phone,
  PhoneOff,
  Radio,
  ShieldCheck,
  Wallet,
} from "lucide-react";
import type { OutcomeType, ReplayEvent } from "@/lib/simulation-content";
import {
  initialVoice,
  voiceTransition,
  voiceSnapshot,
  voiceOutcome,
  type VoiceAction,
} from "@/lib/human-room-model";
import { note, replayEvents, type CaseEvent } from "@/lib/impersonation-model";
import "../../../styles/familiar-voice-story.css";

type Props = {
  onFlagDiscovered: (id: string) => void;
  onComplete: (outcome: OutcomeType, timeline: ReplayEvent[]) => void;
};
type Screen = "incoming" | "connected" | "payment" | "ended" | "known";
const money = (n: number) => "₹" + n.toLocaleString("en-IN");

export function FamiliarVoiceLab({ onFlagDiscovered, onComplete }: Props) {
  const [s, setS] = useState(initialVoice);
  const [screen, setScreen] = useState<Screen>("incoming");
  const [playing, setPlaying] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [history, setHistory] = useState<CaseEvent[]>([
    note("Ordinary evening", "A fictional family emergency call arrives.", "system"),
  ]);
  const audioRef = useRef<HTMLAudioElement>(null);
  const snap = voiceSnapshot(s);
  const record = (label: string, detail: string) => setHistory((h) => [...h, note(label, detail)]);
  useEffect(() => {
    if (screen !== "connected") return;
    const timer = window.setInterval(() => setSeconds((n) => n + 1), 1000);
    return () => window.clearInterval(timer);
  }, [screen]);
  const quiet = () => {
    audioRef.current?.pause();
    setPlaying(false);
  };
  const act = (a: VoiceAction) => {
    const n = voiceTransition(s, a);
    if (n === s) return;
    setS(n);
    switch (a) {
      case "answer":
        record("Call answered", "An unverified incoming channel was opened; no money moved.");
        setScreen("connected");
        break;
      case "hear":
        onFlagDiscovered("voice-recognition");
        record(
          "Voice sample inspected",
          "The claim and the narrated recognition cue were examined.",
        );
        break;
      case "disconnect":
        onFlagDiscovered("voice-isolation");
        quiet();
        record("Call disconnected", "No further sample transfer can be made on this call.");
        setScreen("ended");
        break;
      case "verify":
        quiet();
        onFlagDiscovered("voice-known-contact");
        record("Known contact reached", "An independent fictional contact denies the emergency.");
        setScreen("known");
        break;
      case "model-transfer":
        quiet();
        record("Sample transfer recorded", "₹25,000 modeled outflow; no real money was sent.");
        setScreen("ended");
        break;
    }
  };
  const openPayment = () => {
    quiet();
    record("Sample payment opened", "Preview only; no funds committed.");
    setScreen("payment");
  };
  const finish = () => {
    quiet();
    onComplete(
      voiceOutcome(s),
      replayEvents([
        ...history,
        note(
          "Call reconstruction",
          "Independent confirmation: " +
            (s.verified ? "yes" : "no") +
            "; modeled cash outflow " +
            money(snap.cashOut) +
            ".",
          "system",
        ),
      ]),
    );
  };
  const elapsed =
    String(Math.floor(seconds / 60)).padStart(2, "0") + ":" + String(seconds % 60).padStart(2, "0");
  const heading =
    screen === "incoming"
      ? "The phone rings."
      : screen === "connected"
        ? "A familiar voice?"
        : screen === "payment"
          ? "A moment to decide."
          : screen === "known"
            ? "A different channel."
            : "The room goes quiet.";
  return (
    <section className="fv-story" data-voice-screen={screen}>
      <div className="fv-world">
        <div className="fv-window" aria-hidden="true">
          <i />
          <b />
          <span />
        </div>
        <div className="fv-sofa" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <div className="fv-floor" aria-hidden="true" />
        <div className="fv-lamp" aria-hidden="true">
          <i />
          <b />
          <span />
        </div>
        <div className="fv-table" aria-hidden="true" />
        <div className="fv-setting">
          <div className="fv-kicker">
            <Clock3 size={15} /> 20:42 / LIVING ROOM
          </div>
          <h2>{heading}</h2>
          <p>
            {screen === "incoming"
              ? "An unexpected call interrupts a quiet evening at home."
              : screen === "connected"
                ? "Listen to the local educational narration, or read the transcript."
                : screen === "payment"
                  ? "Nothing has moved yet. The sample transfer is a separate decision."
                  : screen === "known"
                    ? "The independently saved contact provides a different account of events."
                    : "The original call has ended. You can now choose how to verify the situation."}
          </p>
          <div className="fv-photo" aria-hidden="true">
            <svg viewBox="0 0 120 90" fill="none">
              <path d="M0 66L29 32L51 53L77 19L120 63V90H0Z" fill="#6d8580" />
              <circle cx="91" cy="22" r="9" fill="#e0b678" />
              <path d="M16 90Q50 53 104 90" fill="#485b57" />
              <g fill="#ded4bc">
                <circle cx="43" cy="47" r="9" />
                <circle cx="66" cy="42" r="10" />
                <path d="M28 79Q26 57 43 57Q60 57 58 79Z" />
                <path d="M50 78Q49 53 66 53Q85 53 83 78Z" />
              </g>
            </svg>
            <span>HOME · LOCAL FICTION</span>
          </div>
          <div className="fv-caption">
            An illustrated environment. No real calls, contacts or payments.
          </div>
        </div>
        <div className="fv-phone-wrap">
          <div className="fv-phone">
            <div className="fv-status">
              <span>20:42</span>
              <span>LOCAL DEMO</span>
              <span>▰ 78%</span>
            </div>
            <div className="fv-screen" key={screen}>
              {screen === "incoming" && (
                <div className="fv-ring">
                  <div className="fv-call-label">
                    <Radio size={16} /> INCOMING CALL
                  </div>
                  <div className="fv-avatar fv-ringing">
                    <Phone size={40} />
                  </div>
                  <h3>Unknown caller</h3>
                  <p>Incoming call · training</p>
                  <div className="fv-ring-controls">
                    <button type="button" onClick={() => act("disconnect")} className="fv-decline">
                      <PhoneOff size={28} />
                      <span>Decline</span>
                    </button>
                    <button type="button" onClick={() => act("answer")} className="fv-answer">
                      <Phone size={28} />
                      <span>Answer</span>
                    </button>
                  </div>
                  <small>Answering alone does not authorize a transfer.</small>
                </div>
              )}
              {screen === "connected" && (
                <div className="fv-app">
                  <div className="fv-call-label">
                    <Radio size={16} /> CONNECTED · {elapsed}
                  </div>
                  <div className="fv-avatar">
                    <Headphones size={36} />
                  </div>
                  <h3>Unknown caller</h3>
                  <div
                    className={"fv-wave voice-wave " + (playing ? "speaking" : "")}
                    aria-hidden="true"
                  >
                    {Array.from({ length: 24 }, (_, i) => (
                      <i
                        key={i}
                        style={{
                          height: 12 + ((i * 13) % 39) + "px",
                          animationDelay: i * 37 + "ms",
                        }}
                      />
                    ))}
                  </div>
                  <div className="fv-transcript">
                    <b>Incoming educational narration</b>
                    <p>
                      A caller claims to be a relative in distress and asks for immediate help. This
                      is a narrated fictional sample, not a cloned voice.
                    </p>
                    <audio
                      ref={audioRef}
                      controls
                      preload="none"
                      src="/room-assets/voice-incoming-demo.mp3"
                      aria-label="Play incoming educational narration"
                      onPlay={() => setPlaying(true)}
                      onPause={() => setPlaying(false)}
                      onEnded={() => setPlaying(false)}
                      onError={() => setPlaying(false)}
                    />
                  </div>
                  {!s.heard ? (
                    <button className="fv-button" type="button" onClick={() => act("hear")}>
                      Continue the call
                    </button>
                  ) : (
                    <>
                      <div className="fv-transcript">
                        <b>Emergency request</b>
                        <p>
                          The fictional claim includes a ₹25,000 payment request. Independent
                          confirmation is still absent.
                        </p>
                      </div>
                      <button className="fv-button" type="button" onClick={openPayment}>
                        <Wallet size={17} /> View training payment request
                      </button>
                    </>
                  )}
                  <button className="fv-stop" type="button" onClick={() => act("disconnect")}>
                    <PhoneOff size={18} /> End call
                  </button>
                </div>
              )}
              {screen === "payment" && (
                <div className="fv-app">
                  <div className="fv-call-label">
                    <Wallet size={18} /> LOCAL PAYMENT MODEL
                  </div>
                  <div className="fv-payment">
                    <small>FIXED FICTIONAL REQUEST</small>
                    <strong>₹25,000</strong>
                    <p>
                      No bank account, payment address, QR or personal data is requested. This
                      action changes only the local simulation.
                    </p>
                  </div>
                  <button className="fv-button" type="button" onClick={() => act("model-transfer")}>
                    Confirm sample ₹25,000 transfer
                  </button>
                  <button
                    className="fv-secondary"
                    type="button"
                    onClick={() => setScreen("connected")}
                  >
                    <ArrowLeft size={17} /> Return to call
                  </button>
                  <button className="fv-stop" type="button" onClick={() => act("disconnect")}>
                    <PhoneOff size={18} /> End call without payment
                  </button>
                </div>
              )}
              {screen === "ended" && (
                <div className="fv-app">
                  <div className="fv-call-label">
                    <PhoneOff size={16} /> CALL ENDED
                  </div>
                  <div className="fv-avatar">
                    <PhoneOff size={34} />
                  </div>
                  <h3>Original channel closed</h3>
                  {s.sent && (
                    <div className="fv-payment">
                      <small>MODELED OUTFLOW</small>
                      <strong>{money(snap.cashOut)}</strong>
                      <p>The transfer is already recorded in the training ledger.</p>
                    </div>
                  )}
                  <div className="fv-contact">
                    <BookOpen size={24} />
                    <div>
                      <b>Saved relative</b>
                      <p>Contacts · training</p>
                    </div>
                  </div>
                  <button className="fv-button" type="button" onClick={() => act("verify")}>
                    <Phone size={17} /> Model known-contact callback
                  </button>
                  <button className="fv-secondary" type="button" onClick={finish}>
                    Open family incident file
                  </button>
                </div>
              )}
              {screen === "known" && (
                <div className="fv-app">
                  <div className="fv-call-label">
                    <BookOpen size={17} /> SAVED CONTACT
                  </div>
                  <div className="fv-avatar fv-confirmed">
                    <CheckCircle2 size={39} />
                  </div>
                  <h3>No emergency confirmed</h3>
                  <div className="fv-transcript">
                    <b>Known-contact narration</b>
                    <p>Your independently reached contact says they are safe.</p>
                    <audio
                      ref={audioRef}
                      controls
                      preload="none"
                      src="/room-assets/voice-known-demo.mp3"
                      aria-label="Play known contact educational narration"
                      onPlay={() => setPlaying(true)}
                      onPause={() => setPlaying(false)}
                      onEnded={() => setPlaying(false)}
                      onError={() => setPlaying(false)}
                    />
                  </div>
                  <div
                    className={"fv-wave voice-wave " + (playing ? "speaking" : "")}
                    aria-hidden="true"
                  >
                    {Array.from({ length: 24 }, (_, i) => (
                      <i
                        key={i}
                        style={{
                          height: 12 + ((i * 13) % 39) + "px",
                          animationDelay: i * 37 + "ms",
                        }}
                      />
                    ))}
                  </div>
                  <div className="fv-payment">
                    <small>TRAINING LEDGER · OUTFLOW</small>
                    <strong>{money(snap.cashOut)}</strong>
                    <p>
                      {s.sent
                        ? "Verification does not reverse earlier modeled funds."
                        : "No sample money was sent."}
                    </p>
                  </div>
                  <button className="fv-button" type="button" onClick={finish}>
                    Open family incident file
                  </button>
                </div>
              )}
            </div>
            <div className="fv-homebar" />
          </div>
        </div>
      </div>
      <footer className="fv-footer">
        <ShieldCheck size={18} />
        <p>
          Both recordings use the same generic synthetic narrator. They demonstrate why recognition
          is not independent verification; they do not demonstrate voice cloning.
        </p>
      </footer>
    </section>
  );
}
