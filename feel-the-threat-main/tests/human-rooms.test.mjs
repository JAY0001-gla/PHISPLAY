import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, statSync } from "node:fs";
import {
  initialVoice,
  voiceTransition,
  voiceOutcome,
  voiceSnapshot,
  initialVideo,
  videoTransition,
  videoOutcome,
  videoSnapshot,
  initialOtp,
  otpTransition,
  otpOutcome,
  otpSnapshot,
  initialUtility,
  utilityTransition,
  utilityOutcome,
  utilitySnapshot,
  initialSupport,
  supportTransition,
  supportOutcome,
  supportSnapshot,
} from "../src/lib/human-room-model.ts";
const walk = (transition, initial, ...actions) => actions.reduce(transition, initial);
const read = (name) => readFileSync(new URL(`../${name}`, import.meta.url), "utf8");
test("voice refusal and callback do not move funds; no payment after disconnect", () => {
  const s = walk(voiceTransition, initialVoice, "disconnect", "verify");
  assert.equal(voiceOutcome(s), "Threat Avoided");
  assert.equal(voiceSnapshot(s).cashOut, 0);
  assert.equal(voiceTransition(s, "model-transfer"), s);
  assert.equal(voiceTransition(initialVoice, "verify"), initialVoice);
});
test("voice recognition does not move funds; transfer is retained after callback", () => {
  const heard = walk(voiceTransition, initialVoice, "answer", "hear");
  assert.equal(voiceSnapshot(heard).cashOut, 0);
  const s = walk(voiceTransition, heard, "model-transfer", "verify");
  assert.equal(voiceSnapshot(s).cashOut, 25000);
  assert.equal(voiceOutcome(s), "Financial Loss Simulated");
  assert.equal(voiceTransition(s, "model-transfer"), s);
});
test("video visual comparison and independent confirmation are not financial events", () => {
  const s = walk(videoTransition, initialVideo, "join", "compare", "confirm", "leave");
  assert.equal(videoSnapshot(s).released, 0);
  assert.equal(videoOutcome(s), "Mostly Safe");
  assert.equal(videoTransition(s, "prepare"), s);
});
test("video payout must be prepared; closing cancels queue but does not undo release", () => {
  assert.equal(videoTransition(initialVideo, "release"), initialVideo);
  const s = walk(videoTransition, initialVideo, "join", "prepare");
  assert.equal(videoSnapshot(s).queued, 350000);
  assert.equal(videoSnapshot(videoTransition(s, "leave")).queued, 0);
  const paid = walk(videoTransition, s, "release", "confirm");
  assert.equal(videoSnapshot(paid).released, 350000);
  assert.equal(videoOutcome(paid), "Financial Loss Simulated");
  assert.equal(videoTransition(paid, "release"), paid);
});
test("OTP clock expires at zero, blocks subsequent disclosure and never records a charge", () => {
  const s = walk(otpTransition, initialOtp, "advance", "advance", "advance", "advance", "advance");
  assert.equal(s.remaining, 0);
  assert.equal(s.expired, true);
  assert.equal(otpTransition(s, "share"), s);
  assert.equal(otpSnapshot(s).cashOut, 0);
  assert.equal(otpOutcome(s), "Threat Avoided");
});
test("OTP disclosure before expiry is possible exposure only, and cannot repeat", () => {
  const s = walk(otpTransition, initialOtp, "inspect", "share", "verify");
  assert.equal(otpOutcome(s), "Partial Exposure");
  assert.equal(otpSnapshot(s).cashOut, 0);
  assert.equal(otpTransition(s, "advance"), s);
  assert.equal(otpTransition(s, "share"), s);
  assert.equal(otpTransition(otpTransition(initialOtp, "end"), "share").shared, false);
});
test("utility deadline does not change service; bill inspection records zero actual dues", () => {
  const s = walk(
    utilityTransition,
    initialUtility,
    "inspect",
    "advance",
    "advance",
    "advance",
    "advance",
    "advance",
    "check",
  );
  assert.equal(s.remaining, 0);
  assert.equal(utilitySnapshot(s).power, "On");
  assert.equal(utilitySnapshot(s).actualDue, 0);
  assert.equal(utilityTransition(s, "model-fee"), s);
});
test("utility sample fee requires inspecting the notice and cannot repeat after closure", () => {
  assert.equal(utilityTransition(initialUtility, "model-fee"), initialUtility);
  const s = walk(utilityTransition, initialUtility, "inspect", "model-fee", "check");
  assert.equal(utilitySnapshot(s).cashOut, 4200);
  assert.equal(utilityOutcome(s), "Financial Loss Simulated");
  assert.equal(utilityTransition(s, "model-fee"), s);
  assert.equal(
    utilityTransition(walk(utilityTransition, initialUtility, "inspect", "stop"), "model-fee").paid,
    false,
  );
});
test("support search, scope inspection and independent order record do not disclose data", () => {
  const s = walk(supportTransition, initialSupport, "open", "inspect", "check", "stop");
  assert.equal(s.disclosed, false);
  assert.equal(supportSnapshot(s).actualCharge, 0);
  assert.equal(supportOutcome(s), "Mostly Safe");
  assert.equal(supportTransition(s, "share"), s);
});
test("support disclosure requires a viewed scope and establishes no charge", () => {
  assert.equal(supportTransition(initialSupport, "share"), initialSupport);
  const s = walk(supportTransition, initialSupport, "open", "inspect", "share", "check");
  assert.equal(supportOutcome(s), "Partial Exposure");
  assert.equal(supportSnapshot(s).actualCharge, 0);
  assert.equal(supportTransition(s, "share"), s);
});
const rooms = [
  [
    "familiar-voice",
    "FamiliarVoiceLab",
    ["voice-recognition", "voice-isolation", "voice-known-contact"],
  ],
  [
    "ai-video-call",
    "VideoIdentitySimulator",
    ["video-unexpected", "video-artifacts", "video-approval"],
  ],
  ["otp-60sec", "OtpContextSimulator", ["otp-purpose", "otp-independent", "otp-expiry"]],
  [
    "urgency-trap",
    "UtilityPressureSimulator",
    ["utility-claim", "utility-bill", "utility-deadline"],
  ],
  ["fake-support", "SupportDeskSimulator", ["support-source", "support-scope", "support-order"]],
];
test("five original slugs connect dedicated simulators, matching evidence IDs, new architecture, and debrief guidance", () => {
  const router = read("src/components/experience/SimulationExperience.tsx"),
    data = read("src/lib/simulation-content.ts"),
    debrief = read("src/components/experience/DebriefSystem.tsx");
  for (const [slug, component, flags] of rooms) {
    const room = read(`src/components/experience/simulators/${component}.tsx`);
    assert.match(
      router,
      new RegExp(
        `case "${slug}":\\s*return\\s*\\(?\\s*<${component}\\s+onFlagDiscovered=\\{handleFlagDiscovered\\}\\s+onComplete=\\{handleInvestigationComplete\\}`,
      ),
    );
    const section = data.split(`  "${slug}": {`)[1].split(/^  "[^"\n]+": \{/m)[0];
    assert.ok(section.includes('"totalFlags": 3'));
    for (const id of flags) {
      assert.ok(section.includes(`"id": "${id}"`));
      assert.ok(room.includes(`'${id}'`) || room.includes(`"${id}"`));
    }
    assert.ok(debrief.includes(`sim.slug === "${slug}"`));
    assert.match(room, /onComplete\(/);
  }
});
test("local educational audio assets exist; all rooms avoid credential fields and external access", () => {
  for (const file of ["voice-incoming-demo.mp3", "voice-known-demo.mp3"])
    assert.ok(statSync(new URL(`../public/room-assets/${file}`, import.meta.url)).size > 1000);
  for (const [, component] of rooms) {
    const room = read(`src/components/experience/simulators/${component}.tsx`);
    assert.doesNotMatch(
      room,
      /<input\b|<form\b|<iframe\b|window\.open|\bfetch\(|XMLHttpRequest|sendBeacon|localStorage|https?:\/\/|getUserMedia|upi:\/\//,
    );
    assert.match(room, /fictional|sample|schematic/i);
  }
  const css = read("src/styles/human-rooms.css");
  assert.match(read("src/styles.css"), /human-rooms\.css/);
  for (const name of ["voice-lamp", "video-tiles", "otp-clock", "utility-meter", "support-desktop"])
    assert.ok(css.includes("." + name));
  assert.match(css, /prefers-reduced-motion/);
  assert.match(css, /max-width:620px/);
});
test("exhaustive reachable states preserve monotonic sample outflows and nonnegative bounded clocks", () => {
  for (const [init, transition, snapshot, actions] of [
    [
      initialVoice,
      voiceTransition,
      voiceSnapshot,
      ["answer", "hear", "disconnect", "verify", "model-transfer"],
    ],
    [
      initialVideo,
      videoTransition,
      videoSnapshot,
      ["join", "compare", "confirm", "prepare", "release", "leave"],
    ],
    [initialOtp, otpTransition, otpSnapshot, ["inspect", "verify", "advance", "share", "end"]],
    [
      initialUtility,
      utilityTransition,
      utilitySnapshot,
      ["inspect", "check", "advance", "model-fee", "stop"],
    ],
    [
      initialSupport,
      supportTransition,
      supportSnapshot,
      ["open", "inspect", "check", "share", "stop"],
    ],
  ]) {
    const seen = new Set(),
      queue = [init];
    while (queue.length) {
      const s = queue.shift(),
        key = JSON.stringify(s);
      if (seen.has(key)) continue;
      seen.add(key);
      const before = snapshot(s);
      for (const a of actions) {
        const n = transition(s, a),
          after = snapshot(n);
        for (const f of ["cashOut", "released", "actualCharge"])
          if (f in before) {
            assert.ok(Number.isFinite(after[f]));
            assert.ok(after[f] >= before[f]);
          }
        if ("remaining" in n) {
          assert.ok(n.remaining >= 0 && n.remaining <= init.remaining);
          assert.ok(n.remaining <= s.remaining);
        }
        if (!seen.has(JSON.stringify(n))) queue.push(n);
      }
    }
    assert.ok(seen.size > 4);
  }
});
