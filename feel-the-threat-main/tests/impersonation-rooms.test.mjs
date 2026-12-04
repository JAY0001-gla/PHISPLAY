import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  LAB,
  moveLabWindow,
  browserTransition,
  browserOutcome,
  invoiceTransition,
  invoiceOutcome,
  invoiceSnapshot,
  INVOICE_AMOUNT,
  creatorTransition,
  creatorOutcome,
  creatorSnapshot,
  note,
  replayEvents,
} from "../src/lib/impersonation-model.ts";
const read = (name) => readFileSync(new URL(`../${name}`, import.meta.url), "utf8");
test("page-contained model clamps all edges; independent model can cross document edges", () => {
  for (const x of [-20, 0, 30, 70, 120])
    for (const y of [-20, 0, 40, 90, 120]) {
      const p = moveLabWindow({ x, y }, false).position;
      assert.ok(p.x >= LAB.left && p.x + LAB.windowWidth <= LAB.right);
      assert.ok(p.y >= LAB.top && p.y + LAB.windowHeight <= LAB.bottom);
    }
  assert.deepEqual(moveLabWindow({ x: 0, y: 0 }, true).position, { x: 0, y: 0 });
  assert.equal(moveLabWindow({ x: 0, y: 0 }, false).blocked, true);
  assert.equal(moveLabWindow({ x: 30, y: 36 }, false).blocked, false);
});
test("boundary model sanitizes invalid coordinates", () => {
  assert.deepEqual(moveLabWindow({ x: NaN, y: Infinity }, false).position, {
    x: LAB.left,
    y: LAB.top,
  });
});
test("browser outcome tracks disclosure, not observed clues", () => {
  assert.equal(browserTransition("forum", "sample-disclosure"), "forum");
  assert.equal(browserTransition("forum", "open"), "window");
  assert.equal(
    browserOutcome(browserTransition("window", "sample-disclosure"), true),
    "Partial Exposure",
  );
  assert.equal(browserOutcome(browserTransition("window", "stop"), true), "Mostly Safe");
  assert.equal(browserOutcome(browserTransition("forum", "stop"), false), "Threat Avoided");
  assert.equal(browserTransition("disclosed", "stop"), "disclosed");
});
test("invoice must be reviewed and prepared before release", () => {
  assert.equal(invoiceTransition("inbox", "release"), "inbox");
  assert.equal(invoiceTransition("review", "release"), "review");
  const review = invoiceTransition("inbox", "review");
  const prepared = invoiceTransition(review, "prepare");
  assert.equal(invoiceSnapshot(prepared).queued, INVOICE_AMOUNT);
  assert.equal(invoiceSnapshot(prepared).committed, 0);
  const released = invoiceTransition(prepared, "release");
  assert.equal(invoiceSnapshot(released).committed, 350000);
  assert.equal(invoiceOutcome(released, true), "Financial Loss Simulated");
});
test("holding a transfer never releases funds and cannot erase an existing release", () => {
  for (const state of ["inbox", "review", "prepared"]) {
    const next = invoiceTransition(state, "hold");
    assert.equal(next, "held");
    assert.equal(invoiceSnapshot(next).committed, 0);
    assert.equal(invoiceTransition(next, "release"), "held");
  }
  assert.equal(invoiceTransition("released", "hold"), "released");
  assert.equal(invoiceOutcome("held", false), "Threat Avoided");
  assert.equal(invoiceOutcome("held", true), "Mostly Safe");
});
test("creator account authorization cannot precede sample disclosure", () => {
  assert.equal(creatorTransition("notice", "approve-sample"), "notice");
  assert.equal(creatorTransition("appeal", "approve-sample"), "appeal");
  const a = creatorTransition("notice", "appeal");
  const d = creatorTransition(a, "share-sample");
  assert.equal(creatorOutcome(d, true), "Partial Exposure");
  assert.equal(creatorSnapshot(d).session, "Original session only");
  const auth = creatorTransition(d, "approve-sample");
  assert.equal(creatorOutcome(auth, true), "Account Compromised");
  assert.equal(creatorSnapshot(auth).session, "Additional fictional session");
  assert.equal(creatorTransition(auth, "stop"), auth);
});
test("creator stopping before disclosure preserves the original account", () => {
  for (const stage of ["notice", "appeal"]) {
    const end = creatorTransition(stage, "stop");
    assert.equal(end, "ended");
    assert.equal(creatorSnapshot(end).sampleShared, false);
    assert.equal(
      creatorOutcome(end, stage === "appeal"),
      stage === "appeal" ? "Mostly Safe" : "Threat Avoided",
    );
  }
  assert.equal(creatorTransition("disclosed", "stop"), "disclosed");
});
test("replay preserves event order and leaves input unchanged", () => {
  const events = [
    note("notice", "arrived", "attacker"),
    note("inspect", "compared"),
    note("complete", "review", "system"),
  ];
  const timeline = replayEvents(events);
  assert.deepEqual(
    timeline.map((e) => e.at),
    ["01", "02", "03"],
  );
  assert.deepEqual(
    timeline.map((e) => e.actor),
    ["attacker", "user", "system"],
  );
  assert.equal("at" in events[0], false);
});
const rooms = [
  [
    "browser-in-browser",
    "BrowserBoundarySimulator",
    ["window-boundary", "parent-dependency", "outer-origin", "trusted-path"],
  ],
  [
    "ceo-email-spoof",
    "CeoInvoiceSimulator",
    ["sender", "approval-bypass", "recipient-change", "independent-confirmation"],
  ],
  [
    "instagram-copyright",
    "CreatorCopyrightSimulator",
    ["notice-origin", "account-status", "recent-emails", "session-review"],
  ],
];
test("dedicated route mappings use the investigation completion contract, with all twelve evidence ids", () => {
  const router = read("src/components/experience/SimulationExperience.tsx");
  const data = read("src/lib/simulation-content.ts");
  for (const [slug, component, flags] of rooms) {
    const room = read(`src/components/experience/simulators/${component}.tsx`);
    assert.match(
      router,
      new RegExp(
        `case "${slug}":\\s*return\\s*\\(?\\s*<${component}\\s+onFlagDiscovered=\\{handleFlagDiscovered\\}\\s+onComplete=\\{handleInvestigationComplete\\}`,
      ),
    );
    assert.match(room, /onComplete\(/);
    const section = data.split(`  "${slug}": {`)[1].split(/^  "[^"\n]+": \{/m)[0];
    assert.match(section, /"totalFlags": 4/);
    for (const id of flags) {
      assert.ok(section.includes(`"id": "${id}"`));
      assert.match(room, new RegExp(`evidence\\(\\s*['"]${id}['"]`));
    }
  }
});
test("new simulators contain no credential collection, external network calls or real payment forms", () => {
  for (const [, component] of rooms) {
    const room = read(`src/components/experience/simulators/${component}.tsx`);
    assert.doesNotMatch(
      room,
      /<input\b|<form\b|<iframe\b|window\.open|\bfetch\(|XMLHttpRequest|sendBeacon|localStorage|https?:\/\//,
    );
    assert.match(room, /fictional|sample|schematic/i);
  }
  const legacy = read("src/components/experience/simulators/PhishingSimulator.tsx");
  assert.doesNotMatch(
    legacy,
    /function (BrowserInBrowserPhish|CeoEmailPhish|InstagramCopyrightPhish)\(/,
  );
});
test("distinct navigation and responsive/reduced motion styles are connected", () => {
  const css = read("src/styles/impersonation-rooms.css");
  assert.match(read("src/styles.css"), /impersonation-rooms\.css/);
  for (const selector of ["boundary-canvas", "invoice-desktop", "creator-phone"])
    assert.ok(css.includes(`.${selector}`));
  assert.match(css, /prefers-reduced-motion/);
  assert.match(css, /max-width:560px/);
  const b = read("src/components/experience/simulators/BrowserBoundarySimulator.tsx");
  assert.match(b, /onPointerMove/);
  assert.match(b, /onKeyDown/);
  assert.match(b, /onPointerCancel/);
  assert.match(b, /Hide.*parent/);
});
