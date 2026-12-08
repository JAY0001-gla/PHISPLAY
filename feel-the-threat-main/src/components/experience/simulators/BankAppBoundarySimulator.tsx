import { useState } from "react";
import {
  Smartphone,
  ShieldCheck,
  ShieldAlert,
  Bell,
  Accessibility,
  Package,
  Landmark,
  Trash2,
  Fingerprint,
} from "lucide-react";
import type { OutcomeType, ReplayEvent } from "@/lib/simulation-content";
import {
  initialApk,
  apkTransition,
  apkSnapshot,
  apkOutcome,
  type ApkAction,
} from "@/lib/device-room-model";
import { note, replayEvents, type CaseEvent } from "@/lib/impersonation-model";
type Props = {
  onFlagDiscovered: (id: string) => void;
  onComplete: (outcome: OutcomeType, timeline: ReplayEvent[]) => void;
};
export function BankAppBoundarySimulator({ onFlagDiscovered, onComplete }: Props) {
  const [s, setS] = useState(initialApk);
  const [access, setAccess] = useState(false);
  const [history, setHistory] = useState<CaseEvent[]>([
    note(
      "Unexpected update notice",
      "Fictional bank update object; no downloadable application.",
      "system",
    ),
  ]);
  const snap = apkSnapshot(s);
  const act = (a: ApkAction) => {
    const n = apkTransition(s, a);
    if (n === s) return;
    setS(n);
    setHistory((h) => [
      ...h,
      note(
        a,
        `App state: ${n.stage}; active modeled grants: ${n.permissions.join(", ") || "none"}; historical grants: ${n.everGranted.join(", ") || "none"}.`,
      ),
    ]);
    if (a === "inspect") onFlagDiscovered("apk-publisher");
    if (a === "verify") onFlagDiscovered("apk-official");
    if (a.startsWith("grant-") || a.startsWith("revoke-") || a === "remove")
      onFlagDiscovered("apk-access");
  };
  const inspectAccess = () => {
    setAccess(true);
    onFlagDiscovered("apk-access");
    setHistory((h) =>
      h.some((e) => e.label === "Permission review")
        ? h
        : [
            ...h,
            note(
              "Permission review",
              "Notification access and accessibility are separate powerful grants.",
            ),
          ],
    );
  };
  return (
    <section className="device-exhibit apk-exhibit v2-apk" data-story-phase={s.stage}>
      <header>
        <span>FIELD CASE 26 / APPLICATION TRUST</span>
        <h2>
          {s.stage === "notice"
            ? "A notification on your phone."
            : s.stage === "review"
              ? "Before installation."
              : s.stage === "installed"
                ? "What did you allow?"
                : "The application record."}
        </h2>
        <p>Fictional Android workspace · no actual application download</p>
      </header>
      <div className="apk-lab">
        <article className="apk-phone">
          <div className="apk-status">
            13:15 <Smartphone size={14} /> TRAINING DEVICE
          </div>
          <div className="apk-home">
            <Landmark size={36} />
            <h3>Demo Bank</h3>
            <small>Mobile workspace</small>
          </div>
          {s.stage === "notice" ? (
            <div className="apk-sheet" key={s.stage}>
              <ShieldAlert />
              <h3>Unexpected security update</h3>
              <p>Unverified attachment claiming to be from your bank.</p>
              <button onClick={() => act("review")}>Review sample object</button>
              <button onClick={() => act("discard")}>Discard notice</button>
            </div>
          ) : s.stage === "review" ? (
            <div className="apk-sheet" key={s.stage}>
              <Package />
              <h3>Package record</h3>
              <p>Bank Update · training package</p>
              <button onClick={() => act("inspect")} disabled={s.inspected}>
                Inspect publisher record
              </button>
              {s.inspected && <p>Publisher not verified. No trusted distribution record.</p>}
              <button onClick={() => act("model-install")} disabled={!s.inspected}>
                Model hypothetical installation
              </button>
              <button onClick={() => act("discard")}>Cancel installation</button>
            </div>
          ) : s.stage === "installed" ? (
            <div className="apk-sheet" key={s.stage}>
              <Fingerprint />
              <h3>Training app installed</h3>
              <p>Special access is still separate. Inspect each grant in the ledger.</p>
              <button onClick={() => act("remove")}>
                <Trash2 size={16} /> Remove sample app
              </button>
            </div>
          ) : (
            <div className="apk-sheet" key={s.stage}>
              <ShieldCheck />
              <h3>{s.stage === "removed" ? "Training app removed" : "Notice discarded"}</h3>
              <p>No active app permissions in this scenario.</p>
            </div>
          )}
        </article>
        <div className="apk-audit">
          <article className="apk-register">
            <Landmark />
            <h3>Independent bank register</h3>
            <button onClick={() => act("verify")} disabled={s.verified}>
              Check official update record
            </button>
            {s.verified && (
              <p>
                No matching update exists in the account record. Actual updates should be checked
                via known official channels.
              </p>
            )}
          </article>
          <article className="apk-permissions">
            <h3>Special access ledger</h3>
            <button onClick={inspectAccess}>Inspect access capabilities</button>
            {(access || snap.installed || s.stage === "removed") &&
              (
                [
                  {
                    key: "notifications",
                    label: "Notification access",
                    Icon: Bell,
                    detail: "May expose notification content, depending on OS and app settings.",
                  },
                  {
                    key: "accessibility",
                    label: "Accessibility service",
                    Icon: Accessibility,
                    detail: "Can enable powerful UI access; capabilities and restrictions vary.",
                  },
                ] as const
              ).map(({ key, label, Icon, detail }) => (
                <div className="apk-permission" key={key}>
                  <Icon />
                  <div>
                    <b>{label}</b>
                    <p>{detail}</p>
                    <small>{s.permissions.includes(key) ? "Active in model" : "Not granted"}</small>
                  </div>
                  <button
                    disabled={!snap.installed}
                    aria-pressed={s.permissions.includes(key)}
                    onClick={() =>
                      act(`${s.permissions.includes(key) ? "revoke" : "grant"}-${key}` as ApkAction)
                    }
                  >
                    {s.permissions.includes(key) ? "Revoke" : "Model grant"}
                  </button>
                </div>
              ))}
          </article>
        </div>
      </div>
      <footer className="device-report" aria-live="polite">
        <ShieldCheck />
        <div>
          <b>
            {snap.installed ? "Installed in model" : "No installed sample app"} ·{" "}
            {s.permissions.length} active grants
          </b>
          <p>
            {snap.historical} distinct historical permission grants. No actual device access or
            transaction occurred.
          </p>
        </div>
        <button
          onClick={() =>
            onComplete(
              apkOutcome(s),
              replayEvents([
                ...history,
                note(
                  "Final app audit",
                  `Installed: ${snap.installed}; historical grants: ${s.everGranted.join(", ") || "none"}; actual cash out ₹0.`,
                  "system",
                ),
              ]),
            )
          }
        >
          Open app audit
        </button>
      </footer>
    </section>
  );
}
