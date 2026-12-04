import { useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Blocks,
  Globe,
  Layers,
  Maximize2,
  MousePointer2,
  ShieldCheck,
  X,
} from "lucide-react";
import {
  browserTransition,
  browserOutcome,
  moveLabWindow,
  note,
  replayEvents,
  type BrowserStage,
  type CaseEvent,
  type Point,
} from "@/lib/impersonation-model";
import type { OutcomeType, ReplayEvent } from "@/lib/simulation-content";

type Props = {
  onFlagDiscovered: (id: string) => void;
  onComplete: (outcome: OutcomeType, timeline: ReplayEvent[]) => void;
};
export function BrowserBoundarySimulator({ onFlagDiscovered, onComplete }: Props) {
  const [stage, setStage] = useState<BrowserStage>("forum");
  const [mode, setMode] = useState<"page" | "independent">("page");
  const [position, setPosition] = useState<Point>({ x: 30, y: 36 });
  const [minimized, setMinimized] = useState(false);
  const [inspected, setInspected] = useState<string[]>([]);
  const [message, setMessage] = useState(
    "Explore the developer resource. The window experiment unlocks after opening the sample request.",
  );
  const [events, setEvents] = useState<CaseEvent[]>([
    note(
      "Developer resource",
      "A fictional developer hub asks for identity verification.",
      "attacker",
    ),
  ]);
  const canvas = useRef<HTMLDivElement>(null);
  const seen = useRef(new Set<string>());
  const drag = useRef<{ x: number; y: number; start: Point } | null>(null);
  const opened = useRef(false);
  function record(label: string, detail: string) {
    setEvents((old) => [...old, note(label, detail)]);
  }
  function evidence(id: string, label: string, detail: string) {
    if (seen.current.has(id)) return;
    seen.current.add(id);
    setInspected((old) => [...old, id]);
    onFlagDiscovered(id);
    record(label, detail);
  }
  function open() {
    if (stage !== "forum") return;
    opened.current = true;
    setStage(browserTransition(stage, "open"));
    record("Opened sample request", "Opened the local schematic window experiment.");
    setMessage(
      "Move the diagram with the handle or arrow controls. Compare its behavior with the independent-window model.",
    );
  }
  function move(target: Point) {
    if (minimized && mode === "page") {
      setMessage("Restore the parent to move the page-contained object.");
      return;
    }
    const result = moveLabWindow(target, mode === "independent");
    setPosition(result.position);
    if (result.blocked && mode === "page") {
      evidence(
        "window-boundary",
        "Window boundary observed",
        "Page-contained diagram stopped at the document edge.",
      );
      setMessage(
        "The page-contained object cannot move beyond the document in this model. A boundary clue is not proof of legitimacy.",
      );
    } else if (mode === "independent") {
      setMessage(
        "Independent-window model can overlap the outer diagram. Real OS and browser restrictions vary.",
      );
    }
  }
  function toggleParent() {
    setMinimized((v) => !v);
    if (!minimized && mode === "page")
      evidence(
        "parent-dependency",
        "Parent visibility inspected",
        "The page object disappeared when its parent was hidden.",
      );
    setMessage(!minimized ? "Parent hidden. Compare the two model types." : "Parent restored.");
  }
  function finish(disclose = false) {
    const next = browserTransition(stage, disclose ? "sample-disclosure" : "stop");
    if (next === stage) return;
    setStage(next);
    onComplete(
      browserOutcome(next, opened.current),
      replayEvents([
        ...events,
        note(
          disclose ? "Sample disclosure selected" : "Left the suspicious flow",
          disclose
            ? "A fictional disclosure was selected; no password or account was collected."
            : "Visitor ended the request before sharing anything.",
        ),
        note("Reconstruction", "No real authentication or session was created.", "system"),
      ]),
    );
  }
  return (
    <section
      className="boundary-room v2-boundary"
      data-story-phase={stage}
      aria-label="Browser-in-Browser investigation"
    >
      <header className="boundary-mast">
        <div>
          <p>EXHIBIT 07 / WINDOW TRUST</p>
          <h2>{stage === "forum" ? "A developer resource." : "Where does the window end?"}</h2>
          <span>Developer workstation · local schematic</span>
        </div>
        <Blocks aria-hidden="true" />
      </header>
      <div className="boundary-workbench">
        <div className="boundary-browser">
          <div className="boundary-toolbar">
            <Globe size={17} />
            <span>developer-hub.example.invalid</span>
            <button
              type="button"
              onClick={() => {
                evidence(
                  "outer-origin",
                  "Outer origin checked",
                  "The containing document is the fictional developer hub, not the identity provider.",
                );
                setMessage(
                  "Inspect the actual browser origin, not a string printed inside a page.",
                );
              }}
            >
              <ShieldCheck size={16} /> Inspect origin
            </button>
          </div>
          <div className="boundary-canvas" ref={canvas}>
            <div className="boundary-parent" data-hidden={minimized} inert={minimized}>
              <span>DOCUMENT / PAGE CONTENT</span>
              <div className="boundary-resource">
                <Blocks />
                <b>Interface toolkit</b>
                <small>Documentation · sample package</small>
                {stage === "forum" && (
                  <button type="button" onClick={open}>
                    Explore access request <ArrowRight size={15} />
                  </button>
                )}
              </div>
            </div>
            {stage === "window" && (!minimized || mode === "independent") && (
              <div
                className="boundary-window"
                style={{ left: `${position.x}%`, top: `${position.y}%` }}
                data-mode={mode}
              >
                <button
                  type="button"
                  className="boundary-handle"
                  aria-label="Move schematic window with arrow keys"
                  onPointerDown={(e) => {
                    drag.current = { x: e.clientX, y: e.clientY, start: position };
                    e.currentTarget.setPointerCapture(e.pointerId);
                  }}
                  onPointerMove={(e) => {
                    if (!drag.current || !canvas.current) return;
                    const r = canvas.current.getBoundingClientRect();
                    move({
                      x: drag.current.start.x + ((e.clientX - drag.current.x) / r.width) * 100,
                      y: drag.current.start.y + ((e.clientY - drag.current.y) / r.height) * 100,
                    });
                  }}
                  onPointerUp={() => {
                    drag.current = null;
                  }}
                  onPointerCancel={() => {
                    drag.current = null;
                  }}
                  onLostPointerCapture={() => {
                    drag.current = null;
                  }}
                  onKeyDown={(e) => {
                    const steps: Record<string, Point> = {
                      ArrowLeft: { x: -10, y: 0 },
                      ArrowRight: { x: 10, y: 0 },
                      ArrowUp: { x: 0, y: -10 },
                      ArrowDown: { x: 0, y: 10 },
                    };
                    if (steps[e.key]) {
                      e.preventDefault();
                      move({ x: position.x + steps[e.key].x, y: position.y + steps[e.key].y });
                    }
                  }}
                >
                  <MousePointer2 size={15} />
                  <span>{mode === "page" ? "Page object" : "Independent model"}</span>
                  <Maximize2 size={13} />
                </button>
                <div>
                  <Layers size={24} />
                  <strong>Identity request</strong>
                  <small>SCHEMATIC ONLY · no login form</small>
                </div>
              </div>
            )}
          </div>
          {stage === "window" && (
            <div className="boundary-controls">
              <button
                type="button"
                aria-pressed={mode === "page"}
                onClick={() => {
                  setMode("page");
                  setPosition({ x: 30, y: 36 });
                  setMessage("Page-contained model selected.");
                }}
              >
                Page object
              </button>
              <button
                type="button"
                aria-pressed={mode === "independent"}
                onClick={() => {
                  setMode("independent");
                  setPosition({ x: 30, y: 36 });
                  record(
                    "Compared independent model",
                    "Compared page-contained and independent schematic windows.",
                  );
                }}
              >
                Independent model
              </button>
              <button type="button" onClick={toggleParent}>
                {minimized ? "Restore" : "Hide"} parent
              </button>
              <button
                type="button"
                disabled={minimized && mode === "page"}
                onClick={() => move({ x: 0, y: position.y })}
              >
                <ArrowLeft size={15} /> Test left edge
              </button>
              <button
                type="button"
                disabled={minimized && mode === "page"}
                onClick={() => move({ x: 100, y: position.y })}
              >
                Test right edge <ArrowRight size={15} />
              </button>
            </div>
          )}
        </div>
        <aside className="boundary-evidence">
          <p>OBSERVATION / {inspected.length} OF 4</p>
          <h3>{stage === "forum" ? "Workstation notes." : "Compare the window models."}</h3>
          {stage === "forum" && (
            <div className="v2-developer-note" aria-hidden="true">
              <Globe size={35} />
              <i />
              <i />
              <i />
            </div>
          )}
          <div role="status">{message}</div>
          <button
            type="button"
            onClick={() => {
              evidence(
                "trusted-path",
                "Trusted path considered",
                "A known bookmark and origin-bound passkey offer independent protection.",
              );
              setMessage(
                "Use a trusted bookmark or known app. Passkeys bind authentication to an origin; a diagram cannot establish legitimacy.",
              );
            }}
          >
            <ShieldCheck size={18} /> Inspect trusted sign-in path
          </button>
          <p>
            These are simplified models. A real popup can have movement restrictions, and a fake
            interface can imitate many cues. No single visual test is conclusive.
          </p>
        </aside>
      </div>
      <footer className="boundary-actions">
        <button type="button" onClick={() => finish()}>
          <X size={17} /> Leave request / review findings
        </button>
        {stage === "window" && (
          <button type="button" className="boundary-risk" onClick={() => finish(true)}>
            Model sharing a sample secret
          </button>
        )}
      </footer>
    </section>
  );
}
