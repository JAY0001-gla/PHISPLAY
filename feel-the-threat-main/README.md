# PHISPLAY — The interactive museum of digital manipulation

28 fictional cybersecurity exhibits, five wings, original React/TanStack Start application.

**Source release candidate — not approved for public deployment.** Read [Part 29D launch verification](docs/PART-29D-LAUNCH-VERIFICATION.md) and [Part 29C quality review](docs/PART-29C-QUALITY-REVIEW.md). The existing lockfile contains an affected TanStack Start version. Use Node 22 and npm; the Bun lock is historical.

Dependency-free regression checks: `npm run test:rooms`.

On an internet-enabled machine, run `npm run release:repair`, then `npm ci`, then `npm run release:verify`, stopping on failure. Follow the launch verification guide for the separate browser tooling, private production staging and manual QA. Do not bypass the build gate.

Private GitHub Actions verification is available via the manual **PhisPlay private release verification** workflow. See [Part 29E](docs/PART-29E-PRIVATE-CI.md). It collects real execution evidence without deploying the site; the current security gate remains active.
