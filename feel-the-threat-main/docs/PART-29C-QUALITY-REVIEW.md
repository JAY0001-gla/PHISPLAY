# PhisPlay — Part 29C: pre-launch quality pass

**Status: source/model QA complete for this pass; launch remains blocked.** This is a revision of Part 29B, not a replacement implementation. No new rooms, no new runtime dependencies, and no deleted original files. All 28 rooms remain enabled in candidate source. This is not evidence of a successful browser run.

## Changes made

- All 28 debriefs now have a distinct learning lens, reflection question, explanation and practical habit, immediately after the run result. The result wording distinguishes modeled loss, potential exposure and lack of recorded harm without calling the visitor or device secure. The last recorded event is explicitly shown, with the original recorded timeline available below. No fabricated events are inserted. Observation labels are nonjudgmental.
- The shared Chiku guide no longer reads obsolete safe/caught scripts in modern room debriefs. A short Chiku field note stays in the experience, directing the visitor toward their own evidence and results.
- The room transition is a short inline consequence beat instead of a fixed black screen with pulsing text. Stage entry uses opacity rather than a persistent transform that could alter fixed-position descendants. Entry and replay receive focus and scroll to the case stage. Reduced-motion styling is retained.
- Added direct archive/next-case navigation at both room entry and debrief, keyboard focus on the next page heading, better dialog focus traversal (including native audio and details controls), shorter room entry animation and clearer entry instructions. Next-case ordering follows the existing release-policy order; it wraps to the first room. An unfinished run remains disposable on exit, while completed progress is retained. No new progress schema.
- Refined debrief layout using existing dark, amber and investigative font roles; mobile reflection column stacks naturally, and the navigation controls have larger targets. Individual simulator interiors remain independent.
- Browser-in-Browser: hidden page objects can no longer be moved or generate fictitious boundary observations through edge-test controls.
- Café MITM: the journal records the exact selected frame rather than the current transport setting; the comparison count tracks distinct transport types; an empty message experiment cannot be completed. The 12-message limit remains.
- Familiar Voice: the incoming waveform responds to playback, pause, end and errors rather than just whether the call was answered. Transcript and independent callback remain available.
- Macro Document: reporting the attachment now closes it and disables subsequent execution and policy changes; historical modeled execution is retained. No actual code exists.
- QR Overlay: duplicate inspection/confirmation and selection events no longer create redundant state updates.

## Room-by-room acceptance matrix

Each row has a distinct reflection in `src/lib/case-learning.ts`. All room-specific tests in the existing suite passed, and the 22 transition-based models have additional state exploration. The browser checks column is a REQUIRED acceptance checklist, not completed testing. All 28 browser walkthroughs remain pending.

| Room | Key causal distinction reviewed | Required browser acceptance check |
|---|---|---|
| Mirror Login | Portal visit vs sample disclosure vs fictional takeover | Wake phone; inspect inbox/origin; exit before disclosure; follow aftermath and replay. |
| Digital Arrest | Answering vs committed transfer | Decline, inspect, independently verify, model transfer, compare outcomes. |
| Fake Recruiter | Offer vs application launch vs account grant | Traverse job scenes, refuse tool, independently verify, review permissions and outcome. |
| Awaiting Delivery | Link visit vs sample card submission | Inspect order; compare fee; stop safely; review delayed notifications. |
| Account Under Review | Identifiers vs device authorization | Check bank status, devices and activity; compare each disclosure stage; review balance. |
| Recruiter's Shortcut | Launch vs device permission vs account scope | Discard/cancel at each boundary; replay permission ledger. |
| Browser-in-Browser | Page-contained vs independent window | Drag/keyboard edge controls; hide parent; verify evidence; leave and replay. |
| CEO Email Spoof | Queued vs released payment | Compare vendor register and staff directory; hold and release scenarios. |
| Instagram Copyright | Portfolio trust vs actual account record | Inspect profile, warning, account tools; stop at each disclosure stage. |
| QR Overlay | Payer debit vs merchant receipt | Inspect sticker, select independently confirmed recipient, cancel, reconcile. |
| Refund Ghost | Expected refund vs outgoing debit | Review, decline, expire, authorize sample; check ledger arithmetic. |
| Delivery Trap | Visit vs data disclosure vs charge | Inspect parcel and independent record; compare all disclosure/charge states. |
| OLX Marketplace Scam | Verified credit vs item custody | Inspect proof; check bank; model item and cash independently; stop. |
| KBC Fake Lottery | Promised reward vs cumulative fees | Open envelope, verify entry, stop after each fee; check totals. |
| Telegram Investment | Display value vs cash | Compare ledger, withdrawal state, fees and stop. |
| Familiar Voice | Recognition vs independently confirmed person | Verify both local clips and playback waveform; decline/callback/payment branches. |
| AI Video Call | Visual recognition vs independent approval | Compare clean/artifact frames; check approval; hold/release sample payout. |
| 60-Second OTP | Authorization purpose vs deadline | Inspect context; advance clock to zero; refuse/disclose; verify no charge. |
| Urgency Trap | Claimed deadline vs actual service | Advance simulated time; inspect bill; compare house state and outflow. |
| Fake Customer Support | Search prominence vs original account | Navigate search, order history and ticket; compare claimed vs recorded charge. |
| Evil Twin WiFi | Network association vs disclosure | Switch all networks; check venue record; disconnect; review exposure. |
| Café MITM | Readable vs encrypted vs blocked message | Send all three types, inspect historical frame after changing transport, test 12-message limit. |
| WiFi + OTP Intercept | Network connectivity vs separate SMS channel | Toggle network, inspect path/purpose, cancel, review no actual charge. |
| Session Hijack | Window closure vs session invalidation | Load sample incident; close local window; sign out, revoke and expire; retain incident. |
| Screen Share Support | Window/display visibility vs control | Switch apps and scopes; end share; confirm historical visibility. |
| Fake Banking APK | Installation vs special permissions | Inspect publisher; discard, install, grant/revoke, remove; verify history. |
| Macro Document | View/edit vs modeled execution | Compare both policies; report before/after opening; ensure closure and history. |
| Malicious USB | Connection vs recognition vs grant | Compare policies; recognize, disconnect, report; check historical authorization. |

