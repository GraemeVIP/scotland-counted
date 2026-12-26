import routes from "./data/islandBinDates.json" with {type:"json"};
import { validDays, type LocalAnswer } from "./councilDates.ts";
import { localDate } from "./binSchedule.ts";

// CnES winter 2026/27, checked against day headings and the dated festive notice.
// Do not extrapolate dates or combine different routes for the same street.
export function islandDates(query:string,selections:string[],today=localDate()):LocalAnswer {
  const normalise=(s:string)=>s.normalize("NFD").replace(/\p{M}/gu,"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim();
  const key=normalise(query);
  const matched=(routes as [string,string,string[],string,string][]).filter(([name,,dates,places])=>
    key.length>=3 && normalise(name+" "+places).includes(key) && dates.some(date=>date>=today));
  const entries=matched.map(([name,bin,dates,,source],i)=>({
    label:bin+" · "+name.slice(0,115)+" · "+(i+1),bin,dates,source,
  }));
  if(!entries.length)return {kind:"error",message:"No published dates match that place. Try the village or the name of the round."};
  const entry=entries.length===1 ? entries[0] : entries.find(r=>r.label===selections[0]);
  if(!entry)return {kind:"choose",label:"Choose a bin and route",choices:entries.map(r=>r.label)};
  return {kind:"dates",days:validDays(entry.dates.map(date=>({date,bin:entry.bin})),today),links:[],
    note:"Dates for this bin and route only. Other bins can run on different routes."};
}
