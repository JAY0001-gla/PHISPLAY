import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  PUBLIC_ROOM_SLUGS,
  PUBLIC_ROOM_COUNT,
  PUBLIC_WING_SLUGS,
  isPublicRoom,
  isPublicWing,
  completionKey,
  readCompletedRooms,
} from "../src/lib/release-policy.ts";
import { safeLocalStorage } from "../src/lib/storage.ts";
const read = (name) => readFileSync(new URL(`../${name}`, import.meta.url), "utf8");
const approved = [
  ...read("src/lib/attacks-data.ts")
    .split("export const ATTACKS: Attack[] = [")[1]
    .split("\n];")[0]
    .matchAll(/slug:\s*"([^"]+)"/g),
].map((m) => m[1]);
const wings = [
  ...read("src/lib/attacks-data.ts")
    .split("export const CATEGORIES: Category[] = [")[1]
    .split("\n];")[0]
    .matchAll(/slug:\s*"([^"]+)"/g),
].map((m) => m[1]);
test("release candidate includes all 28 original rooms and rejects unknown routes", () => {
  assert.equal(approved.length, 28);
  assert.equal(new Set(approved).size, 28);
  assert.deepEqual([...PUBLIC_ROOM_SLUGS].sort(), [...approved].sort());
  assert.equal(PUBLIC_ROOM_COUNT, 28);
  for (const slug of approved) assert.equal(isPublicRoom(slug), true);
  for (const slug of ["unknown", "__proto__", "MIRROR-LOGIN", ""])
    assert.equal(isPublicRoom(slug), false);
});
test("all five original wings are accessible; old emotion routes are not", () => {
  assert.equal(wings.length, 5);
  assert.deepEqual([...PUBLIC_WING_SLUGS].sort(), [...wings].sort());
  for (const slug of wings) assert.equal(isPublicWing(slug), true);
  for (const slug of ["fear", "unknown", "__proto__", ""]) assert.equal(isPublicWing(slug), false);
});
test("progress preserves prior completion and ignores corrupt, false and unknown entries", () => {
  const data = new Map([
    [completionKey("mirror-login"), "true"],
    [completionKey("digital-arrest"), "false"],
    [completionKey("fake-recruiter"), "bad"],
    [completionKey("qr-overlay"), "true"],
    [completionKey("unknown"), "true"],
  ]);
  assert.deepEqual([...readCompletedRooms((k) => data.get(k) ?? null)].sort(), [
    "mirror-login",
    "qr-overlay",
  ]);
  for (const slug of approved) data.set(completionKey(slug), "true");
  assert.equal(readCompletedRooms((k) => data.get(k) ?? null).size, 28);
  assert.equal(data.get(completionKey("qr-overlay")), "true");
});
test("SSR storage does not persist server-side", () => {
  safeLocalStorage.setItem("server-only", "secret");
  assert.equal(safeLocalStorage.getItem("server-only"), null);
  assert.deepEqual(safeLocalStorage.getKeys(), []);
});
test("browser storage preserves prior progress and supports failed writes/deletes", () => {
  const data = new Map([["old", "true"]]);
  let writesFail = false;
  let readsFail = false;
  globalThis.window = {
    localStorage: {
      get length() {
        return data.size;
      },
      key(i) {
        return [...data.keys()][i] ?? null;
      },
      getItem(k) {
        if (readsFail) throw Error("blocked");
        return data.get(k) ?? null;
      },
      setItem(k, v) {
        if (writesFail) throw Error("quota");
        data.set(k, v);
      },
      removeItem(k) {
        if (writesFail) throw Error("blocked");
        data.delete(k);
      },
    },
  };
  try {
    assert.equal(safeLocalStorage.getItem("old"), "true");
    writesFail = true;
    safeLocalStorage.setItem("new", "true");
    assert.equal(safeLocalStorage.getItem("new"), "true");
    assert.deepEqual(safeLocalStorage.getKeys().sort(), ["new", "old"]);
    safeLocalStorage.removeItem("old");
    assert.equal(safeLocalStorage.getItem("old"), null);
    assert.deepEqual(safeLocalStorage.getKeys(), ["new"]);
    writesFail = false;
    safeLocalStorage.setItem("new", "saved");
    assert.equal(data.get("new"), "saved");
    safeLocalStorage.removeItem("old");
    assert.equal(data.has("old"), false);
    readsFail = true;
    assert.equal(safeLocalStorage.getItem("new", "fallback"), "fallback");
  } finally {
    delete globalThis.window;
  }
});
test("direct route guards and sitemap use public release policy (source integration)", () => {
  assert.match(
    read("src/routes/a.$slug.tsx"),
    /if \(!attack \|\| !isPublicRoom\(params.slug\)\) throw notFound\(\)/,
  );
  assert.match(
    read("src/routes/c.$slug.tsx"),
    /if \(!cat \|\| !isPublicWing\(params.slug\)\) throw notFound\(\)/,
  );
  const sitemap = read("public/sitemap.xml");
  assert.match(read("public/robots.txt"), /Sitemap: https:\/\/phisplay\.vercel\.app\/sitemap\.xml/);
  assert.ok([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].every((m) => new URL(m[1]).origin === "https://phisplay.vercel.app"));
  assert.match(read("src/routes/index.tsx"), /href: "https:\/\/phisplay\.vercel\.app\/"/);
  assert.doesNotMatch(read("src/lib/creator-identity.ts"), /phisplay\.org/);
  const entries = [...sitemap.matchAll(/<loc>https:\/\/phisplay\.vercel\.app\/a\/([^<]+)<\/loc>/g)].map(
    (m) => m[1],
  );
  assert.deepEqual(entries.sort(), [...approved].sort());
  const wingEntries = [...sitemap.matchAll(/<loc>https:\/\/phisplay\.vercel\.app\/c\/([^<]+)<\/loc>/g)].map(
    (m) => m[1],
  );
  assert.deepEqual(wingEntries.sort(), [...wings].sort());
  assert.equal([...sitemap.matchAll(/<loc>/g)].length, 36);
  assert.ok(sitemap.includes("<loc>https://phisplay.vercel.app/resources</loc>"));
  assert.match(read("src/routes/resources.tsx"), /createFileRoute\("\/resources"\)/);
  assert.match(read("src/components/museum/Museum.tsx"), /to="\/resources"/);
  assert.ok(sitemap.includes("<loc>https://phisplay.vercel.app/about</loc>"));
  assert.match(read("src/routes/about.tsx"), /createFileRoute\("\/about"\)/);
  assert.match(read("src/components/museum/Museum.tsx"), /to="\/about"/);
});
test("production CSP declarations agree and prevent native form submission", () => {
  const server = read("src/server.ts").match(/"Content-Security-Policy":\s*"([^"]+)"/)[1];
  const staticHeader = read("public/_headers").match(/Content-Security-Policy: (.+)/)[1];
  assert.equal(server, staticHeader);
  assert.match(server, /form-action 'none'/);
  assert.match(server, /fonts\.googleapis\.com/);
  assert.match(server, /fonts\.gstatic\.com/);
});
