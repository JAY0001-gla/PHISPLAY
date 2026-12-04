import type { OutcomeType } from "./simulation-content";

// Fictional records only; no connection to payment, trading, or messaging services.
export const MARKET_PRICE = 4500;
export type MarketState = {
  proof: boolean;
  checked: boolean;
  debit: boolean;
  handed: boolean;
  stopped: boolean;
};
export const initialMarket: MarketState = {
  proof: false,
  checked: false,
  debit: false,
  handed: false,
  stopped: false,
};
export type MarketAction = "inspect-proof" | "check-bank" | "model-debit" | "handover" | "stop";
export function marketTransition(s: MarketState, a: MarketAction): MarketState {
  if (a === "check-bank" && !s.checked) return { ...s, checked: true };
  if (s.stopped) return s;
  if (a === "inspect-proof" && !s.proof) return { ...s, proof: true };
  if (a === "model-debit" && s.proof && !s.debit) return { ...s, debit: true };
  if (a === "handover" && s.proof && !s.handed) return { ...s, handed: true };
  if (a === "stop") return { ...s, stopped: true };
  return s;
}
export const marketSnapshot = (s: MarketState) => ({
  claimedCredit: s.proof ? MARKET_PRICE : 0,
  actualCredit: 0,
  debit: s.debit ? MARKET_PRICE : 0,
  item: s.handed ? "Released" : "With seller",
  unpaidItemValue: s.handed ? MARKET_PRICE : 0,
});
export const marketOutcome = (s: MarketState): OutcomeType =>
  s.debit || s.handed ? "Financial Loss Simulated" : s.proof ? "Mostly Safe" : "Threat Avoided";

export const PRIZE = 2500000;
export const CLAIM_FEES = [25000, 45000] as const;
export type PrizeState = { opened: boolean; verified: boolean; fees: 0 | 1 | 2; stopped: boolean };
export const initialPrize: PrizeState = { opened: false, verified: false, fees: 0, stopped: false };
export type PrizeAction = "open" | "verify" | "model-fee" | "stop";
export function prizeTransition(s: PrizeState, a: PrizeAction): PrizeState {
  if (s.stopped) return s;
  if (a === "open" && !s.opened) return { ...s, opened: true };
  if (a === "verify" && !s.verified) return { ...s, verified: true };
  if (a === "model-fee" && s.opened && s.fees < 2) return { ...s, fees: s.fees === 0 ? 1 : 2 };
  if (a === "stop") return { ...s, stopped: true };
  return s;
}
export const prizeSnapshot = (s: PrizeState) => ({
  promised: PRIZE,
  received: 0,
  paid: CLAIM_FEES.slice(0, s.fees).reduce<number>((sum, v) => sum + v, 0),
  nextFee: s.fees === 0 ? CLAIM_FEES[0] : s.fees === 1 ? CLAIM_FEES[1] : null,
});
export const prizeOutcome = (s: PrizeState): OutcomeType =>
  s.fees > 0 ? "Financial Loss Simulated" : s.opened ? "Mostly Safe" : "Threat Avoided";

export const INVEST_DEPOSIT = 15000,
  DISPLAY_PROFIT = 68000,
  WITHDRAWAL_FEE = 10000;
export type InvestState = {
  joined: boolean;
  verified: boolean;
  deposit: boolean;
  marked: boolean;
  requested: boolean;
  fee: boolean;
  stopped: boolean;
};
export const initialInvest: InvestState = {
  joined: false,
  verified: false,
  deposit: false,
  marked: false,
  requested: false,
  fee: false,
  stopped: false,
};
export type InvestAction =
  "join" | "verify" | "model-deposit" | "show-mark" | "request-withdrawal" | "model-fee" | "stop";
export function investTransition(s: InvestState, a: InvestAction): InvestState {
  if (s.stopped) return s;
  if (a === "join" && !s.joined) return { ...s, joined: true };
  if (a === "verify" && !s.verified) return { ...s, verified: true };
  if (a === "model-deposit" && s.joined && !s.deposit) return { ...s, deposit: true };
  if (a === "show-mark" && s.deposit && !s.marked) return { ...s, marked: true };
  if (a === "request-withdrawal" && s.marked && !s.requested) return { ...s, requested: true };
  if (a === "model-fee" && s.requested && !s.fee) return { ...s, fee: true };
  if (a === "stop") return { ...s, stopped: true };
  return s;
}
export const investSnapshot = (s: InvestState) => ({
  deposit: s.deposit ? INVEST_DEPOSIT : 0,
  displayedProfit: s.marked ? DISPLAY_PROFIT : 0,
  displayedBalance: (s.deposit ? INVEST_DEPOSIT : 0) + (s.marked ? DISPLAY_PROFIT : 0),
  fee: s.fee ? WITHDRAWAL_FEE : 0,
  cashOut: (s.deposit ? INVEST_DEPOSIT : 0) + (s.fee ? WITHDRAWAL_FEE : 0),
  cashIn: 0,
  withdrawal: s.requested ? "Blocked in sample case" : "Not requested",
});
export const investOutcome = (s: InvestState): OutcomeType =>
  s.deposit ? "Financial Loss Simulated" : s.joined ? "Mostly Safe" : "Threat Avoided";
