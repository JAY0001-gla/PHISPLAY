import { useState } from "react";
import {
  ArrowLeft,
  Camera,
  CheckCircle2,
  Clock3,
  Grid3X3,
  Image,
  LockKeyhole,
  Mail,
  Menu,
  ShieldCheck,
  TriangleAlert,
  UserRound,
} from "lucide-react";
import {
  creatorTransition,
  creatorOutcome,
  creatorSnapshot,
  note,
  replayEvents,
  type CreatorStage,
  type CreatorAction,
  type CaseEvent,
} from "@/lib/impersonation-model";
import type { OutcomeType, ReplayEvent } from "@/lib/simulation-content";
type Props = {
  onFlagDiscovered: (id: string) => void;
  onComplete: (outcome: OutcomeType, timeline: ReplayEvent[]) => void;
};
export function CreatorCopyrightSimulator({ onFlagDiscovered, onComplete }: Props) {
  const [stage, setStage] = useState<CreatorStage>("notice");
  const [notesOpen, setNotesOpen] = useState(false);
  const [screen, setScreen] = useState<
    "home" | "notice" | "appeal" | "settings" | "status" | "emails" | "sessions"
  >("home");
  const [details, setDetails] = useState(false);
  const [flags, setFlags] = useState<string[]>([]);
  const [events, setEvents] = useState<CaseEvent[]>([
    note(
      "Copyright notice arrived",
      "A fictional external notice threatens loss of a creator account.",
      "attacker",
    ),
  ]);
  const [opened, setOpened] = useState(false);
  const [selectedPost, setSelectedPost] = useState<number | null>(null);
  const snapshot = creatorSnapshot(stage);
  function evidence(id: string, label: string, detail: string) {
    if (flags.includes(id)) return;
    setFlags((old) => [...old, id]);
    onFlagDiscovered(id);
    setEvents((old) => [...old, note(label, detail)]);
  }
  function navigate(next: typeof screen) {
    setScreen(next);
    if (next === "status")
      evidence(
        "account-status",
        "Account status checked",
        "No active violation is recorded in this fictional account.",
      );
    if (next === "emails")
      evidence(
        "recent-emails",
        "Recent emails compared",
        "The newly received notice is absent from the sample recent-email register.",
      );
    if (next === "sessions")
      evidence(
        "session-review",
        "Session list inspected",
        "Reviewed the sample account session state.",
      );
  }
  function act(action: CreatorAction) {
    const next = creatorTransition(stage, action);
    if (next === stage) return;
    setStage(next);
    if (action === "appeal") {
      setOpened(true);
      setScreen("appeal");
    }
    if (action === "approve-sample") setScreen("sessions");
    setEvents((old) => [
      ...old,
      note(
        action === "appeal"
          ? "Opened external appeal"
          : action === "share-sample"
            ? "Selected sample disclosure"
            : action === "approve-sample"
              ? "Selected sample authorization"
              : "Stopped external appeal",
        action === "share-sample"
          ? "No credentials entered; fictional exposure recorded."
          : action === "approve-sample"
            ? "Hypothetical additional session recorded. No live account access."
            : "Local action only.",
      ),
    ]);
  }
  function finish() {
    const finalStage = creatorTransition(stage, "stop");
    setStage(finalStage);
    onComplete(
      creatorOutcome(finalStage, opened),
      replayEvents([
        ...events,
        note(
          "Creator case reviewed",
          "Reviewed the account outcome and ended the simulated interaction.",
          "system",
        ),
      ]),
    );
  }
  return (
    <section
      className="creator-room v2-creator"
      data-story-phase={screen}
      aria-label="Instagram Copyright investigation"
    >
      <header className="creator-mast">
        <p>EXHIBIT 09 / DIGITAL IDENTITY</p>
        <h2>
          {screen === "home"
            ? "Everything you built."
            : screen === "notice"
              ? "A notice about your work."
              : screen === "appeal"
                ? "A separate identity request."
                : "Back to your own account."}
        </h2>
        <span>Creator studio · a fictional profile and its reputation</span>
      </header>
      <div className="creator-layout">
        <aside className="creator-wall">
          <div className="creator-wall-title">
            <Camera />
            <span>THE CREATOR'S STUDIO</span>
          </div>
          <div className="creator-photo-grid">
            {Array.from({ length: 6 }, (_, i) => (
              <button
                type="button"
                key={i}
                data-post={i}
                aria-label={`View sample portfolio post ${i + 1}`}
                aria-pressed={selectedPost === i}
                onClick={() => setSelectedPost(i)}
              >
                <span>0{i + 1}</span>
                <Image />
              </button>
            ))}
          </div>
          <div className="creator-caption" role="status">
            {selectedPost === null
              ? "Six sample projects · choose a print to inspect."
              : `Portfolio ${selectedPost + 1} / original fictional artwork. No ownership determination is made from this display.`}
          </div>
          <h3>Your studio wall.</h3>
          <p>Six fictional projects, a portfolio and an audience built over time.</p>
          <button type="button" onClick={() => navigate("home")}>
            <UserRound size={17} /> Open creator profile
          </button>
        </aside>
        <div className="creator-phone">
          <div className="creator-phone-top">
            <span>20:20</span>
            <span>DEMO DEVICE</span>
          </div>
          <div className="creator-appbar">
            <button
              type="button"
              aria-label="Return to creator home"
              onClick={() => navigate("home")}
            >
              <ArrowLeft size={19} />
            </button>
            <b>
              {screen === "home"
                ? "Creator profile"
                : screen === "notice"
                  ? "Mail"
                  : screen === "appeal"
                    ? "External appeal"
                    : screen === "settings"
                      ? "Account tools"
                      : screen === "status"
                        ? "Account status"
                        : screen === "emails"
                          ? "Recent emails"
                          : "Session activity"}
            </b>
            <button
              type="button"
              aria-label="Open account tools"
              onClick={() => navigate("settings")}
            >
              <Menu size={20} />
            </button>
          </div>
          <div className="creator-screen" key={screen}>
            {screen === "home" && (
              <>
                <div className="creator-profile">
                  <div className="creator-avatar">
                    <Camera />
                  </div>
                  <div>
                    <b>@studio_demo</b>
                    <small>Illustrator · sample creator</small>
                  </div>
                </div>
                <div className="creator-stats">
                  <span>
                    <b>126</b>Posts
                  </span>
                  <span>
                    <b>8,400</b>Followers
                  </span>
                  <span>
                    <b>310</b>Following
                  </span>
                </div>
                <button
                  type="button"
                  className="creator-notification"
                  onClick={() => navigate("notice")}
                >
                  <Mail />
                  <span>
                    <b>New external notice</b>
                    <small>Copyright claim · unread</small>
                  </span>
                  <i>1</i>
                </button>
                <div className="creator-mini-grid">
                  {Array.from({ length: 6 }, (_, i) => (
                    <button
                      type="button"
                      key={i}
                      data-post={i}
                      aria-label={`View portfolio sample ${i + 1}`}
                      onClick={() => setSelectedPost(i)}
                    >
                      <Image size={20} />
                    </button>
                  ))}
                </div>
                {selectedPost !== null && (
                  <p role="status">Viewing fictional portfolio sample {selectedPost + 1}.</p>
                )}
                <button type="button" onClick={() => navigate("settings")}>
                  <Grid3X3 size={16} /> Account tools
                </button>
              </>
            )}
            {screen === "notice" && (
              <>
                <p className="creator-tag">EXTERNAL MESSAGE / FICTIONAL</p>
                <h3>Copyright review notice</h3>
                <div className="creator-warning">
                  <Clock3 />
                  <span>Claimed deadline: 24 hours</span>
                </div>
                <p>
                  The message claims that your creator profile may be disabled unless you complete
                  an external appeal.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setDetails((v) => !v);
                    if (!details)
                      evidence(
                        "notice-origin",
                        "Notice origin inspected",
                        "The external sender and destination are not the trusted account channel.",
                      );
                  }}
                >
                  {details ? "Hide" : "Inspect"} sender and destination
                </button>
                {details && (
                  <div className="creator-details">
                    Sender: external-appeals.example.invalid
                    <br />
                    Destination: external-review.example.invalid
                    <br />
                    No trusted account confirmation.
                  </div>
                )}
                <button
                  type="button"
                  className="creator-primary"
                  onClick={() => {
                    if (stage === "notice") act("appeal");
                    else navigate("appeal");
                  }}
                >
                  Explore sample appeal
                </button>
                <button type="button" onClick={() => navigate("settings")}>
                  <ShieldCheck /> Open account tools instead
                </button>
              </>
            )}
            {screen === "appeal" && (
              <>
                <p className="creator-tag">TRAINING RECONSTRUCTION / NOT A LOGIN</p>
                <h3>External identity request.</h3>
                <div className="creator-appeal-symbol">
                  <LockKeyhole size={38} />
                </div>
                <p>
                  This fictional flow represents a request for account secrets. No entry fields are
                  provided.
                </p>
                {stage === "appeal" && (
                  <button
                    type="button"
                    className="creator-primary"
                    onClick={() => act("share-sample")}
                  >
                    Model sharing fictional account secret
                  </button>
                )}
                {stage === "disclosed" && (
                  <>
                    <p className="creator-warning">
                      <TriangleAlert /> Another request asks you to authorize account access.
                    </p>
                    <button
                      type="button"
                      className="creator-primary"
                      onClick={() => act("approve-sample")}
                    >
                      Model authorizing fictional access
                    </button>
                  </>
                )}
                {stage === "authorized" && (
                  <p className="creator-warning">Additional fictional session recorded.</p>
                )}
                {stage === "ended" && <p>Request ended.</p>}
                <button type="button" onClick={() => navigate("settings")}>
                  Check independent account tools
                </button>
              </>
            )}
            {screen === "settings" && (
              <>
                <h3>Account tools</h3>
                <p>Separate from the external message.</p>
                {(
                  [
                    { key: "status", title: "Account status", Icon: ShieldCheck },
                    { key: "emails", title: "Recent emails", Icon: Mail },
                    { key: "sessions", title: "Session activity", Icon: LockKeyhole },
                  ] as const
                ).map(({ key, title, Icon }) => (
                  <button
                    className="creator-settings-row"
                    type="button"
                    key={key}
                    onClick={() => navigate(key)}
                  >
                    <Icon size={22} />
                    {title}
                    <span>›</span>
                  </button>
                ))}
              </>
            )}
            {screen === "status" && (
              <>
                <div className="creator-good">
                  <CheckCircle2 size={38} />
                </div>
                <h3>No active strike in this sample.</h3>
                <p>
                  The independently opened fictional record has no matching violation. A missing
                  record in real life is not conclusive proof; use official support when uncertain.
                </p>
                <button type="button" onClick={() => navigate("emails")}>
                  Compare recent emails
                </button>
              </>
            )}
            {screen === "emails" && (
              <>
                <h3>Recent emails</h3>
                <p>Fictional account record / recent 14 days</p>
                <div className="creator-email-record">
                  <Mail />
                  <div>
                    <b>New login notification</b>
                    <small>Yesterday · recorded</small>
                  </div>
                </div>
                <div className="creator-email-record">
                  <Mail />
                  <div>
                    <b>Account activity summary</b>
                    <small>3 days ago · recorded</small>
                  </div>
                </div>
                <div className="creator-warning">
                  <TriangleAlert /> No matching copyright notice in this sample.
                </div>
                <button type="button" onClick={() => navigate("sessions")}>
                  Review sessions
                </button>
              </>
            )}
            {screen === "sessions" && (
              <>
                <h3>Session activity</h3>
                <div className="creator-email-record">
                  <ShieldCheck />
                  <div>
                    <b>Original demo device</b>
                    <small>Existing session</small>
                  </div>
                </div>
                {stage === "authorized" && (
                  <div className="creator-warning">
                    <TriangleAlert /> Additional fictional session · review required
                  </div>
                )}
                <p>
                  {snapshot.session}.{" "}
                  {snapshot.sampleShared
                    ? "Sample secret exposure was recorded; protection and recovery matter."
                    : "No sample secret disclosed."}
                </p>
                <button type="button" onClick={finish}>
                  Review this incident
                </button>
              </>
            )}
          </div>
          <nav className="creator-bottom" aria-label="Fictional device navigation">
            <button type="button" onClick={() => navigate("home")}>
              <UserRound />
              Profile
            </button>
            <button type="button" onClick={() => navigate("notice")}>
              <Mail />
              Inbox
            </button>
            <button type="button" onClick={() => navigate("settings")}>
              <ShieldCheck />
              Account
            </button>
          </nav>
        </div>
        <aside className="creator-notes">
          <p>PERSONAL CASE NOTES</p>
          {!notesOpen && !opened ? (
            <>
              <div className="v2-creator-notebook" aria-hidden="true">
                <i />
                <i />
                <i />
                <i />
              </div>
              <button type="button" onClick={() => setNotesOpen(true)}>
                Open notebook
              </button>
            </>
          ) : (
            <>
              <h3>Identity, not urgency.</h3>
              <div>
                <span>Observations</span>
                <b>{flags.length}/4</b>
              </div>
              <div>
                <span>Sample disclosure</span>
                <b>{snapshot.sampleShared ? "Recorded" : "None"}</b>
              </div>
              <div>
                <span>Account sessions</span>
                <b>{stage === "authorized" ? "2 fictional" : "1 fictional"}</b>
              </div>
            </>
          )}
          <button type="button" onClick={finish}>
            End interaction / review case
          </button>
          <small>
            All content and account data are fictional. Real account settings may differ.
          </small>
        </aside>
      </div>
    </section>
  );
}
