# PhisPlay — release candidate engineering review

**Status: source-level release candidate, NOT production verified.** December 3, 2026. Original source snapshot preserved separately in the supplied ZIP. No dependency upgrades, new services, new rooms, deleted source files or framework changes were made.

## A. Product and architecture
PhisPlay is an interactive museum of digital manipulation. The existing TanStack Start/React 19/TypeScript/Vite/Tailwind 4 application provides SSR routes for the museum, wings and rooms. Attack catalog and narrative data are in `src/lib`; individual room simulators feed the shared simulation controller and debrief. Browser storage records completions. The Lovable Vite configuration uses Nitro for its build target; no hosting migration was attempted. The original Git archive includes a commit identifier in its ZIP comment but no `.git` directory; Git status/history could not be examined. See `CHANGE-MANIFEST.md` for source comparison.

## B. Approved rooms and preservation

| Room | Route | Source-level result | Full browser walkthrough |
|---|---|---|---|
| Mirror Login | `/a/mirror-login` | Allowlisted; original simulator retained | Not run |
| Digital Arrest | `/a/digital-arrest` | Allowlisted; original simulator retained | Not run |
| Fake Recruiter | `/a/fake-recruiter` | Allowlisted; original simulator retained | Not run |
| Awaiting Delivery | `/a/awaiting-delivery` | Allowlisted; original simulator retained | Not run |
| Account Under Review | `/a/account-under-review` | Allowlisted; original simulator retained | Not run |
| Recruiter's Shortcut | `/a/recruiter-shortcut` | Allowlisted; original simulator retained | Not run |

All 13 simulator files, the narrative data files, and the existing Anatomy function were compared to the original archive and are unchanged. Shared completion and launch mechanics have changed and require browser regression testing. Financial Fraud and Deepfake remain sealed; QR Overlay, Telegram Investment and Familiar Voice cannot be started through public routes. Malware is also sealed because no approved room belongs to it. Other unapproved attack routes reject navigation. This is public-route release gating, not authorization or confidentiality: unfinished source is retained and some code may still be present in client chunks. Do not store secrets in it.

## C. Website repair and public presentation
- Single release policy for room routes, wing routes, homepage navigation, archive availability, footer and progress counts. All six approved rooms are accessible without difficulty-based clearance prerequisites; difficulty remains a filter. Sealed wings remain visible in the exhibition as unavailable but not linked from navigation or the case file archive. Other offline cards in open wings are noninteractive.
- The previous nine-room list and unrestricted direct routes conflicted with the six-room release requirement. Old progress remains stored; only exact `true` values for the six approved room keys count toward progress. Unknown/stale entries cannot inflate percentages. Cross-tab storage events and same-tab progress notifications are handled separately.
- Removed unsupported public victim/visitor counts from the three public route templates, while preserving underlying catalog data. Adjusted the footer storage claim to acknowledge local progress.
- Canonicals and sitemap align to the existing configured domain `phisplay.org`, including six room URLs and two open wings. Existing page titles/OG descriptions retained or corrected; added an SVG favicon. Removed the nonexistent in-repository `/security-policy` link from security.txt. No fabricated social statistics or endorsements. Domain ownership, contact mailboxes, actual canonical behavior and social preview image still require owner verification.

## D. Visual and accessibility polish
Preserved existing fonts, palette, dossiers, Chiku, rooms and Anatomy. Removed initial fake full-screen page loader and legacy 2.2-second artificial entry wait. Room code now loads on demand with a genuine Suspense status. Retained the original 4-second narrative consequence transition for standard motion; reduced-motion users bypass it. Removed persistent transform on the page transition (can affect fixed positioning), made scroll-reveal content visible without JS, and let the router own history scroll restoration. Added reduced-motion coverage, focus styles, keyboard navigation to the dropdown, pressed-state difficulty filters, mobile filter wrapping, smaller mobile hero/room headings and a consistent dark server error page. The room shell now locks background scrolling, marks underlying content inert, provides a dialog label, attempts tab focus containment and restores focus on exit. These are source-level improvements; no claim of visual verification, full accessibility conformance or every simulator control being keyboard-accessible.

## E. Performance
Confirmed artificial waits were in source. The lazy simulation boundary is intended to reduce upfront simulator JavaScript, not measured savings. Existing large simulators, ongoing timers, remote fonts/textures/avatars and mobile layouts remain performance review targets. No LCP, CLS, INP, network waterfall or bundle measurement could be collected because dependencies were unavailable. A full room chunk may still contain non-public simulator code; consider separately splitting each room after browser validation rather than restructuring blindly.

## F. Security and privacy

