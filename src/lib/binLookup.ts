import { parseRepresentativePostcode } from "./representatives.ts";
import { fromCalendar, fromRound, localDate, periodEnd, type Street, type Round, type BinResult, type Schedule } from "./binSchedule.ts";

const origin = "https://www.maps.north-ayrshire.gov.uk";
const addresses = "CAG_VIEW/MapServer/0";
const collections = "YourLocationLive/MapServer/8";
const streetFields = "USRN,STREET_NAME,TOWN_NAME,LOCALITY_NAME";
const binFields = "UPRN,CALENDAR,COLLECTION_DAY,BROWN_DAY,BLUE_DATE,GREY_DATE,PURPLE_DATE,BROWN_DATE,ELEC_CALENDAR";
type Address = { UPRN: string; USRN: number; STREET_NAME: string; TOWN_NAME: string; LOCALITY_NAME: string; POSTCODE: string; ADDRESS: string };
type Matched = { property: Address; round: Round };
const failure = (message: string): BinResult => ({ kind:"error", message });
const noMatch = "No household collection found here. Try a nearby street or check your address with the council.";
const unavailable = "We can’t confirm the collection dates just now. Try again or use the council’s bin calendar.";

function street(a: Address): Street {
  return { id:a.USRN, name:a.STREET_NAME, place:a.LOCALITY_NAME || a.TOWN_NAME || "North Ayrshire" };
}

async function query<T>(layer: string, where: string, outFields: string, signal: AbortSignal, options: Record<string,string> = {}) {
  const params = new URLSearchParams({ f:"json", returnGeometry:"false", where, outFields, ...options });
  const res = await fetch(`${origin}/arcgis/rest/services/AGOL/${layer}/query?${params}`, { cache:"no-store", signal });
  if (!res.ok) throw Error("Council data unavailable");
  const data = await res.json();
  if (!Array.isArray(data.features) || data.error) throw Error("Council query failed");
  return { rows: data.features.map((r: { attributes: T }) => r.attributes) as T[], more: !!data.exceededTransferLimit };
}

