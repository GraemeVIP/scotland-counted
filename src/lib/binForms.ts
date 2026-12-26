import { cleanText, dateKey, validDays, type CollectionDay, type LocalAnswer } from "./councilDates.ts";
import { localDate } from "./binSchedule.ts";

type Property = { id: string; label: string };
type Pick = (choices:Property[],label?:string)=>Property|LocalAnswer;

// Each lookup starts its own anonymous form. Never accept hidden fields, addresses or URLs from the client.
function session(home:string,signal:AbortSignal) {
  const cookies=new Map<string,string>();
  const origin=new URL(home).origin;
  return async (url=home,fields?:URLSearchParams)=>{
    if(new URL(url).origin!==origin) throw Error("Unexpected form destination");
    const response=await fetch(url,{
      signal,redirect:"manual",cache:"no-store",body:fields,method:fields?"POST":"GET",
      headers:{Cookie:[...cookies].map(([k,v])=>k+"="+v).join("; ")},
    });
    for(const cookie of response.headers.getSetCookie()){
      const match=cookie.match(/^([\w.-]+)=([^;]*)/);
      if(match) cookies.set(match[1],match[2]);
    }
    if(!response.ok && ![302,303].includes(response.status)) throw Error("Council returned "+response.status);
    return response;
  };
}

const decode=(text:string)=>text.replace(/&amp;/g,"&").replace(/&quot;/g,'"').replace(/&#0?39;|&apos;/g,"'").replace(/&#x27;/g,"'");
function hidden(html:string,key:string){
  for(const [tag] of html.matchAll(/<input\b[^>]*>/gi)){
    if(tag.includes('name="'+key+'"')) return decode(tag.match(/value="([^"]*)"/)?.[1]??"");
  }
  return "";
}

export function northLanarkshireDates(html:string, today=localDate()) {
  const labels:Record<string,string>={
    "blue-lidded-recycling-bin":"Blue bin", "food-and-garden":"Food and garden",
    "glass-metals-plastics-and-cartons":"Glass, metals, plastics and cartons", "general-waste":"General waste",
  };
  const result:CollectionDay[]=[];
  for(const m of html.matchAll(/<caption>\s*(\w+ 20\d\d)\s*<\/caption>([\s\S]*?)<\/table>/g)){
    for(const cell of m[2].matchAll(/<td class="([a-z-]+)">\s*(\d{1,2})\s*<\/td>/g)){
      for(const key of cell[1].split("--")){
        if(!Object.hasOwn(labels,key)) throw Error("Unknown collection type");
        result.push({date:dateKey(cell[2]+" "+m[1],today),bin:labels[key]});
      }
    }
  }
  return validDays(result,today);
}

export async function northLanarkshire(home:string,query:string,pick:Pick,signal:AbortSignal){
  const request=session(home,signal);
  const form = await (await request()).text();
  const fields = new URLSearchParams({form_build_id:hidden(form,"form_build_id"),form_id:"ace_bin_collection_dates_address_finder_form",
    address_finder_postcode_search_text:query,address_finder_confirm_address_selection:"Confirm"});
  const line2="address_finder[address_line_2]";
  async function update(name:string,value:string,extra:Record<string,string>){
    const post=new URLSearchParams({...Object.fromEntries(fields),...extra,
      _triggering_element_name:name,_triggering_element_value:value,_drupal_ajax:"1",
      "address_finder[address_line_1]":"",[line2]:""});
    const result=await request(home+"?element_parents=address_finder&ajax_form=1&_wrapper_format=drupal_ajax",post);
    const edits:{command:string;data?:string;new?:string}[]=await result.json();
    const id=edits.find(edit=>edit.command==="update_build_id")?.new;
    if(id) fields.set("form_build_id",id);
    return edits.filter(edit=>edit.command==="insert").map(edit=>edit.data).join("");
  }
  const options=await update("address_finder_postcode_search_button","Find address",
    {address_finder_postcode_search_button:"Find address",address_finder_reset:"Reset address"});
  const select=options.match(/<select[^>]*name="address_finder\[address_select\]\[address_options\]"[^>]*>([\s\S]*?)<\/select>/)?.[1]??"";
  const chosen=pick(Array.from(select.matchAll(/<option[^>]*value="([^"]+)"[^>]*>([^<]+)</g),
    m=>({id:decode(m[1]),label:cleanText(m[2])})));
  if("kind" in chosen) return chosen;
  const confirmed=await update("address_finder_confirm_address_selection","Confirm",{"address_finder[address_select][address_options]":chosen.id});
  fields.set(line2,hidden(confirmed,line2));
  fields.set("submit_address_selection","Next");
  const response=await request(home,fields);
  const next=new URL(response.headers.get("location")??"",home);
  if(next.origin!==new URL(home).origin || !/^\/bin-collection-dates\/\d+\/\d+$/.test(next.pathname)) throw Error("Missing calendar");
  const calendar=next.origin+next.pathname.replace("/bin-collection-dates/","/bin-collection-calendar/");
  return northLanarkshireDates(await (await request(calendar)).text());
}

