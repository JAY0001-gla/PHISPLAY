<div align="center">

# PhisPlay

### Experience cyber attacks before they happen.

**An interactive cybersecurity museum where decisions, evidence and consequences become the lesson.**

[![Live demo](https://img.shields.io/badge/Live%20Demo-PhisPlay-FF4D4D?style=flat-square)](https://phisplay.vercel.app/)
![Version](https://img.shields.io/badge/Version-1.0%20Public%20Prototype-D4A574?style=flat-square)
![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)

[Explore PhisPlay](https://phisplay.vercel.app/) · [Official LinkedIn page](https://www.linkedin.com/company/145560202/) · [About the project](#the-idea) · [Run locally](#local-development) · [Roadmap](#roadmap)

Created by [Jay Sharma](https://github.com/jay-sharma001).

</div>

---

> **V1.0 · Public prototype** — The first public edition of PhisPlay. More experiences, accessibility improvements and refinements are planned.

## The idea

Knowing what a scam looks like is different from experiencing the pressure that makes it convincing. PhisPlay explores this gap by placing visitors inside controlled, fictional environments inspired by digital manipulation.

Instead of presenting a conventional quiz, the museum invites visitors to encounter a situation, examine evidence, decide how to respond, and review the modeled consequences. The objective is to build judgment and recognition, not to teach real-world attack execution.

## Explore the museum

| Wing | Selected experiences |
| --- | --- |
| Phishing | Mirror Login, Browser-in-Browser, Evil Twin WiFi |
| Social Engineering | Digital Arrest, Fake Recruiter, The 60-Second OTP, Delivery Trap |
| Financial Fraud | Refund Ghost, QR Overlay, OLX Marketplace Scam, Telegram Investment |
| Malware | Screen Share Support, Fake Banking APK, Macro Document, Malicious USB |
| AI & Deepfake | Familiar Voice, AI Video Call |

**28 interactive case files · 5 museum wings · desktop and mobile experiences**

[Enter the live museum →](https://phisplay.vercel.app/)

## How an experience works

```mermaid
flowchart LR
    A[Encounter] --> B[Investigate]
    B --> C[Decide]
    C --> D[Reconstruct]
    D --> E[Reflect]
```

- Distinct fictional interfaces, including simulated calls, chats, documents and devices.
- Progressive evidence discovery and branching decisions.
- Scenario-specific outcomes and prevention-focused debriefs.
- Local completion markers and a museum archive for revisiting cases.
- Responsive layouts, animation and selected narrated experiences.

## Technology

| Layer | Implementation |
| --- | --- |
| Application | React 19, TypeScript, TanStack Start / Router |
| Build and styling | Vite, Tailwind CSS, custom CSS |
| Simulation logic | Local state and scenario transition models |
| Verification | Node test runner, TypeScript, Playwright browser walkthroughs |
| Hosting | Vercel |

The application has server-rendered routes but the fictional simulation decisions are handled locally. It does not require visitors to provide real account credentials or make real payments.

## Repository structure

```text
PHISPLAY/
├── README.md
├── SECURITY.md
├── CONTRIBUTING.md
├── CHANGELOG.md
├── .github/                    # Workflows and issue templates
└── feel-the-threat-main/
    ├── src/
    │   ├── components/
    │   │   ├── museum/          # Public museum interface
    │   │   └── experience/      # Interactive room implementations
    │   ├── lib/                 # Case definitions and scenario models
    │   ├── routes/              # Application routes and page metadata
    │   └── styles/              # Museum and simulation styling
    ├── public/                  # Static assets
    ├── tests/                   # Regression and model checks
    ├── scripts/                 # Build, audit and browser QA utilities
    └── package.json
```

## Local development

Prerequisites: Node.js **22** and npm.

```bash
git clone https://github.com/jay-sharma001/PHISPLAY.git
cd PHISPLAY/feel-the-threat-main
npm ci
npm run dev
```

Open the local URL printed by Vite. Keep the npm lockfile intact; the production build includes a dependency version gate.

### Verification

```bash
npm run test:rooms
npm run audit:source
npm run typecheck
npm run build
npm audit --audit-level=high
npm run preview
```

For browser QA, install Playwright separately as described in the application's [development guide](feel-the-threat-main/README.md).

The V1 candidate passed desktop/mobile walkthroughs of all 28 active rooms, regression tests, TypeScript compilation and production build. Formatting debt remains in the codebase; the lint command is not yet a clean release gate. A successful dependency audit is not a comprehensive security assessment.

## Safety and privacy

PhisPlay is an educational reconstruction. It does not perform live phishing, malware execution, network interception, remote device access or real transfers. All displayed financial outcomes are simulations.

Never enter actual passwords, OTPs, payment details or personal information into an educational exercise. Completion markers may be stored locally in the browser; Google Fonts supplies typography and optional references may link to external resources.

The platform is not a replacement for professional incident response or a guarantee of protection against scams. See [Security and responsible disclosure](SECURITY.md).

## Roadmap

- [x] Establish the five-wing museum and 28-case collection.
- [x] Introduce progressive evidence, decisions and consequence reviews.
- [x] Publish the first public prototype on Vercel.
- [ ] Refine immersion and interaction based on visitor feedback.
- [ ] Improve accessibility, performance and cross-browser coverage.
- [ ] Expand the case collection and educational guidance.
- [ ] Resolve remaining formatting and maintainability debt.

Roadmap items are intentions, not fixed delivery dates.

## Feedback and development

Bug reports and thoughtful usability feedback are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening an issue. For security-sensitive reports, follow [SECURITY.md](SECURITY.md) instead.

This project has been developed using AI-assisted development and iterative verification. The project direction, educational goals and public presentation are curated by its creator.

## Creator

**Jay Sharma** — creator of PhisPlay.

[GitHub](https://github.com/jay-sharma001) · [Live project](https://phisplay.vercel.app/)

## License

No general open-source reuse license has been selected yet. Public visibility does not by itself grant unrestricted rights to redistribute or modify the code. Third-party dependencies and assets retain their respective terms. Contact the creator before reuse beyond GitHub's permitted functionality.

---

<p align="center"><strong>PhisPlay · V1.0</strong><br/>Understand the manipulation. Recognize the warning signs. Make informed decisions.</p>

## Related educational projects by Jay Sharma

- **[Packet Pulse](https://packet-pulse-psi.vercel.app/)** — Interactive computer networking simulator. [Source repository](https://github.com/jay-sharma001/packet-pulse).
- **[Kernel Pulse](https://kernel-pulse-omega.vercel.app/)** — Interactive operating system simulator. [Source repository](https://github.com/jay-sharma001/kernel-pulse).
