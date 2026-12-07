import test from "node:test";
import assert from "node:assert/strict";
import { AWARENESS_GUIDES } from "../src/lib/awareness-guides.ts";
import { isPublicRoom } from "../src/lib/release-policy.ts";
test("awareness guides have distinct IDs, actionable guidance, official sources and live room links", () => {
  assert.equal(AWARENESS_GUIDES.length, 6);
  assert.equal(new Set(AWARENESS_GUIDES.map(g => g.id)).size, 6);
  const trusted = new Set(["www.rbi.org.in", "www.pib.gov.in", "consumer.ftc.gov"]);
  for (const guide of AWARENESS_GUIDES) {
    assert.equal(guide.signals.length, 3);
    assert.equal(guide.actions.length, 3);
    assert.ok(guide.example && guide.summary);
    assert.ok(guide.rooms.length >= 2);
    for (const room of guide.rooms) assert.ok(isPublicRoom(room.slug), room.slug);
    const source = new URL(guide.source.url);
    assert.equal(source.protocol, "https:");
    assert.ok(trusted.has(source.hostname));
  }
});
