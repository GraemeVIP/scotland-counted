import { BANK_HOLIDAY_PAYMENT_DATES } from "./data/benefits.ts";

const day = 86400000;
const weekdays = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
export function paymentDate(time: number) {
  const d = new Date(time);
  return [weekdays[d.getUTCDay()], d.getUTCDate(), months[d.getUTCMonth()], d.getUTCFullYear()].join(" ");
}
const days = Array.from({ length: 26 }, (_, i) => Date.UTC(2026, 11, 14 + i));
export const winterDates = days.filter(d => ![0, 6].includes(new Date(d).getUTCDay()));
function actual(due: number) {
  const match = BANK_HOLIDAY_PAYMENT_DATES.find(row => row.due === paymentDate(due));
  if (!match) return due;
  // Match the human-readable source table without relying on browser date parsing.
  for (let d = 1; d <= 7; d++) {
    if (paymentDate(due - day * d) === match.paid) return due - day * d;
  }
  throw new Error("Check the holiday payment calendar");
}
export function paymentGap(due: number, weeks: 1 | 4, foodCard = false) {
  if (!winterDates.includes(due)) throw new RangeError("Select a normal weekday payment date");
  const paid = foodCard ? due : actual(due);
  const nextDue = due + weeks * 7 * day;
  const next = foodCard ? nextDue : actual(nextDue);
  return { paid, next, gap: (next - paid) / day };
}
