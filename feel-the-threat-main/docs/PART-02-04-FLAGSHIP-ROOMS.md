# PhisPlay — milestone 02–04

Base: Part 01 Mirror Login checkpoint, original React/TanStack application. No framework replacement, no rooms added or unlocked. This milestone independently revised Digital Arrest, Fake Recruiter, and Awaiting Delivery; the other ten original simulator files (including Mirror Login) are byte-identical to Part 01. The shared debrief and simulation content have targeted changes. The original route policy still exposes six rooms. Archive input has no `.git` directory; the previous ZIP is the rollback checkpoint.

## 02 — Digital Arrest

**Aim:** distinguish claimed authority from independent verification, recognize isolation as a pressure tactic, and understand that ending the call before a payment avoids that financial exposure.

**Preserved:** incoming phone call, manually advanced audio transcript, document view, threat/isolating scene, fictional portal, relief and staged aftermath. No actual camera, microphone, call, payment or fullscreen lock.

**New:** investigative call dossier with live line-state, large Special Elite heading, four contextual inspections (caller, document provenance, isolation, payment), immediate observation feedback. Decline or disconnect before the simulated transfer, or disconnect during processing; the latter cannot undo the fictional committed transfer. The independent-channel scene replaces the call with a calm advisory view. Visitor can consult the summarized advisory, record verification, preserve a fictional call record, and open the incident file. Removed arbitrary risk scoring, cleaned up transfer timers, shortened staged aftermath waits, replaced automatic finish with explicit review, aligned the simulated amount at ₹150,000 and removed a contradictory additional debit. Call identifiers masked and document labeled fictional. Outcome model uses transfer commitment only. Evidence inspection does not change transfer outcome. No actual evidence file is saved or report sent.

**Evidence basis:** Government of India, TRAI advisory via PIB: https://www.pib.gov.in/PressReleasePage.aspx?PRID=2153153&lang=2&reg=48 ; CBI reporting guidance https://www.pib.gov.in/PressReleasePage.aspx?PRID=2280197&lang=2&reg=48 . No legal digital arrest procedure; independently confirm genuine official notices, disconnect and do not pay; contact bank and 1930 promptly if funds sent. This is an illustrative scenario, not a reconstruction of a particular real incident.

## 03 — Fake Recruiter

**Aim:** recognize that an attractive professional opportunity does not establish the employer's identity or justify authorizing a tool or existing work account.

**Preserved:** physical home-office desk and sticky note, professional-network connection, conversation, interview invitation and outcome, compensation, offer letter, onboarding, fictional OS tool, and alert sequence. Distinct blue/white professional visual language, recruitment progression stamps and an independent careers ledger. Existing named recruiter replaced with a fictional avatar; local textures replace third-party remote requests. Meeting/address identifiers are inert fictional strings.

**New:** inspect offer terms, software provenance and account permissions, decline connection or defer the interview, switch to an independent career registry to compare the claimed vacancy and recruiter, return to the reconstruction or withdraw. Registry is a fictional fixture (not a live employer database). Actions recorded from actual stage transitions, inspection and registry choices. Distinct outcomes: no tool run = Threat Avoided; sample tool run = Partial Exposure; sample account authorized = Account Compromised in the illustrative branch. No real app, download, authentication, account access or credential collection. Original automatic fabricated replay replaced by actual visitor events. Removed unsupported attack statistic and judgmental wording. Existing offer/OS interface remains; runtime mobile overflow still needs checking.

**Evidence basis:** FTC, https://consumer.ftc.gov/consumer-alerts/2025/07/job-scammers-are-looking-hire-you and https://consumer.ftc.gov/consumer-alerts/2023/08/scammers-impersonate-well-known-companies-recruit-fake-jobs-linkedin-other-job-platforms . Independently verify the vacancy/employer, do not trust supplied contacts alone. IT/security help and permission revocation as appropriate after exposure.

## 04 — Awaiting Delivery

**Aim:** distinguish an actual order from an unrelated text exploiting coincidence and the small-fee framing. Opening a link and submitting card details are separate actions.

**Preserved:** ordinary phone messages, delivery alert, thought bubble, tracking progress, hold notice, fee screen, time jump and bank notification sequence. Warm orange parcel-route framing, independent paper receipt inside the phone. Replaced editable card fields with fixed display-only fictional values; domains use .invalid. No actual SMS, card entry, transaction or delivery.

**New:** inspect sender, address, pressure and fee. Open original order (fictional Canvas jacket / Parcel Studio / DEMO-20481 / ₹0 outstanding), compare with claimed reference GP-889420, return to the message or exit. The mismatch is a reason to avoid the unverified message, not general proof that every mismatch is fraud. Timer cleanup prevents delayed tracking transitions when the view closes; pause tracking while receipt open. Aftermath no longer disappears automatically before the visitor can read it. Explicit review action, two consistent illustrative INR alerts. Outcome model: unopened and no disclosure = Threat Avoided; link opened without disclosure = Mostly Safe; sample card submission = Financial Loss Simulated. Actual financial misuse is not inevitable.

**Evidence basis:** FTC https://consumer.ftc.gov/consumer-alerts/2025/04/think-text-message-usps-it-could-be-scam and https://consumer.ftc.gov/consumer-alerts/2020/09/heard-about-waiting-package-phishing-scam . Check original order via independent channel; if card details were exposed, contact issuer promptly. Fictional reconstruction not a claim about a specific courier.

## Verification

- 21/21 dependency-free Node tests passed (7 release, 6 Mirror, 8 new flagship model/source tests). Test command `npm run test:rooms`.
- 104 TypeScript/TSX files parsed without syntax diagnostics via globally available TypeScript parser. Not equivalent to type checking.
- Offline `npm ci` failed (ENOTCACHED zod 3.25.76); original dependency install network blocker remains. Full type check, lint, production build, visual verification and real interaction testing cannot be certified. No screenshots generated or mocked as real.
- No original files deleted. Ten other simulator files preserved byte-for-byte. No new dependency or public room. Tests verify model decisions and source connections, not React runtime behavior, focus or layout. Some old simulator text and visual details remain; full runtime QA is required.

## Next milestone

Parts 05 and 06: Account Under Review (banking identity and authorization boundaries; independent account status) and Recruiter's Shortcut (separate from Fake Recruiter: career progression, onboarding app permissions and account grants, real choices and causal outcomes). Then resume the remaining locked rooms one by one or in meaningful groups. No launch-ready claims until build and browser checks.
