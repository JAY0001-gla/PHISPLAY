// Structural audit. Does not replace semantic typechecking or browser tests.
import { createRequire } from "node:module";
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";
import assert from "node:assert/strict";
const require = createRequire(import.meta.url);
const ts = require(process.env.PHISPLAY_TYPESCRIPT_PATH || "typescript");
const root = fileURLToPath(new URL("../", import.meta.url));
const read = (p) => readFileSync(join(root, p), "utf8");
function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)],
  );
}
const sources = walk(join(root, "src")).filter((p) => /\.tsx?$/.test(p));
const diagnostics = [];
for (const file of sources) {
  const tree = ts.createSourceFile(file, readFileSync(file, "utf8"), ts.ScriptTarget.Latest, true);
  for (const d of tree.parseDiagnostics)
    diagnostics.push(`${file}: ${ts.flattenDiagnosticMessageText(d.messageText, " ")}`);
}
assert.deepEqual(diagnostics, []);
// Evaluate catalogue/content only: icons are intentionally replaced by inert stand-ins.
function load(path, dependency) {
  const code = ts.transpileModule(read(path), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  const exports = {};
  vm.runInNewContext(code, { exports, require: dependency }, { filename: path, timeout: 1000 });
  return exports;
}
const catalogue = load("src/lib/attacks-data.ts", (name) => {
  if (name === "@/components/ui/PhisPlayIcons") return new Proxy({}, { get: () => () => null });
  if (name === "react") return {};
  throw Error(`Unexpected catalogue import ${name}`);
});
const content = load("src/lib/simulation-content.ts", (name) => {
  if (name === "./attacks-data") return catalogue;
  throw Error(`Unexpected content import ${name}`);
});
const release = load("src/lib/release-policy.ts", (name) => {
  throw Error(`Unexpected release import ${name}`);
});
const entry = read("src/components/experience/SimulationExperience.tsx");
const routes = [...entry.matchAll(/case "([^"]+)":/g)].map((m) => m[1]);
const modules = [...entry.matchAll(/import\("\.\/simulators\/([^"/]+)"\)/g)].map((m) => m[1]);
assert.equal(catalogue.ATTACKS.length, 28);
assert.equal(new Set(routes).size, 28);
assert.equal(modules.length, 28);
assert.equal(new Set(modules).size, 28);
assert.deepEqual([...routes].sort(), [...release.PUBLIC_ROOM_SLUGS].sort());
for (const name of modules)
  assert.ok(existsSync(join(root, "src/components/experience/simulators", `${name}.tsx`)), name);
const counts = {};
let clues = 0;
for (const attack of catalogue.ATTACKS) {
  const s = content.getSimulationContent(attack.slug);
  assert.equal(s.slug, attack.slug);
  assert.ok(catalogue.CATEGORIES.some((c) => c.slug === attack.category));
  counts[attack.category] = (counts[attack.category] ?? 0) + 1;
  assert.ok(s.investigation, `${attack.slug} investigation missing`);
  assert.equal(s.investigation.totalFlags, s.investigation.flags.length, attack.slug);
  assert.equal(
    new Set(s.investigation.flags.map((f) => f.id)).size,
    s.investigation.totalFlags,
    attack.slug,
  );
  for (const f of s.investigation.flags)
    assert.ok(f.id && f.description && f.psychology, attack.slug);
  clues += s.investigation.flags.length;
}
console.log(
  JSON.stringify(
    {
      sourceFiles: sources.length,
      syntaxErrors: diagnostics.length,
      rooms: routes.length,
      lazyModules: modules.length,
      evidenceDefinitions: clues,
      wingCounts: counts,
      limitations:
        "Structural audit only; module execution, React rendering, actual callback wiring and semantic types not verified.",
    },
    null,
    2,
  ),
);
