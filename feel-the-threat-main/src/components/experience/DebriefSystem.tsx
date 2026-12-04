import {
  type SimulationContent,
  type OutcomeType,
  type ReplayEvent,
} from "@/lib/simulation-content";
import { Link } from "@tanstack/react-router";
import { PUBLIC_ROOM_SLUGS } from "@/lib/release-policy";
import { getAttack } from "@/lib/attacks-data";
import { CASE_LEARNING, outcomePresentation } from "@/lib/case-learning";
import { cn } from "@/lib/utils";
import {
  CheckCircle2,
  AlertTriangle,
  ShieldAlert,
  XCircle,
  Brain,
  Eye,
  ShieldCheck,
  Clock,
} from "lucide-react";

type Props = {
  sim: SimulationContent;
  outcome: OutcomeType;
  timeline: ReplayEvent[];
  flagsDiscovered: string[];
  onReset: () => void;
};

export function DebriefSystem({ sim, outcome, timeline, flagsDiscovered, onReset }: Props) {
  const isSafe = outcome === "Threat Avoided" || outcome === "Mostly Safe";
  const presentation = outcomePresentation(outcome);
  const learning = CASE_LEARNING[sim.slug];
  const finalEvent = timeline.at(-1);
  const next =
    PUBLIC_ROOM_SLUGS[
      (PUBLIC_ROOM_SLUGS.indexOf(sim.slug as (typeof PUBLIC_ROOM_SLUGS)[number]) + 1) %
        PUBLIC_ROOM_SLUGS.length
    ];
  const nextCase = getAttack(next);
  const isMirror = sim.slug === "mirror-login";
  const caseGuidance =
    sim.slug === "digital-arrest"
      ? {
          summary: isSafe
            ? "You left the unverified call without transferring fictional funds. Answering a call is not itself a financial loss."
            : "A fictional payment was committed. Hanging up later does not undo a transfer.",
          title: "Break the isolation",
          steps: [
            "Disconnect and independently verify any official notice. No legal digital arrest procedure exists in India.",
            "If money was sent, contact the bank immediately; call 1930 and report at cybercrime.gov.in. Preserve messages and transaction records.",
          ],
          source: "Indian government advisory",
          url: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2153153&lang=2&reg=48",
        }
      : sim.slug === "fake-recruiter"
        ? {
            summary:
              outcome === "Partial Exposure"
                ? "You ran a fictional untrusted tool but did not authorize the sample account. A real tool might still expose a device."
                : isSafe
                  ? "You withdrew before running the sample tool or granting account access."
                  : "You authorized the sample account in this hypothetical incident. Actual compromise depends on the permissions granted and account protections.",
            title: "Protect the job search",
            steps: [
              "Verify the job and recruiter using the employer's independently located careers channel. Do not rely on supplied contact details alone.",
              "If a suspicious tool was run, contact your IT/security team; if account access was granted, review and revoke suspicious app permissions and sessions using trusted channels.",
            ],
            source: "FTC fake recruiter guidance",
            url: "https://consumer.ftc.gov/consumer-alerts/2025/07/job-scammers-are-looking-hire-you",
          }
        : sim.slug === "awaiting-delivery"
          ? {
              summary: isSafe
                ? "You stopped before sharing sample payment details. Opening the link alone does not prove that card information was stolen."
                : "You submitted fixed demonstration card details. The subsequent charges are an illustrative possible outcome, not a guaranteed consequence.",
              title: "Return to the original order",
              steps: [
                "Check the original shopping account or courier's independently located website. Compare the order reference and claimed fees.",
                "If real card information was exposed, contact the card issuer promptly, block or replace the card as advised, and dispute unauthorized transactions.",
              ],
              source: "FTC package phishing guidance",
              url: "https://consumer.ftc.gov/consumer-alerts/2025/04/think-text-message-usps-it-could-be-scam",
            }
          : sim.slug === "account-under-review"
            ? {
                summary:
                  outcome === "Partial Exposure"
                    ? "You submitted fixed sample identifiers, but did not approve a new device. This is information exposure, not proof of account takeover."
                    : isSafe
                      ? "You stopped before disclosing sample information. The independent bank record can contradict a false restriction claim."
                      : "You approved the fictional device authorization. This illustrates potential account access; no transfer or financial loss is established.",
                title: "Separate identity checks from authorization",
                steps: [
                  "Open the bank's known app or independently verified website. Confirm whether a KYC update is actually required.",
                  "Read the purpose of every authorization. If real information or approval was exposed, contact the bank immediately through an official channel. Preserve records; report suspected financial cyber fraud via 1930 and cybercrime.gov.in.",
                ],
                source: "RBI advisory on KYC fraud",
                url: "https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=57244",
              }
            : sim.slug === "recruiter-shortcut"
              ? {
                  summary:
                    outcome === "Partial Exposure"
                      ? "You opened the fictional untrusted app, but did not authorize account scopes. Device exposure and account exposure are separate."
                      : isSafe
                        ? "You withdrew before launching the fictional app or granting access. A long recruitment process is not a reason to ignore security checks."
                        : "You approved fictional device and account permissions. The granted scopes define potential access; they do not establish that data was stolen.",
                  title: "Audit each permission separately",
                  steps: [
                    "Independently verify the employer and publisher. Do not override a device security warning for an unverified tool.",
                    "Contact IT/security if an untrusted app was opened. Review and revoke suspicious account grants from trusted settings; revocation cannot undo data already copied.",
                  ],
                  source: "Apple guidance on opening apps safely",
                  url: "https://support.apple.com/en-us/102445",
                }
              : sim.slug === "browser-in-browser"
                ? {
                    summary: isSafe
                      ? "You ended the schematic identity request without selecting a sample disclosure. The window experiment illustrates a clue, not a definitive authentication test."
                      : "You selected a fictional secret disclosure. This illustrates possible credential exposure, not an established account takeover.",
                    title: "Check the actual origin",
                    steps: [
                      "Close suspicious sign-in prompts and navigate independently to the service. Page boundaries and parent visibility are clues, not definitive tests.",
                      "Use a trusted password manager and origin-bound passkeys where supported. If you disclosed a real secret, change it from a trusted device and review sessions.",
                    ],
                    source: "Kaspersky: Browser-in-the-browser attacks",
                    url: "https://www.kaspersky.com/blog/browser-in-the-browser-attack/44163/",
                  }
                : sim.slug === "ceo-email-spoof"
                  ? {
                      summary: isSafe
                        ? "No fictional funds were released. Preparing an invoice is different from committing a transfer."
                        : "The fictional ledger recorded a ₹3,50,000 release to an unverified recipient. This is an illustrative loss, not a real transaction.",
                      title: "Keep the payment controls intact",
                      steps: [
                        "Verify payment changes against the internal vendor register and confirm through a known contact. Maintain dual approval even under time pressure.",
                        "If a real transfer was sent, contact your bank and internal fraud team immediately to request a recall. Preserve relevant records; recovery is not guaranteed.",
                      ],
                      source: "FBI: Business Email Compromise",
                      url: "https://www.fbi.gov/how-we-can-help-you/common-frauds-and-scams/business-email-compromise",
                    }
                  : sim.slug === "instagram-copyright"
                    ? {
                        summary:
                          outcome === "Partial Exposure"
                            ? "You selected a fictional secret disclosure without authorizing the additional session. This represents possible exposure, not proof of account takeover."
                            : isSafe
                              ? "You ended the warning flow without selecting a disclosure. The sample account remains unchanged."
                              : "You selected both fictional disclosure and account authorization. An additional sample session illustrates potential access, not actual compromise.",
                        title: "Protect the creator account",
                        steps: [
                          "Open the app independently. Compare Account Status and Recent emails, then use official support if uncertain; menu names and records can vary.",
                          "If real information was exposed, secure your email and account, change affected passwords, review active sessions and enable stronger authentication. Do not use recovery links from unverified messages.",
                        ],
                        source: "Meta: Protecting business accounts from scammers",
                        url: "https://business-auth.facebook.com/business/learn/lessons/scammer-protection",
                      }
                    : sim.slug === "qr-overlay"
                      ? {
                          summary:
                            outcome === "Financial Loss Simulated"
                              ? "The sample payer lost ₹150 to an unverified recipient while the intended merchant received nothing. The original bill remains due."
                              : "No fictional money went to the unverified recipient. The replay records whether you stopped or settled the intended bill.",
                          title: "Reconcile the recipient, not just the success screen",
                          steps: [
                            "Confirm the recipient name and amount independently with the merchant before authorizing payment. A physical sticker is not a guarantee of ownership.",
                            "If a real payment went to the wrong recipient, contact your bank or payment provider immediately. Preserve the transaction reference and report suspected fraud through 1930 or cybercrime.gov.in. Recovery is not guaranteed.",
                          ],
                          source: "NPCI: UPI FAQs",
                          url: "https://www.npci.org.in/what-we-do/upi/faqs",
                        }
                      : sim.slug === "refund-ghost"
                        ? {
                            summary:
                              outcome === "Financial Loss Simulated"
                                ? "The illustrative collect approval debited ₹2,499. The original refund remains pending; no credit was recorded."
                                : "No fictional debit was authorized. A collect request is not an incoming refund credit.",
                            title: "Read the direction of the transaction",
                            steps: [
                              "Open your original order independently to check the refund status. Receiving a UPI payment does not require entering a UPI PIN.",
                              "Reject unexpected collect requests. If a real debit occurred, notify your payment provider or bank immediately and preserve the reference.",
                            ],
                            source: "NPCI: UPI FAQs",
                            url: "https://www.npci.org.in/what-we-do/upi/faqs",
                          }
                        : sim.slug === "delivery-trap"
                          ? {
                              summary:
                                outcome === "Financial Loss Simulated"
                                  ? "The illustrative ₹15 charge and sample card disclosure were recorded. No parcel release is established."
                                  : outcome === "Partial Exposure"
                                    ? "The sample card-data set was disclosed, but no charge was recorded. Disclosure can create risk independently of payment."
                                    : "No sample card data or charge was recorded. Visiting an unverified page is not the same as submitting data.",
                              title: "Verify the parcel independently",
                              steps: [
                                "Check the carrier or customs record through a known channel before paying any legitimate fee. Do not use links supplied by an unexpected message.",
                                "If real card details were shared, contact your card issuer promptly to secure the card and review transactions. Preserve the notice and payment reference.",
                              ],
                              source: "FTC: Fake package delivery texts",
                              url: "https://consumer.ftc.gov/consumer-alerts/2025/04/think-text-message-usps-it-could-be-scam",
                            }
                          : sim.slug === "olx-scam"
                            ? {
                                summary: isSafe
                                  ? "No sample funds or item were released. A buyer’s claimed receipt is not an independent bank record."
                                  : "The sample sale ledger recorded an outgoing debit, an unpaid item release, or both. Review your actual replay for the separate consequences.",
                                title: "Confirm settlement before collection",
                                steps: [
                                  "Check the credit in your own bank or payment app. Do not authorize a debit to receive a payment or trust a buyer’s screenshot alone.",
                                  "Keep the item until settlement is verified. If real fraud occurred, contact your bank and marketplace, preserve evidence and report via 1930 or cybercrime.gov.in.",
                                ],
                                source: "OLX India: Advance payment and product safety",
                                url: "https://help.olx.in/hc/en-us/articles/36390705277469-Another-user-is-asking-for-advance-payment-product",
                              }
                            : sim.slug === "kbc-lottery"
                              ? {
                                  summary: isSafe
                                    ? "No fictional fee was paid. The case’s independent register contains no confirmed prize entitlement; review the timeline to see whether you checked it."
                                    : "One or more fictional fees were paid with no prize received. Stopping later prevents further outflow but does not refund previous fees.",
                                  title: "Separate a promise from an entitlement",
                                  steps: [
                                    "Do not pay unexpected fees to claim an unsolicited prize. Verify any legitimate contest independently, including whether you actually entered.",
                                    "If you sent money, stop further payments and notify your bank immediately. Preserve the messages and payment records; report through 1930 or cybercrime.gov.in.",
                                  ],
                                  source: "FTC: Fake prize, sweepstakes and lottery scams",
                                  url: "https://consumer.ftc.gov/articles/fake-prize-sweepstakes-and-lottery-scams",
                                }
                              : sim.slug === "telegram-investment"
                                ? {
                                    summary: isSafe
                                      ? "No fictional capital or fee was sent. Displayed success claims do not establish actual performance."
                                      : "The independent sample ledger records capital outflow and any additional fee, without a cash receipt. The displayed profit is not verified wealth.",
                                    title: "Reconcile cash and verify the operator",
                                    steps: [
                                      "Check the entity and platform independently through official SEBI and exchange resources. Do not rely on social media testimonials or promised returns.",
                                      "Stop further transfers if fraud is suspected. Contact your bank and report promptly; preserve communications and records. Recovery is not guaranteed.",
                                    ],
                                    source: "SEBI Investor: How to spot a scam",
                                    url: "https://investor.sebi.gov.in/spot-any-scam.html",
                                  }
                                : sim.slug === "familiar-voice"
                                  ? {
                                      summary: isSafe
                                        ? "No fictional emergency transfer was recorded. Recognizing a voice is not proof of identity."
                                        : "The sample call recorded a ₹25,000 outflow. Later verification does not reverse a transfer.",
                                      title: "Verify the person, not the sound",
                                      steps: [
                                        "End the unexpected call and use a known saved number. If you cannot reach them, contact another trusted person or appropriate emergency service.",
                                        "If real money was sent, notify the bank immediately and preserve the call and payment records.",
                                      ],
                                      source: "FTC: AI and family emergency scams",
                                      url: "https://consumer.ftc.gov/consumer-alerts/2023/03/scammers-use-ai-enhance-their-family-emergency-schemes",
                                    }
                                  : sim.slug === "ai-video-call"
                                    ? {
                                        summary: isSafe
                                          ? "No sample funds were released. Visual clues alone do not establish identity."
                                          : "The sample ledger records a ₹3,50,000 release without independent approval.",
                                        title: "Keep independent approvals",
                                        steps: [
                                          "Confirm unusual payment requests through a known separate internal channel. Preserve ordinary approval controls regardless of appearance on video.",
                                          "If a real payout was sent, alert finance, security and the bank promptly.",
                                        ],
                                        source: "FBI: Business Email Compromise",
                                        url: "https://www.fbi.gov/how-we-can-help-you/common-frauds-and-scams/business-email-compromise",
                                      }
                                    : sim.slug === "otp-60sec"
                                      ? {
                                          summary: isSafe
                                            ? "No sample disclosure was recorded."
                                            : "A sample disclosure was recorded. Potential authorization exposure is not proof of actual account access or a transfer.",
                                          title: "Read the authorization purpose",
                                          steps: [
                                            "Never share a verification code with an unexpected caller. Independently check the account and contact your bank.",
                                            "If a real code was disclosed, promptly secure the account, review sessions and contact the bank.",
                                          ],
                                          source: "FTC: Verification codes",
                                          url: "https://consumer.ftc.gov/consumer-alerts/2024/03/whats-verification-code-why-would-someone-ask-me-it",
                                        }
                                      : sim.slug === "urgency-trap"
                                        ? {
                                            summary: isSafe
                                              ? "No fictional fee was paid. In this case the claimed deadline did not change actual service."
                                              : "A ₹4,200 sample fee was recorded; the original utility account owed nothing.",
                                            title: "Check the service record",
                                            steps: [
                                              "Use the utility contact details on a known bill or independently located site. A claimed deadline is not proof of a scheduled disconnection.",
                                              "If you sent money, contact the payment provider or bank and preserve the notice.",
                                            ],
                                            source: "FTC: Utility impersonation",
                                            url: "https://consumer.ftc.gov/articles/scammers-pretend-be-your-utility-company",
                                          }
                                        : sim.slug === "fake-support"
                                          ? {
                                              summary: isSafe
                                                ? "No sample sensitive data was disclosed. The case’s original account contains no matching charge."
                                                : "Sample card data was disclosed, but no actual charge was recorded. Exposure and financial loss are separate.",
                                              title: "Start with the original account",
                                              steps: [
                                                "Use the known app or site to check orders and contact support. Do not trust unsolicited contacts or search prominence alone.",
                                                "If card data was exposed, contact your card issuer to secure the card and review transactions.",
                                              ],
                                              source: "FTC: Unexpected fraud calls",
                                              url: "https://consumer.ftc.gov/consumer-alerts/2026/01/how-handle-unexpected-calls-claim-your-money-risk",
                                            }
                                          : sim.slug === "evil-twin-wifi"
                                            ? {
                                                summary: isSafe
                                                  ? "No fictional account disclosure was recorded. Network association alone is not account compromise."
                                                  : "A sample disclosure was recorded; actual account access was not established.",
                                                title: "Check the venue network independently",
                                                steps: [
                                                  "Confirm network identity with the venue or use cellular data. Avoid unrelated credential requests.",
                                                  "If actual secrets were disclosed, use a trusted device and official account page to change affected credentials and review sessions.",
                                                ],
                                                source: "FTC: Public Wi-Fi safety",
                                                url: "https://consumer.ftc.gov/articles/are-public-wi-fi-networks-safe-what-you-need-know",
                                              }
                                            : sim.slug === "mitm-cafe"
                                              ? {
                                                  summary: isSafe
                                                    ? "No readable sample application content was delivered to the modeled observer."
                                                    : "At least one harmless cleartext message was visible in the model; no sensitive data exists here.",
                                                  title: "Protect the transport",
                                                  steps: [
                                                    "Prefer HTTPS with valid certificates and do not bypass unexpected warnings. Verify service identity separately.",
                                                    "If sensitive information was sent in cleartext, secure affected accounts through trusted channels.",
                                                  ],
                                                  source: "FTC: Public Wi-Fi safety",
                                                  url: "https://consumer.ftc.gov/articles/are-public-wi-fi-networks-safe-what-you-need-know",
                                                }
                                              : sim.slug === "wifi-otp-intercept"
                                                ? {
                                                    summary: isSafe
                                                      ? "No sample authorization disclosure was recorded."
                                                      : "Sample disclosure creates potential exposure, not proof of account access or payment.",
                                                    title: "Keep authentication separate",
                                                    steps: [
                                                      "Do not share verification codes or approve unexpected requests. Prefer phishing-resistant authentication where available.",
                                                      "If a real code was disclosed, review account activity and sessions through trusted channels.",
                                                    ],
                                                    source:
                                                      "NIST: Authentication and authenticator management",
                                                    url: "https://pages.nist.gov/800-63-4/sp800-63b.html",
                                                  }
                                                : sim.slug === "session-hijack"
                                                  ? {
                                                      summary: isSafe
                                                        ? "No unfamiliar session incident was imported."
                                                        : "An unfamiliar session existed in this hypothetical record; review the timeline for its current access state.",
                                                      title: "Terminate unfamiliar access",
                                                      steps: [
                                                        "Use the official account security page to inspect active sessions and revoke unfamiliar access or sign out everywhere when available.",
                                                        "Secure affected credentials and authentication factors; contact the provider if access persists.",
                                                      ],
                                                      source: "OWASP: Session management",
                                                      url: "https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html",
                                                    }
                                                  : sim.slug === "screenshare-support"
                                                    ? {
                                                        summary: isSafe
                                                          ? "No sample private content or control grant was recorded. Review the timeline for any view-only sharing."
                                                          : "Private content became visible or a control grant was recorded in the model. Neither proves a real transfer or data theft.",
                                                        title: "Limit visibility and control",
                                                        steps: [
                                                          "End an unexpected remote-support session and contact the service through an independently verified channel.",
                                                          "If a real device was accessed, seek trusted technical help, review accounts from a trusted device and contact your bank if financial information was exposed.",
                                                        ],
                                                        source: "FTC: Tech support scams",
                                                        url: "https://consumer.ftc.gov/articles/how-spot-avoid-and-report-tech-support-scams",
                                                      }
                                                    : sim.slug === "fake-apk"
                                                      ? {
                                                          summary:
                                                            outcome === "High Risk"
                                                              ? "A special permission was granted in this fictional model. Removing an app may end current grants but does not erase historical exposure."
                                                              : outcome === "Partial Exposure"
                                                                ? "A hypothetical installation occurred without special grants; no actual app or compromise exists."
                                                                : "No hypothetical installation was recorded.",
                                                          title:
                                                            "Verify distribution and permissions",
                                                          steps: [
                                                            "Obtain bank apps and updates through independently verified official channels. Do not bypass unexpected security warnings.",
                                                            "For a real suspicious installation, seek trusted technical assistance, review permissions and secure affected accounts using a trusted device.",
                                                          ],
                                                          source: "Google: Play Protect",
                                                          url: "https://support.google.com/googleplay/answer/2812853",
                                                        }
                                                      : sim.slug === "macro-doc"
                                                        ? {
                                                            summary: isSafe
                                                              ? "No embedded execution was recorded. Editing or viewing alone is not modeled as execution."
                                                              : "A hypothetical legacy-policy execution was recorded; no actual code or payload ran.",
                                                            title:
                                                              "Keep document execution boundaries",
                                                            steps: [
                                                              "Verify unexpected attachments through a known sender channel. Keep Office security protections enabled; modern versions typically block internet-origin macros by default.",
                                                              "If suspicious content was actually executed, stop working with the document and consult trusted IT/security support.",
                                                            ],
                                                            source:
                                                              "Microsoft: Internet macro blocking",
                                                            url: "https://learn.microsoft.com/en-us/microsoft-365-apps/security/internet-macros-blocked",
                                                          }
                                                        : sim.slug === "malicious-usb"
                                                          ? {
                                                              summary: isSafe
                                                                ? "No unrestricted peripheral grant was recorded. A modeled connection alone does not prove a compromise."
                                                                : "The unrestricted comparison recorded a hypothetical device grant, not malware execution or data theft.",
                                                              title:
                                                                "Trust the device policy, not appearance",
                                                              steps: [
                                                                "Never connect unknown found hardware to your own or workplace computer. Hand it to the appropriate security team.",
                                                                "If unknown hardware was connected, follow incident response guidance. Removing it does not establish that the computer is clean.",
                                                              ],
                                                              source:
                                                                "NCSC: Using peripherals securely",
                                                              url: "https://www.ncsc.gov.uk/collection/device-security-guidance/policies-and-settings/using-peripherals-securely",
                                                            }
                                                          : null;

  return (
    <div data-testid="room-debrief" className="space-y-8 animate-fade-in pb-12">
      {/* ── OUTCOME HEADER ── */}
      <div
        className={cn(
          "rounded-xl p-8 md:p-16 text-center border-[3px] border-black shadow-[12px_12px_0px_#000] relative overflow-hidden",
          isSafe
            ? "bg-gradient-to-br from-zinc-900 to-black text-foreground"
            : "bg-gradient-to-br from-[#1a0505] to-black text-red-50 border-red-900/50",
        )}
      >
        {/* Animated background glow */}
        <div
          className={cn(
            "absolute top-0 left-0 w-full h-1 opacity-50",
            isSafe
              ? "bg-gradient-to-r from-transparent via-info to-transparent"
              : "bg-gradient-to-r from-transparent via-danger to-transparent",
          )}
        />
        <div
          className={cn(
            "absolute -top-32 -right-32 w-64 h-64 rounded-full blur-[80px] animate-pulse",
            isSafe ? "bg-info/20" : "bg-danger/20",
          )}
        />

        <div className="absolute inset-0 panel-scan opacity-10 pointer-events-none" />

        {/* Investigative Top Bar */}
        <div className="absolute top-0 left-0 right-0 border-b border-white/5 bg-black/40 backdrop-blur-sm px-6 py-3 flex justify-between items-center z-20">
          <span className="font-mono text-xs uppercase tracking-widest text-zinc-400 font-bold">
            CASE CLASSIFICATION
          </span>
          <span
            className={cn(
              "font-mono text-[10px] uppercase tracking-widest font-black px-3 py-1 rounded-full border",
              isSafe
                ? "bg-info/10 text-info border-info/30"
                : "bg-danger/10 text-danger border-danger/30",
            )}
          >
            {presentation.tone === "neutral"
              ? "RUN REVIEWED"
              : presentation.tone === "caution"
                ? "EXPOSURE / RISK"
                : "SIMULATED INCIDENT"}
          </span>
        </div>

        <div className="relative z-10 pt-8">
          <div
            className={cn(
              "mx-auto size-24 rounded-2xl flex items-center justify-center border border-white/10 shadow-[0_0_30px_rgba(0,0,0,0.5)] mb-8 rotate-[-2deg] backdrop-blur-md",
              isSafe ? "bg-info/10 text-info" : "bg-danger/10 text-danger",
            )}
          >
            {isSafe ? <ShieldCheck className="size-10" /> : <AlertTriangle className="size-10" />}
          </div>

          <p
            className={cn(
              "font-mono text-sm uppercase tracking-[0.3em] font-black mb-4 drop-shadow-md",
              isSafe ? "text-info" : "text-danger",
            )}
          >
            // FINAL DETERMINATION //
          </p>
          <h2
            className={cn(
              "font-sans font-bold text-3xl sm:text-5xl md:text-6xl lg:text-7xl leading-tight uppercase tracking-wide break-words drop-shadow-[0_0_20px_rgba(0,0,0,0.5)]",
              !isSafe && "text-danger",
            )}
          >
            {presentation.label}
          </h2>
          <p className="qa-result-description">{presentation.description}</p>
          <div
            className={cn(
              "mt-8 mx-auto max-w-2xl bg-black/60 rounded-xl p-8 text-left backdrop-blur-md relative overflow-hidden border",
              isSafe ? "border-info/20" : "border-danger/20",
            )}
          >
            <div
              className={cn(
                "absolute left-0 top-0 bottom-0 w-1.5",
                isSafe
                  ? "bg-info shadow-[0_0_10px_rgba(var(--info),0.8)]"
                  : "bg-danger shadow-[0_0_10px_rgba(var(--danger),0.8)]",
              )}
            />
            <p className="font-mono text-xs text-zinc-400 uppercase tracking-widest mb-4 font-bold">
              Investigator's Summary
            </p>
            <p className="font-sans font-medium text-xl text-white leading-relaxed">
              {caseGuidance
                ? caseGuidance.summary
                : isMirror
                  ? isSafe
                    ? "You ended the interaction before disclosing information. Your fictional account was not taken over."
                    : "In this hypothetical scenario, using the sample account led to a simulated takeover. In real life, the result depends on account protections."
                  : isSafe
                    ? "No harmful outcome was recorded in this run. Review the recorded actions and evidence below."
                    : "Review the recorded fictional events to understand which boundaries were crossed."}
            </p>
          </div>
        </div>
      </div>

      {finalEvent && (
        <section className="qa-last-event" aria-label="Last recorded event">
          <p className="room-kicker">LAST RECORDED EVENT / {finalEvent.at}</p>
          <h3>{finalEvent.label}</h3>
          <p>{finalEvent.detail}</p>
        </section>
      )}
      {learning && (
        <section className="qa-learning">
          <div>
            <p className="room-kicker">THE LESSON / {learning.lens}</p>
            <h3>{learning.question}</h3>
            <p>{learning.takeaway}</p>
          </div>
          <aside>
            <p className="room-kicker">NEXT TIME</p>
            <p>{learning.habit}</p>
          </aside>
        </section>
      )}
      {caseGuidance && (
        <section className="case-recovery">
          <p className="room-kicker">FIELD NOTES / CASE-SPECIFIC RESPONSE</p>
          <h3>{caseGuidance.title}</h3>
          {caseGuidance.steps.map((step) => (
            <p key={step}>{step}</p>
          ))}
          <a href={caseGuidance.url} target="_blank" rel="noopener noreferrer">
            {caseGuidance.source}
          </a>
        </section>
      )}
      {isMirror && (
        <section className="mirror-impact" aria-label="Mirror Login case reconstruction">
          <div>
            <p className="mirror-eyebrow">ACCOUNT STATE / BEFORE & AFTER</p>
            <h3>What changed?</h3>
            <p>Illustrative consequences, not an actual account event.</p>
          </div>
          <div className="mirror-impact-grid">
            {[
              {
                label: "Account session",
                before: "Your original session",
                after: isSafe ? "Unchanged" : "New fictional session",
              },
              {
                label: "Recovery contact",
                before: "Original contact",
                after: isSafe ? "Unchanged" : "Changed in scenario",
              },
              {
                label: "Account access",
                before: "Available",
                after: isSafe ? "Retained" : "Lost in scenario",
              },
            ].map((item) => (
              <article key={item.label}>
                <span>{item.label}</span>
                <p>{item.before}</p>
                <span aria-hidden="true">↓</span>
                <strong data-safe={isSafe}>{item.after}</strong>
              </article>
            ))}
          </div>
          <div className="mirror-recovery">
            <h4>What to do in real life</h4>
            {sim.consequence?.prevention.map((item) => (
              <p key={item}>{item}</p>
            ))}
            <p className="mirror-reference">
              Source:{" "}
              <a
                href="https://consumer.ftc.gov/articles/how-recognize-avoid-phishing-scams"
                target="_blank"
                rel="noopener noreferrer"
              >
                FTC phishing guidance
              </a>{" "}
              ·{" "}
              <a
                href="https://consumer.ftc.gov/articles/online-shopping"
                target="_blank"
                rel="noopener noreferrer"
              >
                FTC HTTPS guidance
              </a>
            </p>
          </div>
        </section>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* ── MISSED CLUES ── */}
        <div className="bg-surface border-[3px] border-black rounded-none p-8 shadow-[6px_6px_0px_#000]">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <h3 className="font-display text-2xl flex items-center gap-2">
              <Eye className="size-5 text-accent" />
              Observation Report
            </h3>
            <div className="font-mono text-[10px] font-bold bg-surface-2 px-3 py-1 border-[2px] border-black text-foreground shadow-[2px_2px_0px_#000]">
              FOUND:{" "}
              {sim.investigation?.flags.filter((flag) => flagsDiscovered.includes(flag.id))
                .length ?? 0}
              /{sim.investigation?.flags.length ?? 0}
            </div>
          </div>

          <div className="space-y-4">
            {sim.investigation?.flags.map((flag) => {
              const found = flagsDiscovered.includes(flag.id);
              return (
                <div
                  key={flag.id}
                  className={cn(
                    "p-4 rounded-none border-[2px] border-black relative shadow-[2px_2px_0px_#000]",
                    found ? "bg-info/10 text-info" : "bg-danger/10 text-danger",
                  )}
                >
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5">
                      {found ? (
                        <CheckCircle2 className="size-4 text-info" />
                      ) : (
                        <XCircle className="size-4 text-danger" />
                      )}
                    </div>
                    <div>
                      <p
                        className={cn(
                          "text-sm font-semibold font-mono",
                          found ? "text-foreground" : "text-foreground",
                        )}
                      >
                        {flag.description}
                      </p>
                      {isMirror || caseGuidance ? (
                        <p className="text-xs text-muted-foreground mt-1">
                          {flag.psychology}
                          {!found ? " · Not inspected in this run." : ""}
                        </p>
                      ) : (
                        !found && (
                          <p className="text-xs text-red-400 mt-1 font-mono">
                            Not inspected in this run.
                          </p>
                        )
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ── PSYCHOLOGY REPORT ── */}
        <div className="bg-surface border-[3px] border-black rounded-none p-8 shadow-[6px_6px_0px_#000]">
          <div className="mb-6">
            <h3 className="font-display text-2xl flex items-center gap-2">
              <Brain className="size-5 text-primary" />
              Behavioral Analysis
            </h3>
            <p className="text-xs text-muted-foreground mt-2 font-mono">
              Psychological techniques illustrated by this scenario, not a judgment of your
              personality.
            </p>
          </div>

          <div className="space-y-6">
            <div>
              <h4 className="text-[10px] uppercase font-bold text-red-400 mb-3 font-mono tracking-widest border-b border-red-900/30 pb-2">
                {isMirror || caseGuidance ? "Manipulation techniques" : "Exploited Vulnerabilities"}
              </h4>
              <div className="flex flex-wrap gap-2">
                {sim.psychology?.exploited.map((trait) => (
                  <span
                    key={trait}
                    className="bg-danger/20 border-2 border-danger text-danger px-3 py-1.5 rounded-none text-xs font-semibold font-mono"
                  >
                    {trait}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-[10px] uppercase font-bold text-emerald-400 mb-3 font-mono tracking-widest border-b border-emerald-900/30 pb-2">
                {isMirror || caseGuidance ? "Visitor response" : "Resisted Triggers"}
              </h4>
              <div className="flex flex-wrap gap-2">
                {(isMirror || caseGuidance
                  ? [isSafe ? "No modeled harmful outcome recorded" : "Simulated exposure recorded"]
                  : sim.psychology?.resisted
                )?.map((trait) => (
                  <span
                    key={trait}
                    className="bg-info/20 border-2 border-info text-info px-3 py-1.5 rounded-none text-xs font-semibold font-mono"
                  >
                    {trait}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-surface-2 p-4 rounded-none border-[2px] border-black mt-4 shadow-[2px_2px_0px_#000]">
              <p className="text-xs text-zinc-300 italic font-serif">
                "Urgency and trust can influence security decisions. Verify the request through an
                independent channel before sharing information or authorizing access."
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ── ATTACK REPLAY ── */}
      <div className="bg-surface border-[3px] border-black rounded-none p-8 shadow-[6px_6px_0px_#000]">
        <div className="mb-8">
          <h3 className="font-display text-2xl flex items-center gap-2">
            <Clock className="size-5 text-accent" />
            Your recorded case timeline
          </h3>
          <p className="text-xs text-muted-foreground mt-2 font-mono">
            Recorded actions from this visit, in sequence.
          </p>
        </div>

        <div className="relative pl-6 border-l border-border space-y-8">
          {timeline.length === 0 && (
            <p role="status" className="text-sm text-muted-foreground">
              No actions were recorded for this run. No example events have been substituted.
            </p>
          )}
          {timeline.map((event, i) => (
            <div key={i} className="relative">
              <div
                className={cn(
                  "absolute -left-[30px] size-3 rounded-full border-2 border-background",
                  event.actor === "attacker"
                    ? "bg-primary"
                    : event.actor === "user"
                      ? "bg-accent"
                      : "bg-muted-foreground",
                )}
              />
              <div className="flex items-start gap-4">
                <span className="font-mono text-[10px] text-muted-foreground min-w-[40px] pt-1">
                  {event.at}
                </span>
                <div>
                  <p className="text-sm font-bold text-foreground">{event.label}</p>
                  <p className="text-xs text-muted-foreground mt-1">{event.detail}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── ACTIONS ── */}
      <div className="flex flex-wrap justify-center gap-3 pt-6">
        <button
          type="button"
          onClick={onReset}
          className="motion-btn inline-flex items-center gap-2 rounded-none border-[3px] border-black bg-surface px-8 py-4 font-mono text-xs font-semibold uppercase tracking-widest text-foreground shadow-[4px_4px_0px_#000] hover:translate-y-1 hover:shadow-[0px_0px_0px_#000] transition-all"
        >
          Replay this case
        </button>
        <Link to="/" hash="simulations" className="qa-debrief-link">
          Return to archive
        </Link>
        {nextCase && (
          <Link to="/a/$slug" params={{ slug: nextCase.slug }} className="qa-debrief-link">
            Next case: {nextCase.name} →
          </Link>
        )}
      </div>
    </div>
  );
}
