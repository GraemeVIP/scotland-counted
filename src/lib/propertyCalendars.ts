import { cleanText, validDays, type LocalAnswer } from "./councilDates.ts";
import { localDate } from "./binSchedule.ts";

type Candidate = { address:string; attributes:{LA_CODE:number;UPRN:number;POST_CODE:string} };
type Property = {id:string;label:string};
type Pick = (choices:Property[],label?:string)=>Property|LocalAnswer;

export function exactProperties(rows:Candidate[],postcode:string,area:number) {
  const code=postcode.replace(/\s/g,"").toUpperCase();
  const options=new Map<string,Property>();
  for(const row of rows) {
    const {UPRN,LA_CODE,POST_CODE}=row.attributes;
    if(Number(LA_CODE)!==area || !Number.isSafeInteger(UPRN) || UPRN<=0 ||
       POST_CODE?.replace(/\s/g,"").toUpperCase()!==code)continue;
    options.set(String(UPRN),{id:String(UPRN),label:cleanText(row.address)});
  }
  return [...options.values()].sort((a,b)=>a.label.localeCompare(b.label,"en-GB",{numeric:true}));
}

const locator="https://utility.arcgis.com/usrsvcs/servers/0697e46c76d14addb72de40fbd6c5561/rest/services/OSG_STD_ADDRESS_SEARCH_V4/GeocodeServer/findAddressCandidates";
export async function addresses(postcode:string,area:number,signal:AbortSignal) {
  const query=new URLSearchParams({SingleLine:postcode,outFields:"UPRN,POST_CODE,la_code",maxLocations:"100",f:"json"});
  const result=await fetch(locator+"?"+query,{signal,cache:"no-store",redirect:"error"});
  if(!result.ok)throw Error("Address service unavailable");
  const list=await result.json();
  if(!Array.isArray(list.candidates))throw Error("Address service unavailable");
  return exactProperties(list.candidates,postcode,area);
}

export function fifeDates(rows:{colour:string;date:string}[],today=localDate()){
  const months="January February March April May June July August September October November December".split(" ");
  return validDays(rows.map(row=>{
    const match=row.date.match(/^[a-z]+, ([a-z]+) (\d{1,2}), (20\d\d)$/i);
    if(!match || !/^[a-z]+$/i.test(row.colour)) return {date:"",bin:""};
    const month=months.indexOf(match[1])+1;
    const raw=match[3]+"-"+String(month).padStart(2,"0")+"-"+match[2].padStart(2,"0");
    // Fife's published festive change moves Friday 1 January 2027 collections to Sunday 3 January 2027.
    const date=raw==="2027-01-01" ? "2027-01-03" : raw;
    return {date,bin:row.colour+" bin"};
  }),today);
}
export function dundeeDates(rows:{title:string;start:string}[],today=localDate()){
  // Dundee's published festive collection changes take precedence over unadjusted Fridays.
  const replacement:Record<string,string>={"grey bin":"2027-01-05","blue bin":"2027-01-06","burgundy bin":"2027-01-07"};
  return validDays(rows.map(({title,start})=>{
    const bin=cleanText(title);
    const date=start==="2027-01-01" ? replacement[bin.toLowerCase()]??"" : start;
    return {bin,date};
  }),today);
}
export async function propertyCalendar(provider:"dundee"|"fife",postcode:string,pick:Pick,signal:AbortSignal) {
  const options=await addresses(postcode,provider==="fife"?9066:9059,signal);
  const selected=pick(options);
  if("kind" in selected)return selected;
  const settings={signal,cache:"no-store" as const,redirect:"error" as const};
  if(provider==="dundee"){
    const r=await fetch("https://www.dundee-mybins.co.uk/get_calendar.php?rn="+selected.id,settings);
    if(!r.ok)throw Error("Council returned "+r.status);
    return dundeeDates(await r.json());
  }
  // Fife's public calendar issues a fresh anonymous visitor session for this request.
  const base="https://fife.form.uk.empro.verintcloudservices.com/api";
  const visitor=await fetch(base+"/citizen?preview=false&locale=en",settings);
  const auth=visitor.headers.get("authorization");
  if(!auth || !visitor.ok)throw Error("No calendar session");
  const reply=await fetch(base+"/custom?action=powersuite_bin_calendar_collections&actionedby=bin_calendar&loadform=true&access=citizen&locale=en",{
    ...settings,method:"POST",headers:{"Content-Type":"application/json",Authorization:auth},
    body:JSON.stringify({name:"bin_calendar",data:{uprn:selected.id}}),
  });
  if(!reply.ok)throw Error("Council returned "+reply.status);
  const data=(await reply.json()).data;
  return fifeDates(data?.tab_collections??[]);
}
