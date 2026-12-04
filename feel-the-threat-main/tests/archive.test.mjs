import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { filterArchive, initialArchiveFilters as all } from "../src/lib/archive-model.ts";
const entries = [
  {
    slug: "mirror-login",
    name: "Mirror Login",
    hook: "Inspect an account alert",
    category: "phishing",
    level: "Beginner",
  },
  {
    slug: "wifi-otp-intercept",
    name: "WiFi + OTP Intercept",
    hook: "Separate authorization paths",
    category: "phishing",
    level: "Advanced",
  },
  {
    slug: "otp-60sec",
    name: "The 60-Second OTP",
    hook: "Authorization and time",
    category: "social-engineering",
    level: "Intermediate",
  },
];
const done = new Set(["mirror-login"]);
test("archive initial and reset state includes every supplied entry", () => {
  assert.deepEqual(filterArchive(entries, all, done), entries);
  assert.deepEqual(filterArchive([], all, done), []);
});
test("case-insensitive whitespace-normalized multiword search and no matches", () => {
  assert.deepEqual(
    filterArchive(entries, { ...all, query: "  WIFI  otp " }, done).map((x) => x.slug),
    ["wifi-otp-intercept"],
  );
  assert.equal(filterArchive(entries, { ...all, query: "not found" }, done).length, 0);
  assert.equal(filterArchive(entries, { ...all, query: "  " }, done).length, 3);
});
test("wing, difficulty, query and progress filters intersect", () => {
  assert.deepEqual(
    filterArchive(
      entries,
      { query: "authorization", wing: "phishing", level: "Advanced", status: "uncompleted" },
      done,
    ).map((x) => x.slug),
    ["wifi-otp-intercept"],
  );
  assert.deepEqual(
    filterArchive(entries, { ...all, wing: "social-engineering", status: "completed" }, done),
    [],
  );
});
test("experienced filter reflects current completion without mutating input", () => {
  assert.deepEqual(
    filterArchive(entries, { ...all, status: "completed" }, done).map((x) => x.slug),
    ["mirror-login"],
  );
  assert.equal(filterArchive(entries, { ...all, status: "uncompleted" }, done).length, 2);
  assert.equal(entries.length, 3);
  assert.equal(done.size, 1);
});
const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");
test("home and wing share catalogue and progress components, retain original guide and fonts", () => {
  const home = read("src/routes/index.tsx"),
    wing = read("src/routes/c.$slug.tsx"),
    museum = read("src/components/museum/Museum.tsx"),
    css = read("src/styles/museum.css");
  for (const s of [home, wing]) {
    assert.match(s, /<MuseumNav/);
    assert.match(s, /<CaseArchive/);
    assert.match(s, /useCompletedRooms\(\)/);
    assert.match(s, /<GuidePlaque>/);
  }
  assert.match(museum, /ATTACKS\.filter\(a => isPublicRoom\(a\.slug\)\)/);
  assert.match(museum, /filterArchive\(pool,filters,completed\)/);
  assert.match(museum, /Chiku3D/);
  for (const font of ["Special Elite", "Kalam", "JetBrains Mono"]) assert.ok(css.includes(font));
  assert.match(css, /prefers-reduced-motion/);
  assert.match(css, /@media\(max-width:560px\)/);
  assert.match(read("src/styles.css"), /museum\.css/);
});
test("room loader uses per-simulator lazy imports and a bounded transition", () => {
  const shared = read("src/components/experience/SimulationExperience.tsx"),
    room = read("src/routes/a.$slug.tsx");
  assert.equal(
    [...shared.matchAll(/const \w+ = lazy\(\(\) => import\("\.\/simulators\//g)].length,
    28,
  );
  assert.doesNotMatch(shared, /import \{ \w+ \} from "\.\/simulators\//);
  assert.match(shared, /matches \? 0 : 550/);
  assert.match(room, /<Suspense fallback=/);
  assert.match(room, /event.key === "Escape"/);
  assert.match(room, /Optional case briefing/);
  assert.match(shared, /scrollIntoView/);
});
test("public briefings do not present invented operation names or incident totals", () => {
  assert.doesNotMatch(read("src/lib/briefings-data.ts"), /OPERATION:|INCIDENT #8892/);
});
