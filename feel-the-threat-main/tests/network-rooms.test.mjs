import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  initialAirport,
  airportTransition,
  airportOutcome,
  initialCafe,
  cafeTransition,
  cafeSnapshot,
  cafeOutcome,
  initialChannel,
  channelTransition,
  channelSnapshot,
  channelOutcome,
  initialSession,
  sessionTransition,
  sessionSnapshot,
  sessionOutcome,
} from "../src/lib/network-room-model.ts";
const walk = (t, s, ...a) => a.reduce(t, s);
const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");
test("airport network verification gates confirmed connection; connection alone is not disclosure", () => {
  assert.equal(airportTransition(initialAirport, "join-verified"), initialAirport);
  const s = walk(airportTransition, initialAirport, "join-lookalike", "check", "join-verified");
  assert.equal(s.connection, "verified");
  assert.equal(s.disclosed, false);
  assert.equal(airportOutcome(s), "Mostly Safe");
});
test("airport disclosure requires inspected portal and remains recorded after disconnect", () => {
  const s = walk(
    airportTransition,
    initialAirport,
    "join-lookalike",
    "inspect",
    "sample-disclosure",
    "disconnect",
    "cellular",
    "finish",
  );
  assert.equal(s.disclosed, true);
  assert.equal(airportOutcome(s), "Partial Exposure");
  assert.equal(airportTransition(s, "join-lookalike"), s);
  assert.equal(airportTransition(initialAirport, "sample-disclosure"), initialAirport);
});
test("cafe cleartext, verified TLS and invalid certificates produce different journal entries", () => {
  const s = walk(
    cafeTransition,
    initialCafe,
    "http",
    "send",
    "https",
    "send",
    "invalid-certificate",
    "send",
  );
  assert.deepEqual(s.frames, [
    { kind: "http", delivered: true, visible: true },
    { kind: "https", delivered: true, visible: false },
    { kind: "invalid-certificate", delivered: false, visible: false },
  ]);
  assert.deepEqual(cafeSnapshot(s), { delivered: 2, visible: 1, blocked: 1 });
  assert.equal(cafeOutcome(s), "Partial Exposure");
});
test("cafe frame limit and closure prevent unbounded journals; encrypted samples remain non-readable", () => {
  const s = walk(cafeTransition, initialCafe, ...Array(15).fill("send"));
  assert.equal(s.frames.length, 12);
  assert.equal(cafeSnapshot(s).visible, 0);
  assert.equal(cafeOutcome(s), "Mostly Safe");
  const n = cafeTransition(s, "finish");
  assert.equal(cafeTransition(n, "http"), n);
});
test("Wi-Fi state never exposes modeled cellular SMS; no cash loss is inferred", () => {
  const s = walk(
    channelTransition,
    initialChannel,
    "join",
    "inspect-paths",
    "leave",
    "join",
    "inspect-purpose",
    "sample-disclosure",
    "cancel",
  );
  assert.equal(channelSnapshot(s).wifiReadsSms, false);
  assert.equal(channelSnapshot(s).cashOut, 0);
  assert.equal(channelOutcome(s), "Partial Exposure");
  assert.equal(s.disclosed, true);
});
test("channel cancel blocks further disclosure and disclosure requires purpose inspection", () => {
  assert.equal(channelTransition(initialChannel, "sample-disclosure"), initialChannel);
  const s = walk(channelTransition, initialChannel, "inspect-purpose", "cancel");
  assert.equal(channelTransition(s, "sample-disclosure"), s);
  assert.equal(channelOutcome(s), "Threat Avoided");
});
test("session close-window is distinct from server-side invalidation; local sign-out leaves unfamiliar access active", () => {
  const s = walk(sessionTransition, initialSession, "model-incident", "close-window");
  assert.equal(s.localOpen, false);
  assert.equal(sessionSnapshot(s).active, 2);
  const n = sessionTransition(s, "sign-out-local");
  assert.equal(n.trustedActive, false);
  assert.equal(n.unknownActive, true);
});
test("session revocation retains incident history and does not recreate grants", () => {
  const s = walk(
    sessionTransition,
    initialSession,
    "model-incident",
    "revoke-unknown",
    "revoke-all",
  );
  assert.equal(sessionSnapshot(s).active, 0);
  assert.equal(sessionSnapshot(s).recordedIncident, true);
  assert.equal(sessionOutcome(s), "Account Compromised");
  assert.equal(sessionTransition(s, "model-incident"), s);
});
test("session absolute expiry invalidates both modeled grants and bounds clock", () => {
  const s = walk(
    sessionTransition,
    initialSession,
    "model-incident",
    "advance",
    "advance",
    "advance",
    "advance",
  );
  assert.equal(s.minutes, 30);
  assert.equal(sessionSnapshot(s).active, 0);
  assert.equal(sessionSnapshot(s).expired, true);
  assert.equal(sessionTransition(s, "model-incident"), s);
  assert.equal(sessionTransition(s, "advance"), s);
});
const rooms = [
  [
    "evil-twin-wifi",
    "AirportTrustSimulator",
    ["airport-directory", "airport-name", "airport-portal"],
  ],
  ["mitm-cafe", "CafeTransportSimulator", ["cafe-cleartext", "cafe-tls", "cafe-certificate"]],
  [
    "wifi-otp-intercept",
    "ChannelSeparationSimulator",
    ["channels-separate", "channels-purpose", "channels-cancel"],
  ],
  [
    "session-hijack",
    "SessionLifecycleSimulator",
    ["session-inventory", "session-local", "session-revoke"],
  ],
];
test("four original slugs now use independent investigations, matching flags and dedicated debriefs", () => {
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
  assert.doesNotMatch(route, /<WiFiSimulator\b/);
});
test("new labs are local-only and use independent styles and reduced-motion support", () => {
  for (const [, comp] of rooms) {
    const ui = read(`src/components/experience/simulators/${comp}.tsx`);
    assert.doesNotMatch(
      ui,
      /<input\b|<form\b|<iframe\b|window\.open|\bfetch\(|XMLHttpRequest|sendBeacon|localStorage|https?:\/\/|document\.cookie|navigator\.|WebSocket/,
    );
    assert.match(ui, /fictional|sample|schematic/i);
  }
  const css = read("src/styles/network-rooms.css");
  for (const x of ["airport-terminal", "cafe-network", "channels-tracks", "sessions-board"])
    assert.ok(css.includes("." + x));
  assert.match(css, /prefers-reduced-motion/);
  assert.match(read("src/styles.css"), /network-rooms\.css/);
});
test("reachable airport, channel and session states retain historical exposure and never reactivate revoked unfamiliar sessions", () => {
  for (const [init, t, actions, field] of [
    [
      initialAirport,
      airportTransition,
      [
        "check",
        "join-lookalike",
        "join-verified",
        "cellular",
        "inspect",
        "sample-disclosure",
        "disconnect",
        "finish",
      ],
      "disclosed",
    ],
    [
      initialChannel,
      channelTransition,
      [
        "join",
        "leave",
        "inspect-paths",
        "inspect-purpose",
        "sample-disclosure",
        "cancel",
        "finish",
      ],
      "disclosed",
    ],
    [
      initialSession,
      sessionTransition,
      [
        "review",
        "model-incident",
        "close-window",
        "sign-out-local",
        "revoke-unknown",
        "revoke-all",
        "advance",
        "finish",
      ],
      "unknownEver",
    ],
  ]) {
    const seen = new Set(),
      q = [init];
    while (q.length) {
      const s = q.shift(),
        key = JSON.stringify(s);
      if (seen.has(key)) continue;
      seen.add(key);
      for (const a of actions) {
        const n = t(s, a);
        assert.ok(!s[field] || n[field]);
        if (s.closed) assert.equal(n, s);
        if ("minutes" in n) {
          assert.ok(n.minutes >= s.minutes && n.minutes <= 30);
          if (s.unknownEver && !s.unknownActive) assert.equal(n.unknownActive, false);
        }
        if ("cancelled" in s && s.cancelled && !s.disclosed) assert.equal(n.disclosed, false);
        if (!seen.has(JSON.stringify(n))) q.push(n);
      }
    }
    assert.ok(seen.size > 10);
  }
});
