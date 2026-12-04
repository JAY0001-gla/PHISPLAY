import { useState } from "react";
import {
  FileText,
  ShieldAlert,
  ShieldCheck,
  Mail,
  Lock,
  Eye,
  FileCheck,
  X,
  History,
} from "lucide-react";
import type { OutcomeType, ReplayEvent } from "@/lib/simulation-content";
import {
  initialDoc,
  docTransition,
  docSnapshot,
  docOutcome,
  type DocAction,
} from "@/lib/device-room-model";
import { note, replayEvents, type CaseEvent } from "@/lib/impersonation-model";
type Props = {
  onFlagDiscovered: (id: string) => void;
  onComplete: (outcome: OutcomeType, timeline: ReplayEvent[]) => void;
};
export function DocumentTrustSimulator({ onFlagDiscovered, onComplete }: Props) {
  const [s, setS] = useState(initialDoc);
  const [policies, setPolicies] = useState(false);
  const [history, setHistory] = useState<CaseEvent[]>([
    note(
      "Unexpected document received",
      "Inert sample report, no executable attachment.",
      "system",
    ),
  ]);
  const snap = docSnapshot(s);
  const act = (a: DocAction) => {
    const n = docTransition(s, a);
    if (n === s) return;
    setS(n);
    const p = docSnapshot(n);
    setHistory((h) => [
      ...h,
      note(a, `Policy: ${n.policy}; view: ${p.view}; macro state: ${p.macro}.`),
    ]);
    if (a === "inspect") onFlagDiscovered("doc-source");
    if (a === "edit" || a === "model-content") onFlagDiscovered("doc-boundary");
    if (a === "verify" || a === "report") onFlagDiscovered("doc-verify");
  };
  return (
    <section
      className="device-exhibit doc-exhibit v2-doc"
      data-story-phase={s.documentClosed ? "closed" : s.opened ? "document" : "inbox"}
    >
      <header>
        <span>FIELD CASE 27 / DOCUMENT EXECUTION</span>
        <h2>
          {s.documentClosed
            ? "The document is closed."
            : s.opened
              ? "The report opens."
              : "A report in your inbox."}
        </h2>
        <p>Fictional office workstation · inert attachment</p>
      </header>
      <button
        type="button"
        className="v2-doc-policy-button"
        disabled={s.opened || s.documentClosed}
        aria-expanded={policies}
        onClick={() => setPolicies((v) => !v)}
      >
        Compare document security policies
      </button>
      {policies && (
        <div className="doc-policy">
          <Lock />
          <div>
            <b>Compare fictional Office policies</b>
            <p>
              Choose before opening the inert document. This changes only the model, not your
              device.
            </p>
          </div>
          <div className="device-actions">
            <button
              aria-pressed={s.policy === "modern"}
              disabled={s.opened || s.documentClosed}
              onClick={() => act("modern")}
            >
              Modern blocking policy
            </button>
            <button
              aria-pressed={s.policy === "legacy"}
              disabled={s.opened || s.documentClosed}
              onClick={() => act("legacy")}
            >
              Legacy permissive model
            </button>
          </div>
        </div>
      )}
      <div className="doc-workspace">
        <aside className="doc-inbox">
          <Mail />
          <h3>Inbox</h3>
          <div className="doc-envelope">
            <FileText />
            <b>Quarterly report</b>
            <small>Unexpected sample attachment</small>
          </div>
          <button disabled={s.inspected} onClick={() => act("inspect")}>
            Inspect source
          </button>
          {s.inspected && <p>External sender · unverified publisher · embedded content claimed.</p>}
          <button disabled={s.opened || s.documentClosed} onClick={() => act("open")}>
            Open inert preview
          </button>
          <button disabled={s.verified} onClick={() => act("verify")}>
            Check known sender
          </button>
          {s.verified && <p>No expected report in the fictional sender record.</p>}
          <button disabled={s.reported} onClick={() => act("report")}>
            Report and close attachment
          </button>
        </aside>
        <article className="doc-editor">
          <div className="doc-toolbar">
            <FileText size={16} /> Report / demo <span>{snap.view}</span>
            <button
              aria-label="Close sample document"
              disabled={s.documentClosed}
              onClick={() => act("close-document")}
            >
              <X size={16} />
            </button>
          </div>
          <div className="doc-ribbon">
            <span>FILE</span>
            <span>HOME</span>
            <span>REVIEW</span>
            <span>VIEW</span>
          </div>
          {s.opened && !s.documentClosed ? (
            <>
              <div className={`doc-warning ${s.blocked ? "doc-blocked" : s.ran ? "doc-risk" : ""}`}>
                <ShieldAlert />
                <div>
                  <b>
                    {s.policy === "modern"
                      ? "Internet macro protection"
                      : "Legacy policy illustration"}
                  </b>
                  <p>
                    {s.policy === "modern"
                      ? "Executable content blocked by the modeled policy."
                      : "Editing and embedded execution are separate in this model."}
                  </p>
                </div>
              </div>
              <div className="doc-sheet">
                <small>INTERNAL · FICTIONAL</small>
                <h3>Quarterly report</h3>
                <p>Sample project status</p>
                <div className="doc-table">
                  <span>Milestone</span>
                  <span>Status</span>
                  <span>Review</span>
                  <span>Complete</span>
                  <span>Delivery</span>
                  <span>Pending</span>
                </div>
                <p className="doc-stamp">INERT DOCUMENT</p>
              </div>
              <div className="device-actions">
                <button disabled={s.editing} onClick={() => act("edit")}>
                  Model editing mode
                </button>
                <button
                  disabled={s.ran || s.blocked || (s.policy === "legacy" && !s.editing)}
                  onClick={() => act("model-content")}
                >
                  Test embedded-content boundary
                </button>
              </div>
            </>
          ) : (
            <div className="doc-empty">
              <Eye size={42} />
              <p>{s.documentClosed ? "Document closed" : "No document open"}</p>
            </div>
          )}
        </article>
        {(s.opened || s.documentClosed) && (
          <aside className="doc-audit">
            <History />
            <h3>Execution record</h3>
            <b>{snap.macro}</b>
            <p>
              {s.ran
                ? "Hypothetical execution was recorded. Closing does not undo it."
                : "No modeled execution recorded."}
            </p>
            <p>Actual code executed: never.</p>
            <FileCheck />
          </aside>
        )}
      </div>
      <footer className="device-report" aria-live="polite">
        <ShieldCheck />
        <div>
          <b>
            {snap.view} / {snap.macro}
          </b>
          <p>
            Modern Office typically blocks internet-origin macros by default; policies and versions
            vary.
          </p>
        </div>
        <button
          onClick={() => {
            const n = docTransition(s, "finish");
            onComplete(
              docOutcome(n),
              replayEvents([
                ...history,
                note(
                  "Document closed",
                  `Historical modeled execution: ${n.ran ? "yes" : "no"}; actual code executed: no.`,
                  "system",
                ),
              ]),
            );
          }}
        >
          Open reconstruction
        </button>
      </footer>
    </section>
  );
}
