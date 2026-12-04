import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { arrestOutcome, ARREST_AMOUNT } from "../src/lib/digital-arrest-model.ts";
import { recruiterOutcome } from "../src/lib/fake-recruiter-model.ts";
import {
  deliveryOutcome,
  matchesOrder,
  ORDER_RECORD,
  CLAIMED_TRACKING,
} from "../src/lib/delivery-model.ts";
const read = (file) => readFileSync(new URL("../" + file, import.meta.url), "utf8");
const sim = (name) => read("src/components/experience/simulators/" + name + ".tsx");
test("arrest financial outcome depends on transfer, not answering or inspecting", () => {
  assert.equal(arrestOutcome("none"), "Threat Avoided");
  assert.equal(arrestOutcome("committed"), "Financial Loss Simulated");
  assert.equal(ARREST_AMOUNT, 150000);
});
test("arrest independent channel, payment commitment and teardown are connected in source", () => {
  const s = sim("DeepfakeSimulator");
  assert.match(s, /setStage\("verification"\)/);
  assert.match(s, /transfer.current = "committed"/);
  assert.match(s, /arrestOutcome\(transfer.current\)/);
  assert.match(s, /return \(\) => clearTimeout\(timer\)/);
  assert.match(s, /Open public advisory/);
  assert.match(s, /Preserve call record/);
  for (const f of ["caller", "fake_formatting", "isolation", "payment"])
    assert.match(s, new RegExp(`inspect\\("${f}"`));
});
test("recruiter outcomes separate tool execution from account authorization", () => {
  assert.equal(recruiterOutcome("none"), "Threat Avoided");
  assert.equal(recruiterOutcome("sample-tool"), "Partial Exposure");
  assert.equal(recruiterOutcome("sample-account"), "Account Compromised");
});
test("recruiter independent register and exposure states are wired; no remote assets", () => {
  const s = sim("FakeRecruiterSimulator");
  assert.match(s, /exposure.current = "sample-tool"/);
  assert.match(s, /exposure.current = "sample-account"/);
  assert.match(s, /recruiterOutcome\(exposure.current\)/);
  assert.match(s, /Check fictional vacancy register/);
  assert.match(s, /Withdraw application & review/);
  assert.doesNotMatch(s, /https?:\/\/|<input\b|<form\b|\bfetch\(/);
  for (const f of ["salary", "executable", "sso"]) assert.match(s, new RegExp(`inspect\\("${f}"`));
});
test("delivery outcomes distinguish link click from payment submission", () => {
  assert.equal(deliveryOutcome(false, false), "Threat Avoided");
  assert.equal(deliveryOutcome(true, false), "Mostly Safe");
  assert.equal(deliveryOutcome(true, true), "Financial Loss Simulated");
  assert.equal(deliveryOutcome(false, true), "Financial Loss Simulated");
});
test("delivery record mismatch and correct reference", () => {
  assert.equal(matchesOrder(CLAIMED_TRACKING), false);
  assert.equal(matchesOrder(ORDER_RECORD.tracking), true);
  assert.equal(ORDER_RECORD.balance, 0);
});
test("delivery actual source connects order comparison and preserves aftermath until visitor finishes", () => {
  const s = sim("PackageDeliverySimulator");
  assert.match(s, /matchesOrder\(CLAIMED_TRACKING\)/);
  assert.match(s, /deliveryOutcome\(opened.current, submitted.current\)/);
  assert.match(s, /Review simulated card incident/);
  assert.match(s, /onFinish=\{finish\}/);
  assert.match(s, /if \(holdTimer\) clearTimeout\(holdTimer\)/);
  assert.doesNotMatch(s, /<input\b|<form\b|\bfetch\(/);
  for (const f of ["sms", "url", "pressure", "fee"])
    assert.match(s, new RegExp(`inspect\\("${f}"`));
});
test("case-specific guidance is connected to all three debriefs", () => {
  const s = read("src/components/experience/DebriefSystem.tsx");
  for (const id of ["digital-arrest", "fake-recruiter", "awaiting-delivery"])
    assert.ok(s.includes(`sim.slug === "${id}"`));
  assert.match(s, /caseGuidance.summary/);
});
