import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  initialMarket,
  marketTransition,
  marketSnapshot,
  marketOutcome,
  initialPrize,
  prizeTransition,
  prizeSnapshot,
  prizeOutcome,
  initialInvest,
  investTransition,
  investSnapshot,
  investOutcome,
} from "../src/lib/financial-escalation-model.ts";
const read = (name) => readFileSync(new URL(`../${name}`, import.meta.url), "utf8");
const walk = (transition, initial, ...actions) => actions.reduce(transition, initial);
test("marketplace claims are not a bank credit; verification alone moves nothing", () => {
  const s = walk(marketTransition, initialMarket, "inspect-proof", "check-bank");
  assert.deepEqual(marketSnapshot(s), {
    claimedCredit: 4500,
    actualCredit: 0,
    debit: 0,
    item: "With seller",
    unpaidItemValue: 0,
  });
  assert.equal(marketOutcome(s), "Mostly Safe");
});
test("marketplace independently accounts for cash and custody loss, with no duplicate debit or item release", () => {
  const p = marketTransition(initialMarket, "inspect-proof");
  for (const [actions, cash, item] of [
    [["model-debit"], 4500, 0],
    [["handover"], 0, 4500],
    [["model-debit", "handover"], 4500, 4500],
  ]) {
    const s = walk(marketTransition, p, ...actions, "check-bank");
    const result = marketSnapshot(s);
    assert.equal(result.debit, cash);
    assert.equal(result.unpaidItemValue, item);
    assert.equal(marketOutcome(s), "Financial Loss Simulated");
    for (const a of actions) assert.equal(marketTransition(s, a), s);
  }
});
test("marketplace cannot release sample value before the claim or after ending negotiation", () => {
  for (const a of ["model-debit", "handover"])
    assert.equal(marketTransition(initialMarket, a), initialMarket);
  const s = walk(marketTransition, initialMarket, "inspect-proof", "stop");
  for (const a of ["model-debit", "handover"]) assert.equal(marketTransition(s, a), s);
  assert.equal(marketSnapshot(s).debit, 0);
  assert.equal(marketOutcome(marketTransition(initialMarket, "stop")), "Threat Avoided");
});
test("prize register and opening a claim do not change cash; first and second fees accumulate correctly", () => {
  const open = walk(prizeTransition, initialPrize, "verify", "open");
  assert.deepEqual(prizeSnapshot(open), {
    promised: 2500000,
    received: 0,
    paid: 0,
    nextFee: 25000,
  });
  const first = prizeTransition(open, "model-fee");
  assert.equal(prizeSnapshot(first).paid, 25000);
  assert.equal(prizeSnapshot(first).nextFee, 45000);
  const second = prizeTransition(first, "model-fee");
  assert.deepEqual(prizeSnapshot(second), {
    promised: 2500000,
    received: 0,
    paid: 70000,
    nextFee: null,
  });
  assert.equal(prizeTransition(second, "model-fee"), second);
  assert.equal(prizeOutcome(second), "Financial Loss Simulated");
});
test("prize fees require opening, stopping does not refund an earlier fee", () => {
  assert.equal(prizeTransition(initialPrize, "model-fee"), initialPrize);
  for (const [state, paid] of [
    [initialPrize, 0],
    [prizeTransition(initialPrize, "open"), 0],
    [walk(prizeTransition, initialPrize, "open", "model-fee"), 25000],
  ]) {
    const end = prizeTransition(state, "stop");
    assert.equal(prizeTransition(end, "model-fee"), end);
    assert.equal(prizeSnapshot(end).paid, paid);
    assert.equal(prizeSnapshot(end).received, 0);
  }
});
test("investment display change is not cash: deposit 15000 plus 68000 displayed profit", () => {
  const s = walk(investTransition, initialInvest, "join", "model-deposit", "show-mark");
  assert.deepEqual(investSnapshot(s), {
    deposit: 15000,
    displayedProfit: 68000,
    displayedBalance: 83000,
    fee: 0,
    cashOut: 15000,
    cashIn: 0,
    withdrawal: "Not requested",
  });
  assert.equal(investOutcome(s), "Financial Loss Simulated");
});
test("investment blocked withdrawal and optional additional fee never create cash credit", () => {
  const blocked = walk(
    investTransition,
    initialInvest,
    "join",
    "model-deposit",
    "show-mark",
    "request-withdrawal",
  );
  assert.equal(investSnapshot(blocked).withdrawal, "Blocked in sample case");
  assert.equal(investSnapshot(blocked).cashOut, 15000);
  const fee = investTransition(blocked, "model-fee");
  assert.equal(investSnapshot(fee).cashOut, 25000);
  assert.equal(investSnapshot(fee).cashIn, 0);
  assert.equal(investSnapshot(fee).displayedBalance, 83000);
  assert.equal(investTransition(fee, "model-fee"), fee);
});
test("investment action guards prevent out-of-order payment, and stop preserves all prior cash movements", () => {
  for (const a of ["model-deposit", "show-mark", "request-withdrawal", "model-fee"])
    assert.equal(investTransition(initialInvest, a), initialInvest);
  const s = walk(
    investTransition,
    initialInvest,
    "join",
    "model-deposit",
    "show-mark",
    "request-withdrawal",
    "stop",
  );
  assert.equal(investTransition(s, "model-fee"), s);
  assert.equal(investSnapshot(s).cashOut, 15000);
  assert.equal(investOutcome(s), "Financial Loss Simulated");
  assert.equal(investOutcome(walk(investTransition, initialInvest, "join", "stop")), "Mostly Safe");
});
const rooms = [
  ["olx-scam", "MarketplaceSimulator", ["market-proof", "market-bank", "market-handover"]],
  ["kbc-lottery", "PrizeClaimSimulator", ["prize-fee", "prize-entry", "prize-sunk-cost"]],
  [
    "telegram-investment",
    "InvestmentLedgerSimulator",
    ["invest-social", "invest-register", "invest-display", "invest-withdrawal"],
  ],
];
test("all three existing slugs use dedicated investigation components with matching evidence and custom debrief", () => {
  const router = read("src/components/experience/SimulationExperience.tsx"),
    data = read("src/lib/simulation-content.ts"),
    debrief = read("src/components/experience/DebriefSystem.tsx");
  for (const [slug, component, flags] of rooms) {
    const room = read(`src/components/experience/simulators/${component}.tsx`);
    assert.match(
      router,
      new RegExp(
        `case "${slug}":\\s*return\\s*\\(?\\s*<${component}\\s+onFlagDiscovered=\\{handleFlagDiscovered\\}\\s+onComplete=\\{handleInvestigationComplete\\}`,
      ),
    );
    const section = data.split(`  "${slug}": {`)[1].split(/^  "[^"\n]+": \{/m)[0];
    assert.ok(section.includes(`"totalFlags": ${flags.length}`));
    for (const flag of flags) {
      assert.ok(section.includes(`"id": "${flag}"`));
      assert.ok(room.includes(`'${flag}'`) || room.includes(`"${flag}"`));
    }
    assert.ok(debrief.includes(`sim.slug === "${slug}"`));
    assert.match(room, /onComplete\(/);
  }
});
test("new financial exhibits use local schematic actions and distinct responsive environments", () => {
  for (const [, component] of rooms) {
    const room = read(`src/components/experience/simulators/${component}.tsx`);
    assert.doesNotMatch(
      room,
      /<input\b|<form\b|<iframe\b|window\.open|\bfetch\(|XMLHttpRequest|sendBeacon|localStorage|https?:\/\/|getUserMedia|upi:\/\//,
    );
    assert.match(room, /fictional|sample|schematic/i);
  }
  const css = read("src/styles/financial-escalation.css");
  assert.match(read("src/styles.css"), /financial-escalation\.css/);
  for (const name of ["market-crate.released", "prize-envelope", "invest-chart-panel"])
    assert.ok(css.includes("." + name));
  assert.match(css, /prefers-reduced-motion/);
  assert.match(css, /max-width:620px/);
});
test("all reachable model states preserve monotonic cash outflow and valid numeric ledgers", () => {
  for (const [init, transition, snapshot, actions, fields] of [
    [
      initialMarket,
      marketTransition,
      marketSnapshot,
      ["inspect-proof", "check-bank", "model-debit", "handover", "stop"],
      ["debit", "unpaidItemValue"],
    ],
    [
      initialPrize,
      prizeTransition,
      prizeSnapshot,
      ["open", "verify", "model-fee", "stop"],
      ["paid"],
    ],
    [
      initialInvest,
      investTransition,
      investSnapshot,
      ["join", "verify", "model-deposit", "show-mark", "request-withdrawal", "model-fee", "stop"],
      ["cashOut"],
    ],
  ]) {
    const seen = new Set(),
      queue = [init];
    while (queue.length) {
      const s = queue.shift();
      const k = JSON.stringify(s);
      if (seen.has(k)) continue;
      seen.add(k);
      const before = snapshot(s);
      for (const action of actions) {
        const n = transition(s, action),
          after = snapshot(n);
        for (const f of fields) {
          assert.ok(Number.isFinite(after[f]));
          assert.ok(after[f] >= before[f]);
        }
        if (!seen.has(JSON.stringify(n))) queue.push(n);
      }
    }
    assert.ok(seen.size > 4);
  }
});
