import { parseRepresentativePostcode } from "./representatives.ts";
import { binCouncils } from "./data/binCouncils.ts";
import { cleanText, validDays, type CollectionDay } from "./councilDates.ts";

type Match={id:string;label:string};
type Answer={address_match:string; provisional?:boolean; date_confidence:string; date_completeness:string; notes?:string;
  council:{id:string; lookup_url:string}; source_url?:string;
  collections:{name:string;dates:string[];subscription_required?:boolean;dates_complete?:boolean}[]};
export type CheckResult =
 | {kind:"entry";matches:Match[];notice:string}
 | {kind:"checking";id:string;delay:number}
 | {kind:"confirmed";days:CollectionDay[];note:string;source:string;canSave:boolean}
 | {kind:"problem";message:string};
const problem=(message:string):CheckResult=>({kind:"problem",message});
const unavailable="We couldn’t confirm any dates for that address. Try the service information below.";
export function readSchedule(result:Answer,code:string):CheckResult {
  if(result.council?.id!==code || !result.collections?.length)return problem(unavailable);
  if(result.provisional || result.address_match==="postcode_representative")return problem("Only a nearby property matched. We haven’t used its dates for your home.");
  const safe=(value?:string)=>{
    if(!value)return "";
    try{
      const u=new URL(value);
      if(u.protocol!=="https:" || u.username || u.password)return "";
      return u.href;
    }catch{return "";}
  };
  const source=safe(result.council.lookup_url)||safe(result.source_url);
  if(!source)return problem(unavailable);
  const days=validDays(result.collections.flatMap(item=>(item.dates??[]).map(date=>({
    date,bin:cleanText(item.name)+(item.subscription_required?" (subscription)":""),
  }))));
  if(!days.length)return problem(unavailable);
  const projected=result.date_confidence==="council_projection";
  const note=[
    projected?"Projected dates. Check before putting your bins out.":"",
    result.address_match==="street"?"Matched to the street.":result.address_match==="postcode"?"Matched to the postcode.":"",
    result.date_confidence==="next_collection_only" || result.date_completeness==="next_only" ? "Next collection only." :
      result.date_completeness!=="full_horizon" || result.collections.some(x=>x.dates_complete===false)?"Only part of the calendar is available.":"",
    result.notes?cleanText(result.notes):"",
  ].filter(Boolean).join(" ");
  return {kind:"confirmed",days,source,note,canSave:!projected && result.address_match==="exact"};
}

const api="https://whenisbins.com/v1";
const uuid=/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i;
export async function singleLookup(input:Record<string,unknown>,signal:AbortSignal):Promise<CheckResult>{
  const area=binCouncils.find(c=>c.slug===input.slug);
  if(!area || !["council","highland","dundee","fife"].includes(area.provider)|| input.consent!==true)return problem("Choose a supported council and confirm this lookup.");
  const postcode=parseRepresentativePostcode(input.postcode);
  if(!postcode)return problem("Enter your full postcode.");
  const headers:Record<string,string>={"X-Agent":"ScotlandCounted",Accept:"application/json"};
  let path:string,body:string|undefined;
  if(input.step==="status" && typeof input.id==="string" && uuid.test(input.id)){
    path="/lookups/"+input.id;
  }else if(input.step==="discover"){
    path="/addresses?postcode="+encodeURIComponent(postcode.formatted);
  }else if(input.step==="lookup" && typeof input.requestId==="string" && uuid.test(input.requestId)){
    const property=typeof input.property==="string" ? input.property.trim() : "";
    const propertyId=typeof input.property_id==="string"?input.property_id:"";
    if((!property&&!propertyId)||property.length>200||propertyId.length>128||/[\r\n]/.test(property+propertyId))return problem("Choose your home or enter a house name or number.");
    headers["Idempotency-Key"]=input.requestId;
    headers["Content-Type"]="application/json";
    path="/lookups";
    body=JSON.stringify({postcode:postcode.formatted,...(propertyId?{property_id:propertyId}:{property})});
  }else return problem("Start a new address check.");
  const response=await fetch(api+path,{headers,method:body?"POST":"GET",body,cache:"no-store",redirect:"error",signal});
  const retry=Math.max(5,Number(response.headers.get("retry-after"))||5);
  if(response.status===429 || response.status===503)return problem("The lookup service is busy. Please wait at least "+retry+" seconds before trying again.");
  if(!response.ok)return problem(unavailable);
  const data=await response.json();
  if(data.council?.id!==area.code)return problem("That postcode does not match this council. Check your council area.");
  if(input.step==="discover"){
    if(!["property","property_id"].includes(data.required_input))return problem(unavailable);
    const matches:Match[]=data.required_input==="property_id" ? (data.candidates??[]).map(({id,label}:Match)=>({id,label})) : [];
    if(data.required_input==="property_id" && !matches.length)return problem(unavailable);
    return {kind:"entry",matches,notice:cleanText([data.source_notice?.problem,data.source_notice?.detail].filter(Boolean).join(" "))};
  }
  if(data.status==="done" && data.result)return readSchedule(data.result,area.code);
  if(["queued","running","partial"].includes(data.status) && uuid.test(data.id))return {kind:"checking",id:data.id,delay:retry};
  return problem(unavailable);
}
