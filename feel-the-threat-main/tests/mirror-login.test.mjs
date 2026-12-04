import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  MIRROR_FLAGS,
  MIRROR_SCENES,
  MIRROR_AFTERMATH,
  mirrorOutcome,
  mirrorEvidenceCount,
} from "../src/lib/mirror-login-model.ts";
const read = (name) => readFileSync(new URL(`../${name}`, import.meta.url), "utf8");
const room = read("src/components/experience/simulators/PhishingSimulator.tsx").split(
  "/* ==================== Browser-in-Browser ==================== */",
)[0];
test("outcome tracks disclosure, not arbitrary clicks or inspection", () => {
  assert.equal(mirrorOutcome(false, false), "Threat Avoided");
  assert.equal(mirrorOutcome(false, true), "Mostly Safe");
  assert.equal(mirrorOutcome(true, true), "Account Compromised");
  assert.equal(mirrorOutcome(true, false), "Account Compromised");
});
test("observation counts deduplicate and ignore unknown evidence", () => {
  assert.equal(mirrorEvidenceCount([]), 0);
  assert.equal(mirrorEvidenceCount(["sender", "sender", "invalid"]), 1);
  assert.equal(mirrorEvidenceCount([...MIRROR_FLAGS]), 7);
});
test("story stages include physical phone, mail, browser and aftermath", () => {
  assert.equal(MIRROR_SCENES.lockscreen.chapter, 1);
  assert.equal(MIRROR_SCENES.inbox.chapter, 2);
  assert.equal(MIRROR_SCENES.email.chapter, 3);
  assert.equal(MIRROR_SCENES.login.chapter, 4);
  assert.equal(MIRROR_SCENES.loading.chapter, 5);
  assert.equal(MIRROR_SCENES.notifications.chapter, 6);
  assert.deepEqual(
    MIRROR_AFTERMATH.map((e) => e.label),
    ["New login detected", "Recovery email changed", "Account locked"],
  );
});
test("original scene implementation connects all seven observations (source integration)", () => {
  for (const flag of MIRROR_FLAGS)
    assert.match(room, new RegExp(`(?:onFlagDiscovered\\?*\\.?\\(|inspect\\()"${flag}"`));
  assert.match(room, /mirrorOutcome\(enteredCreds, visitedPortal\)/);
  assert.match(room, /mirrorOutcome\(false, visitedPortal\)/);
});
test("no credential input or real network submission in Mirror Login (source inspection)", () => {
  assert.doesNotMatch(room, /<input\b|<form\b|\bfetch\(|XMLHttpRequest|sendBeacon|localStorage/);
  assert.match(room, /Use sample account/);
  assert.match(room, /verify-login\.invalid/);
});
test("notification timers depend on stage, not screenOn; teardown exists (source inspection)", () => {
  assert.doesNotMatch(room, /\[stage, screenOn\]/);
  assert.match(room, /const notice = schedule/);
  assert.match(room, /timers\.current\.forEach\(clearTimeout\)/);
  assert.match(room, /finished\.current = true/);
});
