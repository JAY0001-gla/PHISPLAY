import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
const root = fileURLToPath(new URL("../", import.meta.url));
export const minimum = {
  "@tanstack/react-start": "1.168.60",
  "@tanstack/start-server-core": "1.169.39",
};
export function atLeast(value, floor) {
  if (!/^\d+\.\d+\.\d+$/.test(value ?? "")) return false;
  const a = value.split(".").map(Number),
    b = floor.split(".").map(Number);
  for (let i = 0; i < 3; i++) {
    if (a[i] !== b[i]) return a[i] > b[i];
  }
  return true;
}
export function reviewLock(lock) {
  const problems = [];
  for (const [name, floor] of Object.entries(minimum)) {
    const entries = Object.entries(lock.packages ?? {}).filter(
      ([path]) => path === `node_modules/${name}` || path.endsWith(`/node_modules/${name}`),
    );
    if (!entries.length) problems.push(`${name}: missing resolved version`);
    for (const [path, entry] of entries)
      if (!atLeast(entry.version, floor))
        problems.push(`${path}: ${entry.version} < required stable ${floor}`);
  }
  return problems;
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const lock = JSON.parse(readFileSync(resolve(root, "package-lock.json"), "utf8"));
  const problems = reviewLock(lock);
  if (process.argv.includes("--installed")) {
    for (const [path, entry] of Object.entries(lock.packages ?? {})) {
      const match = Object.entries(minimum).find(
        ([name]) => path === `node_modules/${name}` || path.endsWith(`/node_modules/${name}`),
      );
      if (!match) continue;
      const file = resolve(root, path, "package.json");
      if (!existsSync(file)) problems.push(`${path}: not installed`);
      else {
        const version = JSON.parse(readFileSync(file, "utf8")).version;
        if (version !== entry.version || !atLeast(version, match[1]))
          problems.push(`${path}: installed ${version} does not match a patched locked version`);
      }
    }
  }
  if (problems.length) {
    console.error(
      "RELEASE BLOCKED: CVE-2026-102989 / dependency verification\n" + problems.join("\n"),
    );
    process.exitCode = 1;
  } else
    console.log(
      "Known TanStack advisory version gate passed. This is not a complete vulnerability audit.",
    );
}