## Actual verification

- `npm run test:rooms`: 149 tests passed, zero failures (119 prior + 30 new).
- 22 transition models: 2,397 distinct reachable states, 15,465 transition evaluations (excluding the repeated deterministic comparison call). Café enumeration is bounded to four messages to avoid exponential ordered-journal growth; separate capacity test exercises 12 messages. Scalar stage models are explored with the secondary reviewed/opened boolean set to true; existing tests separately cover both flag values. The six cinematic flagship rooms retain the prior focused logic/source tests; no complete state-space proof of their UI is claimed.
- `audit:source` with the locally installed TypeScript parser: 137 source files, zero syntax diagnostics, 28 catalogue routes and 28 lazy modules, 100 evidence definitions.
- PostCSS parsing: 13 CSS files, 1,404 rule nodes. CSS parsing is not visual verification and does not establish Tailwind compilation.
- 28 active simulator files scanned for direct input/form/iframe markup, dangerous HTML insertion, direct fetch/XHR, eval, actual device API calls and WebSocket/window.open: no matching patterns. This is a limited text scan, not an application penetration test.
- `npm ci --offline --ignore-scripts --no-audit --no-fund`: failed with ENOTCACHED on zod 3.25.76. Registry hostname resolution returned no address.
- `npm run release:check` and `npm run build`: expected failure due to vulnerable and missing TanStack dependencies. Compiler was not reached. Gate was not bypassed.
- Advisory reconfirmed against https://tanstack.com/blog/tanstack-start-security-update-cve-2026-102989 and https://github.com/advisories/GHSA-qx66-fv34-fjm8 . Patched floors: react-start 1.168.60, start-server-core 1.169.39. Existing lockfile remains 1.168.19 / 1.169.9. A package manifest/lock edit without a real resolution would not constitute a fix.
- No semantic full-project type check, dependency vulnerability sweep, live security-header test, browser interaction, audio playback test, actual rendered screenshot, performance measure, mobile layout check or user comprehension study was possible. Do not advertise production readiness.

## Final acceptance gates (not passed)

1. In a network-enabled environment, resolve and install a compatible patched TanStack dependency tree; regenerate and review the npm lockfile, reconcile other lockfiles used by hosting, run the advisory gate and full dependency audit. Do not deploy the vulnerable previous build or bypass the gate.
2. Run full typecheck, lint, tests and actual production build. Inspect output bundles, dynamic import paths, hydration, security headers and console errors.
3. Execute the above matrix in a real browser against the production build. Test keyboard-only, screen reader, reduced motion, touch and desktop/mobile/tablet widths (360, 390, 768, 1280, 1440). Test exit/replay during timers and audio, rapid double-click, back/forward, next-case navigation, storage disabled, empty results, direct routes and reload failures. Measure viewport overflow and layout shift.
4. Measure loading, actual bundle sizes, LCP/CLS/INP and animation performance. Verify all educational references, optional external links, local media and font fallback behavior. Have real visitors assess whether each room explains its causal mechanism without requiring prior cybersecurity knowledge.
5. Repair observed runtime or visual problems and repeat regression testing before authorizing release.
