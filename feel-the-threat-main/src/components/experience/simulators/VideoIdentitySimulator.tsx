import { useState } from "react";
import { Video, VideoOff, Users, ScanLine, FileCheck, ShieldCheck } from "lucide-react";
import type { OutcomeType, ReplayEvent } from "@/lib/simulation-content";
import {
  initialVideo,
  videoTransition,
  videoSnapshot,
  videoOutcome,
  type VideoAction,
} from "@/lib/human-room-model";
import { note, replayEvents, type CaseEvent } from "@/lib/impersonation-model";
type Props = {
  onFlagDiscovered: (id: string) => void;
  onComplete: (outcome: OutcomeType, timeline: ReplayEvent[]) => void;
};
function Portrait({ shift = false, variant = 0 }: { shift?: boolean; variant?: number }) {
  return (
    <svg viewBox="0 0 160 100" aria-hidden="true">
      <rect width="160" height="100" fill={variant ? "#39485d" : "#263744"} />
      <path d="M0 80L44 48 81 77 122 40 160 63V100H0Z" fill="#192733" opacity=".7" />
      <rect x="18" y="12" width="43" height="50" fill="#678191" opacity=".25" />
      <path d="M39 100Q41 68 80 67Q119 68 121 100Z" fill={variant ? "#6b8290" : "#54627a"} />
      <ellipse cx="80" cy="46" rx="22" ry="28" fill="#a4aeb0" />
      <path d="M59 33Q65 10 87 18Q104 24 102 35Q85 25 59 33Z" fill="#303a49" />
      <path
        d="M68 43H75 M85 43H92 M75 58Q80 61 85 58"
        stroke="#515b64"
        strokeWidth="2"
        fill="none"
      />
      {shift && (
        <g opacity=".65">
          <rect x="0" y="43" width="160" height="4" fill="#82d2d0" />
          <path d="M63 43H78 M89 43H103" stroke="#d1d5d5" strokeWidth="3" />
          <rect x="0" y="68" width="160" height="3" fill="#6785a3" />
        </g>
      )}
    </svg>
  );
}
export function VideoIdentitySimulator({ onFlagDiscovered, onComplete }: Props) {
  const [s, setS] = useState(initialVideo);
  const [records, setRecords] = useState(false);
  const [artifact, setArtifact] = useState(false);
  const [history, setHistory] = useState<CaseEvent[]>([
    note("Meeting invitation", "Unexpected fictional executive conference.", "system"),
  ]);
  const act = (a: VideoAction) => {
    const n = videoTransition(s, a);
    if (n === s) return;
    setS(n);
    const descriptions: Record<VideoAction, [string, string]> = {
      join: ["Meeting joined", "Appearance of participants does not establish identity."],
      compare: [
        "Visual comparison",
        "Schematic artifacts can appear in genuine and manipulated video.",
      ],
      confirm: ["Known office channel checked", "No matching payout request or second approval."],
      prepare: ["Payout prepared", "No money released."],
      release: ["Sample payout released", "₹3,50,000 fictional transfer recorded."],
      leave: ["Meeting ended", "No further release from this meeting."],
    };
    setHistory((h) => [...h, note(...descriptions[a])]);
    if (a === "join") onFlagDiscovered("video-unexpected");
    if (a === "compare") onFlagDiscovered("video-artifacts");
    if (a === "confirm") onFlagDiscovered("video-approval");
  };
  const snap = videoSnapshot(s);
  return (
    <section
      className="video-identity v2-video"
      data-story-phase={s.closed ? "closed" : s.joined ? "meeting" : "lobby"}
    >
      <header>
        <span>EXHIBIT 17 / THE BOARDROOM</span>
        <h2>
          {s.closed
            ? "The meeting has ended."
            : s.joined
              ? "An unexpected meeting."
              : "A new meeting invitation."}
        </h2>
        <p>Fictional office · no camera or microphone access</p>
      </header>
      <div className="video-conference">
        <div className="video-top">
          <Video size={19} />
          <b>Unscheduled executive meeting</b>
          <span>{s.closed ? "ENDED" : s.joined ? "CONNECTED · SIMULATION" : "LOBBY"}</span>
        </div>
        {!s.joined ? (
          <div className="video-lobby">
            <Users size={58} />
            <h3>{s.closed ? "Invitation declined" : "Meeting invitation"}</h3>
            <p>Three participant tiles · training meeting. No camera or microphone access.</p>
            <button type="button" disabled={s.closed} onClick={() => act("join")}>
              Join schematic meeting
            </button>
            <button type="button" disabled={s.closed} onClick={() => act("leave")}>
              Decline invitation
            </button>
          </div>
        ) : (
          <>
            <div className="video-tiles">
              {["Executive", "Finance", "Your seat"].map((name, i) => (
                <div key={name}>
                  <Portrait shift={artifact && i < 2} variant={i} />
                  <span>{name} · fictional</span>
                </div>
              ))}
            </div>
            <div className="video-controls">
              <button
                type="button"
                aria-pressed={artifact}
                disabled={s.closed}
                onClick={() => {
                  setArtifact((v) => !v);
                  act("compare");
                }}
              >
                <ScanLine size={17} /> {artifact ? "Show clean schematic" : "Show visual artifacts"}
              </button>
              <button type="button" disabled={s.closed} onClick={() => act("leave")}>
                <VideoOff size={17} /> Leave meeting
              </button>
            </div>
            <p className="video-caption">
              This is an illustrated comparison, not a deepfake detector. Compression, delay and
              visual glitches can also occur in genuine calls.
            </p>
          </>
        )}
      </div>
      {!records && !s.closed && (
        <div className="v2-meeting-desk">
          <FileCheck size={25} />
          <p>Open the separate office records to examine the request.</p>
          <button type="button" onClick={() => setRecords(true)}>
            Open office authorization desk
          </button>
        </div>
      )}
      {(records || s.closed) && (
        <div className="video-records">
          <article>
            <FileCheck />
            <span>INDEPENDENT OFFICE DIRECTORY</span>
            <h3>Authorization register</h3>
            <p>Check through a known internal channel outside the meeting.</p>
            <button type="button" disabled={s.confirmed} onClick={() => act("confirm")}>
              Check approval record
            </button>
            {s.confirmed && (
              <p className="video-verified">No matching request; second approval absent.</p>
            )}
          </article>
          <article>
            <span>TRAINING PAYOUT RECORD</span>
            <h3>₹3,50,000</h3>
            <p>Identity: {snap.identity}</p>
            <p>{snap.approval}</p>
            <button
              type="button"
              disabled={!s.joined || s.prepared || s.closed}
              onClick={() => act("prepare")}
            >
              Prepare sample payout
            </button>
            <button type="button" disabled={!s.prepared || s.closed} onClick={() => act("release")}>
              Model release without verification
            </button>
          </article>
          <article className="video-final">
            <ShieldCheck />
            <span>SETTLEMENT</span>
            <h3>₹{snap.released.toLocaleString("en-IN")}</h3>
            <p>Released in training ledger</p>
            <small>Queued ₹{snap.queued.toLocaleString("en-IN")}</small>
            {s.closed && (
              <button
                type="button"
                onClick={() =>
                  onComplete(
                    videoOutcome(s),
                    replayEvents([
                      ...history,
                      note(
                        "Final approval record",
                        `Released ₹${snap.released}. ${snap.identity}.`,
                        "system",
                      ),
                    ]),
                  )
                }
              >
                Reconstruct meeting
              </button>
            )}
          </article>
        </div>
      )}
    </section>
  );
}
