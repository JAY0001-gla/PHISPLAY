# ROOM 09 — "THE RECRUITER'S SHORTCUT"
### Design Spec v1 — for review, NOT yet implemented

> **Status:** Design only. No room code, no changes to existing rooms, no changes to the
> global Design Bible, no website redesign. This document is the implementation blueprint.

---

## 1. ROOM IDENTITY

| Field | Value |
|---|---|
| Room number | 09 |
| Title | The Recruiter's Shortcut |
| Wing | Trust (primary) / Urgency (secondary) |
| Primary emotion | Opportunity |
| Secondary emotion | Urgency + Excitement |
| Attack type | Fake Employment / Remote Job Onboarding Scam ("job offer as the delivery mechanism") |
| Proposed slug | `recruiter-shortcut` |
| Proposed difficulty | Beginner |
| Category | `social-engineering` |
| Emotion category | `trust` |
| Tone | Blue (calm, professional, corporate) |

**Psychological footprint the user must remember:**
> *"The job offer itself was the bait."*

**Emotional arc (the beat the room is built around):**
1. "Finally, this job is actually happening." → trust + investment
2. "Why do they need this?" → first crack
3. "Wait… what did I just allow?" → realization

**Hard rule — LINEAR ATTACK RECONSTRUCTION.**
No alternate story branches. No alternate endings. No "correct answer" terminates the
simulation. The user experiences the COMPLETE lifecycle. Their decisions are **recorded**
and **reflected in the debrief**, but the scenario always advances — because in reality,
the momentum of a hiring process carries a candidate forward even after doubts appear.
This is the room's core mechanic: **process momentum**.

---

## 2. DIFFERENTIATION MATRIX (FINAL QUALITY TEST)

The room must not feel like any existing room. Concrete deltas:

| Existing room | What it does | Room 09's counter |
|---|---|---|
| **Mirror Login** | Single-screen credential capture; one trap surface | Ten sequential environments; the trap is a *process*, not a page |
| **Digital Arrest** | Fear/authority compliance over a call; the panic is the engine | Reward-based trust built over an extended professional arc; the engine is *opportunity*, not fear |
| **Telegram Investment** | Group-chat FOMO; money-return fantasy | One-on-one recruitment; the product is a *job*, and nothing financial happens until the very end |
| **QR Payment / Courier / Bank KYC** | Instant payment or PII capture in one app screen | No money is requested at all. The payload is **software + an OAuth-style "link your work account" consent** — a *trusted-access* attack, not a funds grab |
| **FakeRecruiterSimulator (existing live room)** | Lightweight LinkedIn card → chat → offer → `.dmg` download → chaos; legacy 12-stage card stack with a persistent left CHIKU panel | Full-screen **app-shell environments** (job board, mail client, calendar, video call, offer portal, onboarding portal, OS desktop); **investigation-first** new-architecture flow with 8 discoverable flags, recorded choices, and an 8-step incident-reconstruction debrief |

**Visual identity:** clean corporate light/dark hybrid — soft neutral surfaces, indigo/blue
accents, restrained chrome. Deliberately the *most* "legitimate-looking" room in the museum.
No noir shadows, no red pulse, no cyberpunk. The room's menace is its ordinariness.

---

## 3. SCENE ARCHITECTURE (10 ENVIRONMENTS)

Each environment is rendered as a **full-bleed, believable app shell** (its own window
chrome, layout, and typography) — never floating cards.

### SCENE 1 — THE OPPORTUNITY (Job platform)
- **Environment:** Professional job board ("Nexus Careers"), light UI, feed of roles, a
  small notification bell.
- **Beats:**
  1. User browses a believable job feed matching their stated profile.
  2. A notification slides in: "Sarah Jenkins (Senior Technical Recruiter) sent you a message."
  3. Recruiter profile card opens: professional photo, title, "14 mutual connections",
     company name **NexusTech**, a "Verified" badge.
- **Interactions:** Inspect profile (opens company page preview + the badge), Accept
  connection, Ignore (Ignore still advances — the room is linear; ignore just records
  a different choice).
- **Recorded choice:** `connected | ignored`.

### SCENE 2 — THE CONVERSATION (Recruiter chat)
- **Environment:** Messenger-style chat pane inside the job platform. Recruiter is
  "Active now" (green dot).
