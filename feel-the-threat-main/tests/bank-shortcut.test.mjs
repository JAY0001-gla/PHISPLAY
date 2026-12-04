import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import {
  advanceBank,
  bankOutcome,
  bankSnapshot,
  bankTimeline,
  BANK_BALANCE,
} from "../src/lib/kyc-model.ts";
import {
  EMPTY_SHORTCUT,
  shortcutAdvance,
  shortcutOutcome,
  shortcutAccess,
  shortcutTimeline,
} from "../src/lib/shortcut-model.ts";
const read = (f) => readFileSync(new URL("../" + f, import.meta.url), "utf8");
const sim = (f) => read("src/components/experience/simulators/" + f + ".tsx");
test("bank: every stop point yields the corresponding distinct exposure, with no invented debit", () => {
  const levels = ["none", "opened", "customer-id", "identity", "device"];
  const expected = [
    "Threat Avoided",
    "Mostly Safe",
    "Partial Exposure",
    "Partial Exposure",
    "Account Compromised",
  ];
  let state = "none";
  for (const [i, level] of levels.entries()) {
    state = advanceBank(state, level);
    assert.equal(state, level);
    assert.equal(bankOutcome(state), expected[i]);
    const snap = bankSnapshot(state);
    assert.equal(snap.balance, BANK_BALANCE);
    assert.equal(snap.transfer, "No transfer demonstrated");
    assert.equal(snap.device.includes("Unrecognized"), level === "device");
  }
});
test("bank: out-of-order grants and backwards moves cannot fabricate or erase exposure", () => {
  assert.equal(advanceBank("none", "device"), "none");
  assert.equal(advanceBank("identity", "opened"), "identity");
  assert.equal(advanceBank("device", "none"), "device");
  assert.equal(advanceBank("identity", "identity"), "identity");
});
test("bank: replay contains only the reached authorization steps", () => {
  for (const state of ["none", "opened", "customer-id", "identity", "device"])
    for (const checked of [true, false]) {
      const t = bankTimeline(state, checked);
      assert.equal(
        t.some((e) => e.label === "Device authorization"),
        state === "device",
      );
      assert.equal(
        t.some((e) => e.label === "Independent bank check"),
        checked,
      );
      assert.equal(
        t.some((e) => e.label === "Identity information"),
        ["identity", "device"].includes(state),
      );
      assert.equal(
        t.some((e) => e.label === "Customer identifier"),
        ["customer-id", "identity", "device"].includes(state),
      );
      assert.doesNotMatch(t.map((e) => e.label).join(" "), /Funds Drained|Transfer Completed/);
    }
});
test("bank: UI connects evidence, independent app, safe exit and controlled values", () => {
  const s = sim("KycSimulator");
  for (const level of ["opened", "customer-id", "identity", "device"])
    assert.ok(s.includes(`advance("${level}")`));
  for (const flag of ["sms", "link", "otp"]) assert.ok(s.includes(`inspect("${flag}")`));
  assert.match(s, /bankOutcome\(exposure.current\)/);
  assert.match(s, /bankTimeline\(exposure.current, checked\)/);
  assert.match(s, /setStage\("bank-check"\)/);
  assert.match(s, /\[\s*"status",\s*"devices",\s*"activity"\s*,?\s*\]/);
  assert.match(s, /return \(\) => clearTimeout\(t\)/);
  assert.match(s, /return \(\) => clearInterval\(t\)/);
  assert.doesNotMatch(s, /<input\b|<form\b|\bfetch\(|1800-202-6161/);
  assert.match(s, /aria-pressed=\{\s*view\s*===\s*tab\s*\}/);
});
test("shortcut: no account grant before device permission; device permission requires launch", () => {
  assert.deepEqual(shortcutAdvance(EMPTY_SHORTCUT, "account"), EMPTY_SHORTCUT);
  assert.deepEqual(shortcutAdvance(EMPTY_SHORTCUT, "device"), EMPTY_SHORTCUT);
  const launch = shortcutAdvance(EMPTY_SHORTCUT, "launch");
  assert.deepEqual(shortcutAdvance(launch, "account"), launch);
  const device = shortcutAdvance(launch, "device");
  const account = shortcutAdvance(device, "account");
  assert.deepEqual(account, { launched: true, device: true, account: true });
  assert.deepEqual(EMPTY_SHORTCUT, { launched: false, device: false, account: false });
});
test("shortcut: refusals preserve prior exposure and permissions remain distinct", () => {
  const launch = shortcutAdvance(EMPTY_SHORTCUT, "launch");
  const device = shortcutAdvance(launch, "device");
  const account = shortcutAdvance(device, "account");
  for (const [state, outcome, grants] of [
    [EMPTY_SHORTCUT, "Threat Avoided", 0],
    [launch, "Partial Exposure", 1],
    [device, "Partial Exposure", 2],
    [account, "Account Compromised", 5],
  ]) {
    assert.equal(shortcutOutcome(state), outcome);
    assert.equal(shortcutAccess(state).filter((r) => r.exposed).length, grants);
  }
});
test("shortcut: recorded choices do not claim unapproved grants or data theft", () => {
  const t = shortcutTimeline(["Discarded the sample download"], EMPTY_SHORTCUT);
  assert.equal(t[1].label, "Discarded the sample download");
  assert.match(t.at(-1).detail, /Mail read access: Not granted/);
  assert.doesNotMatch(t.map((x) => x.label).join(" "), /Account Linked|Access Exploited/);
});
test("shortcut: all four installer refusals end at reconstruction; grants and evidence independent", () => {
  const s = sim("RecruiterShortcutSimulator");
  for (const text of [
    "Discarded the sample download",
    "Cancelled the unidentified-developer prompt",
    "Denied screen and control permissions",
    "Denied the sample account grant",
  ])
    assert.match(s, new RegExp(`log\\("${text}"\\);\\s*go\\("reconstruction"\\)`));
  for (const action of ["launch", "device", "account"]) assert.ok(s.includes(`grant("${action}")`));
  for (const flag of ["permissions", "oauth-scope"]) assert.ok(s.includes(`discover("${flag}")`));
  assert.match(s, /shortcutOutcome\(exposure.current\)/);
  assert.match(s, /shortcutTimeline\(choices, exposure.current\)/);
  assert.match(s, /shortcutAccess\(exposure\)/);
  assert.doesNotMatch(s, /<input\b|<form\b|\bfetch\(|pravatar\.cc|setTimeout\(\(\) => go/);
});
test("shortcut: local avatars exist; ten original stages and sample reply selector retained", () => {
  const s = sim("RecruiterShortcutSimulator");
  for (const stage of [
    "opportunity",
    "conversation",
    "invitation",
    "interview",
    "offer",
    "onboarding",
    "tool",
    "install",
    "breach",
    "reconstruction",
  ])
    assert.ok(s.includes(`stage === "${stage}"`));
  for (const f of ["shortcut-recruiter.svg", "shortcut-interviewer.svg"])
    assert.ok(existsSync(new URL("../public/room-assets/" + f, import.meta.url)));
  assert.match(s, /<select\s+aria-label="Choose a fictional reply"/);
  assert.match(s, /Continue to onboarding/);
});
test("shared debrief guidance and room-specific styling wired; unsubstantiated case count removed", () => {
  const d = read("src/components/experience/DebriefSystem.tsx");
  for (const id of ["account-under-review", "recruiter-shortcut"])
    assert.ok(d.includes(`sim.slug === "${id}"`));
  assert.match(read("src/styles.css"), /bank-shortcut\.css/);
  assert.doesNotMatch(read("src/lib/briefings-data.ts"), /OPERATION: FREEZE FRAME|15,000 accounts/);
});
