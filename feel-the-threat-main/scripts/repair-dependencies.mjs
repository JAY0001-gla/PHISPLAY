/** Explicit opt-in registry repair. Does not deploy, disable the gate, or run lifecycle scripts during lock resolution. */
import { readFileSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { reviewLock, minimum } from "./release-check.mjs";
const root = fileURLToPath(new URL("../", import.meta.url));
const manifest = new URL("../package.json", import.meta.url);
const lock = new URL("../package-lock.json", import.meta.url);
const oldManifest = readFileSync(manifest, "utf8");
const oldLock = readFileSync(lock, "utf8");
const npm = process.platform === "win32" ? "npm.cmd" : "npm";
const run = (args) => {
  const result = spawnSync(npm, args, {
    cwd: root,
    stdio: "inherit",
    shell: process.platform === "win32",
  });
  if (result.error || result.status !== 0)
    throw new Error(`npm ${args.join(" ")} failed (${result.error?.message || result.status})`);
};
try {
  // Pin the reviewed patched Vite 7-compatible Start release; a caret may resolve to a Vite 8-only release.
  const pkg = JSON.parse(oldManifest);
  pkg.dependencies["@tanstack/react-start"] = minimum["@tanstack/react-start"];
  pkg.dependencies["@tanstack/react-router"] = "1.170.41";
  // The audit identified the old direct Zod v3 dependency. No active application module imports it;
  // the installed TanStack tooling already uses Zod 4. Recheck compilation after updating it.
  pkg.dependencies["zod"] = "4.6.7";
  writeFileSync(manifest, JSON.stringify(pkg, null, 2) + "\n");
  run([
    "install",
    "--package-lock-only",
    "--ignore-scripts",
    "--no-audit",
    "--no-fund",
    "--fetch-retries=0",
  ]);
  let issues = reviewLock(JSON.parse(readFileSync(lock, "utf8")));
  if (issues.length) {
    // Update the transitive core using npm's resolver rather than hand-editing integrity data.
    run([
      "update",
      "@tanstack/start-server-core",
      "--package-lock-only",
      "--ignore-scripts",
      "--no-audit",
      "--no-fund",
      "--fetch-retries=0",
    ]);
    issues = reviewLock(JSON.parse(readFileSync(lock, "utf8")));
  }
  if (issues.length) throw new Error(issues.join("\n"));
} catch (error) {
  writeFileSync(manifest, oldManifest);
  writeFileSync(lock, oldLock);
  console.error(
    "Dependency repair did not resolve a patched lock. Original npm manifest and lock restored.\n" +
      error.message,
  );
  process.exit(1);
}
console.log(
  "Patched npm lock passes the known advisory gate. Now run npm ci and npm run release:verify. Bun lock is historical; use npm for this release. No deployment performed.",
);
