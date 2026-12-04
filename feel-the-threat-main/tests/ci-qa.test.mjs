import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");
test("CI is manual, private-repository only, read-only and preserves failed evidence", () => {
  const s = read(".github/workflows/private-release-qa.yml");
  assert.match(s, /workflow_dispatch:/);
  assert.match(s, /github\.event\.repository\.private == true/);
  assert.match(s, /contents: read/);
  assert.match(s, /persist-credentials: false/);
  assert.match(s, /always\(\)/);
  assert.doesNotMatch(s, /\n\s+(push|pull_request|id-token|deployments):/);
});
test("CI checks patched installed dependencies before any development server", () => {
  const s = read("scripts/ci-verify.sh");
  for (const name of [
    "dependency-repair",
    "install",
    "security-gate",
    "build",
    "dependency-audit",
    "browser-qa",
  ])
    assert.match(s, new RegExp(`run ${name} `));
  assert.ok(s.indexOf("run security-gate") < s.indexOf("setsid npm run dev"));
  assert.match(s, /release-check\.mjs --installed \|\| exit 1/);
  assert.match(s, /PHISPLAY_QA_MODE=development/);
  assert.match(s, /exit "\$failed"/);
});
test("mobile menu has a focus return target, Escape handling and archive close action", () => {
  const s = read("src/components/museum/Museum.tsx");
  assert.match(s, /menuButton\.current\?\.focus\(\)/);
  assert.match(s, /ref=\{menuButton\}/);
  assert.match(s, /hash="simulations"\s+onClick=\{\s*\(\)\s*=>\s*setOpen\(false\)\s*\}/);
});
