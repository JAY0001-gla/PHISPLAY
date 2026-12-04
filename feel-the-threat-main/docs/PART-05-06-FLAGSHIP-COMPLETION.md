# PhisPlay — Parts 05–06: flagship source milestone

Base: Parts 01–04 Flagship Checkpoint. Original React/TanStack application, no new dependencies, no new rooms. This milestone revises the final two of the six initially public rooms. It does not certify their runtime completion.

## Part 05: Account Under Review

**Aim:** Distinguish identity disclosure, authorization and actual financial transactions. KYC pressure, authority and false reassurance are the human mechanisms. Original ordinary inbox, incoming warning, portal stages, progress, confirmation, time jump and notifications are retained.

- Corrected the forced ending: the visitor may end the interaction or open the saved fictional bank app independently once the notice appears. The separate account-status, device and activity tabs compare the claim with the independent record. A fictional opening balance is retained throughout because the room does not model a transfer.
- Five ordered exposure states: none, opened, customer-id, identity, device. Four outcome categories. Out-of-order transitions and downgrades are ignored. Disclosure remains recorded after leaving. Completion uses the actual state and whether the bank app was opened, not a fixed attacker timeline.
- Three evidence controls: restriction/sender claim, displayed domain, separate device authorization notice. Evidence feedback is independent of disclosure. The visitor sees the purpose mismatch in the fictional authorization.
- All editable bank/identity/OTP fields removed, replaced by clearly fixed demonstration records. No real brand, support number, network calls, payments or bank access. Reserved invalid domain displayed as non-navigating text. Removed unsupported bank incident statistics and the assertion that an OTP automatically produces a financial loss.
- Individual visual direction: restrained blue/charcoal banking hardware, separate light bank-app interface, readable ledger figures, responsive phone sizing and independent exit beneath the device. Existing Chiku and site typefaces retained. CSS parsed, rendered appearance not verified.
- Educational reference: RBI KYC fraud advisory, https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=57244 . Fictional scenario, not a reconstruction of an identified victim's incident.

## Part 06: Recruiter's Shortcut

**Aim:** Demonstrate the difference between trusting a professional process and authorizing specific software/device/account capabilities. Different from Fake Recruiter: a longer career process, simulated desktop installation and permission audit are central.

- Preserved ten distinct original stages: opportunity, conversation, invitation, interview, offer, onboarding, tool, installation, breach, reconstruction. Offer acceptance now has a visible separate continuation step. Sample reply selector replaces editable text. External avatar URLs replaced with two local fictional SVG portraits. All simulated domains are reserved .example/.invalid.
- Ignoring the recruiter, discarding the download, cancelling the unidentified-app prompt, declining device permissions and declining the account grant are effective exit actions. A separate withdrawal control is available in the room. No forced retry or delayed advancement after refusal. The device/app model requires a launch before a device grant, and device grant before the account grant in this specific narrative (not a general requirement of OAuth).
- Three grant events, four reachable exposure states, three outcomes: safe before launch, partial device exposure after launch, illustrative account compromise after account scopes granted. Inspection is not counted as permission approval. A five-row access audit records local app, screen/control, mail read, file read/write and continuing access. Actual choices are displayed separately from the possible attack lifecycle; no proof of theft is asserted.
- Preserved original job-platform, video-call, offer document, desktop and permission dialog environments. Added editorial case masthead, distinct progress chapter typography, dark blue permission audit and scrolling mobile installer overlays. Local fictional avatars intentionally replace photoreal external avatars. No actual software download, installation, account linking or permission request.
- Educational references: FTC fake recruiter guidance https://consumer.ftc.gov/consumer-alerts/2025/07/job-scammers-are-looking-hire-you ; Apple app safety https://support.apple.com/en-us/102445 ; Google account data-sharing guidance https://support.google.com/accounts/answer/14012355 . These support the separate concepts, not a claim that this exact fictional incident occurred.

## Verification

- 31 cumulative Node tests passed, including 10 new model and source-integration tests. Tests cover every ordered bank exposure level and two verification branches per level; shortcut launch/device/account dependency and refusal wiring; local assets, safe data inputs, debrief connections and CSS import.
- 106 TypeScript/TSX files syntax parsed with zero parse errors. New CSS parsed by PostCSS. Neither check is equivalent to full TypeScript semantic validation or browser testing.
- 11 of 13 simulator files unchanged byte-for-byte. No original files deleted; release allowlist unchanged.
- `npm ci --offline --ignore-scripts --no-audit --no-fund` fails ENOTCACHED for zod-3.25.76. Full production build, semantic typecheck, lint, actual desktop/mobile interaction walkthrough, screenshot and visual verification are pending. No fabricated screenshots or performance claims.
- Shared changes: neutral reconstruction transition instead of a fictitious time jump; debrief wording distinguishes partial exposure from a simulated incident; two room-specific educational guidance branches. Briefings and simulation-content entries updated for these two rooms.

## Next milestone

Parts 07–09: Browser-in-Browser, CEO Email Spoof, Instagram Copyright. Inspect existing shared PhishingSimulator before splitting only what needs independent treatment. Preserve the six revised flagships. Keep unfinished rooms locked until final integration and verification.