export function westLothianDates(html:string,today=localDate()){
  const rows:{binName:string;nextCollectionISO:string}[]=JSON.parse(hidden(html,"WLBINCOLLECTION_PAGE2_COLLECTIONS")||"[]");
  return validDays(rows.map(row=>({date:row.nextCollectionISO,bin:row.binName})),today);
}

export async function westLothian(home:string,query:string,pick:Pick,signal:AbortSignal){
  const request=session(home,signal),origin=new URL(home).origin;
  const jsonrpc=JSON.stringify({id:3,method:"postcodeSearch",params:{provider:"EndPoint",postcode:query}});
  const payload=await (await request(origin+"/apiserver/postcode?"+new URLSearchParams({jsonrpc,callback:"lookup"}))).text();
  // Public postcode response is JSONP. Parse the data only.
  const rows:Record<string,string>[] = JSON.parse(payload.trim().match(/^lookup\(([\s\S]*)\);?$/)?.[1]??"{}").result??[];
  const addresses=rows.filter(x=>/^\d+$/.test(x.udprn)).map(x=>{
    const parts=[x.department,x.company,x.line1,x.line2,x.line3,x.line4,x.line5,x.town,x.county].filter(Boolean);
    return {id:String(x.udprn),label:parts.join(", "),text:parts.join("\r\n")};
  });
  const chosen=pick(addresses);
  if("kind" in chosen)return chosen;
  const html=await (await request()).text();
  const action=decode(html.match(/action="([^"]*\/apiserver\/formsservice\/http\/processsubmission\?[^"]+)"/)?.[1]??"");
  if(!action) throw Error("Missing collection form");
  const fields=new URLSearchParams();
  const prefix="WLBINCOLLECTION_";
  for(const key of ["PAGESESSIONID","SESSIONID","NONCE","VARIABLES","PAGENAME","PAGEINSTANCE"]) fields.set(prefix+key,hidden(html,prefix+key));
  fields.set(prefix+"PAGE1_UPRN",chosen.id);
  fields.set(prefix+"PAGE1_ADDRESSSTRING",addresses.find(x=>x.id===chosen.id)!.text);
  fields.set(prefix+"PAGE1_ADDRESSLOOKUPPOSTCODE",query);
  fields.set(prefix+"FORMACTION_NEXT",prefix+"PAGE1_NAVBUTTONS");
  let page=await request(new URL(action,home).href,fields);
  for(let i=0; i<4 && page.headers.has("location"); i++) {
    page=await request(new URL(page.headers.get("location")!,page.url).href);
  }
  return westLothianDates(await page.text());
}

// The council map returns its nearest bin marker. Never present this as an exact
// household match. The council's festive poster supersedes its normal map dates.
export async function inverclyde(query:string,pick:Pick,signal:AbortSignal) {
  const base="https://maps.inverclyde.gov.uk/noticeboard8/";
  async function mapRequest(method:string,body:Record<string,string|number>){
    const response=await fetch(base+method,{method:"POST",headers:{"Content-Type":"application/json; charset=UTF-8"},
      body:JSON.stringify(body),signal,cache:"no-store",redirect:"error"});
    if(!response.ok)throw Error("Council returned "+response.status);
    return (await response.json()).d;
  }
  const list=await mapRequest("quicksearch.asmx/GetMoreResults",{searchId:7,filter:query,startIndex:0,endIndex:49});
  if (list.MoreDataAvailable && !/\d/.test(query)) return {kind:"error" as const,message:"More than 50 matches. Enter the postcode to narrow the search."};
  const rows = list.Data.map((row:{Columns:{Name:string;Value:string|number}[]},i:number)=>{
    const data=Object.fromEntries(row.Columns.map(x=>[x.Name,x.Value]));
    return {id:String(i),label:String(data.RESULTS).replace(/[\n\r]+/g,", "),x:data.E,y:data.N};
  });
  const choice=pick(rows);
  if("kind" in choice)return choice;
  const {x,y}=rows[Number(choice.id)];
  if(!Number.isFinite(x)||!Number.isFinite(y))throw Error("Invalid map point");
  const result=await mapRequest("LocalKnowledge.asmx/AboutTheLocationForOverlay",{localKnowledgeID:3,overlayNo:20,x,y});
  const marker=result.FMNResults?.[0]?.Items?.[0];
  if(!marker || !Number.isFinite(Number(marker.Distance)) || Number(marker.Distance)>10) return [];
  const info=Object.fromEntries(marker.Attributes.map((a:{Name:string;Value:string})=>[a.Name,a.Value]));
  const shifts: Record<string,string>={"2026-12-25":"2026-12-27","2026-12-26":"2026-12-27","2027-01-01":"2027-01-03","2027-01-02":"2027-01-03"};
  const days:CollectionDay[]=[];
  for (const pos of ["top","bottom"]) {
    const raw=String(info[pos+"_bin_date2"]||"").replace(/(\d+)(th|st|nd|rd)\b/gi,"$1");
    const planned=dateKey(raw,localDate());
    const type=cleanText(String(info[pos+"_bin_graphic"]));
    const bin=/general waste and food/i.test(type) ? "Black bin and food" : /recycling bin/i.test(type) ? "Blue recycling" : "";
    if (planned && bin) days.push({bin,date:shifts[planned]??planned});
  }
  return validDays(days);
}