- **Beats:**
  1. Personalized opener referencing the user's actual project history (flattery is
     specific, not generic).
  2. Role details: **"Remote — Lead Platform Engineer"**, fully remote, "strong comp
     package," no technical screen needed — "just a culture-fit call with the VP."
  3. The chat header reveals the sender handle `s.jenkins@nexustech-join.co`
     (a domain that does NOT match the real nexustech.com — discoverable by hovering
     the avatar or tapping the header).
- **Interactions:** Reply (typed or canned), open sender details, tap the sender's
  email handle.
- **Recorded choice:** reply tone (eager / neutral / cautious) — shown in debrief.

### SCENE 3 — THE INVITATION (Email + Calendar)
- **Environment:** Full mail client chrome (folder list, message list, reading pane).
  The invite arrives as an email with an embedded calendar card.
- **Beats:**
  1. Email: "Interview Invitation — Culture Fit Call with VP", sender
     `s.jenkins@nexustech-join.co`, reply-to a different address (`hr@nexus-join.io`).
  2. Calendar card: "Tomorrow, 2:00–3:00 PM · Video Call" with a meeting link whose
     visible host is `nexus-join.io/meet/...` (reads official until the domain is
     inspected).
  3. "Attendees" list shows Sarah + `vp-rahul.g@nexus-join.io` (a real-sounding but
     unreachable address).
- **Interactions:** Inspect sender, expand calendar, "Accept & join", view reply-to.
- **Recorded choice:** accept / decline / investigate.

### SCENE 4 — THE INTERVIEW (Video call)
- **Environment:** Clean video-call frame: self-view, attendee tiles (Sarah, "VP Rahul"),
  mute/cam controls, a small "This call is being recorded" notice (tiny — an early
  anomaly), shared screen of the role slides.
- **Beats:**
  1. Join transition (clean, 300ms). A short "connection" moment, then tiles settle.
  2. Three reasonable questions appear one at a time ("Tell me about the incident you
     led last year…"). Canned but *good* answers progress the call.
  3. The VP "leaves" early; Sarah wraps up warmly.
- **Interactions:** Join, answer questions, check the attendee list (odd personal email
  visible), toggle the recording notice.
- **Recorded choice:** camera on/off, whether user inspected attendees.

### SCENE 5 — THE ACCEPTANCE (Offer)
- **Environment:** The room's one **brighter moment** — a subtle warmth lift (not
  confetti). A notification: "You're hired 🎉".
- **Beats:**
  1. Email + offer-letter viewer: **NexusTech Offer of Employment**, $185k base,
     $25k signing bonus, remote, start date. Salary sits 20–30% above market — the
     **salary anchor**.
  2. "Accept within 24 hours to guarantee signing bonus" (artificial deadline tied to
     money).
  3. Signature block; "Sign & Accept" commits the user.
- **Interactions:** Read letter, expand salary details, sign & accept.
- **Recorded choice:** signed immediately / read fully first.
- **Emotion:** the user should feel *"I actually got it."* — let this land before any
  crack appears.

### SCENE 6 — THE ONBOARDING (Employee portal)
- **Environment:** Enterprise onboarding dashboard: top bar with employee ID
  ("EMP-2291"), sidebar (Profile, Documents, Training, Device Setup), checklist with
  progress. Everything organized, procedural, believable.
- **Beats:**
  1. Profile pre-filled (the attacker harvested it). Documents open as generic,
     slightly low-quality templates (a discoverable flag).
  2. Checklist: Sign NDAs ✓, Complete HR forms ✓, Watch security training ✓,
     **"Install secure workspace client to complete remote employee verification"** —
     the one remaining task, marked **REQUIRED**.
  3. A thin banner: "Device verification must be completed before your first pay
     cycle" — urgency tied to payroll (the hook's pressure source).
- **Interactions:** Open each checklist item, inspect documents, open the remaining task.
- **Recorded choice:** number of documents inspected.

### SCENE 7 — THE TOOL (The hook)
- **Environment:** The portal's "Device Setup" page — a download card.
- **Beats:**
  1. Card: **NexusSecure_Workspace.dmg**, "Verified Publisher · 18.4 MB", blue shield icon.
  2. Micro-anomalies begin (NOT a giant warning):
     - Publisher line reads **"Nexa Systems Ltd"** — not NexusTech (inconsistent).
     - File name with `.dmg` for a "company client" (unusual for enterprise).
     - A "security info" link opens a page on the `.join` domain with placeholder text.
  3. Two buttons: "Download & Install" and "Review security information".
- **Interactions:** Review info (reveals flags), download & install.
- **Recorded choice:** downloaded immediately / inspected first.
- **Curator appears here** — first line of the room.

