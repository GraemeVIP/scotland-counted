import { rentAreas, type RentalArea } from "./data/rentAreas.ts";
import { homePrices } from "./data/homePrices.ts";
import { councilTaxByBand, waterCharges2026 } from "./data/councilTax.ts";
import { councils } from "./data/councils.ts";
import { COMPARE_EXTRA } from "./data/compareAreasData.ts";
import { calculate } from "./tax/engine.ts";

export const pounds = (value: number) => value.toLocaleString("en-GB", {style:"currency", currency:"GBP", maximumFractionDigits:2, minimumFractionDigits: value % 1 ? 2 : 0});
export const roundedPounds = (value: number) => pounds(Math.round(value));
export function rentGap(rent: number, cap: number, actual?: number) {
  if (![rent, cap, actual ?? 0].every(n => Number.isFinite(n) && n >= 0) || (actual !== undefined && actual > Math.min(cap,rent))) return null;
  const paid = actual ?? Math.min(rent,cap);
  const pennies = Math.round(rent * 100) - Math.round(paid * 100);
  return { paid, gap: pennies / 100, annual: pennies * 12 / 100 };
}
export function gapRanking(size: number, basis: "mean" | "lower") {
  return rentAreas.map(row => {
    const rent = row[basis][size];
    return { ...row, rent, gap: Math.round((rent - row.cap[size]) * 100) / 100 };
  }).sort((a,b) => b.gap-a.gap || a.area.localeCompare(b.area, "en-GB"));
}
export function rentalArea(name: string): RentalArea {
  const row = rentAreas.find(r => r.area === name);
  if (!row) throw new Error("Unknown rental area " + name);
  return row;
}


export function repayment(price: number, deposit: number, annualRate: number, years: number) {
  const principal = Math.max(0,price-deposit);
  const rate = annualRate / 1200;
  if (!rate) return principal / (12*years);
  return principal * rate / -Math.expm1(-12 * years * Math.log1p(rate));
}

export type Budget = {
  salary: number; otherSalary: number; single: boolean; band: string;
  buy: boolean; size: number; deposit: number; interest: number; years: number;
  monthlyCosts: number; extraIncome: number;
};

const groups = COMPARE_EXTRA.find(metric => metric.id === "rent")!.groups!;
export const councilRent = Object.fromEntries(councils.map(({slug,name})=>{
  const area=(groups[slug] ?? name).replace("Renfrewshire/Inverclyde","Renfrewshire and Inverclyde");
  return [slug,rentalArea(area)];
}));

export function budgetRanking(opts: Budget) {
  const net = (calculate(opts.salary,"scotland").net + (opts.single ? 0 : calculate(opts.otherSalary,"scotland").net)) / 12 + opts.extraIncome;
  const factor = (opts.single ? .75 : 1) / 12;
  const charges = waterCharges2026[opts.band];
  const water = (charges.water + charges.wasteWater) * factor;
  return councils.map(({slug,name}) => {
    const area = councilRent[slug];
    const tax = councilTaxByBand[slug][opts.band] * factor;
    const price = homePrices[slug];
    const housing = opts.buy ? repayment(price,opts.deposit,opts.interest,opts.years) : area.mean[opts.size];
    const cost = housing + tax + water;
    return {slug,name,price,area:area.area,records:area.records[opts.size],tax,water,housing,cost,net,left:net-cost-opts.monthlyCosts};
  }).sort((a,b)=>b.left-a.left || a.name.localeCompare(b.name,"en-GB"));
}
