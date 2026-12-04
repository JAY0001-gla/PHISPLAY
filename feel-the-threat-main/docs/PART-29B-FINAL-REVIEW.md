# PhisPlay — Part 29B: final engineering review

**Status: cumulative source release candidate; do not deploy yet.** Date: 2026-12-04.

## Scope and product

Built from Part 29A without replacing the original TanStack Start/React architecture. All 28 existing exhibits remain enabled in source, across five wings (6 phishing, 10 social engineering, 5 financial fraud, 5 malware and 2 deepfake). All 34 simulator files are byte-identical to the preceding checkpoint. No new rooms or runtime dependencies. Original museum, typography and Chiku retained. No Git repository was included; the prior ZIP is the rollback point.

## Confirmed findings and changes

| Severity | Finding | Action / residual risk |
|---|---|---|
| Critical (upstream CVSS 9.3) | Lock resolves @tanstack/react-start 1.168.19 and @tanstack/start-server-core 1.169.9, within the affected ranges of CVE-2026-102989. | Removed unused example server function. Read-only request guard rejects server-function namespace, transport header and unsupported methods before framework dispatch. Added a fail-closed npm production prebuild gate. This is defense in depth, NOT a framework patch or verified deployed mitigation. Dependency upgrade and runtime verification remain mandatory. |
| High | Production CSP permitted eval and broad external connection/image destinations. | Removed unsafe-eval, restricted connections/images to local origin (data/blob images retained), blocked frames and specified local media. Added no-referrer and denied more sensitive device APIs. Inline scripts/styles are still allowed for existing hydration/styles; strict nonce-based policy requires actual SSR validation. No deployed headers tested. |
| Medium | Unused sample server mutation and optional telemetry hook. | Removed sample function and disconnected root error reporting hook; no new collection added. Server middleware logs errors only in dev. |
| Medium | Empty visitor replay substituted generic attack timeline. | Shows explicit empty-state instead; no fabricated visitor events. Unknown observation IDs ignored; known flags counted only. |
| Medium | Simulator chunk failure could lose the room's normal exit UI. | Added local room error boundary with exit and reload actions; not browser-tested. |
| Low | Phase indicator marked unused legacy phases as complete. | Progress indicator now shows only the appropriate phase sequence and aria-current. |
| Low | Obsolete urgent-voice dispatch alias. | Removed from active switch; exact 28-room catalogue and 28 modules checked. |
| Low | Unverified security contact and privacy wording. | Moved security.txt to a nonpublic draft, pending verified contact. Footer discloses Google Fonts and optional external links; progress stays local when storage works. |

CSP stays disabled by this wrapper in development to avoid blocking HMR; the production policy must be verified on the real host. Removed HSTS preload/includeSubDomains directives rather than committing unverified subdomain/preload behavior. HSTS remains max-age=31536000. The legacy unused implementations remain in source; they are not publicly routed. Do not expose the raw repository as a website. No real credential/OTP collection or attack execution has been introduced. Third-party font loading remains; consider self-hosting appropriately licensed fonts after verifying assets and typography. No privacy policy or contact ownership has been certified.

## Verification performed

- 119/119 Node regression tests, including 9 added tests for policy, release gate, source integration and error handling.
- 136 TypeScript files parsed with global TypeScript, 0 syntax errors. This is NOT semantic typechecking.
- Structural catalogue audit evaluated actual data with inert icon stand-ins: 28 rooms, 28 unique active lazy modules, 100 evidence definitions, matching investigation counts and no duplicate IDs. It does not execute the simulators or validate every user interaction.
- All 34 simulator files byte-identical to Part 29A.
- npm ci --offline --ignore-scripts failed with ENOTCACHED for Zod; prior online registry attempt failed DNS. No dependency tree installed.
- npm run build stopped at new security gate (expected); compiler/bundler not reached.
- npm run typecheck failed: missing vite/client. npm run lint failed: eslint missing. No full dependency audit possible.
- Browser walkthroughs, audio playback, actual screen captures, hydration, accessibility, responsive layout, deployed security headers, bundle sizes, web vitals and live hosting are unverified. No fabricated screenshots or metrics.

## Release procedure (network-enabled environment)

Use Node 22.16+ (or a compatible supported newer Node) and npm. Do not deploy the current lockfile. The package-lock and bun.lock remain the original dependency resolutions; npm is the documented release path. Do not use bun.lock for release unless separately updated and verified. First resolve a patched TanStack dependency set and review the new lockfile. Example command (requires network, not executed here):

```sh
npm install @tanstack/react-start@1.168.60 --save-exact --package-lock-only --ignore-scripts
npm run release:check
npm ci
npm run release:verify
```

The example uses the first patched React Start version, not a claim it is the latest or free of other vulnerabilities. If the resolved core is below 1.169.39, or the audit finds other issues, resolve compatible patched versions and re-run all checks. Do not force audit fixes or bypass the gate. The gate checks these specific advisory version floors only; npm audit and code review still matter. Lockfile integrity/version checks do not prove absence of malicious or vulnerable packages. If using a newer release, review its compatibility with Lovable's Vite integration. The existing build uses Lovable/TanStack Start/Nitro, whose hosting defaults may target Cloudflare. Do not assume the SSR source ZIP is a static Vercel site. Inspect the actual generated deployment output and configure the host accordingly. Do not use build:dev as a production bypass.

## Mandatory browser QA after build

For all 28 routes: direct navigation, start, every meaningful control and evidence interaction, refusal path, simulated exposure path where available, debrief, replay, exit and stored completion. Test 360, 390, 768 and 1440 px widths; keyboard-only focus, Escape, reduced-motion, audio, and blocked browser storage. Check unknown routes and missing chunk fallback. Confirm no real data entry, network/device access or unexpected outgoing requests. Test production CSP against actual hydration, scripts, fonts, audio and same-origin assets. Validate request guards on the deployed hosting stack; reject the server-function route at the edge if relevant. Confirm actual sitemap/domain and verified security contact before indexing. Measure bundle sizes and real browser metrics. Verify all existing external reference links. Run dependency audit and recheck current upstream advisories before launch.

## Sources

- TanStack advisory (2026-09-30): https://github.com/TanStack/router/security/advisories/GHSA-qx66-fv34-fjm8
- Maintainer patch instructions: https://tanstack.com/blog/tanstack-start-security-update-cve-2026-102989
- CSP guidance: https://developer.mozilla.org/en-US/docs/Web/Security/Practical_implementation_guides/CSP
- Hosting documentation: https://tanstack.com/start/latest/docs/framework/react/guide/hosting

## Decision

Room and museum development is source-complete, but launch approval is withheld. The known vulnerable dependencies and unavailable build environment are blocking issues. No further cosmetic redesign is a substitute for passing the real build and browser tests.
