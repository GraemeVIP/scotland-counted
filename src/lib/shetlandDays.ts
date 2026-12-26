import { localDate, shiftDay } from "./binSchedule.ts";
import { validDays, type CollectionDay } from "./councilDates.ts";

// The two 2027 collection calendars colour the Monday–Friday blocks.
// East Mainland/Isles/Lerwick/Scalloway, Council file 14004, and Central/North/South/West, 14005.
// 20 and 27 December are marked for later confirmation. Never roll the cycle into those weeks.
const monday="2027-01-04";
const weekdays=["Monday","Tuesday","Wednesday","Thursday","Friday"];
const bins={B:"Blue · paper and card",G:"Grey · containers",R:"Black bags · rubbish"};
const blocks={
  "14004":"BRGR BRGR BRGRB RGRB RGRBR GRBR GRBR GRBRG RBRG RBRG RBRGR BR",
  "14005":"RBRG RBRG RBRGR BRGR BRGRB RGRB RGRB RGRBR GRBR GRBR GRBRG RB",
};
export function shetlandDays(calendar:string,recycling:string,rubbish:string,vehicle:string,today=localDate()){
  const id=calendar.match(/\/downloads\/file\/(14004|14005)\/2027-/)?.[1] as keyof typeof blocks|undefined;
  const recycleDay=weekdays.indexOf(recycling),blackDay=weekdays.indexOf(rubbish);
  if(!id||recycleDay<0||blackDay<0)return [];
  const days:CollectionDay[]=[];
  // Official festive change sheet /recycling-rubbish/christmas-schedule.
  const stream=id==="14005"?"G":"R";
  const normal=shiftDay("2026-12-28",stream==="G"?recycleDay:blackDay);
  const corrected=normal==="2027-01-01"?"2027-01-03":normal==="2026-12-28" && vehicle && vehicle!=="Isles" ?"2026-12-29":normal;
  if(vehicle)days.push({date:corrected,bin:bins[stream]});
  const weeks=blocks[id].replaceAll(" ","");
  for(let i=0;i<weeks.length;i++){
    const key=weeks[i] as keyof typeof bins;
    const date=shiftDay(monday,i*7+(key==="R"?blackDay:recycleDay));
    if(date<"2027-12-20")days.push({date,bin:bins[key]});
  }
  return validDays(days,today);
}
