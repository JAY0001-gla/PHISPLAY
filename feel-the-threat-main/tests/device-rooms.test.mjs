import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  initialShare,
  shareTransition,
  shareSnapshot,
  shareOutcome,
  initialApk,
  apkTransition,
  apkSnapshot,
  apkOutcome,
  initialDoc,
  docTransition,
  docSnapshot,
  docOutcome,
  initialUsb,
  usbTransition,
  usbSnapshot,
  usbOutcome,
} from "../src/lib/device-room-model.ts";
const walk = (transition, state, ...actions) => actions.reduce(transition, state);
const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");
test("single-window share does not expose private window; full-display share does", () => {
  const s = walk(shareTransition, initialShare, "inspect", "share-window", "private");
  assert.equal(shareSnapshot(s).visible, "support");
  assert.equal(s.privateSeen, false);
  const n = shareTransition(s, "share-display");
  assert.equal(shareSnapshot(n).visible, "private");
  assert.equal(n.privateSeen, true);
  assert.equal(shareOutcome(n), "Partial Exposure");
});
test("view and control grants are separate, and termination preserves history", () => {
  const s = walk(
    shareTransition,
    initialShare,
    "inspect",
    "share-display",
    "grant-control",
    "private",
    "revoke-control",
    "stop",
  );
  assert.equal(s.control, false);
  assert.equal(shareSnapshot(s).visible, "nothing");
  assert.ok(s.everControl && s.privateSeen);
  assert.equal(shareTransition(s, "share-display"), s);
  assert.equal(shareOutcome(s), "Partial Exposure");
});
test("sharing refusal blocks subsequent grants; no financial loss is inferred", () => {
  const s = walk(
    shareTransition,
    initialShare,
    "stop",
    "inspect",
    "share-display",
    "grant-control",
  );
  assert.equal(s.everShared, false);
  assert.equal(shareSnapshot(s).cashOut, 0);
  assert.equal(shareOutcome(s), "Threat Avoided");
  assert.equal(shareTransition(initialShare, "share-window"), initialShare);
});
test("app install requires review and provenance inspection; permission requests cannot precede install", () => {
  assert.equal(apkTransition(initialApk, "model-install"), initialApk);
  assert.equal(apkTransition(initialApk, "grant-accessibility"), initialApk);
  const s = walk(apkTransition, initialApk, "review", "inspect", "model-install");
  assert.equal(apkSnapshot(s).installed, true);
  assert.deepEqual(s.permissions, []);
  assert.equal(apkOutcome(s), "Partial Exposure");
});
test("app permissions can be granted independently; revocation and removal retain history", () => {
  const s = walk(
    apkTransition,
    initialApk,
    "review",
    "inspect",
    "model-install",
    "grant-notifications",
    "grant-accessibility",
    "revoke-notifications",
  );
  assert.deepEqual(s.permissions, ["accessibility"]);
  const n = apkTransition(s, "remove");
  assert.deepEqual(n.permissions, []);
  assert.equal(apkSnapshot(n).historical, 2);
  assert.equal(apkOutcome(n), "High Risk");
  assert.equal(apkTransition(n, "grant-accessibility"), n);
  assert.equal(apkSnapshot(n).cashOut, 0);
});
test("discarded app cannot be installed or granted access", () => {
  const s = walk(
    apkTransition,
    initialApk,
    "review",
    "discard",
    "inspect",
    "model-install",
    "grant-notifications",
  );
  assert.equal(s.stage, "discarded");
  assert.equal(s.everInstalled, false);
  assert.equal(s.everGranted.length, 0);
});
test("modern policy blocks modeled macro execution even after editing", () => {
  const s = walk(docTransition, initialDoc, "open", "edit", "model-content");
  assert.equal(s.blocked, true);
  assert.equal(s.ran, false);
  assert.equal(docSnapshot(s).actualCodeExecuted, false);
  assert.equal(docOutcome(s), "Mostly Safe");
  assert.equal(docTransition(s, "legacy"), s);
});
test("legacy document editing is not execution; historical hypothetical execution persists", () => {
  const s = walk(docTransition, initialDoc, "legacy", "open", "edit");
  assert.equal(s.ran, false);
  const n = walk(docTransition, s, "model-content", "close-document", "report");
  assert.equal(n.ran, true);
  assert.equal(docSnapshot(n).view, "Closed");
  assert.equal(docOutcome(n), "High Risk");
  assert.equal(docSnapshot(n).actualCodeExecuted, false);
  assert.equal(docTransition(n, "open"), n);
});
test("USB recognition is separate from connection and managed policy denies unknown device", () => {
  const s = usbTransition(initialUsb, "connect");
  assert.equal(s.recognized, false);
  assert.equal(s.allowed, false);
  const n = usbTransition(s, "recognize");
  assert.equal(n.recognized, true);
  assert.equal(n.allowed, false);
  assert.equal(usbOutcome(n), "Mostly Safe");
  assert.equal(usbTransition(n, "unrestricted"), n);
});
test("USB unrestricted comparison retains historical grant after removal; reporting prevents connection", () => {
  const s = walk(usbTransition, initialUsb, "unrestricted", "connect", "recognize", "disconnect");
  assert.equal(s.allowed, false);
  assert.equal(s.everAllowed, true);
  assert.equal(usbOutcome(s), "High Risk");
  assert.equal(usbSnapshot(s).actualDeviceAccess, false);
  assert.equal(usbTransition(s, "connect"), s);
  const n = usbTransition(initialUsb, "report");
  assert.equal(usbTransition(n, "connect"), n);
  assert.equal(usbOutcome(n), "Threat Avoided");
});
const rooms = [
  [
    "screenshare-support",
    "ScreenBoundarySimulator",
    ["share-scope", "share-private", "share-stop"],
  ],
  ["fake-apk", "BankAppBoundarySimulator", ["apk-publisher", "apk-official", "apk-access"]],
  ["macro-doc", "DocumentTrustSimulator", ["doc-source", "doc-boundary", "doc-verify"]],
  ["malicious-usb", "PeripheralTrustSimulator", ["usb-origin", "usb-class", "usb-policy"]],
];
test("all four room routes use dedicated investigations, matching evidence IDs and debriefs", () => {
  const route = read("src/components/experience/SimulationExperience.tsx"),
    data = read("src/lib/simulation-content.ts"),
    debrief = read("src/components/experience/DebriefSystem.tsx");
  for (const [slug, comp, flags] of rooms) {
    const ui = read(`src/components/experience/simulators/${comp}.tsx`);
    assert.match(
      route,
      new RegExp(
        `case "${slug}":\\s*return\\s*\\(?\\s*<${comp}\\s+onFlagDiscovered=\\{handleFlagDiscovered\\}\\s+onComplete=\\{handleInvestigationComplete\\}`,
      ),
    );
    const block = data.split(`  "${slug}": {`)[1].split(/^  "[^"\n]+": \{/m)[0];
    assert.ok(block.includes('"totalFlags": 3'));
    for (const id of flags) {
      assert.ok(block.includes(`"id": "${id}"`));
      assert.ok(ui.includes(`'${id}'`) || ui.includes(`"${id}"`));
    }
    assert.ok(debrief.includes(`sim.slug === "${slug}"`));
    assert.match(ui, /onComplete\(/);
  }
  assert.doesNotMatch(route, /<(?:PaymentSimulator|MalwareSimulator)\b/);
});
test("device exhibits have distinct layouts, reduced motion, and no actual device or execution APIs", () => {
  for (const [, comp] of rooms) {
    const ui = read(`src/components/experience/simulators/${comp}.tsx`);
    assert.doesNotMatch(
      ui,
      /<input\b|<form\b|<iframe\b|window\.open|\bfetch\(|XMLHttpRequest|sendBeacon|localStorage|https?:\/\/|document\.cookie|navigator\.|WebSocket|\beval\(|new Function|showOpenFilePicker|\.download/,
    );
    assert.match(ui, /fictional|sample|schematic/i);
  }
  const css = read("src/styles/device-rooms.css");
  for (const x of ["share-dual", "apk-lab", "doc-workspace", "usb-workbench"])
    assert.ok(css.includes("." + x));
  assert.match(css, /prefers-reduced-motion/);
  assert.match(read("src/styles.css"), /device-rooms\.css/);
});
test("reachable model states preserve exposure history and closure is irreversible", () => {
  for (const [initial, t, actions, validate] of [
    [
      initialShare,
      shareTransition,
      [
        "inspect",
        "verify",
        "support",
        "orders",
        "private",
        "share-window",
        "share-display",
        "grant-control",
        "revoke-control",
        "stop",
        "finish",
      ],
      (s, n) => {
        assert.ok(!s.privateSeen || n.privateSeen);
        assert.ok(!s.everControl || n.everControl);
        assert.ok(!n.control || n.mode === "display");
        if (n.ended) assert.equal(n.mode, "none");
      },
    ],
    [
      initialApk,
      apkTransition,
      [
        "inspect",
        "verify",
        "review",
        "model-install",
        "grant-notifications",
        "grant-accessibility",
        "revoke-notifications",
        "revoke-accessibility",
        "remove",
        "discard",
        "finish",
      ],
      (s, n) => {
        assert.ok(s.everGranted.every((p) => n.everGranted.includes(p)));
        if (n.stage !== "installed") assert.equal(n.permissions.length, 0);
      },
    ],
    [
      initialDoc,
      docTransition,
      [
        "modern",
        "legacy",
        "open",
        "inspect",
        "verify",
        "edit",
        "model-content",
        "close-document",
        "report",
        "finish",
      ],
      (s, n) => {
        assert.ok(!s.ran || n.ran);
        if (n.policy === "modern") assert.equal(n.ran, false);
        if (s.documentClosed) assert.equal(n.editing, false);
      },
    ],
    [
      initialUsb,
      usbTransition,
      [
        "managed",
        "unrestricted",
        "inspect",
        "connect",
        "recognize",
        "disconnect",
        "report",
        "finish",
      ],
      (s, n) => {
        assert.ok(!s.everAllowed || n.everAllowed);
        if (!n.connected || n.policy === "managed") assert.equal(n.allowed, false);
      },
    ],
  ]) {
    const seen = new Set(),
      q = [initial];
    while (q.length) {
      const s = q.shift(),
        key = JSON.stringify(s);
      if (seen.has(key)) continue;
      seen.add(key);
      for (const a of actions) {
        const n = t(s, a);
        validate(s, n);
        if (s.closed) assert.equal(n, s);
        if (!seen.has(JSON.stringify(n))) q.push(n);
      }
    }
    assert.ok(seen.size > 10);
  }
});
test("all 28 original catalogue entries now have investigation content and explicit dispatch, with explicit catalogue dispatch", () => {
  const catalogue = read("src/lib/attacks-data.ts")
    .split("export const ATTACKS: Attack[] = [")[1]
    .split("\n];")[0];
  const slugs = [...catalogue.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]);
  assert.equal(slugs.length, 28);
  assert.equal(new Set(slugs).size, 28);
  const data = read("src/lib/simulation-content.ts"),
    route = read("src/components/experience/SimulationExperience.tsx");
  for (const slug of slugs) {
    const block = data.split(`  "${slug}": {`)[1]?.split(/^  "[^"\n]+": \{/m)[0];
    assert.ok(block, slug);
    assert.match(block, /"?investigation"?\s*:/, slug);
    assert.ok(route.includes(`case "${slug}":`), slug);
  }
});
