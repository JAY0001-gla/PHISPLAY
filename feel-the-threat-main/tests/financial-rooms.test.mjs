import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  initialQr,
  qrTransition,
  qrSnapshot,
  qrOutcome,
  refundTransition,
  refundSnapshot,
  refundOutcome,
  customsTransition,
  customsSnapshot,
  customsOutcome,
} from "../src/lib/financial-room-model.ts";
const read = (name) => readFileSync(new URL(`../${name}`, import.meta.url), "utf8");
test("QR scanning alone does not debit money or settle the original bill", () => {
  assert.equal(qrTransition(initialQr, "pay"), initialQr);
  const scanned = qrTransition(initialQr, "scan");
  assert.deepEqual(qrSnapshot(scanned), {
    debited: 0,
    merchantReceived: 0,
    unverifiedReceived: 0,
    billDue: 150,
  });
  assert.equal(qrOutcome(scanned), "Mostly Safe");
});
test("QR overlay payment and merchant receipt diverge; later inspection cannot reverse it", () => {
  const paid = qrTransition(qrTransition(initialQr, "scan"), "pay");
  assert.deepEqual(qrSnapshot(paid), {
    debited: 150,
    merchantReceived: 0,
    unverifiedReceived: 150,
    billDue: 150,
  });
  assert.equal(qrOutcome(paid), "Financial Loss Simulated");
  assert.equal(qrTransition(paid, "stop"), paid);
  assert.equal(qrTransition(paid, "pay"), paid);
  assert.equal(qrOutcome(qrTransition(paid, "confirm-merchant")), "Financial Loss Simulated");
});
test("verified merchant selection needs confirmation and settles exactly one bill", () => {
  assert.equal(qrTransition(initialQr, "select-merchant"), initialQr);
  const confirmed = qrTransition(initialQr, "confirm-merchant");
  const selected = qrTransition(confirmed, "select-merchant");
  const paid = qrTransition(selected, "pay");
  assert.deepEqual(qrSnapshot(paid), {
    debited: 150,
    merchantReceived: 150,
    unverifiedReceived: 0,
    billDue: 0,
  });
  assert.equal(qrOutcome(paid), "Mostly Safe");
});
test("QR cancellation prevents later payment and retains bill", () => {
  const stopped = qrTransition(qrTransition(initialQr, "scan"), "stop");
  assert.equal(qrTransition(stopped, "pay"), stopped);
  assert.equal(qrSnapshot(stopped).billDue, 150);
  assert.equal(qrOutcome(qrTransition(initialQr, "stop")), "Threat Avoided");
});
test("refund collect authorization must follow review; money direction is debit", () => {
  assert.equal(refundTransition("notice", "authorize"), "notice");
  const reviewed = refundTransition("notice", "review");
  assert.equal(refundSnapshot(reviewed).balance, 8200);
  const authorized = refundTransition(reviewed, "authorize");
  assert.deepEqual(refundSnapshot(authorized), {
    opening: 8200,
    credit: 0,
    debit: 2499,
    balance: 5701,
    merchantRefund: "Pending in sample order",
  });
  assert.equal(refundOutcome(authorized, true), "Financial Loss Simulated");
});
test("declining and expiry cannot debit or reverse completed authorization", () => {
  for (const initial of ["notice", "review"])
    for (const action of ["decline", "expire"]) {
      const next = refundTransition(initial, action);
      assert.equal(refundSnapshot(next).debit, 0);
      assert.equal(refundTransition(next, "authorize"), next);
    }
  assert.equal(refundTransition("authorized", "expire"), "authorized");
  assert.equal(refundOutcome("expired", false), "Threat Avoided");
});
test("customs page visit, disclosure and charge are distinct and irreversible", () => {
  assert.equal(customsTransition("message", "pay"), "message");
  const opened = customsTransition("message", "open");
  assert.deepEqual(customsSnapshot(opened), {
    cardExposed: false,
    charge: 0,
    parcelReleased: false,
  });
  assert.equal(customsTransition(opened, "pay"), opened);
  const disclosed = customsTransition(opened, "disclose");
  assert.equal(customsOutcome(disclosed, true), "Partial Exposure");
  assert.deepEqual(customsSnapshot(disclosed), {
    cardExposed: true,
    charge: 0,
    parcelReleased: false,
  });
  assert.equal(customsTransition(disclosed, "close"), disclosed);
  const paid = customsTransition(disclosed, "pay");
  assert.deepEqual(customsSnapshot(paid), { cardExposed: true, charge: 15, parcelReleased: false });
  assert.equal(customsOutcome(paid, true), "Financial Loss Simulated");
});
test("customs exit prevents disclosure and charge", () => {
  for (const stage of ["message", "portal"]) {
    const closed = customsTransition(stage, "close");
    assert.equal(closed, "closed");
    assert.equal(customsTransition(closed, "disclose"), closed);
    assert.equal(customsTransition(closed, "pay"), closed);
    assert.equal(
      customsOutcome(closed, stage === "portal"),
      stage === "portal" ? "Mostly Safe" : "Threat Avoided",
    );
  }
});
const rooms = [
  [
    "qr-overlay",
    "QrOverlaySimulator",
    ["f-qr-overlay", "f-qr-receiver", "f-qr-merchant", "f-qr-ledger"],
  ],
  ["refund-ghost", "RefundGhostSimulator", ["refund-direction", "refund-order", "refund-expiry"]],
  [
    "delivery-trap",
    "CustomsDeliverySimulator",
    ["customs-origin", "customs-record", "customs-data"],
  ],
];
test("all three room mappings use investigation contract and registered evidence", () => {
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
    const section = data.split(`  "${slug}": {`)[1].split(/^  "[^"\n]+": \{/m)[0];
    assert.ok(section.includes(`"totalFlags": ${flags.length}`));
    for (const flag of flags) {
      assert.ok(section.includes(`"id": "${flag}"`));
      assert.ok(room.includes(`'${flag}'`) || room.includes(`"${flag}"`));
    }
    assert.match(room, /onComplete\(/);
  }
});
test("rooms never collect actual financial data or invoke camera or payment services", () => {
  for (const [, component] of rooms) {
    const s = read(`src/components/experience/simulators/${component}.tsx`);
    assert.doesNotMatch(
      s,
      /<input\b|<form\b|<iframe\b|window\.open|\bfetch\(|XMLHttpRequest|sendBeacon|localStorage|https?:\/\/|getUserMedia|upi:\/\//,
    );
    assert.match(s, /fictional|sample|schematic/i);
  }
  const legacy = read("src/components/experience/simulators/PaymentSimulator.tsx");
  assert.doesNotMatch(legacy, /function (RefundGhost|DeliveryTrap)\(/);
  assert.match(legacy, /function ScreenShareSimulator\(/);
  assert.match(legacy, /function OlxScam\(/);
});
test("unique visual environments, reduced motion and custom debriefs are connected", () => {
  const css = read("src/styles/financial-rooms.css");
  assert.match(read("src/styles.css"), /financial-rooms\.css/);
  for (const selector of ["qr-sticker.lifted", "refund-arrows", "customs-box"])
    assert.ok(css.includes(`.${selector}`));
  assert.match(css, /prefers-reduced-motion/);
  assert.match(css, /max-width:760px/);
  const debrief = read("src/components/experience/DebriefSystem.tsx");
  for (const [slug] of rooms) assert.ok(debrief.includes(`sim.slug === "${slug}"`));
});
