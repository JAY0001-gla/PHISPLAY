# PhisPlay — Parts 10–12 financial-fraud milestone

Cumulative checkpoint from Parts 01–09. 12 of 28 rooms have now received individual source revisions, not 12 runtime-certified rooms. Existing React/TanStack architecture, navigation, original six-room public allowlist and the remaining room catalogue are retained. The original source archive and earlier checkpoints remain available separately; this ZIP contains the complete revised application source.

## 10 — QR Overlay

The original story is the Sharma Tea Stall payment of ₹150. The earlier code forced a fraudulent payment and a fixed incident timeline, used a remote wood texture and offered no real cancellation. Reworked the scene into a warm, locally rendered market counter with an enamel sign, order slip, CSS wood grain, steaming tea cup, a physical layered payment stand and a local phone payment model. Chiku remains on the scene.

The top label can be lifted to inspect its physical layer. The visitor can check a separate merchant register, select the confirmed sample recipient directly, inspect the schematic payment preview, cancel or model a transfer. The artwork is intentionally not a scannable QR, and the room never requests camera access or opens an actual payment app. A merchant name mismatch is a reason to verify, not automatic evidence of fraud. The two fictional records reconcile the payer debit and actual merchant receipt. A misdirected sample transfer is ₹150 debited, ₹0 received by the merchant, original bill still due ₹150. A correct sample transfer settles the bill once. Cancelled requests remain unpaid. Later inspection cannot undo payment. The replay reflects the chosen actions.

## 11 — Refund Ghost

The earlier legacy simulator accepted keypad input and did not reliably distinguish decline from approval. New independent wallet environment includes an original return-order ticket, request review, animated credit/debit comparison and sample wallet ledger. The ₹2,499 promised refund is distinct from an outgoing collect authorization. Review does not debit; approval records the fictional debit and reduces the opening ₹8,200 balance to ₹5,701. The original refund remains pending in every path. Decline and manual sample-time expiry terminate the request without payment. The expiry is intentionally manually advanced rather than a real countdown, so the user is not blocked by artificial waiting. No PIN or real payment details are accepted. The room represents a hypothetical collect-request mechanism, not a claim that every current UPI app supports that request type.

## 12 — Delivery Trap

Retained the original customs-fee story (₹15), distinct from Awaiting Delivery. Replaced the generic card form with a logistics investigation desk: cargo box illustration, transit diagram, independent shipment record, unverified notice, schematic card-data scope and separate exposure audit. The visitor can verify the known record, inspect the notice, close without disclosure, model sample disclosure and optionally model a charge. Opening a page does not imply disclosure. Disclosure is partial exposure even without a debit. The sample charge is exactly ₹15, not a fabricated large subsequent loss. Neither disclosure nor charge establishes parcel release. No real card values or editable fields, tracking requests or carrier connections. Real legitimate duties may exist; the advice is independent verification, not blanket refusal of customs payments.

## Sources and learning accuracy

- NPCI UPI FAQs: https://www.npci.org.in/what-we-do/upi/faqs — payment authorization and merchant information.
- Indian Overseas Bank UPI safety tips: https://iob.in/upload/CEDocuments/iobUPI-Safety-Tips/iobUPI_SAFETY_TIPS_ENGLISH.pdf — payee verification and no PIN for receiving money.
- FTC package delivery text guidance: https://consumer.ftc.gov/consumer-alerts/2025/04/think-text-message-usps-it-could-be-scam — independently check delivery, avoid supplying information through unexpected links. US example used for general mechanism, not to assert Indian postal rules.

## Implementation and verification

Dedicated simulator components, independent typed transaction state machines, ten registered evidence identifiers, case-specific debrief guidance and event-based replay. CSS uses three distinct palettes and physical/interface compositions, original museum fonts, focus-visible styling, mobile breakpoints and reduced-motion rules. Removed only the obsolete Refund Ghost and Delivery Trap branches from PaymentSimulator. Its Screen Share Support and OLX bodies are unchanged byte for byte. Fourteen other existing simulator files are identical to Part 09. No original files deleted or external dependencies added.

Actual checks: 53/53 cumulative Node tests (11 new), 113 TypeScript source files parsed with zero syntax diagnostics. Includes model transitions and invariants, source mappings, flag registrations, local-only interaction source checks and CSS hookup checks. These tests are not browser interaction tests or full semantic type checks. No rendered screenshots were captured. Offline npm ci failed ENOTCACHED for zod-3.25.76.tgz; production build, lint, full type check, accessibility audit, browser/responsive and live deployment tests remain pending. No release guard changes: these new rooms remain sealed from public access pending integration and verification. No Git history is present in the checkpoint ZIP; the prior archive provides rollback.

Next milestone: OLX Marketplace Scam, KBC Fake Lottery, Telegram Investment. Then the remaining human manipulation and network/device rooms, followed by final integration and verification.
