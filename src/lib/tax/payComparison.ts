import { calculate } from "./engine.ts";

/** Model two full tax years. The second uses the proposed Scottish 2027/28 bands. */
export function compareScottishPay(currentGross: number, aprilGross: number) {
  const now = calculate(currentGross, "scotland");
  const next = calculate(aprilGross, "scotland", { draft2027: true });
  const annualChange = next.net - now.net;
  return { now, next, annualChange, monthlyChange: annualChange / 12 };
}
