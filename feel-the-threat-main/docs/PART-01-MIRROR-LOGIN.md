# Part 01 — Mirror Login

## Aim
Teach visitors that familiar branding, urgency, and HTTPS do not authenticate an unexpected login request. Independently access a trusted service before disclosing information. A fictional example, not a claim about a specific historical incident.

## Preserved original behaviors
Nighttime desk, phone wake and vibration, lock-screen alert, home screen, mail inbox with ordinary messages, sender details, simulated browser, address/certificate inspection, fictional login, timed notifications, and Chiku. The source for the other three simulator implementations in PhishingSimulator.tsx is unchanged. All other original simulator files are untouched.

## Changes
- Dedicated case title, chapter rail, physical-scene canvas, evidence count, typography using existing design tokens, mobile layout rules and reduced-motion styles.
- Corrected the wake effect: changing screenOn no longer cancels the notification timer. Timer registry is cleaned up on unmount. Guard repeated completion and overlapping scene transitions.
- Seven observation ids remain, but misleading missing-branding/invalid-certificate/form-validation lessons were corrected. Explicit link inspection works with a button rather than relying on context-menu/long-press.
- Fixed sample credentials only; no editable username or password, live submission, real external attack destination, or credential storage in the revised room. Displayed attack domain uses reserved .invalid suffix.
- Safe paths: report/delete suspicious email, independent trusted-app check, close portal or finish without disclosure. Only simulated submission produces the fictional takeover ending. Observation count does not determine the outcome.
- Room-specific debrief shows account session, recovery contact and access before/after, actual observed actions and recovery guidance. No invented case statistic or named historical incident.

## Educational references
- FTC, How To Recognize and Avoid Phishing Scams: https://consumer.ftc.gov/articles/how-recognize-avoid-phishing-scams — impersonation, independent verification, MFA, reporting.
- FTC, Online Shopping: https://consumer.ftc.gov/articles/online-shopping — HTTPS encryption does not establish legitimacy.
- The takeover is hypothetical and depends on account protections. No live data or attack occurs.

## Verification
13 Node tests passed (6 Mirror Login + 7 existing release tests). Mirror-specific tests exercise the outcome and evidence model, stage metadata and source-level wiring; they do not exercise the rendered React UI. TypeScript parser inspected all 101 TS/TSX source files with zero syntax diagnostics. The full compiler, production build, lint, screenshots, real interactions, responsive rendering and native browser persistence remain unverified. Offline npm ci failed with ENOTCACHED for zod. No Git metadata in the supplied archive; original upload and RC archive are the rollback points. Prior release policy stays in place for now. No claim of production readiness.

## Manual acceptance checks once dependencies are installed
1. Wait for notification; tap or dismiss it, unlock independently, check the trusted app.
2. Read normal mail and suspicious mail; inspect sender, deadline, destination, address, certificate, footer and demo fields.
3. Report or delete the suspicious mail; close portal before disclosure; verify safe outcomes.
4. Use sample account, observe all three fictional notifications, open incident board; verify compromised outcome even after extensive inspection.
5. Restart, exit mid-animation, check no late callbacks, completion storage and mobile layouts.

Next checkpoint: Part 02 — Digital Arrest. Do not reopen additional rooms yet.
