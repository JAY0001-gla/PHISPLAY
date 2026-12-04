# PHISPLAY / Part 29A — Museum integration

**Status: source-integrated release candidate; not a verified production build.**

Base: `PhisPlay-Parts-01-28-Room-Completion-Checkpoint.zip`. The archive contains no `.git` directory, so this source archive is the rollback checkpoint. No new exhibit, dependency, framework or backend was added. All 34 files in the original simulator directory are byte-identical to the Part 28 checkpoint.

## Product presentation

The homepage now uses a large Special Elite wordmark, Kalam introduction, JetBrains Mono archival labels, the original custom PhisPlay icons, Chiku's original CSS 3D guide, a fingerprint dossier and a restrained orbit animation. Five wing illustrations use different visual metaphors: overlapping browser panes, an incoming phone call, a payment card, a circuit and synthetic-media waveform. The wings have blue, red, amber, green and violet presentation accents. All art is local inline SVG/CSS; no new imagery provider is used.

The new archive replaces the earlier redundant discovery blocks. Search supports case-insensitive, whitespace-normalized multiword matching, with wing, difficulty and completion filters. The empty state resets the filters. A shared archive implementation is used by home and all five wing routes. Progress and resume links reflect the existing completion store; no progress keys are deleted or migrated. Completed indicates experienced, not successful threat neutralization. The resume suggestion chooses the first incomplete catalogue entry, not a saved in-room session. Difficulty remains descriptive.

The Anatomy concept remains as a short four-stage explanatory section, not a new simulator. The redundant final call-to-action band, locked-room placeholder cards and unverified footer contact claims were removed from the public templates. The new footer explicitly distinguishes local progress from external educational-resource links. Mobile menu, skip link, visible focus, labelled filters, live counts, responsive grids and reduced motion are included in the scoped museum stylesheet. These are source implementations, not verified layout measurements.

## Release integration

The allowlist now includes all 28 original room slugs and all five original wing slugs. Unknown routes and obsolete emotion-wing slugs remain rejected. This deliberately supersedes the earlier six-room release restriction under the user's later instruction to complete the entire catalogue. No live deployment was performed. The sitemap includes the homepage, five wings and 28 room routes (34 URLs); root and homepage descriptions now reference the full collection.

## Shared room experience

Each of the 28 active simulator components now has a separate React lazy import. The existing route Suspense boundary handles chunk loading. This is intended to reduce unnecessary module loading; chunk sizes and actual network performance have not been measured. The shared final transition is 550 ms instead of 4 seconds (zero for reduced motion). Debrief/replay focus and scroll reset are implemented. Escape closes the room dialog, and exit retains its existing teardown and focus restoration. The maximum simulation viewport width is increased to 1500 px for technical environments. These changes are outside all individual simulator files.

The original optional case briefing is now collapsed by default so it does not spoil the experience. Five old briefing entries contained unverified named operations, exact incident amounts or unsupported scale claims. Those sections were replaced with descriptions of the fictional reconstruction, rather than presenting invented case reports as fact. Existing source references elsewhere remain; a comprehensive citation/link review remains outstanding.

## Verification actually performed

- `npm run test:rooms`: 110 passed, 0 failed. Seven additional archive/shared-integration tests, with the previous release-policy tests updated to the authorized 28-room catalogue. Model tests and source-integration checks are not browser tests.
- TypeScript parser: 135 `.ts`/`.tsx` source files, zero syntax diagnostics. This is not semantic type checking.
- `tinycss2` top-level parse of new museum stylesheet: 132 rules, zero parser errors. This is not a computed-style or visual check.
- ZIP byte comparison: all 34 existing simulator directory files identical, no old source files deleted.
- `npm ci --offline --no-audit --no-fund`: failed, ENOTCACHED for zod-3.25.76.
- `npm ping --fetch-retries=0 --fetch-timeout=7000`: failed, EAI_AGAIN resolving registry.npmjs.org.
- `npm run build`: blocked, vite not installed.
- `npm run typecheck`: blocked, missing vite/client definitions.
- `npm run lint`: blocked, eslint not installed.
- No dependency vulnerability audit, real React browser walkthroughs, screenshots, audio playback, responsive layout measurement or Core Web Vitals measurement was completed.

## Remaining release gates / next milestone

1. Install the lockfile dependencies in a network-enabled environment. Do not substitute a new framework or static mock for the original app.
2. Run semantic type check, lint, production build and actual browser walkthroughs of every route and meaningful room branch. Verify replay, exit/keyboard interactions, local-storage persistence, lazy chunk failures and mobile overflow.
3. Review dependency security, active versus dormant legacy simulator code, external references and font requests, actual server CSP and deployment headers. Do not assume source checks constitute a security audit. The existing CSP retains unsafe-inline/unsafe-eval allowances and broad HTTPS connect/image sources; tightening requires runtime testing. The original Lovable build/SSR setup and optional reporting hook are not replaced in this milestone.
4. Measure actual loading, chunk sizes and Core Web Vitals, verify the domain/hosting, check external learning links and smoke-test the deployed build.

Commands from the project root: `npm ci`, `npm run test:rooms`, `npm run typecheck`, `npm run lint`, `npm run build`, `npm audit`, `npm run dev`. Review the actual configured TanStack Start/Nitro hosting target before deployment; this is not a static-only Vite site.

The project should not be called production-ready until these gates pass. Keep the Part 28 archive as the rollback point.
