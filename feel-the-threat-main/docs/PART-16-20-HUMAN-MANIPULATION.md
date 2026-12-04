# PHISPLAY — Parts 16–20: Human manipulation

## Scope and architecture
Continued from the Part 15 ZIP, retaining the original React/TanStack application, existing 28-room catalogue, progress format, typography, Chiku and shared debrief. Five existing slugs now route to five independently implemented React components with pure deterministic state transitions. Old simulator source files are preserved; their target routes are replaced. No new room or dependency was added. The public six-room allowlist is unchanged, so the new experiences are integrated but sealed pending final release verification.

## 16 — Familiar Voice
A lamplit living room, ringing phone, animated schematic waveform, family address book and independent callback. Visitor can decline, answer, inspect the recognition cue, disconnect, verify a saved contact or model a fictional transfer. The original forced-loss flow and dialogue timers are bypassed. No money moves just by answering; closing the call prevents payment; verification after a recorded sample transfer does not reverse it. Two small locally generated eSpeak narration MP3s use the same generic synthetic voice; neither is cloned from any individual or intended to reproduce an actual fraudulent call. Native audio controls, matching accessible text, no recording or external requests. Educational goal: voice familiarity does not authenticate identity.

Source: https://consumer.ftc.gov/consumer-alerts/2023/03/scammers-use-ai-enhance-their-family-emergency-schemes

## 17 — AI Video Call
Independent conference lobby, illustrated participants, clean/artifact comparison, outside approval register and separate prepared/released payout amounts. Illustrations are schematic, not AI-generated deepfake footage and not a detector. Joining or noticing visual artifacts does not authorize anything. Leaving cancels the queued sample payment; a committed sample release persists. Independent verification can occur even after ending. No camera, microphone or real payout. Educational goal: visual presence cannot substitute for established authorization controls.

Sources: https://www.fbi.gov/how-we-can-help-you/common-frauds-and-scams/business-email-compromise ; https://consumer.ftc.gov/consumer-alerts/2024/04/fighting-back-against-harmful-voice-cloning

## 18 — The 60-Second OTP
Oversized segmented timer, call summary, permanently masked authorization message, expandable purpose and independent bank record. Visitor-controlled time advances in 15-second increments. Expired requests cannot be disclosed; disclosure while valid represents potential new-device authorization exposure only, never automatic compromise or monetary loss. No generated or captured OTP. Educational goal: understand what an authorization actually permits instead of obeying the countdown.

Source: https://consumer.ftc.gov/consumer-alerts/2024/03/whats-verification-code-why-would-someone-ask-me-it

## 19 — Urgency Trap
Nighttime house illustration, live-looking service indicator, claimed five-minute deadline and original bill. Visitor can advance simulation time in one-minute increments. At zero the fictional service stays on, illustrating the contradiction in this case rather than claiming all utility deadlines are false. Independent bill shows no amount due. Model fee only while claim is active; stopping or expiry prevents further payment. Educational goal: separate the claimed consequence from verified service status.

Source: https://consumer.ftc.gov/articles/scammers-pretend-be-your-utility-company

## 20 — Fake Customer Support
Separate desktop-style search workspace, original order application, support-ticket inspection and audit rail. Local fictional search results distinguish unverified channel from known app. Inspect requested data scope and model disclosure without any editable sensitive fields. No matching order, charge or official ticket exists in this scenario. Educational goal: independent support discovery and separating disclosure from financial loss.

Source: https://consumer.ftc.gov/consumer-alerts/2026/01/how-handle-unexpected-calls-claim-your-money-risk

## Presentation
Room-specific CSS: warm evening interior; slate conference interface; amber authorization desk; illustrated navy utility environment; white/blue desktop support workspace. Existing museum heading fonts retained. Added keyboard-visible focus, native controls, responsive breakpoints at 980 and 620px and reduced-motion rules. These are source-level implementations, not visually verified rendered layouts. Native audio playback has not been browser-tested.

## Verification and limits
77 cumulative Node regression tests passed, 13 newly added; 123 TypeScript source files parsed without syntax diagnostics. All previously present simulator TSX files are byte-identical. Tests cover exhaustive reachable state transitions, monotonic financial consequences, bounded clocks, route/evidence/debrief integration, local audio presence and source-level absence of sensitive inputs/network primitives. Full semantic typechecking, browser rendering, audio playback, accessibility evaluation, performance and production build remain unverified; offline npm ci cannot retrieve zod-3.25.76.tgz. No actual screenshots claimed. The next milestone is the remaining network and device experiences, then integration and launch verification.
