import { validDays, type CollectionDay } from "../councilDates.ts";

const key="sc-planner-dates";
// One tab, one click. Only the council and the next dates travel to the guide.
export function passDates(slug:string,days:CollectionDay[]){
  try {
    sessionStorage.setItem(key,JSON.stringify({slug,at:Date.now(),days:days.slice(0,4).map(({date,bin})=>({date,bin}))}));
  }catch { /* The guide is still available without personalisation. */ }
}

export function takeDates(slug:string):CollectionDay[]{
  try {
    const saved=sessionStorage.getItem(key);
    if(!saved)return [];
    sessionStorage.removeItem(key);
    const data=JSON.parse(saved);
    const age=Date.now()-data.at;
    if (data.slug!==slug || !Number.isFinite(age) || age<0 || age>90000 || !Array.isArray(data.days))return [];
    return validDays(data.days.slice(0,4).filter((item:CollectionDay)=>typeof item.bin==="string" && typeof item.date==="string"));
  } catch { return []; }
}
