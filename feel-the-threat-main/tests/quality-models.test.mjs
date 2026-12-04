import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import ts from "typescript";
import * as devices from "../src/lib/device-room-model.ts";
import * as network from "../src/lib/network-room-model.ts";
import * as human from "../src/lib/human-room-model.ts";
import * as finance from "../src/lib/financial-room-model.ts";
import * as escalation from "../src/lib/financial-escalation-model.ts";
import * as impersonation from "../src/lib/impersonation-model.ts";
import { CASE_LEARNING, outcomePresentation } from "../src/lib/case-learning.ts";
import { PUBLIC_ROOM_SLUGS } from "../src/lib/release-policy.ts";
const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");
const allowed = new Set([
  "Threat Avoided",
  "Mostly Safe",
  "Partial Exposure",
  "High Risk",
  "Account Compromised",
  "Financial Loss Simulated",
]);
const loss = (outcome, amount) => assert.equal(outcome === "Financial Loss Simulated", amount > 0);
// Explore all distinct reachable states for the finite models. Café frames preserve order,
// so enumerate all paths up to 4 frames (plus a separate test for the full 12-frame capacity).
function explore({ name, mod, file, prefix, initial, extra = [], verify, maxFrames }) {
  const lower = prefix[0].toLowerCase() + prefix.slice(1);
  const filename = `src/lib/${file}.ts`;
  const source = ts.createSourceFile(filename, read(filename), ts.ScriptTarget.Latest, true);
  const union = source.statements.find(
    (node) =>
      ts.isTypeAliasDeclaration(node) &&
      node.name.text === `${prefix}Action` &&
      node.modifiers?.some((modifier) => modifier.kind === ts.SyntaxKind.ExportKeyword),
  );
  assert.ok(union && ts.isUnionTypeNode(union.type), name);
  const actions = union.type.types.map((member) => {
    assert.ok(ts.isLiteralTypeNode(member) && ts.isStringLiteral(member.literal), name);
    return member.literal.text;
  });
  assert.ok(actions.length > 0, name);
  assert.equal(new Set(actions).size, actions.length, name);
  const transition = mod[`${lower}Transition`],
    outcome = mod[`${lower}Outcome`];
  const queue = [initial ?? mod[`initial${prefix}`]],
    seen = new Set(),
    outcomes = new Set();
  let edges = 0;
  for (let i = 0; i < queue.length; i++) {
    const s = queue[i],
      key = JSON.stringify(s);
    if (seen.has(key)) continue;
    seen.add(key);
    const result = outcome(s, ...extra);
    assert.ok(allowed.has(result), `${name}: ${result}`);
    outcomes.add(result);
    verify?.(s, result);
    for (const a of actions) {
      if (maxFrames && a === "send" && s.frames.length >= maxFrames) continue;
      const before = JSON.stringify(s);
      const n = transition(s, a);
      edges++;
      assert.equal(JSON.stringify(s), before, `${name}: mutated input ${a}`);
      assert.deepEqual(transition(s, a), n, `${name}: nondeterministic ${a}`);
      const nextResult = outcome(n, ...extra);
      if (result === "Financial Loss Simulated")
        assert.equal(nextResult, result, `${name}: lost committed loss`);
      if (["Partial Exposure", "High Risk", "Account Compromised"].includes(result))
        assert.ok(
          [
            "Partial Exposure",
            "High Risk",
            "Account Compromised",
            "Financial Loss Simulated",
          ].includes(nextResult),
          `${name}: lost history after ${a}`,
        );
      const nextKey = JSON.stringify(n);
      if (!seen.has(nextKey)) queue.push(n);
    }
    assert.ok(seen.size < 20000, `${name}: model unexpectedly unbounded`);
  }
  assert.ok(seen.size > 1);
  console.log(
    `MODEL ${name}: ${seen.size} states, ${edges} transitions; outcomes: ${[...outcomes].join(", ")}`,
  );
}
const cases = [
  {
    name: "Screen Share Support",
    mod: devices,
    file: "device-room-model",
    prefix: "Share",
    verify: (s) => {
      const q = devices.shareSnapshot(s);
      assert.ok(!s.control || s.mode === "display");
      assert.ok(s.mode !== "none" || q.visible === "nothing");
      assert.ok(!s.ended || (s.mode === "none" && !s.control));
      assert.ok(!s.privateSeen || s.everShared);
      assert.equal(q.cashOut, 0);
    },
  },
  {
    name: "Fake Banking APK",
    mod: devices,
    file: "device-room-model",
    prefix: "Apk",
    verify: (s) => {
      assert.ok(!s.permissions.length || s.stage === "installed");
      assert.ok(s.permissions.every((p) => s.everGranted.includes(p)));
      assert.ok(!s.everGranted.length || s.everInstalled);
      assert.equal(devices.apkSnapshot(s).cashOut, 0);
    },
  },
  {
    name: "Macro Document",
    mod: devices,
    file: "device-room-model",
    prefix: "Doc",
    verify: (s) => {
      assert.ok(!s.ran || (s.opened && s.policy === "legacy"));
      assert.ok(!s.blocked || s.policy === "modern");
      assert.ok(!s.documentClosed || !s.editing);
      assert.equal(devices.docSnapshot(s).actualCodeExecuted, false);
    },
  },
  {
    name: "Malicious USB",
    mod: devices,
    file: "device-room-model",
    prefix: "Usb",
    verify: (s) => {
      assert.ok(!s.allowed || (s.connected && s.recognized && s.policy === "unrestricted"));
      assert.ok(!s.everAllowed || s.everConnected);
      assert.equal(devices.usbSnapshot(s).actualDeviceAccess, false);
    },
  },
  {
    name: "Evil Twin WiFi",
    mod: network,
    file: "network-room-model",
    prefix: "Airport",
    verify: (s) => {
      assert.ok(!s.disclosed || (s.inspected && s.joinedUnverified));
      assert.ok(s.connection !== "verified" || s.checked);
    },
  },
  {
    name: "Café MITM (up to 4 messages)",
    mod: network,
    file: "network-room-model",
    prefix: "Cafe",
    maxFrames: 4,
    verify: (s) => {
      const q = network.cafeSnapshot(s);
      assert.equal(q.delivered + q.blocked, s.frames.length);
      assert.ok(q.visible <= q.delivered);
      for (const f of s.frames) {
        assert.equal(f.visible, f.kind === "http");
        assert.equal(f.delivered, f.kind !== "invalid-certificate");
      }
    },
  },
  {
    name: "WiFi + OTP Intercept",
    mod: network,
    file: "network-room-model",
    prefix: "Channel",
    verify: (s) => {
      const q = network.channelSnapshot(s);
      assert.equal(q.wifiReadsSms, false);
      assert.equal(q.cashOut, 0);
      assert.ok(!s.disclosed || s.purpose);
    },
  },
  {
    name: "Session Hijack",
    mod: network,
    file: "network-room-model",
    prefix: "Session",
    verify: (s) => {
      assert.ok(!s.unknownActive || s.unknownEver);
      assert.equal(s.unknownEver, s.historyRetained);
      if (s.minutes === 30) assert.equal(network.sessionSnapshot(s).active, 0);
    },
  },
  {
    name: "Familiar Voice",
    mod: human,
    file: "human-room-model",
    prefix: "Voice",
    verify: (s, o) => {
      assert.ok(!s.sent || (s.heard && s.ended));
      loss(o, human.voiceSnapshot(s).cashOut);
    },
  },
  {
    name: "AI Video Call",
    mod: human,
    file: "human-room-model",
    prefix: "Video",
    verify: (s, o) => {
      assert.ok(!s.released || (s.prepared && s.joined && s.closed));
      loss(o, human.videoSnapshot(s).released);
    },
  },
  {
    name: "60-Second OTP",
    mod: human,
    file: "human-room-model",
    prefix: "Otp",
    verify: (s) => {
      assert.ok(s.remaining >= 0 && s.remaining <= 60);
      assert.equal(s.expired, s.remaining === 0);
      assert.ok(!s.shared || (!s.expired && s.closed));
      assert.equal(human.otpSnapshot(s).cashOut, 0);
    },
  },
  {
    name: "Urgency Trap",
    mod: human,
    file: "human-room-model",
    prefix: "Utility",
    verify: (s, o) => {
      const q = human.utilitySnapshot(s);
      assert.equal(q.actualDue, 0);
      assert.equal(q.power, "On");
      loss(o, q.cashOut);
    },
  },
  {
    name: "Fake Customer Support",
    mod: human,
    file: "human-room-model",
    prefix: "Support",
    verify: (s) => {
      assert.ok(!s.disclosed || (s.opened && s.inspected));
      assert.equal(human.supportSnapshot(s).actualCharge, 0);
    },
  },
  {
    name: "OLX Marketplace Scam",
    mod: escalation,
    file: "financial-escalation-model",
    prefix: "Market",
    verify: (s, o) => {
      const q = escalation.marketSnapshot(s);
      assert.equal(q.actualCredit, 0);
      loss(o, q.debit + q.unpaidItemValue);
    },
  },
  {
    name: "KBC Fake Lottery",
    mod: escalation,
    file: "financial-escalation-model",
    prefix: "Prize",
    verify: (s, o) => {
      const q = escalation.prizeSnapshot(s);
      assert.equal(q.received, 0);
      assert.ok(q.paid <= 70000);
      loss(o, q.paid);
    },
  },
  {
    name: "Telegram Investment",
    mod: escalation,
    file: "financial-escalation-model",
    prefix: "Invest",
    verify: (s, o) => {
      const q = escalation.investSnapshot(s);
      assert.equal(q.cashIn, 0);
      assert.equal(q.cashOut, q.deposit + q.fee);
      assert.equal(q.displayedBalance, q.deposit + q.displayedProfit);
      loss(o, q.cashOut);
    },
  },
  {
    name: "QR Overlay",
    mod: finance,
    file: "financial-room-model",
    prefix: "Qr",
    verify: (s, o) => {
      const q = finance.qrSnapshot(s);
      assert.equal(q.debited, q.merchantReceived + q.unverifiedReceived);
      assert.equal(q.billDue + q.merchantReceived, 150);
      loss(o, q.unverifiedReceived);
    },
  },
  {
    name: "Refund Ghost",
    mod: finance,
    file: "financial-room-model",
    prefix: "Refund",
    initial: "notice",
    extra: [true],
    verify: (s, o) => {
      const q = finance.refundSnapshot(s);
      assert.equal(q.balance, q.opening + q.credit - q.debit);
      loss(o, q.debit);
    },
  },
  {
    name: "Delivery Trap",
    mod: finance,
    file: "financial-room-model",
    prefix: "Customs",
    initial: "message",
    extra: [true],
    verify: (s, o) => {
      const q = finance.customsSnapshot(s);
      assert.equal(q.parcelReleased, false);
      assert.ok(!q.charge || q.cardExposed);
      loss(o, q.charge);
    },
  },
  {
    name: "Browser-in-Browser",
    mod: impersonation,
    file: "impersonation-model",
    prefix: "Browser",
    initial: "forum",
    extra: [true],
  },
  {
    name: "CEO Email Spoof",
    mod: impersonation,
    file: "impersonation-model",
    prefix: "Invoice",
    initial: "inbox",
    extra: [true],
    verify: (s, o) => {
      const q = impersonation.invoiceSnapshot(s);
      assert.ok(!q.queued || !q.committed);
      loss(o, q.committed);
    },
  },
  {
    name: "Instagram Copyright",
    mod: impersonation,
    file: "impersonation-model",
    prefix: "Creator",
    initial: "notice",
    extra: [true],
    verify: (s) => {
      const q = impersonation.creatorSnapshot(s);
      assert.equal(q.sampleShared, ["disclosed", "authorized"].includes(s));
    },
  },
];
for (const spec of cases) test(`Reachable state audit: ${spec.name}`, () => explore(spec));
test("Café journal capacity holds at twelve messages without discarding history", () => {
  let s = network.initialCafe;
  for (let i = 0; i < 20; i++) s = network.cafeTransition(s, "send");
  assert.equal(s.frames.length, 12);
  assert.equal(network.cafeSnapshot(s).delivered, 12);
});
test("Every original room has distinct reflection and a practical takeaway", () => {
  assert.deepEqual(Object.keys(CASE_LEARNING).sort(), [...PUBLIC_ROOM_SLUGS].sort());
  assert.equal(new Set(Object.values(CASE_LEARNING).map((v) => v.question)).size, 28);
  for (const item of Object.values(CASE_LEARNING))
    for (const k of ["lens", "question", "takeaway", "habit"]) assert.ok(item[k].length > 10);
});
test("Result labels distinguish actual model events from safety claims", () => {
  for (const outcome of allowed) {
    const p = outcomePresentation(outcome);
    assert.ok(p.description);
    assert.doesNotMatch(p.label, /^secured$|^you failed$|^you won$/i);
  }
  assert.equal(outcomePresentation("Mostly Safe").tone, "neutral");
  assert.equal(outcomePresentation("Partial Exposure").tone, "caution");
  assert.equal(outcomePresentation("Financial Loss Simulated").tone, "incident");
});
test("Shared experience uses case reflections and neutral guide, with no transformed stage wrapper", () => {
  const d = read("src/components/experience/DebriefSystem.tsx"),
    s = read("src/components/experience/SimulationExperience.tsx"),
    css = read("src/styles/animations.css");
  assert.match(d, /CASE_LEARNING\[sim.slug\]/);
  assert.match(d, /presentation.label/);
  assert.match(d, /timeline.at\(-1\)/);
  assert.match(s, /!isNewArchitecture && phase !== "investigation"/);
  assert.match(s, /qa-guide-note/);
  assert.match(css, /\.cinematic-stage-enter\s*\{\s*animation: cinematic-fade-in/);
});
test("reporting a document prevents further opening and execution without erasing history", () => {
  let s = devices.docTransition(devices.initialDoc, "report");
  assert.equal(s.documentClosed, true);
  assert.equal(devices.docTransition(s, "open"), s);
  assert.equal(devices.docTransition(s, "model-content"), s);
  s = ["legacy", "open", "edit", "model-content", "report"].reduce(
    devices.docTransition,
    devices.initialDoc,
  );
  assert.equal(s.ran, true);
  assert.equal(s.editing, false);
  assert.equal(s.documentClosed, true);
});
test("technical rooms record selected frames, avoid moving hidden objects, and synchronize waveforms with playback", () => {
  const cafe = read("src/components/experience/simulators/CafeTransportSimulator.tsx"),
    boundary = read("src/components/experience/simulators/BrowserBoundarySimulator.tsx"),
    voice = read("src/components/experience/simulators/FamiliarVoiceLab.tsx");
  assert.match(cafe, /Message \$\{\s*i\s*\+\s*1\s*\}: \$\{f.kind\}/);
  assert.match(cafe, /disabled=\{!s.frames.length\}/);
  assert.match(boundary, /if\s*\(\s*minimized\s*&&\s*mode\s*===\s*['"]page['"]\s*\)/);
  assert.match(voice, /onPlay=\{\s*\(\)\s*=>\s*setPlaying\(true\)\s*\}/);
  assert.match(voice, /onEnded=\{\s*\(\)\s*=>\s*setPlaying\(false\)\s*\}/);
});
test("archive and next case links are present in both entry and debrief", () => {
  for (const path of ["src/routes/a.$slug.tsx", "src/components/experience/DebriefSystem.tsx"]) {
    const s = read(path);
    assert.match(s, /hash="simulations"/);
    assert.match(s, /Next case:/);
  }
});
test("all 28 active simulator modules have no direct sensitive inputs, native forms, or real device/network execution calls", () => {
  const entry = read("src/components/experience/SimulationExperience.tsx");
  const modules = [...entry.matchAll(/import\("\.\/simulators\/([^"/]+)"\)/g)].map((m) => m[1]);
  assert.equal(modules.length, 28);
  for (const m of modules) {
    const s = read(`src/components/experience/simulators/${m}.tsx`);
    assert.doesNotMatch(
      s,
      /<(?:input|form|iframe)\b|dangerouslySetInnerHTML|\bfetch\s*\(|\bXMLHttpRequest\b|\beval\s*\(|new Function\s*\(|navigator\.(?:mediaDevices|usb|serial|bluetooth)|\bWebSocket\b|window\.open\s*\(/,
      m,
    );
  }
});
