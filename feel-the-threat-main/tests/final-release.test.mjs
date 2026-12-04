import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { rejectRequest } from "../src/lib/request-policy.ts";
import { atLeast, reviewLock } from "../scripts/release-check.mjs";
const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");
const req = (path, options) => new Request("https://phisplay.invalid" + path, options);
test("read-only request policy permits museum and asset requests", () => {
  for (const p of [
    "/",
    "/a/mirror-login",
    "/c/phishing",
    "/room-assets/voice-known-demo.mp3",
    "/sitemap.xml",
  ])
    assert.equal(rejectRequest(req(p)), null);
  assert.equal(rejectRequest(req("/", { method: "HEAD" })), null);
});
test("unused server function namespace and mutation methods are denied", () => {
  for (const p of [
    "/_serverFn",
    "/_serverFn/example",
    "/%5fserverFn/test",
    "/%255fserverFn/test",
    "//_serverFn/test",
    "/_SERVERFN/test",
  ])
    assert.equal(rejectRequest(req(p)), 404, p);
  assert.equal(rejectRequest(req("/", { headers: { "x-tsr-serverfn": "true" } })), 404);
  for (const method of ["POST", "PUT", "DELETE", "PATCH", "OPTIONS"])
    assert.equal(rejectRequest(req("/", { method })), 405);
});
test("version gate rejects vulnerable, missing, nested vulnerable, and prerelease versions", () => {
  assert.equal(atLeast("1.168.19", "1.168.60"), false);
  assert.equal(atLeast("1.168.60", "1.168.60"), true);
  assert.equal(atLeast("1.169.0", "1.168.60"), true);
  assert.equal(atLeast("1.168.60-beta.1", "1.168.60"), false);
  assert.equal(reviewLock({ packages: {} }).length, 2);
  const packages = {
    "node_modules/@tanstack/react-start": { version: "1.168.60" },
    "node_modules/@tanstack/start-server-core": { version: "1.169.39" },
  };
  assert.deepEqual(reviewLock({ packages }), []);
  packages["node_modules/example/node_modules/@tanstack/start-server-core"] = {
    version: "1.169.9",
  };
  assert.equal(reviewLock({ packages }).length, 1);
});
test("production build invokes the version gate and server wrapper checks requests before dispatch", () => {
  const p = JSON.parse(read("package.json"));
  assert.match(p.scripts.prebuild, /release-check\.mjs --installed/);
  const source = read("src/server.ts");
  assert.ok(
    source.indexOf("rejectRequest(request)") <
      source.indexOf("const handler = await getServerEntry()"),
  );
  assert.equal(existsSync(new URL("../src/lib/api/example.functions.ts", import.meta.url)), false);
});
test("production CSP restricts script evaluation, external connections, frames and device APIs", () => {
  const c = read("public/_headers");
  assert.doesNotMatch(c, /unsafe-eval|connect-src 'self' https:|img-src 'self' data: blob: https:/);
  assert.match(c, /frame-src 'none'/);
  assert.match(c, /media-src 'self'/);
  assert.match(c, /display-capture=\(\)/);
  assert.match(c, /Referrer-Policy: no-referrer/);
});
test("debrief never replaces an empty visitor log with hypothetical events and counts only known flags", () => {
  const d = read("src/components/experience/DebriefSystem.tsx");
  assert.doesNotMatch(d, /timeline.length > 0 \? timeline : sim.replay/);
  assert.match(d, /timeline\.map/);
  assert.match(
    d,
    /flags\.filter\(\s*\(?flag\)?\s*=>\s*flagsDiscovered\.includes\(flag\.id\)\s*,?\s*\)/,
  );
  assert.match(
    read("src/components/experience/SimulationExperience.tsx"),
    /flags\.some\(\s*\(?flag\)?\s*=>\s*flag\.id\s*===\s*flagId\s*,?\s*\)/,
  );
});
test("public app no longer forwards error objects to a third-party telemetry hook", () => {
  assert.doesNotMatch(read("src/routes/__root.tsx"), /reportLovableError/);
  assert.equal(existsSync(new URL("../public/.well-known/security.txt", import.meta.url)), false);
});
test("room chunk failures are contained inside the room dialog", () => {
  const route = read("src/routes/a.$slug.tsx");
  assert.match(route, /<RoomErrorBoundary onExit=\{handleExit\}>\s*<Suspense/);
  const boundary = read("src/components/experience/RoomErrorBoundary.tsx");
  assert.match(boundary, /getDerivedStateFromError/);
  assert.match(boundary, /this\.props\.onExit/);
});
test("room phase progress no longer marks unused legacy steps as completed", () => {
  const s = read("src/components/experience/PhaseProgress.tsx");
  assert.match(s, /\["investigation", "consequence", "debrief"\]\.includes\(p\.id\)/);
  assert.match(s, /aria-current/);
});
