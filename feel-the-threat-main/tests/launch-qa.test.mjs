import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PUBLIC_ROOM_SLUGS } from "../src/lib/release-policy.ts";
import { paths } from "../scripts/browser-cases.mjs";
const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");
test("browser recipes cover every original room and contain nonempty actions", () => {
  assert.deepEqual(Object.keys(paths).sort(), [...PUBLIC_ROOM_SLUGS].sort());
  for (const steps of Object.values(paths))
    assert.ok(steps.length && steps.every((step) => typeof step === "string" && step.trim()));
});
test("room entry is keyed by slug and test selectors represent the actual shared phase", () => {
  assert.match(read("src/routes/a.$slug.tsx"), /<AttackCase\s+key=\{slug\}\s+slug=\{slug\}/);
  assert.match(
    read("src/components/experience/SimulationExperience.tsx"),
    /data-testid="room-stage"\s+data-room=\{attack\.slug\}\s+data-phase=\{phase\}/,
  );
  assert.match(read("src/components/experience/DebriefSystem.tsx"), /data-testid="room-debrief"/);
});
test("dependency repair keeps the gate and restores files on unsuccessful resolution", () => {
  const s = read("scripts/repair-dependencies.mjs");
  assert.match(s, /--package-lock-only/);
  assert.match(s, /--ignore-scripts/);
  assert.match(s, /reviewLock/);
  assert.match(
    s,
    /writeFileSync\(\s*manifest,\s*oldManifest\s*\);\s*writeFileSync\(\s*lock,\s*oldLock\s*\)/,
  );
  const p = JSON.parse(read("package.json"));
  assert.match(p.scripts.prebuild, /release-check\.mjs --installed/);
  assert.equal(p.scripts["release:repair"], "node scripts/repair-dependencies.mjs");
});
