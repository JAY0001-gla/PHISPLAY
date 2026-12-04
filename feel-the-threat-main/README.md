# PhisPlay application — development guide

See the [project overview](../README.md) for the public V1 prototype, case collection, roadmap and creator information.

## Setup

Use Node.js 22 and npm. From this directory:

```bash
npm ci
npm run dev
```

The npm lockfile is the audited installation source. Do not use the historical Bun lock as a replacement.

## Build and verify

```bash
npm run test:rooms
npm run audit:source
npm run typecheck
npm run build
npm audit --audit-level=high
npm run preview
```

The prebuild dependency gate must remain enabled. The older reports in `docs/` describe historical development checkpoints, not the current release status. Lint findings still remain; `npm run release:verify` includes lint and may stop at that step.

## Browser verification

Install the isolated browser tooling:

```bash
npm install --prefix .qa-tools --no-save --package-lock=false playwright
.qa-tools/node_modules/.bin/playwright install chromium
```

Start a production preview on port 4173 in one terminal:

```bash
npm run preview -- --host 127.0.0.1 --port 4173 --strictPort
```

In another terminal (POSIX shell):

```bash
PHISPLAY_QA_URL=http://127.0.0.1:4173 PHISPLAY_QA_MODE=production npm run qa:browser
```

QA output is local and excluded from Git. Review screenshots and logs before sharing.

## Hosting

Vercel serves the production application. Its root directory is `feel-the-threat-main/` and the deployment build uses `npm run prebuild && npx --no-install vite build --config vite.vercel.config.ts`. Do not deploy using GitHub Pages.

## Safety

All experiences are fictional. No real credentials, payments, malware execution or device access should be collected or performed. See [security policy](../SECURITY.md) and [contribution guidelines](../CONTRIBUTING.md).