| Priority | Finding | Action / residual risk |
|---|---|---|
| High (release integrity) | Unapproved rooms were accessible through direct slugs | Allowlist guards in both public route loaders; unit/source tests passed. Actual HTTP status and client navigation still need verification. |
| High (simulation safety) | Real-looking scenarios may prompt actual secrets; browser native form submissions were not prohibited by policy | Persistent room warning to use fictional data; CSP `form-action 'none'` in both header declarations. No collection service added. Verify browser behavior and autofill risks. The existing inputs remain unchanged, so visitors must not use real credentials. |
| Medium | Static CSP blocked the Google Fonts used by root, unlike server CSP | Aligned static and SSR policy. |
| Medium | Storage failures could lose same-tab progress or count corrupted keys | Browser-only fallback overlay; exact approved completion values; unit tests passed. A fallback is per-tab and not guaranteed persistent after reload. |
| Medium, unresolved | CSP allows `unsafe-inline`, `unsafe-eval`, broad HTTPS image/connect origins | Retained for compatibility; remove or narrow after live SSR/build testing (nonce/hash evaluation). Confirm actual deployed headers and HTTPS. |
| Medium, unresolved | Existing third-party Google Fonts, pravatar and texture requests; optional Lovable error hook | No new tracking added. Existing resources may disclose network metadata; review self-hosting/licensing and reporting configuration. Do not claim no third-party requests. |
| Unknown | Dependency advisories and deployed platform configuration | Offline audit output is not an up-to-date vulnerability assessment. Registry unavailable; run online audit and inspect actual hosting headers. |

The source contains a generic chart component using `dangerouslySetInnerHTML` to create chart styles; no confirmed untrusted input path was established in public rooms. No broad XSS or injection assurance is claimed. Existing sample server function and optional error reporting remain; review production exposure and privacy before launch. No real payments, external attack capability or credential harvesting was added.

## G. Changes
See `CHANGE-MANIFEST.md`. Major changed areas: release policy, progress storage/hook, room and wing loaders, homepage navigation, room overlay and simulation controller, reduced-motion/scroll hooks, CSS, metadata, CSP and error fallback. Added dependency-free regression suite and favicon. No source files removed.

## H. Executed tests
Environment: Node v22.16.0; npm 10.9.2; system TypeScript parser; Chromium installed.

| Check | Actual outcome |
|---|---|
| Original ZIP / source integrity | 13/13 simulator files byte-identical; original Anatomy function identical; no original files removed |
| `npm run test:release` equivalent (`node --experimental-strip-types --test tests/release.test.mjs`) | 7 passed, 0 failed: allowlists, progress validation, server isolation, fallback storage, route/sitemap integration assertions, CSP alignment |
| Parse all 100 source TS/TSX files | 0 syntax errors with global TypeScript parser (not full type checking) |
| `npm ci --offline --no-audit --no-fund` | Failed: ENOTCACHED for zod tarball |
| `npm ci --no-audit --no-fund --fetch-retries=0 --fetch-timeout=8000` | Failed: registry DNS EAI_AGAIN; npm exit-handler error |
| `npm run build` | Blocked: vite not found |
| `npm run lint` | Blocked: eslint not found |
| `tsc --noEmit` | Blocked: vite/client type definitions missing |
| `npm audit --offline --json` | Returned empty vulnerabilities object without current advisory access; inconclusive |
| Browser / end-to-end / mobile / performance | Not run; no runnable application or screenshots |

No previous automated test suite was identified in the archive. Tests distinguish executable dependency-free logic from static integration assertions; a passing source assertion does not prove router/runtime behavior. No scores fabricated.

## I. Remaining work and decisions
- Confirm complete interactions, dead controls, all branches and debrief/replay for each of the six rooms in a real browser; internal simulator timers and stage transitions were not rewritten. Some existing simulator timers are not fully cleaned up on unmount; the shared transition timer is now cleaned up. Further fixes require reproduction.
- Verify lazy-loaded chunk behavior, direct SSR room responses, unknown route 404s, locked wing/room links, browser back/forward and deep links. Validate actual focus trap and screen-reader experience, narrow-screen scene layouts and reduced motion.
- Review actual external resources and autofill, third-party privacy, security contact ownership, current advisories, CSP and hosting deployment. No external asset replacement or dependency upgrades without testing.
- Confirm no pre-existing content claims need citations. The original Anatomy narrative was deliberately untouched. Social sharing image and verification of metadata on a real public deployment remain outstanding.
- Release-policy decision: six rooms means six public rooms from a fresh visit; progress gating removed for approved exhibits, no automatic wing unlock. Malware sealed because no approved room belongs there. If original difficulty-based unlock was desired, confirm that separately before changing policy.

## J. Deployment readiness / reproducible next checks
From `feel-the-threat-main`, on a network-enabled development machine with compatible Node version:

```sh
npm ci
npm run test:release
npm run typecheck
npm run lint
npm run build
npm audit
npm run dev
```

Use the existing Nitro/Cloudflare deployment setup rather than assuming static hosting is compatible. Verify production runtime against the target host; the ZIP is source, not a deployable build. Test at 320, 390, 768, 1024 and 1440 px widths. In a clean browser verify six public room cards and progress 0/6, complete each room, replay one without increasing count, reload, and test blocked storage. Visit every unapproved direct room and locked wing; expect unavailable UI and 404 status. Test unknown routes and route transitions. Capture actual screenshots and network/performance measurements after installation; test native form behavior without using real secrets. Validate CSP, HTTP security headers, sitemap, favicon and metadata. Do not launch until these checks are complete and failures repaired.
