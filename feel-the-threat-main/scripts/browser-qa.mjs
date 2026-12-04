/** Real browser QA against an explicitly supplied local or staging URL. No deployment. */
import { createRequire } from "node:module";
import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import assert from "node:assert/strict";
import { PUBLIC_ROOM_SLUGS, PUBLIC_WING_SLUGS, completionKey } from "../src/lib/release-policy.ts";
import { paths } from "./browser-cases.mjs";
const base = new URL(process.env.PHISPLAY_QA_URL || "http://127.0.0.1:5173");
assert.ok(
  ["http:", "https:"].includes(base.protocol) && !base.username && !base.password,
  "Use a trusted local or staging HTTP(S) URL",
);
const production = process.env.PHISPLAY_QA_MODE === "production";
const require = createRequire(import.meta.url);
const { chromium } = require(
  resolve(process.env.PHISPLAY_PLAYWRIGHT || ".qa-tools/node_modules/playwright"),
);
const output = resolve("qa-results");
await mkdir(output, { recursive: true });
const report = {
  base: base.origin,
  mode: production ? "production" : "development",
  started: new Date().toISOString(),
  checks: [],
};
const browser = await chromium.launch({ headless: true });
const run = async (name, fn) => {
  try {
    await fn();
    report.checks.push({ name, passed: true });
    console.log("PASS", name);
  } catch (error) {
    report.checks.push({ name, passed: false, error: String(error) });
    console.error("FAIL", name, String(error));
  }
};
const url = (p) => new URL(p, base.origin).href;
try {
  await run("HTTP routes and production headers", async () => {
    for (const path of [
      "/",
      ...PUBLIC_WING_SLUGS.map((s) => `/c/${s}`),
      ...PUBLIC_ROOM_SLUGS.map((s) => `/a/${s}`),
    ]) {
      const r = await fetch(url(path), { redirect: "manual" });
      assert.equal(r.status, 200, path);
      assert.match(r.headers.get("content-type") || "", /text\/html/, path);
      if (production) {
        assert.match(
          r.headers.get("content-security-policy") || "",
          /frame-ancestors 'none'/,
          path,
        );
        assert.equal(r.headers.get("x-content-type-options"), "nosniff", path);
        assert.match(r.headers.get("permissions-policy") || "", /display-capture=\(\)/, path);
      }
    }
    if (production) {
      assert.equal(
        (await fetch(url("/_serverFn/qa-nonexistent"), { redirect: "manual" })).status,
        404,
      );
      assert.equal((await fetch(url("/"), { method: "POST", redirect: "manual" })).status, 405);
    }
    for (const path of ["/a/not-a-real-case", "/c/not-a-real-wing", "/not-a-real-page"])
      assert.equal((await fetch(url(path), { redirect: "manual" })).status, 404, path);
  });
  await run("Mobile navigation keyboard and archive", async () => {
    const context = await browser.newContext({
      viewport: { width: 390, height: 844 },
      reducedMotion: "reduce",
    });
    const page = await context.newPage();
    page.setDefaultTimeout(20000);
    try {
      await page.goto(url("/"), { waitUntil: "domcontentloaded" });
      const nav = page.getByRole("navigation", { name: "Museum navigation" });
      const toggle = nav.getByRole("button", { name: "Menu", exact: true });
      await toggle.click();
      const mobile = nav.locator("#museum-mobile-menu");
      await mobile.waitFor({ state: "visible" });
      await mobile.getByRole("link").first().focus();
      await page.keyboard.press("Escape");
      await mobile.waitFor({ state: "hidden" });
      assert.equal(await toggle.getAttribute("aria-expanded"), "false");
      assert.ok(
        await toggle.evaluate((e) => e === document.activeElement),
        "Menu must regain focus on Escape",
      );
      await toggle.click();
      await mobile.getByRole("link", { name: "Case files", exact: true }).click();
      await mobile.waitFor({ state: "hidden" });
      const search = page.getByRole("searchbox", { name: "Search cases" });
      await search.fill("recruiter");
      assert.equal(await page.locator(".case-card").count(), 2);
      await search.fill("no-match-qa-731");
      assert.equal(await page.locator(".case-card").count(), 0);
      await page.getByRole("button", { name: "Reset filters", exact: true }).click();
      assert.equal(await page.locator(".case-card").count(), 28);
    } finally {
      await context.close();
    }
  });
  for (const viewport of [
    { width: 1440, height: 900 },
    { width: 390, height: 844 },
  ]) {
    const label = String(viewport.width);
    // Each room receives a fresh browser context, so progress from other rooms cannot conceal bugs.
    for (const slug of PUBLIC_ROOM_SLUGS)
      await run(`${label} / ${slug}`, async () => {
        const context = await browser.newContext({ viewport, reducedMotion: "reduce" });
        const page = await context.newPage();
        page.setDefaultTimeout(20000);
        const errors = [];
        const failed = [];
        page.on("pageerror", (e) => errors.push(String(e)));
        page.on("console", (m) => {
          if (m.type() === "error" && !/net::ERR_/.test(m.text())) errors.push(m.text());
        });
        page.on("requestfailed", (r) => {
          if (
            new URL(r.url()).origin === base.origin &&
            r.failure()?.errorText !== "net::ERR_ABORTED"
          )
            failed.push(`${r.url()} ${r.failure()?.errorText}`);
        });
        page.on("response", (r) => {
          if (new URL(r.url()).origin === base.origin && r.status() >= 400)
            failed.push(`${r.status()} ${r.url()}`);
        });
        const stage = page.getByTestId("room-stage");
        const dialog = page.getByRole("dialog", { name: /simulation/i });
        const enter = page.getByRole("button", { name: "ENTER EXPERIENCE", exact: true });
        const click = async (name) => {
          await stage.getByRole("button", { name, exact: true }).click();
        };
        const overflow = async () => {
          const result = await page.evaluate(() => ({
            document: document.documentElement.scrollWidth - document.documentElement.clientWidth,
            dialog: (() => {
              const e = document.querySelector('[role="dialog"]');
              return e ? e.scrollWidth - e.clientWidth : 0;
            })(),
          }));
          assert.ok(result.document <= 2 && result.dialog <= 2, JSON.stringify(result));
        };
        try {
          await page.goto(url(`/a/${slug}`), { waitUntil: "domcontentloaded" });
          await enter.click();
          await stage.waitFor({ state: "visible" });
          assert.equal(await stage.getAttribute("data-room"), slug);
          assert.equal(await stage.getAttribute("data-phase"), "investigation");
          await stage.getByRole("button").first().waitFor({ state: "visible" });
          await overflow();
          // Negative margins can clip the leading edge without increasing document scrollWidth.
          const bounds = await stage.evaluate((e) => {
            const root = e.getBoundingClientRect();
            const scene = e.querySelector(".cinematic-stage-enter")?.getBoundingClientRect();
            return {
              left: scene?.left ?? root.left,
              right: scene?.right ?? root.right,
              width: document.documentElement.clientWidth,
            };
          });
          assert.ok(
            bounds.left >= -2 && bounds.right <= bounds.width + 2,
            "Stage clipped outside viewport: " + JSON.stringify(bounds),
          );
          await page.screenshot({ path: resolve(output, `${label}-${slug}-entry.png`) });
          await page.keyboard.press("Escape");
          await dialog.waitFor({ state: "hidden" });
          assert.notEqual(
            await page.evaluate(() => document.body.style.overflow),
            "hidden",
            "Body scroll must be restored",
          );
          assert.equal(
            await page.evaluate((k) => localStorage.getItem(k), completionKey(slug)),
            null,
            "Exit must not record completion",
          );
          await enter.click();
          await stage.waitFor({ state: "visible" });
          for (const name of paths[slug]) {
            await click(name);
            await overflow();
          }
          await page.getByTestId("room-debrief").waitFor({ state: "visible" });
          await stage.locator(".qa-learning").waitFor({ state: "visible" });
          await overflow();
          await page.waitForFunction(
            (k) => localStorage.getItem(k) === "true",
            completionKey(slug),
          );
          await page.screenshot({ path: resolve(output, `${label}-${slug}-debrief.png`) });
          await stage.getByRole("button", { name: "Replay this case", exact: true }).click();
          await stage.waitFor({ state: "visible" });
          await page.waitForFunction(
            () =>
              document.querySelector('[data-testid="room-stage"]')?.getAttribute("data-phase") ===
              "investigation",
          );
          await dialog.getByRole("button", { name: "Exit Room", exact: true }).click();
          await dialog.waitFor({ state: "hidden" });
          await page.reload({ waitUntil: "domcontentloaded" });
          assert.equal(
            await page.evaluate((k) => localStorage.getItem(k), completionKey(slug)),
            "true",
            "Completion lost after reload",
          );
          assert.deepEqual(errors, [], "Browser errors");
          assert.deepEqual(failed, [], "Failed local resources");
        } catch (error) {
          await page
            .screenshot({ path: resolve(output, `${label}-${slug}-FAIL.png`) })
            .catch(() => {});
          throw new Error(
            `${error}\nConsole: ${JSON.stringify(errors)}\nResources: ${JSON.stringify(failed)}`,
          );
        } finally {
          await context.close();
        }
      });
  }
  await run("Same-route next case navigation and history isolation", async () => {
    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      reducedMotion: "reduce",
    });
    const page = await context.newPage();
    page.setDefaultTimeout(20000);
    try {
      const slug = "mitm-cafe";
      const index = PUBLIC_ROOM_SLUGS.indexOf(slug);
      const next = PUBLIC_ROOM_SLUGS[(index + 1) % PUBLIC_ROOM_SLUGS.length];
      await page.goto(url(`/a/${slug}`));
      await page.getByRole("button", { name: "ENTER EXPERIENCE", exact: true }).click();
      const stage = page.getByTestId("room-stage");
      for (const name of [
        "Open laptop / compare transport",
        "Send sample message",
        "Review experiment",
      ])
        await stage.getByRole("button", { name, exact: true }).click();
      const debrief = page.getByTestId("room-debrief");
      await debrief.waitFor();
      await debrief.getByRole("link", { name: /Next case:/ }).click();
      await page.waitForURL(url(`/a/${next}`));
      await page.getByRole("button", { name: "ENTER EXPERIENCE", exact: true }).waitFor();
      assert.equal(await page.getByRole("dialog", { name: /simulation/i }).count(), 0);
      await page.getByRole("button", { name: "ENTER EXPERIENCE", exact: true }).click();
      await stage.waitFor();
      assert.equal(await stage.getAttribute("data-room"), next);
      assert.equal(await stage.getAttribute("data-phase"), "investigation");
      await page.goBack();
      await page.waitForURL(url(`/a/${slug}`));
      await page.getByRole("button", { name: "ENTER EXPERIENCE", exact: true }).waitFor();
      assert.equal(await page.getByRole("dialog", { name: /simulation/i }).count(), 0);
    } finally {
      await context.close();
    }
  });
  await run("Normal-motion room transitions and narrated audio playback", async () => {
    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      reducedMotion: "no-preference",
    });
    const page = await context.newPage();
    page.setDefaultTimeout(20000);
    const errors = [];
    page.on("pageerror", (e) => errors.push(String(e)));
    try {
      await page.goto(url("/a/familiar-voice"), { waitUntil: "domcontentloaded" });
      await page.getByRole("button", { name: "ENTER EXPERIENCE", exact: true }).click();
      const stage = page.getByTestId("room-stage");
      await stage.getByRole("button", { name: "Answer", exact: true }).click();
      const audio = stage.locator('audio[aria-label="Play incoming educational narration"]');
      await audio.waitFor({ state: "visible" });
      await audio.evaluate(async (e) => {
        await e.play();
      });
      await page.waitForFunction(() => {
        const a = document.querySelector('audio[aria-label="Play incoming educational narration"]');
        return a && !a.paused && a.currentTime > 0.1;
      });
      await stage.locator(".voice-wave.speaking").waitFor({ state: "visible" });
      await page.screenshot({ path: resolve(output, "normal-motion-voice-playing.png") });
      await audio.evaluate((e) => e.pause());
      await stage.locator(".voice-wave.speaking").waitFor({ state: "hidden" });
      await stage.getByRole("button", { name: "End call", exact: true }).click();
      assert.equal(await audio.count(), 0);
      await stage
        .getByRole("button", { name: "Model known-contact callback", exact: true })
        .click();
      const callback = stage.locator(
        'audio[aria-label="Play known contact educational narration"]',
      );
      await callback.evaluate(async (e) => {
        await e.play();
      });
      await page.waitForFunction(() => {
        const a = document.querySelector(
          'audio[aria-label="Play known contact educational narration"]',
        );
        return a && !a.paused && a.currentTime > 0.1;
      });
      await page.keyboard.press("Escape");
      await page.getByRole("dialog", { name: /simulation/i }).waitFor({ state: "hidden" });
      assert.equal(await page.locator("audio").count(), 0);
      assert.equal(
        await page.evaluate((k) => localStorage.getItem(k), completionKey("familiar-voice")),
        null,
      );
      await page.goto(url("/a/mirror-login"), { waitUntil: "domcontentloaded" });
      await page.getByRole("button", { name: "ENTER EXPERIENCE", exact: true }).click();
      await stage.getByRole("button", { name: "Swipe up to unlock", exact: true }).click();
      await stage.getByRole("button", { name: "End suspicious interaction", exact: true }).click();
      await page.getByTestId("room-debrief").waitFor({ state: "visible" });
      await stage.getByRole("button", { name: "Replay this case", exact: true }).click();
      await page.waitForFunction(
        () =>
          document.querySelector('[data-testid="room-stage"]')?.getAttribute("data-phase") ===
          "investigation",
      );
      await page.keyboard.press("Escape");
      await page.getByRole("dialog", { name: /simulation/i }).waitFor({ state: "hidden" });
      assert.deepEqual(errors, []);
    } finally {
      await context.close();
    }
  });
  await run(
    "Investment story: independent verification and limited or further sample loss",
    async () => {
      for (const fee of [false, true]) {
        const context = await browser.newContext({
          viewport: { width: fee ? 390 : 1440, height: 900 },
          reducedMotion: "no-preference",
        });
        const page = await context.newPage();
        page.setDefaultTimeout(20000);
        const errors = [];
        page.on("pageerror", (e) => errors.push(String(e)));
        try {
          await page.goto(url("/a/telegram-investment"), { waitUntil: "domcontentloaded" });
          await page.getByRole("button", { name: "ENTER EXPERIENCE", exact: true }).click();
          const stage = page.getByTestId("room-stage"),
            story = stage.locator(".invest-story");
          const click = async (name) => story.getByRole("button", { name, exact: true }).click();
          await story
            .locator('[aria-label="Illustrative display unchanged"]')
            .count()
            .then((n) => assert.equal(n, 0, "Do not reveal chart before incident"));
          await story.getByRole("button", { name: /New group invitation/ }).click();
          await click("Open sample community");
          await click("Check sample operator");
          await click("Return to previous screen");
          await click("Open portfolio preview");
          await click("Confirm fictional ₹15,000 deposit");
          await click("Continue to Day 04");
          assert.ok(await story.getByText("₹83,000", { exact: true }).isVisible());
          await click("Request sample withdrawal");
          if (fee) await click("Model additional ₹10,000 outflow");
          await click("Decline further payments");
          assert.ok(
            await story.getByText(fee ? "₹25,000" : "₹15,000", { exact: true }).isVisible(),
          );
          await page.screenshot({
            path: resolve(
              output,
              "investment-story-" + (fee ? "fee-mobile" : "deposit-desktop") + ".png",
            ),
          });
          await click("Review cash history");
          await page.getByTestId("room-debrief").waitFor();
          assert.deepEqual(errors, []);
        } finally {
          await context.close();
        }
      }
    },
  );
  await run("Familiar Voice: call, independent callback and bounded sample transfer", async () => {
    for (const paid of [false, true]) {
      const context = await browser.newContext({
        viewport: { width: paid ? 390 : 1440, height: 844 },
        reducedMotion: "no-preference",
      });
      const page = await context.newPage();
      page.setDefaultTimeout(20000);
      try {
        await page.goto(url("/a/familiar-voice"), { waitUntil: "domcontentloaded" });
        await page.getByRole("button", { name: "ENTER EXPERIENCE", exact: true }).click();
        const story = page.locator(".fv-story");
        const click = async (name) => story.getByRole("button", { name, exact: true }).click();
        await story.waitFor();
        assert.equal(await story.locator("audio").count(), 0);
        await page.screenshot({
          path: resolve(output, "voice-story-" + (paid ? "mobile" : "desktop") + "-incoming.png"),
        });
        await click("Answer");
        await click("Continue the call");
        await click("Open sample payment");
        assert.equal(await story.locator("audio").count(), 0);
        if (paid) await click("Confirm sample ₹25,000 transfer");
        else await click("End call without payment");
        await click("Model known-contact callback");
        assert.equal(await story.getAttribute("data-voice-screen"), "known");
        assert.ok(await story.getByText(paid ? "₹25,000" : "₹0", { exact: true }).isVisible());
        await page.screenshot({
          path: resolve(output, "voice-story-" + (paid ? "mobile" : "desktop") + "-callback.png"),
        });
        await click("Open family incident file");
        await page.getByTestId("room-debrief").waitFor();
      } finally {
        await context.close();
      }
    }
  });
  await run("QR story: correct recipient, mismatched receipt and cancellation", async () => {
    for (const route of ["merchant", "unverified", "cancel"]) {
      const context = await browser.newContext({
        viewport: { width: route === "merchant" ? 1440 : 390, height: 844 },
        reducedMotion: "no-preference",
      });
      const page = await context.newPage();
      page.setDefaultTimeout(20000);
      try {
        await page.goto(url("/a/qr-overlay"), { waitUntil: "domcontentloaded" });
        await page.getByRole("button", { name: "ENTER EXPERIENCE", exact: true }).click();
        const story = page.locator(".qr-story");
        const click = async (name) => story.getByRole("button", { name, exact: true }).click();
        await story.waitFor();
        assert.equal(await story.locator(".qr-phone").count(), 0);
        await click("Walk to payment counter");
        await click("Inspect sticker edge");
        if (route === "merchant") {
          await click("Ask merchant / check register");
          await click("Use confirmed merchant directly");
        } else await click("Model scanning top label");
        await click("Inspect displayed recipient");
        if (route === "cancel") await click("Cancel payment");
        else await click("Model sending ₹150");
        assert.equal(await story.locator(".qr-reconcile").count(), 0);
        await click("Compare merchant receipt");
        const receipt = story.locator(".qr-reconcile");
        await receipt.waitFor();
        const numbers = await receipt.locator("strong").allTextContents();
        assert.deepEqual(
          numbers,
          route === "merchant"
            ? ["₹150", "₹150", "₹0"]
            : route === "unverified"
              ? ["₹150", "₹0", "₹150"]
              : ["₹0", "₹0", "₹150"],
        );
        await page.screenshot({ path: resolve(output, "qr-story-" + route + ".png") });
        await click("Close counter / reconstruct incident");
        await page.getByTestId("room-debrief").waitFor();
      } finally {
        await context.close();
      }
    }
  });
  await run(
    "Refund story: declined, expired and authorized requests preserve independent records",
    async () => {
      for (const route of ["declined", "expired", "authorized"]) {
        const context = await browser.newContext({
          viewport: { width: route === "authorized" ? 1440 : 390, height: 844 },
          reducedMotion: "no-preference",
        });
        const page = await context.newPage();
        page.setDefaultTimeout(20000);
        const errors = [];
        page.on("pageerror", (e) => errors.push(String(e)));
        try {
          await page.goto(url("/a/refund-ghost"), { waitUntil: "domcontentloaded" });
          await page.getByRole("button", { name: "ENTER EXPERIENCE", exact: true }).click();
          const story = page.locator(".rg-story");
          const click = async (name) => story.getByRole("button", { name, exact: true }).click();
          await story.waitFor();
          assert.equal(await story.locator(".rg-ledger").count(), 0);
          await story.getByRole("button", { name: /Refund message/ }).click();
          await click("Open wallet request");
          await click("Review collect request");
          await click("Compare credit and debit");
          await click("Open independent refund status");
          await click("Return to previous screen");
          if (route === "authorized") await click("Model authorizing outgoing debit");
          else if (route === "expired") await click("Advance sample time to expiry");
          else await click("Decline request");
          await click("Reconcile wallet and refund");
          const ledger = story.locator(".rg-ledger");
          await ledger.waitFor();
          assert.deepEqual(
            await ledger.locator("b").allTextContents(),
            route === "authorized"
              ? ["₹8,200", "₹0", "₹2,499", "₹5,701"]
              : ["₹8,200", "₹0", "₹0", "₹8,200"],
          );
          await page.screenshot({ path: resolve(output, "refund-story-" + route + ".png") });
          await click("Close ledger / review case");
          await page.getByTestId("room-debrief").waitFor();
          assert.deepEqual(errors, []);
        } finally {
          await context.close();
        }
      }
    },
  );
  await run("Financial and social story batch: progressive evidence and safe exits", async () => {
    const recipes = [
      [
        "olx-scam",
        ".v2-market",
        ".market-reconcile",
        [
          "Open buyer conversation",
          "Inspect claimed payment",
          "Open collection decision",
          "Check independent bank record",
          "End negotiation",
          "Review sale record",
        ],
      ],
      [
        "kbc-lottery",
        ".v2-prize",
        ".prize-ledger",
        [
          "Open case envelope",
          "Check sample entry record",
          "Close claim / stop fees",
          "Review claim history",
        ],
      ],
      [
        "urgency-trap",
        ".v2-utility",
        ".utility-time",
        [
          "Open utility notification",
          "Advance one simulated minute",
          "Open independent statement",
          "Dismiss warning",
          "Compare claim and reality",
        ],
      ],
      [
        "otp-60sec",
        ".v2-otp",
        ".otp-clock",
        [
          "Answer sample call",
          "Expand authorization context",
          "Check own account",
          "End call without disclosure",
          "Read incident report",
        ],
      ],
      [
        "fake-support",
        ".v2-support",
        ".support-audit",
        [
          "Look for support",
          "Inspect this support claim",
          "Inspect requested data scope",
          "Close support interaction",
          "Review support incident",
        ],
      ],
      [
        "delivery-trap",
        ".v2-customs",
        ".customs-audit",
        [
          "Read shipment notification",
          "Examine schematic fee request",
          "Inspect requested data scope",
          "Close suspicious request without disclosure",
          "Review shipment incident",
        ],
      ],
    ];
    for (const [slug, selector, hidden, steps] of recipes) {
      const context = await browser.newContext({
        viewport: { width: 390, height: 844 },
        reducedMotion: "no-preference",
      });
      const page = await context.newPage();
      page.setDefaultTimeout(20000);
      try {
        await page.goto(url("/a/" + slug), { waitUntil: "domcontentloaded" });
        await page.getByRole("button", { name: "ENTER EXPERIENCE", exact: true }).click();
        const story = page.locator(selector);
        await story.waitFor();
        assert.equal(
          await story.locator(hidden).count(),
          0,
          slug + " revealed its final evidence too early",
        );
        await page.screenshot({
          path: resolve(output, "batch-" + slug + "-entry.png"),
          animations: "disabled",
        });
        for (const name of steps) await story.getByRole("button", { name, exact: true }).click();
        await page.getByTestId("room-debrief").waitFor();
      } finally {
        await context.close();
      }
    }
  });
  await run(
    "Delivery Trap: closure, disclosure and charge preserve distinct evidence",
    async () => {
      for (const route of ["closed", "disclosed", "paid"]) {
        const context = await browser.newContext({
          viewport: { width: route === "paid" ? 1440 : 390, height: 844 },
          reducedMotion: "reduce",
        });
        const page = await context.newPage();
        page.setDefaultTimeout(20000);
        const errors = [];
        page.on("pageerror", (e) => errors.push(String(e)));
        try {
          await page.goto(url("/a/delivery-trap"), { waitUntil: "domcontentloaded" });
          await page.getByRole("button", { name: "ENTER EXPERIENCE", exact: true }).click();
          const story = page.locator(".v2-customs");
          await story.waitFor();
          const click = async (name) => story.getByRole("button", { name, exact: true }).click();
          assert.equal(await story.locator(".customs-audit").count(), 0);
          await click("Read shipment notification");
          await click("Examine schematic fee request");
          await click("Inspect requested data scope");
          await click("Open independent tracking record");
          if (route === "closed") await click("Close suspicious request without disclosure");
          else {
            await click("Model disclosure of sample card data");
            if (route === "paid") await click("Model authorizing the ₹15 charge");
          }
          const audit = story.locator(".customs-audit");
          await audit.waitFor();
          assert.deepEqual(await audit.locator("strong").allTextContents(), [
            route === "closed" ? "None" : "Sample disclosed",
            route === "paid" ? "₹15" : "₹0",
            "Not established",
          ]);
          await page.screenshot({ path: resolve(output, "delivery-story-" + route + ".png") });
          await click(
            route === "disclosed"
              ? "Stop after disclosure / review incident"
              : "Review shipment incident",
          );
          await page.getByTestId("room-debrief").waitFor();
          assert.deepEqual(errors, []);
        } finally {
          await context.close();
        }
      }
    },
  );
  await run(
    "Marketplace and prize: adverse paths reconcile actual losses and stop further actions",
    async () => {
      for (const slug of ["olx-scam", "kbc-lottery"]) {
        const context = await browser.newContext({
          viewport: { width: 390, height: 844 },
          reducedMotion: "reduce",
        });
        const page = await context.newPage();
        page.setDefaultTimeout(20000);
        const errors = [];
        page.on("pageerror", (e) => errors.push(String(e)));
        try {
          await page.goto(url("/a/" + slug), { waitUntil: "domcontentloaded" });
          await page.getByRole("button", { name: "ENTER EXPERIENCE", exact: true }).click();
          const story = page.locator(slug === "olx-scam" ? ".v2-market" : ".v2-prize");
          await story.waitFor();
          const button = (name) => story.getByRole("button", { name, exact: true });
          const click = async (name) => button(name).click();
          if (slug === "olx-scam") {
            await click("Open buyer conversation");
            await click("Inspect claimed payment");
            await click("Model outgoing debit");
            await click("Open collection decision");
            await click("Inspect handover condition");
            await click("Model releasing item");
            await click("Check independent bank record");
            await click("End negotiation");
            assert.deepEqual(await story.locator(".market-reconcile b").allTextContents(), [
              "₹4,500",
              "₹0",
              "₹4,500",
              "₹4,500",
            ]);
            assert.ok(await button("Model releasing item").isDisabled());
            await click("Review sale record");
          } else {
            assert.equal(await story.locator(".prize-receipts").count(), 0);
            await click("Open case envelope");
            await story.locator(".prize-receipts").waitFor();
            await click("Model fee outflow");
            await click("Compare cumulative fees");
            assert.deepEqual(await story.locator(".prize-receipts em").allTextContents(), [
              "Outflow modeled",
              "Not paid",
            ]);
            await click("Model fee outflow");
            assert.ok(await button("Model fee outflow").isDisabled());
            await click("Check sample entry record");
            await click("Close claim / stop fees");
            assert.deepEqual(await story.locator(".prize-ledger b").allTextContents(), [
              "₹25,00,000",
              "₹0",
              "₹70,000",
            ]);
            await click("Review claim history");
          }
          await page.getByTestId("room-debrief").waitFor();
          assert.deepEqual(errors, []);
        } finally {
          await context.close();
        }
      }
    },
  );
  await run("Device and network story batch: reveal experiments on demand", async () => {
    const recipes = [
      [
        "evil-twin-wifi",
        ".v2-airport",
        ".airport-portal",
        ["Open network settings", "Check airport directory", "Open incident report"],
      ],
      [
        "mitm-cafe",
        ".v2-cafe",
        ".cafe-network",
        [
          "Open laptop / compare transport",
          "Plain HTTP",
          "Send sample message",
          "Verified HTTPS",
          "Send sample message",
          "Invalid certificate",
          "Send sample message",
          "Review experiment",
        ],
      ],
      [
        "wifi-otp-intercept",
        ".v2-channels",
        ".channels-map",
        [
          "Inspect network and SMS paths",
          "Join sample guest Wi-Fi",
          "Inspect authorization context",
          "Cancel sample request",
          "Read incident report",
        ],
      ],
      [
        "session-hijack",
        ".v2-sessions",
        ".sessions-board",
        [
          "Load hypothetical incident",
          "Close local window",
          "Revoke unfamiliar session",
          "Open reconstruction",
        ],
      ],
      [
        "screenshare-support",
        ".v2-share",
        ".share-viewer",
        [
          "Inspect sharing scope",
          "Model sharing one window",
          "End sample session",
          "Open incident report",
        ],
      ],
      [
        "fake-apk",
        ".v2-apk",
        ".apk-permission",
        [
          "Review sample object",
          "Inspect publisher record",
          "Cancel installation",
          "Open app audit",
        ],
      ],
      [
        "macro-doc",
        ".v2-doc",
        ".doc-audit",
        [
          "Compare document security policies",
          "Modern blocking policy",
          "Inspect source",
          "Report and close attachment",
          "Open reconstruction",
        ],
      ],
      [
        "malicious-usb",
        ".v2-usb",
        ".usb-flow",
        ["Inspect found object", "Hand to security / isolate sample", "Open evidence file"],
      ],
    ];
    for (const [slug, selector, hidden, steps] of recipes) {
      const context = await browser.newContext({
        viewport: { width: 390, height: 844 },
        reducedMotion: "no-preference",
      });
      const page = await context.newPage();
      page.setDefaultTimeout(20000);
      try {
        await page.goto(url("/a/" + slug), { waitUntil: "domcontentloaded" });
        await page.getByRole("button", { name: "ENTER EXPERIENCE", exact: true }).click();
        const story = page.locator(selector);
        await story.waitFor();
        assert.equal(
          await story.locator(hidden).count(),
          0,
          slug + " revealed its experiment too early",
        );
        await page.screenshot({
          path: resolve(output, "batch-" + slug + "-entry.png"),
          animations: "disabled",
        });
        for (const name of steps) await story.getByRole("button", { name, exact: true }).click();
        await page.getByTestId("room-debrief").waitFor();
      } finally {
        await context.close();
      }
    }
  });
  await run("Office and identity story batch: progressive records and safe exits", async () => {
    const recipes = [
      [
        "ai-video-call",
        ".v2-video",
        ".video-records",
        [
          "Join schematic meeting",
          "Open office authorization desk",
          "Check approval record",
          "Leave meeting",
          "Reconstruct meeting",
        ],
      ],
      [
        "ceo-email-spoof",
        ".v2-invoice",
        ".invoice-ledger h3",
        ["Open control register", "Stop / place on hold", "Review completed ledger"],
      ],
      [
        "instagram-copyright",
        ".v2-creator",
        ".creator-notes h3",
        ["Open notebook", "End interaction / review case"],
      ],
      [
        "browser-in-browser",
        ".v2-boundary",
        ".boundary-window",
        [
          "Explore access request",
          "Hide parent",
          "Independent model",
          "Leave request / review findings",
        ],
      ],
    ];
    for (const [slug, selector, hidden, steps] of recipes) {
      const context = await browser.newContext({
        viewport: { width: 390, height: 844 },
        reducedMotion: "no-preference",
      });
      const page = await context.newPage();
      page.setDefaultTimeout(20000);
      try {
        await page.goto(url("/a/" + slug), { waitUntil: "domcontentloaded" });
        await page.getByRole("button", { name: "ENTER EXPERIENCE", exact: true }).click();
        const story = page.locator(selector);
        await story.waitFor();
        assert.equal(
          await story.locator(hidden).count(),
          0,
          slug + " revealed its experiment too early",
        );
        await page.screenshot({
          path: resolve(output, "batch-" + slug + "-entry.png"),
          animations: "disabled",
        });
        for (const name of steps) await story.getByRole("button", { name, exact: true }).click();
        await page.getByTestId("room-debrief").waitFor();
      } finally {
        await context.close();
      }
    }
  });
} finally {
  await browser.close();
  report.finished = new Date().toISOString();
  await writeFile(resolve(output, "browser-report.json"), JSON.stringify(report, null, 2) + "\n");
}
if (report.checks.some((c) => !c.passed)) process.exitCode = 1;
