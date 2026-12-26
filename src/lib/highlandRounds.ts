import rounds from "./data/highlandBinDates.json" with {type:"json"};
import { localDate } from "./binSchedule.ts";
import { validDays } from "./councilDates.ts";
import type { LocalAnswer } from "./councilDates.ts";

export const highlandRounds=rounds;
const labels:Record<string,string>={P:"Green · containers",R:"Grey · rubbish",B:"Blue · paper and card"};

// From the council's 48 printed calendar editions, April 2026 to December 2027.
// Each record is an explicit published date, not an extrapolated rotation.
// Starred festive Fridays are date ranges and must not become calendar events.
export function highlandCalendar(code:string,today=localDate()):LocalAnswer {
  const round=rounds.find(r=>r.code===code);
  if(!round)return {kind:"error",message:"Choose the reference on the council calendar."};
  const days=validDays(round.items.split(",").map(value=>({
    date:value.slice(0,4)+"-"+value.slice(4,6)+"-"+value.slice(6,8),
    bin:labels[value.slice(-1)],
  })),today);
  if(!days.length)return {kind:"error",message:"This calendar has ended. Check for a newer edition."};
  const friday=code.startsWith("fri") && today<="2027-01-01";
  const food=round.food ? round.food==="weekly" ? "Food waste is collected weekly." : "Food waste is collected every "+round.food+"." : "";
  const note=[round.label,food,friday ? "The 1 January round runs early, from 29 to 31 December. No single date is confirmed for that round." : ""].filter(Boolean).join(" · ");
  return {kind:"dates",days,note,links:[]};
}