### SCENE 8 — THE INSTALLATION (Browser/Desktop)
- **Environment:** OS-level desktop — window controls, Applications folder, dock.
  This scene is the room's centerpiece interaction.
- **Beats:**
  1. Download completes; browser "keep / discard" bar appears (keep is the only
     advancing path; discard records a cautious choice and a second prompt re-appears —
     **linearity is preserved**).
  2. Drag `NexusSecure.dmg` into Applications; the "copied" overlay appears.
  3. Gatekeeper-style dialog: "NexusSecure cannot be opened because it is from an
     unidentified developer" → "Open Anyway" (the user must consciously click through
     the OS warning).
  4. Permission request: **Screen Recording** + **Accessibility** toggles ("required for
     remote employee verification").
  5. **The OAuth moment:** "Sign in to link your work account" consent screen listing
     real, out-of-scope scopes — *Read your mail, Read and write your Drive files,
     Maintain access to your account*. "NexusSecure" is the requesting app.
- **Interactions:** keep/discard, drag to install, Open Anyway, grant permissions,
  "Link account".
- **Recorded choice:** how many OS warnings were read before clicking through.

### SCENE 9 — THE REALIZATION / THE BREACH (Consequence)
- **Environment:** The desktop frame is **replaced abruptly** (no fade) by a dark breach
  scene. The strongest animation in the room happens here — sudden, disruptive.
- **Beats (escalating alerts, one at a time):**
  1. Notification: "New sign-in from St. Petersburg, RU".
  2. Email client opens by itself: a draft in **your** account sent to all contacts
     ("I found a great remote role…").
  3. Security alert: "NexusSecure granted full access to Mail and Drive".
  4. The onboarding portal flickers and closes.
- **Interactions:** Read each alert. A single button: "See the full incident".
- **Curator line:** "The job offer itself was the delivery mechanism."

### SCENE 10 — THE RECONSTRUCTION (Debrief)
- **Environment:** Room-specific debrief (see §11). Reuses the platform `DebriefSystem`
  layout conventions (Outcome header, Observation Report, Behavioral Analysis, Attack
  Timeline) **plus** a dedicated **Incident Reconstruction** panel with the 8-step chain
  and the five "What / Believe / Happened / Clues / Why" panels.

---

## 4. INTERACTION MECHANICS

1. **Investigation-first:** the simulator renders full-bleed; the user explores each
   environment freely. Every environment carries 1–2 inspectable affordances that reveal
   flags (§5). Nothing is labeled "SAFE / DANGEROUS / CORRECT" — the user reasons.
2. **Linear momentum:** every action path advances. Cautious choices are honored (a
   "check first" action returns *plausible* prepared results — the attacker built the
   one-day company site) but never terminate the scenario. This is the truthful model:
   checking a scam's cover story often confirms it.
3. **Decision recording:** a room-level `choices` log captures each decision
   (connect/ignore, reply tone, accept/decline, sign/read-first, install/inspect, etc.).
   Surfaced in the debrief as **"Your path through the process"** — a timeline of the
   user's own decisions, including the cautious ones. No judgment labels.
4. **Flag discovery:** inspecting anomalies calls `onFlagDiscovered(flagId)` — reused for
   the Observation Report in the debrief. The room tracks found flags; **missing flags do
   not break the flow** (the full attack still completes).
5. **Completion:** when the breach resolves, the room calls
   `onComplete(outcome, timeline)` with the 8-event reconstruction timeline (identical to
   the debrief chain) and a fixed outcome for this room (see §11).
6. **Curator discipline:** CHIKU speaks only at designated moments (§6). During the
   trust-building arc (Scenes 1–5) the Curator is intentionally silent — this silence is
   a designed feature, not an omission.

---

## 5. INVESTIGATION FLAGS (8)

| # | Flag ID | Discovered at | Description shown in Observation Report | Psychology |
|---|---|---|---|---|
| 1 | `sender-domain` | Scene 2/3 | "Recruiter's email domain is nexustech-**join**.co — the company's real domain is nexustech.com" | A near-match domain exploits visual scanning habits |
| 2 | `badge` | Scene 1 | "The 'Verified' badge links to a staffing name that doesn't exist" | Fake trust markers trade on the authority of the real thing |
| 3 | `attendee` | Scene 3/4 | "Interview attendee uses a personal Gmail, not a corporate address" | Process friction is expected to be absent in a real company |
| 4 | `salary-anchor` | Scene 5 | "Offer sits 20–30% above market with a 24-hour accept deadline" | Above-market anchors blind judgment; deadlines stop comparison |
| 5 | `documents` | Scene 6 | "Onboarding documents are generic templates with placeholder text" | Legitimacy theater: enough polish to pass, not enough to be real |
| 6 | `publisher` | Scene 7 | "Installer publisher is 'Nexa Systems Ltd', not NexusTech" | Brand adjacency is cheaper than the real thing |
| 7 | `permissions` | Scene 8 | "Install requires Screen Recording + Accessibility for 'verification'" | Scope creep is normalised by a legitimate-sounding reason |
| 8 | `oauth-scope` | Scene 8 | "'Link your work account' grants read/write to Mail and Drive" | Consent screens are the new phishing page |

**Design note:** 8 flags matches the largest existing room (Mirror Login). Not all flags
need to be *findable* on a first pass — the Observation Report is honest about what the
user noticed ("FOUND: 3/8").

---

## 6. CURATOR (CHIKU) — USAGE TABLE

| Moment | Line (short, observational — investigator, not teacher) |
|---|---|
| Scene 6 (portal) — only if user opens documents | "Most of this is normal. That's the point." |
| Scene 7 start (the hook) | "That's interesting." |
| Scene 7 — if user reviews security info | "Look at the publisher." |
| Scene 8 — permission dialog | "Why would onboarding need that?" |
| Scene 8 — OAuth consent | "Don't decide yet. Look closer." |
| Scene 9 — breach | "Look at the sender." / "The job offer itself was the delivery mechanism." |
| Scene 10 — debrief | "You didn't lose a job. There was never a job." |

Curator never warns during Scenes 1–5. No bouncing mascot; the Curator enters as a
low-key fade in the corner of the frame.

---

## 7. ANIMATION MOMENTS (each one communicates)

| Moment | Animation | Why |
|---|---|---|
| Recruiter message (S1) | Single notification: bell dot + one-row highlight, 300ms | A job offer's first touch should feel *small and real* |
| Chat reply (S2) | Typing indicator → bubble in, 200ms | Conversation is alive |
| Join interview (S4) | Clean 300ms settle of the call frame; tiles snap into place | Professional, calm |
| Offer (S5) | Subtle brightness lift (warm overlay), soft checkmark stamp on the letter, gentle scale on the salary figure | The emotional peak — brighter, not flashier |
| Onboarding (S6) | Checklist items fill linearly ("organized procedural movement") | Order and legitimacy |
| Suspicious request (S7) | Tiny disturbance: the download row's file name does a single 1-frame jitter; hover cursor subtly changes | The first crack — barely perceptible |
| Install (S8) | OS dialogs slide in with *slightly* too-long delays (as if something paused) | A held breath |
| **Attack activation (S9)** | **Abrupt** scene replacement (no fade); alerts punch in with hard edges; one brief distortion — then stillness | The strongest animation in the room; the realization |
| Curator | Low-key corner fade, 250ms | Presence without interruption |
| Flag inspect | Small "noted" tick in a corner counter | Acknowledgment, never judgment |

Rules: no random glow, no bounce, no overused glitch. If it moves, it means something.

---

## 8. AUDIO MOMENTS

The platform currently has no audio system — this section is a **planned, non-blocking
enhancement**: a small `AudioDirector` hook (global mute toggle, WebAudio-generated tones,
no asset pipeline) used only by this room first.

| Scene | Audio |
|---|---|
| Job platform | Subtle notification "pop" (single, soft) |
| Chat | Faint typing ticks; quiet message tone |
| Interview | Very quiet room ambience + low call hum; a single join chime |
| Offer | Soft confirmation tone (one warm note) |
| Onboarding | Light interface clicks; checklist "done" ticks |
| Tool/Install | Click on install followed by a **beat of silence**, then a slightly detuned low "click" — the first audible disturbance |
| Breach | Rapidly stacking notification sounds, then a subtle low distortion under the alerts |
| Debrief | Silence (let the reconstruction breathe) |

No generic cyberpunk music anywhere.

---

## 9. STATE MACHINE / TRANSITIONS

Room-internal stages (names for implementation):

```
opportunity        → connected (or ignored) → conversation
conversation       → reply-sent             → invitation
invitation         → accepted               → interview
interview          → call-complete          → offer
offer              → signed                 → onboarding
onboarding         → task-opened            → tool
tool               → downloaded (or inspected) → install
install            → linked                 → breach
breach             → reviewed               → reconstruction (complete → onComplete)
```

**Transitions are driven by user action + short cinematic delays (300–700ms), never by
timers that can strand the user.** The only auto-advance is the breach alert sequence
(staggered, readable pace). Every transition records its decision into the `choices` log.

**Completion contract:** `onComplete("Account Compromised", timeline8)` where `timeline8`
is the 8-event chain from §11 (one event per reconstruction step). Outcome string reuses
the existing `OutcomeType` value to avoid touching shared types; if a more exact outcome
is wanted later, that's a separate review item.

---

## 10. DEBRIEF / INCIDENT RECONSTRUCTION (SCENE 10)

Reuses the platform `DebriefSystem` shell (Outcome header, Observation Report =
found flags, Behavioral Analysis = exploited/resisted, Attack Timeline = the 8 events)
**plus** a room-specific **ReconstructionPanel**:

**The 8-step chain (also the replay timeline):**
1. Initial contact — outreach on the job platform
2. Trust building — professional conversation, tailored flattery
3. Emotional investment — the interview and the win
4. Professional legitimacy — offer letter + onboarding portal
5. Onboarding request — device verification task
6. Malicious step — workspace client install + account linking
7. Credential/access exposure — OAuth consent granted
8. Consequence — mailbox/Drive accessed, emails sent, data exfiltrated

**The five panels:**
- **WHAT THE ATTACKER WANTED** — remote access + a trusted corporate identity + the user's data
- **WHAT THE USER WAS MADE TO BELIEVE** — a genuine job offer
- **WHAT ACTUALLY HAPPENED** — identity/access takeover via the "onboarding" client
- **WHAT CLUES WERE PRESENT** — the 8 flags, listed as found/not-found
- **WHY THE ATTACK WORKED** — opportunity, emotional investment, process momentum, sunk cost, and the authority of a legitimate-looking process

**Behavioral Analysis content:**
- exploited: `Opportunity`, `Sunk Cost`, `Authority of Process`, `Excitement`
- resisted: derived from the flags the user found (e.g. `Domain Checking`, `Permission Review`)

**Your path (choices log):** a compact readback of the user's recorded decisions across
all scenes — their honest fingerprint of the run.

---

## 11. DATA MODEL MAPPING (existing `SimulationContent`)

- `intro` — location "Home Office · Job Search Evening", hook line: "The message isn't
  from a scammer. It's from a recruiter. That's the trick."
- `investigation` — `totalFlags: 8`, flags from §5.
- `psychology` — exploited/resisted per §10.
- `replay` — the 8-step chain.
- Legacy `interact`/`decision`/`consequence` fields: **not needed** (new architecture
  only); kept out to avoid dead weight.
- `Guide` DIALOGUE entry keyed `recruiter-shortcut` (Curator lines from §6).
- New briefing in `briefings-data.ts` — overview: fake recruitment as a delivery channel
  for remote-access malware + credential linking; theBait: the job offer itself.

---

## 12. INTEGRATION MAP (for the implementation phase — NOT now)

1. `attacks-data.ts` — add `recruiter-shortcut` entry (Beginner, `social-engineering`,
   `trust`, Briefcase-style icon, hook: "The job offer was the bait.").
2. `simulation-content.ts` — add the `recruiter-shortcut` content block (§11).
3. `briefings-data.ts` — add briefing.
4. `Guide.tsx` — add DIALOGUE entry.
5. New file `simulators/RecruiterShortcutSimulator.tsx` — the 10-scene room (§3, §9).
6. `SimulationExperience.tsx` — add the `recruiter-shortcut` case to the switch.
7. `index.tsx` + `c.$slug.tsx` — add the slug to the `isReady` lists so the room is live.
8. *(Optional, reviewed separately)* `AudioDirector` hook for §8.

No existing room, shared type, or page design is touched.

---

## 13. FINAL QUALITY TEST (self-check before implementation)

- ✅ Does NOT feel like Mirror Login (multi-environment process, not one screen).
- ✅ Does NOT feel like Digital Arrest (opportunity-based, not fear-based).
- ✅ Does NOT feel like Telegram Investment (one-on-one professional arc, not group FOMO).
- ✅ Does NOT feel like QR Payment / Courier / KYC (no transaction; payload is
  software + consent, not money or a one-shot form).
- ✅ Does NOT feel like the existing FakeRecruiterSimulator (full app-shell
  environments, investigation-first architecture, 8-flag Observation Report, recorded
  choices, incident-reconstruction debrief).
- ✅ The user remembers: **"The job offer itself was the bait."**
