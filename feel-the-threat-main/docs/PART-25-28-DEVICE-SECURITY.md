# PhisPlay — Parts 25–28: Device security

Base: Parts 01–24 Network Checkpoint. Original React/TanStack architecture retained. No Git history was included in the checkpoint ZIP; original ZIP is the rollback point. No new catalogue entries, services or dependencies. All 30 pre-existing simulator TSX files are byte-identical to Part 24, including legacy implementations retained for rollback.

## 25 — Screen Share Support
- `ScreenBoundarySimulator.tsx`: parallel local desktop and modeled remote viewer, independently navigable Support, Orders and Private notes. A fixed sample window share differs from full-display share; the viewer follows active sample apps only for full-display scope. Control is modeled as a separate grant, never real remote input. Independent service verification and end-session actions are accessible. Historical private visibility and control grants persist after revocation, with no inferred payment.
- Design: slate-blue desktop chrome, differentiated private-note sheet, inactive remote screen, connected indicator, event-linked reveal, access record.
- Evidence: share-scope, share-private, share-stop.
- Guidance: https://consumer.ftc.gov/articles/how-spot-avoid-and-report-tech-support-scams

## 26 — Fake Banking APK
- `BankAppBoundarySimulator.tsx`: Android-inspired phone with unexpected update notice, inert package review, publisher record, independent bank update register, separate notification/accessibility permission ledger, removal. The model requires review and source inspection before modeling installation; grants are separate and only available when the sample app is installed. Removal clears current grants, preserving historical grants. No APK exists; no OS settings or APIs are invoked. No bypass instructions, downloads or real permission prompts.
- Design: green/ivory phone frame, bottom-sheet transitions, structured permission register. Not a pixel-exact Android interface; real settings and protections differ by version.
- Evidence: apk-publisher, apk-official, apk-access.
- Guidance: https://support.google.com/googleplay/answer/2812853 and https://developers.google.com/android/play-protect/warning-dev-guidance

## 27 — Macro Document
- `DocumentTrustSimulator.tsx`: fictional office inbox, inert report, source verification, Office-style ribbon, document preview and execution journal. Compare modern blocking policy with an explicitly labeled legacy permissive model before opening. Viewing/editing alone is not execution. The modern model blocks executable content even after editing; the legacy model records a hypothetical execution event when separately selected. No real macro, script, executable attachment, or technique for changing real policies is supplied.
- Design: slate office chrome, light paper, table and ink stamp, warning strip, independent execution record. Modern defaults vary by application, policy and version.
- Evidence: doc-source, doc-boundary, doc-verify.
- Guidance: https://learn.microsoft.com/en-us/microsoft-365-apps/security/internet-macros-blocked

## 28 — Malicious USB
- `PeripheralTrustSimulator.tsx`: custom schematic USB and computer port on an illustrated workbench. Device connection, recognition and authorization are different state transitions; managed policy denies the modeled unknown peripheral while unrestricted comparison allows a hypothetical grant. Disconnect/report end the active connection, retaining historical permission. Reporting before connection prevents it. No USB APIs, hardware events, commands, payloads or real files.
- Design: warm wood/bronze evidence desk, device translation on connection, hardware-style monitor with port/recognition/policy flow.
- Evidence: usb-origin, usb-class, usb-policy.
- Guidance: https://www.ncsc.gov.uk/collection/device-security-guidance/policies-and-settings/using-peripherals-securely

## Integration and tests
All four existing slugs now dispatch to dedicated simulators. `device-room-model.ts` contains four pure state machines. `simulation-content.ts`, `DebriefSystem.tsx`, `Guide.tsx` and catalogue hook copy are aligned to the revised mechanics. Local histories go through the existing replay and debrief contract. `device-rooms.css` implements four independent layout compositions, responsive breakpoints, focus affordances and reduced-motion rules. Existing fonts and shared architecture are unchanged. Original release allowlist remains six public rooms until the final integration/verification stage; the other 22 are source-integrated but not publicly accessible yet.

Actual checks: `npm run test:rooms`: 103/103 passed (14 new tests), including reachable-state exploration, evidence-ID/source wiring checks, no actual device APIs, and the full catalogue check (28 distinct slugs, explicit dispatcher and investigation content for each). TypeScript syntax parser: 133 files, 0 syntax errors. 30/30 prior simulator TSX files byte-identical; no prior files removed. No full semantic type check, production build, lint, dependency audit, rendered screenshots or real browser walkthroughs claimed. `npm ci --offline --ignore-scripts --no-audit --no-fund` failed with ENOTCACHED for zod-3.25.76.tgz. No node_modules included.

## Remaining Part 29
Site-wide design, navigation and archive, progress for all approved rooms, release allowlist and sitemap, consistent debriefs and mascot, asset/typography review, accessibility, performance, deployment and full runtime checks. Resolve dependencies and actually build/launch before calling the application production-ready. All 28 source revisions are recorded, not a verified launch. The four new experiences are deliberately schematic defensive simulations, not operational offensive tooling. The earlier legacy files remain but are not dispatched by these four routes.
