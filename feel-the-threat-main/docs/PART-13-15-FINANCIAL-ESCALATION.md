# PHISPLAY — Parts 13–15 | Financial escalation

## Scope and checkpoint
Base: PhisPlay-Parts-01-12-Financial-Checkpoint.zip. Original React/TanStack architecture retained. No new room slugs, no dependency changes, no unlocks. Fifteen of the existing 28 rooms have individual source revisions; none of the new rooms is represented as publicly verified. The archive's original six-room release allowlist is unchanged. All 18 pre-existing simulator files remain byte-identical. The former OLX, KBC and Telegram implementations remain as historical, unused branches/files; the central route selects the three dedicated implementations instead. No original files removed.

## 13 — OLX Marketplace Scam
**Aim:** distinguish an asserted payment from verified settlement, and financial debit from loss of physical custody. The original ₹4,500 table and Pune context are retained. The old legacy interaction presented a payment prompt and generic choice without tracking the item independently.

**Presentation:** forest-green marketplace workstation, locally drawn domestic study-table illustration, independent bank pane, illustrated collection crate, seller-side reconciliation strip. Responsive layout shifts from three-column workbench to stacked panels. The visitor switches among listing, conversation, and independent bank; opens a schematic claim (not a usable receipt), checks the account, and inspects the handover condition. The collection crate changes appearance if the item is released. Ending negotiation freezes additional debit and release. Bank inspection remains read-only. Evidence: market-proof, market-bank, market-handover. Outcome derives from action records, not flags. The final replay contains actual modeled debit, credit and unpaid item value.

**Logic:** no credit in this sample case. Claim inspection alone changes no money. Outgoing debit ₹4,500 and unpaid item value ₹4,500 are independent; both can occur, neither is repeated. A stopped negotiation cannot release further value. The value of the item is its fictional listing amount, not a measured real-world loss.

**Reference:** OLX India, Another user is asking for advance payment/product, https://help.olx.in/hc/en-us/articles/36390705277469-Another-user-is-asking-for-advance-payment-product — warns about fake payment screenshots and advance-payment requests. Verify the receipt independently and retain the item until settlement. No real payment, contact or QR is generated.

## 14 — KBC Fake Lottery
**Aim:** distinguish a promised prize from actual receipt and demonstrate sunk-cost pressure through accumulated expenses. The old introductory amount was inconsistent (₹25,000,000 vs ₹25 lakh). The room now consistently uses ₹25,00,000 and illustrative fees ₹25,000 and ₹45,000, based on its existing scenario.

**Presentation:** paper-theatre aesthetic, gold and deep plum, ceremonial envelope, oversized editorial amount, independent entry register, and sequential abstract fee records. Opening the envelope reveals an animated insert; fee records change from not paid to posted. Visitors can check the sample register before deciding, compare fee history, and stop at any point. No actual lottery branding, impersonation asset, payment credential or contact detail. Evidence: prize-fee, prize-entry, prize-sunk-cost.

**Logic:** no fee before opening. First and second modeled fees add up to ₹70,000; no prize credit occurs. Third fee is unavailable. Closing the claim prevents more outflow and preserves prior expenses. The model does not imply all fraud follows two fees or these amounts. Outcome based on recorded fee count. Final replay records cumulative fees and receipt.

**Reference:** FTC, Fake Prize, Sweepstakes, and Lottery Scams, https://consumer.ftc.gov/articles/fake-prize-sweepstakes-and-lottery-scams — unsolicited fee requests to obtain a prize are a warning sign. The US source is used for general scam mechanism, not Indian lottery law. This exhibit is not affiliated with KBC.

## 15 — Telegram Investment
**Aim:** distinguish a displayed balance from independently established cash. The previous room mixed different deposit/profit numbers across replay and scenario content; new numbers are consistent: ₹15,000 sample capital, ₹68,000 unverified displayed profit, ₹83,000 displayed balance, and optional ₹10,000 further fee.

**Presentation:** deep teal financial observatory with community-evidence column, schematic chart, independent registration record and cash ledger. The visitor opens the group evidence, verifies the fictional operator, models capital outflow, advances the schematic display, inspects blocked withdrawal, reconciles screen value against cash, and can stop. The chart explicitly is not market data. No real trading or platform accounts, fabricated testimonial content or actual payment. Evidence: invest-social, invest-register, invest-display, invest-withdrawal.

**Logic:** model deposit only after group inspection; display advance requires deposit; withdrawal inspection requires display advance; additional fee requires withdrawal request. Deposit is counted as unrecovered cash in this fictional fraud case; screen profit does not generate cash credit. Additional fee increases net outflow to ₹25,000, never a cash receipt. Stopping at any stage prevents further outflow. No duplicate charge. Final replay records the display value and cash movements. These illustrative figures are not advice, market data, or a universal pattern.

**Reference:** SEBI Investor, How to Spot a Scam, https://investor.sebi.gov.in/spot-any-scam.html and SEBI caution to investors on stock market scams through social media, https://www.sebi.gov.in/media-and-notifications/press-releases/may-2025/caution-to-investors-on-stock-market-scams-through-social-media-platforms_94064.html — independent registration verification and caution about high-pressure or implausible claims.

## Shared engineering and limitations
- Three independently implemented React components and case-specific reducer models. Shared case event utilities only; existing museum fonts retained and each interior has distinct style. CSS includes 44px minimum button heights, visible focus, breakpoint-based layout, reduced-motion support. No dependency or external asset added.
- Central simulation dispatch and investigation metadata updated. Debrief and Chiku guide text aligned with case-specific outcomes; old contradictory guide claims removed. The catalogue and release policy are unchanged. All three new rooms remain locked pending verification.
- Executed `node --experimental-strip-types --test tests/*.test.mjs`: 64/64 pass (11 added). Tests include allowed and disallowed action sequences, terminal states, ledger monotonicity across reachable states, static route/evidence integration and static no-network/no-sensitive-form checks. These tests do not verify React DOM interaction.
- Parsed 117 TypeScript/TSX source files with installed TypeScript compiler API: zero syntax diagnostics. This is not a semantic type check.
- Retried `npm ci --offline --ignore-scripts --no-audit --no-fund`: ENOTCACHED zod-3.25.76.tgz. Production build, semantic type checking, lint, dependency audit, browser walkthroughs, screenshots, responsive visual checks and performance measurements remain unverified. The design and animation are implemented in source, not demonstrated visually. No production-ready claim.
- Prior source code remains available for rollback. No git metadata exists in the provided ZIP; the previous checkpoint is the rollback point.

## Next milestone
Parts 16–17 (Familiar Voice and AI Video Call), then 18–20 (60-Second OTP, Urgency Trap and Fake Customer Support). These must have independently designed interaction environments, not another generic layout. Final integration and unlock only after release verification.