async function streetSearch(input: string, signal: AbortSignal): Promise<BinResult> {
  const clean=input.toUpperCase().replaceAll("’","'").replace(/\s+/g," ").trim();
  if (!/^[\p{L}\d .,\-'&]{3,75}$/u.test(clean)) return failure("Enter a full postcode or at least three letters of a street name.");
  const [name,town] = clean.replaceAll("'","''").split(",").map(s=>s.trim());
  if(name.length<3 || !/\p{L}/u.test(name))return failure("Enter a street name, for example High Street, Irvine.");
  const place=town?` AND (UPPER(TOWN_NAME) LIKE '${town}%' OR UPPER(LOCALITY_NAME) LIKE '${town}%')`:"";
  const { rows, more } = await query<Address>(addresses,`UPPER(STREET_NAME) LIKE '${name}%'${place}`,streetFields,signal,
    { returnDistinctValues:"true",orderByFields:"STREET_NAME,TOWN_NAME,USRN",resultRecordCount:"60" });
  const streets = [...new Map(rows.filter(a=>a.USRN && a.STREET_NAME).map(a=>[a.USRN,street(a)])).values()];
  if(!streets.length)return failure("No matching streets in North Ayrshire. Try the first few letters or your postcode.");
  if(streets.length===1 && !more)return properties(streets[0].id,null,signal);
  return {kind:"streets",streets,more:more || rows.length===60};
}

async function scheduleFor(row: Round, road: Street, signal: AbortSignal): Promise<Schedule> {
  const today=localDate();
  const arran=row.CALENDAR==="Arran";
  let days=fromRound(row,today);
  let calendar=null;
  const url=row.ELEC_CALENDAR;
  // The council's .ics files include exceptions and extra holiday events.
  // Arran and some mainland routes only publish date anchors.
  if (url && /^https:\/\/www\.maps\.north-ayrshire\.gov\.uk\/Sites\/YourLocation\/Waste_Calendars\/Bin_calendar_\d{4}_\d+\.ics$/.test(url)) {
    try {
      const res=await fetch(url,{next:{revalidate:3600},signal,redirect:"error"});
      if(res.ok){
        const text=await res.text();
        const listed=fromCalendar(text,today);
        if(text.includes("END:VCALENDAR") && listed.length && days.every(d=>listed.some(l=>l.colour===d.colour))){
          days=listed;calendar=url;
        }
      }
    } catch { /* Use the same dated rounds and exceptions as the council's checker. */ }
  }
  if(!days.length)throw Error("Schedule missing");
  return {street:road,arran,days,calendar,until:periodEnd};
}

async function properties(id: number | null, postcode: string | null, signal: AbortSignal): Promise<BinResult> {
  const where=[id && `USRN=${id}`,postcode && `POSTCODE='${postcode}'`].filter(Boolean).join(" AND ");
  const a=await query<Address>(addresses,where,streetFields+",UPRN,POSTCODE"+(postcode?",ADDRESS":""),signal);
  if(a.more)return failure("That street is very long. Enter your postcode to narrow it down.");
  if(!a.rows.length)return failure("No matching North Ayrshire addresses. Check your postcode or try the street name.");
  const byId=new Map<string,Address>();
  for(const entry of a.rows){
    if(entry.USRN && entry.STREET_NAME && /^\d{1,12}$/.test(entry.UPRN))byId.set(entry.UPRN.replace(/^0+/,""),entry);
  }
  const ids=[...byId.keys()];
  const matches:Matched[]=[];
  // Keep each query inside the council server's URL and record limits.
  for(let i=0;i<ids.length;i+=180){
    const batches=[0,60,120].map(offset=>ids.slice(i+offset,i+offset+60)).filter(b=>b.length);
    const groups=await Promise.all(batches.map(b=>query<Round & { UPRN: string }>(collections,
      "UPRN IN ('"+b.join("','")+"')",binFields,signal)));
    for(const group of groups){
      if(group.more)throw Error("Incomplete results");
      for(const round of group.rows){
        const property=byId.get(round.UPRN.replace(/^0+/,""));
        if(property && round.CALENDAR)matches.push({property,round});
      }
    }
  }
  if(!matches.length)return failure(noMatch);
  const roads=new Map(matches.map(m=>[m.property.USRN,street(m.property)]));
  if(roads.size>1)return {kind:"streets",streets:[...roads.values()],more:false};
  const road=street(matches[0].property);
  const keys=new Map<string,Round>();
  const keyFor=(r:Round)=>[r.CALENDAR,r.COLLECTION_DAY,r.BROWN_DAY,r.BLUE_DATE,r.GREY_DATE,r.PURPLE_DATE,r.BROWN_DATE].join("|");
  for(const {round} of matches)keys.set(keyFor(round),round);
  if(keys.size===1)return {kind:"schedule",schedule:await scheduleFor(matches[0].round,road,signal)};
  if(!postcode){
    const postcodes=[...new Set(matches.map(m=>m.property.POSTCODE).filter(Boolean))].sort();
    if(!postcodes.length)return failure(noMatch);
    return {kind:"postcode",street:road,postcodes};
  }
  const rounds=await Promise.all([...keys.values()].map(r=>scheduleFor(r,road,signal)));
  const order=[...keys.keys()];
  const options=matches.map(({property,round})=>({label:property.ADDRESS,round:order.indexOf(keyFor(round))}))
    .filter(a=>a.label).sort((a,b)=>a.label.localeCompare(b.label,"en-GB",{numeric:true}));
  return options.length?{kind:"addresses",street:road,addresses:options,rounds}:failure(noMatch);
}

export async function lookupBins(raw: unknown): Promise<BinResult> {
  if(!raw||typeof raw!=="object")return failure("Enter a street or postcode.");
  const {street:id,query:term}=raw as {street?:unknown;query?:unknown};
  if(id!==undefined && (typeof id!=="number" || !Number.isSafeInteger(id)||id<1||id>99999999))return failure("Check the street link.");
  if(term!==undefined&&typeof term!=="string")return failure("Enter a street or postcode.");
  const text=(term||"").trim();
  const postcode=parseRepresentativePostcode(text);
  const signal=AbortSignal.timeout(13000);
  try{
    if(postcode)return await properties(id??null,postcode.formatted,signal);
    if(id&&!text)return await properties(id,null,signal);
    if(/^ka\s*\d/i.test(text))return failure("Enter a full postcode, for example KA13 6SL.");
    return await streetSearch(text,signal);
  }catch{return failure(unavailable)}
}
