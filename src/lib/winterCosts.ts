import { capSnapshot, type Payment, type Region } from "./electricity/rates.ts";

export function compareElectricity(kwh: number, region: Region, method: Payment, includeStanding: boolean) {
  if (!Number.isFinite(kwh) || kwh < 0) throw new RangeError("Check your electricity use");
  function charge(quarter: string) {
    const rate = capSnapshot(region, method, quarter);
    if (!rate) throw new Error("Missing electricity rates");
    return { ...rate, total: (kwh * rate.unit + (includeStanding ? 31 * rate.standing : 0)) / 100 };
  }
  const december = charge("October to December 2026");
  const january = charge("January to March 2027");
  return { december, january, change: january.total - december.total };
}
