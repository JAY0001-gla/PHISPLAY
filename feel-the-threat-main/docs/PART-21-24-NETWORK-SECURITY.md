# PhisPlay — Parts 21–24: Network Security

## Scope and architecture
Continued from the exact Parts 01–20 checkpoint, retaining React/TanStack, museum typography, release policy, original room implementations and existing debrief infrastructure. Four existing catalogue entries are now independently routed to four new simulators. No new rooms or dependencies. The legacy WiFiSimulator remains for rollback but is no longer imported by SimulationExperience. No live network, packet capture, network configuration, authentication, real credentials, OTPs or session tokens are used by these new labs.

## 21 — Evil Twin WiFi / Connection pending
- Distinct airport lounge illustration, departure board, boarding pass, information desk and phone network selector.
- Compare lookalike names and a directory-confirmed network, inspect the unexpected portal request, switch to cellular, disconnect, or choose a clearly labeled fictional disclosure. Joining a network does not prove account compromise; leaving does not undo prior disclosure.
- Evidence: independent directory, lookalike selection, unexpected account request. The confirmed network must be checked first in this model. Strong signal is not authentication.

## 22 — Café MITM / Between the tables
- Dedicated coffee-toned transport observatory: laptop, shared network, sample service, animated sample message paths, observer panel and selectable message journal.
- Choose harmless cleartext HTTP, properly validated HTTPS, or invalid certificate. The latter blocks the application message. Correct HTTPS prevents ordinary passive inspection of application content, not all metadata visibility. Transport protection is distinct from service legitimacy.
- Journal retains earlier observations when the mode changes. 12-message limit bounds history. No real packets, interception instructions or external communication.

## 23 — WiFi + OTP Intercept / Two paths. One decision.
- Separate illustrated Wi-Fi and standard cellular SMS lanes with independent state, fictional phone, masked authorization, purpose inspection and cancellation.
- Corrects the original assertion that connecting to Wi-Fi alone exposes ordinary cellular SMS. This is a conceptual channel comparison, not a model of Wi-Fi calling, carrier compromise or device compromise.
- A fictional disclosure models potential authorization exposure only, with no inference of account access or financial loss. Cancellation prevents further disclosure but retains prior history.

## 24 — Session Hijack / Who is still signed in?
- Device/server inventory board, independent local and unfamiliar session status, illustrative absolute expiry clock, session inventory and revocation controls.
- Load an already-existing hypothetical incident rather than modeling how access was obtained. No usable token values, replay requests or cookie APIs. Local window closure, local sign-out, unfamiliar-session revocation, all-session revocation and modeled expiry differ. The clock is visitor controlled; 30 minutes is an illustrative absolute lifetime, not a universal timeout.
- Revocation removes current access but preserves incident history. The final debrief classification reflects historical exposure rather than claiming that revocation erases it.

## Presentation and accessibility
Distinct airport blue/glass, café wood/amber, dual-channel teal schematic and violet session inventory designs. Shared infrastructure only for report footer, button behavior, typography and focus. Responsive breakpoints, reduced-motion rules, native button controls, accessible pressed states, status text and live report updates. SVG airport artwork is local; no new font or image requests. Visual fidelity, contrast and mobile layouts have not been tested in a running React app.

## Educational sources
- FTC, Are Public Wi-Fi Networks Safe? https://consumer.ftc.gov/articles/are-public-wi-fi-networks-safe-what-you-need-know
- NIST SP 800-63B-4, Authentication and Authenticator Management: https://pages.nist.gov/800-63-4/sp800-63b.html
- OWASP Session Management Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html

## Verification
- Node test suite: 89 passed / 0 failed (77 prior + 12 new). New tests exercise connection gates and disclosure retention, transport visibility and bounded history, separate channel and cancellation, local versus server session state, revocation and expiry, reachable-state invariants, route/evidence/debrief integration and source-level isolation checks.
- TypeScript parser: 128 source files, 0 syntax diagnostics. This is not a semantic type check.
- All 26 prior simulator files byte-identical to the previous checkpoint; no original files removed.
- Offline npm ci retried, blocked by ENOTCACHED for zod-3.25.76.tgz. Full build, semantic type checking, lint, live browser walkthroughs, runtime screenshots, accessibility and performance measurements remain unverified. The package contains source, not a compiled deployment.
- Original six-room public allowlist unchanged. New rooms remain sealed pending final integration and verification; no public access claim.

## Next
Parts 25–28: Screen Share Support, Fake Banking APK, Macro Document and Malicious USB. Then final integration and launch review.
