import { calculateLbtt, type BuyerType } from "./engine.ts";

// Registers of Scotland, Land Register table, ordinary disposition (not voluntary registration).
const fees = [
  [50000, 80], [100000, 140], [150000, 260], [200000, 400], [300000, 530],
  [500000, 660], [700000, 800], [1000000, 930], [2000000, 1100],
  [3000000, 3300], [5000000, 5500], [Infinity, 8250],
];

export function registration(price: number, value: number, mortgage: boolean) {
  const basis = Math.max(price, value);
  return { title: fees.find(([limit]) => basis <= limit)![1], security: mortgage ? 80 : 0 };
}

export function repayment(loan: number, rate: number, years: number) {
  const monthly = rate / 1200;
  const months = years * 12;
  return monthly === 0 ? loan / months : loan * monthly / -Math.expm1(-months * Math.log1p(monthly));
}

export function purchase(price: number, value: number, depositPercent: number, buyer: BuyerType) {
  const basis = Math.min(price, value);
  const deposit = Math.round(basis * depositPercent) / 100;
  const loan = basis - deposit;
  const gap = price - basis;
  const tax = calculateLbtt(price, buyer);
  const { title, security } = registration(price, value, loan > 0);
  return { deposit, loan, gap, tax, title, security, upfront: deposit + gap + tax.totalTax + title + security };
}

/** The worked example on the buying costs page. The calculator opens on the same figures. */
export const buyingExample = { price: 220000, value: 200000, deposit: 10, legal: 1074, outlays: 300, moving: 500 };

export function exampleBudget() {
  const { price, value, deposit, legal, outlays, moving } = buyingExample;
  const costs = purchase(price, value, deposit, "standard");
  return { ...costs, cash: costs.upfront + legal + outlays + moving };
}
