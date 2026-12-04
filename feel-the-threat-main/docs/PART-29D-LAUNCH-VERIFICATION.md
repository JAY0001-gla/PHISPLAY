# PhisPlay — Part 29D / launch verification infrastructure

**Status: not launch-approved.** Original React/TanStack Start implementation, all 28 rooms, five wings, visual identities and 34 simulator files preserved. This checkpoint provides an explicit dependency repair procedure and real-browser QA harness; it does not claim that browser tests, build, or security remediation succeeded.

## Confirmed results in this environment

- 152/152 Node regression tests passed (149 from the previous checkpoint, 3 new source/recipe checks).
- TypeScript parser: 137 files, zero syntax diagnostics. This is not a semantic typecheck.
- Source integration: 28 room routes, 28 distinct lazy modules, 100 evidence definitions, five wings.
- Registry probe failed with DNS resolution error. Offline npm resolution of the patched React Start package failed with `ENOTCACHED`.
- Failed dependency repair restored `package.json` and `package-lock.json` byte-for-byte, as verified by SHA-256 checks. The new script entries remain; dependency versions are unchanged.
- `npm run build` exited 1 during the existing prebuild gate, before compilation. No packages installed.
- `npm run qa:browser` exited 1 before browser launch because Playwright is not installed. No screenshots, browser results, production performance measurements or accessibility audit results were produced.
- All 34 existing simulator files byte-identical to Part 29C. No room added, removed or rewritten.

## Changes

1. Room entry now keys its stateful component by the room slug. This is a defensive guarantee against retaining a prior room's active overlay/session state on a same-route navigation, in addition to the existing path-keyed page transition.
2. Shared room stage and debrief have stable test attributes. No visual redesign.
3. `scripts/repair-dependencies.mjs` raises the React Start dependency floor, resolves a real npm lockfile with lifecycle scripts disabled, checks all locked versions against the advisory gate and restores the original files on failure. If necessary it requests a transitive core update through npm's resolver. No hand-written package integrity or version data. Successful online resolution is not verified here.
4. `scripts/browser-cases.mjs` defines one representative path for every room; `scripts/browser-qa.mjs` implements real Chromium interactions at 1440×900 and 390×844. It checks direct HTTP routes, unknown routes, entry/escape, no completion on exit, scripted actions, debrief, local completion persistence, replay, document/dialog horizontal overflow, local resource failures, browser errors and next-case/history isolation. Screenshots and JSON reports are emitted only by an actual run. Exact accessible-name recipes may need adjustments when first executed; do not count them as passing tests until they actually pass. No external support links are followed.
5. The harness has an explicit production mode to assert security headers and rejection of unused server-function requests and POST. The default development mode does not certify deployment security. It uses reduced motion to make interaction tests reproducible; manual normal-motion, audio, touch, visual and comprehension QA remains essential.

## Security prerequisite

TanStack's September 30, 2026 advisory CVE-2026-102989 requires `@tanstack/react-start >=1.168.60` and `@tanstack/start-server-core >=1.169.39` for this project. See https://tanstack.com/blog/tanstack-start-security-update-cve-2026-102989 and https://github.com/advisories/GHSA-qx66-fv34-fjm8. These are minimums for that advisory only, not a general security certification. The current npm lock still resolves 1.168.19 and 1.169.9; do not deploy it. Keep the production gate enabled. Use npm, not the historical Bun lockfile. Review any newly resolved dependencies and address audit findings. Do not use `npm audit fix --force` indiscriminately.

## Run on an internet-enabled machine (Node 22)

Extract the archive and open the `feel-the-threat-main` folder. Run the following in a terminal, one command at a time. Stop on any failure.

```sh
npm run release:repair
npm ci
npm run release:verify
```

`release:verify` runs the known-advisory gate, all regression tests, structural audit, semantic typecheck, lint, production build and npm audit. The resulting regenerated npm manifest/lock should be retained in source control after successful review. The repair script changes only the npm manifest and lock; if the lock resolver fails, inspect the exact npm error before retrying.

Install browser tooling separately from the production dependency tree:

```sh
npm install --prefix .qa-tools --no-save --package-lock=false playwright
npx --prefix .qa-tools playwright install chromium
```

For initial development smoke testing, run `npm run dev -- --host 127.0.0.1` in one terminal and `npm run qa:browser` in another (default `http://127.0.0.1:5173`). Set `PHISPLAY_QA_URL` if the server uses a different port. After a successful production build, serve the actual generated production application using its configured hosting adapter or a private staging environment. Do not assume a static Vite preview is equivalent to the server adapter.

PowerShell example for private production staging:

```powershell
$env:PHISPLAY_QA_URL = 'http://127.0.0.1:4173' # replace with the actual private production server URL
$env:PHISPLAY_QA_MODE = 'production'
npm run qa:browser
```

The harness writes `qa-results/browser-report.json` and screenshots. Share the report and any failed screenshots or terminal logs for further fixes. The test script does not publish the site or access external accounts. Do not point it at an unrelated public site.

## Remaining acceptance checks

- Actual build, semantic typecheck, lint and full dependency audit after patching.
- All 28 room walkthroughs at both widths, including all consequence branches beyond the representative paths. Test rapid clicks, interrupted timers, replay, browser back/forward and storage denial. Check direct next-case links and keyboard focus.
- Real visual review at 360/390/768/1440 px: every scene, text legibility, contrast, clipping, touch targets, scrollable dialogs, native controls, original visual character and room-specific cues. Verify normal-motion transitions and reduced motion separately, actual voice playback, audio stops on exit, loading/chunk failures and responsive presentation. Check actual user comprehension, not just correct state values.
- Production CSP/hydration/asset loading, real HTTPS, correct headers on pages and errors, current security audit, staging logs, performance measurements and domain configuration. No launch until these are verified.

Part 29D is not a final release. No asynchronous work or deployment is in progress.
