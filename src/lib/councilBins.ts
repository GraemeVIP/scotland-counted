import { shetlandDays } from "./shetlandDays.ts";
import { propertyCalendar } from "./propertyCalendars.ts";
import { islandDates } from "./islandRoutes.ts";
import { northLanarkshire, westLothian, inverclyde } from "./binForms.ts";
import { binCouncils, type BinCouncil } from "./data/binCouncils.ts";
import { glasgowPrint, cleanText, collectionRows, validDays, type LocalAnswer, type CalendarLink, type CollectionDay } from "./councilDates.ts";
import { parseRepresentativePostcode } from "./representatives.ts";
import { lookupPostcodeArea, POSTCODE_MESSAGES } from "./postcode.ts";
import { localDate, shiftDay } from "./binSchedule.ts";

type Choice = { label: string; id: string; token?: string };
const failure = (message: string): LocalAnswer => ({ kind: "error", message });
const unavailable = () => failure("We couldn’t confirm the dates for this address. Check the council calendar below.");
const options = (html: string) => Array.from(html.matchAll(/<option value="(\d+)"[^>]*>([^<]+)<\/option>/gi),
  m => ({id:m[1],label:cleanText(m[2])}));
const encoded = encodeURIComponent;

function formFields(html: string) {
  const fields = new URLSearchParams();
  for (const [tag] of html.matchAll(/<input [^>]+>/gi)) {
    const name = tag.match(/name="(__[A-Z]+|form_build_id|form_id|op)"/)?.[1];
    if (name && !fields.has(name)) fields.set(name, tag.match(/value="([^"]*)"/)?.[1] ?? "");
  }
  return fields;
}

async function councilPage(url: string, signal: AbortSignal, body?: URLSearchParams) {
  const response = await fetch(url, {method: body ? "POST" : "GET", body, signal, cache:"no-store", redirect:"manual"});
  if (response.status === 302 || response.status === 303 || response.status === 301) {
    const next = new URL(response.headers.get("location") ?? "",url);
    // Falkirk serves the calendar from its council storage account.
    const falkirk = url.match(/^https:\/\/recycling\.falkirk\.gov\.uk\/api\/collections\/(\d+)$/);
    const councilFile = falkirk && next.href === "https://fcwebsites.blob.core.windows.net/recycling/"+falkirk[1]+".json";
    if ((!councilFile && next.origin !== new URL(url).origin) || next.href === url) throw new Error("Unexpected calendar redirect");
    const result = await fetch(next, { signal, cache:"no-store", redirect:"error" });
    if (!result.ok) throw new Error("Calendar missing");
    return result.text();
  }
  if (!response.ok) throw new Error("Council returned "+response.status);
  return response.text();
}

function dated(days: CollectionDay[], links: CalendarLink[] = [], note?: string): LocalAnswer {
  return days.length || links.length || note ? {kind:"dates",days,links,note} : unavailable();
}

// These forms keep their own anonymous session. Discard its cookies after each lookup.
function formSession(url: string, signal: AbortSignal) {
  const cookies = new Map<string,string>();
  return async function submit(fields?: URLSearchParams, step = ""): Promise<string> {
    const response = await fetch(url+step, {method:fields ? "POST" : "GET", body:fields, signal, cache:"no-store",
      redirect:"manual", headers:{ Cookie:[...cookies].map(([k,v])=>k+"="+v).join("; ") }});
    for (const raw of response.headers.getSetCookie()) {
      const m = raw.match(/^([\w.-]+)=([^;]*)/);
      if (m) cookies.set(m[1],m[2]);
    }
    const location = response.headers.get("location");
    if (fields && location && [302,303].includes(response.status) && new URL(location,url).href === url) {
      return submit();
    }
    if (!response.ok) throw new Error("Address form unavailable");
    return response.text();
  };
}

function hiddenFields(page:string) {
  const data = new URLSearchParams();
  for (const [input] of page.matchAll(/<input[^>]*type="hidden"[^>]*>/g)) {
    const key = input.match(/name="([^"]+)"/)?.[1];
    if (key && ["page","locale","__token","injectedParams","__RequestVerificationToken"].includes(key))
      data.set(key,cleanText(input.match(/value="([^"]*)"/)?.[1] ?? ""));
  }
  return data;
}

async function readSource(c: BinCouncil, query: string, selections: string[], signal: AbortSignal): Promise<LocalAnswer> {
  const get = (url: string, form?: URLSearchParams) => councilPage(url,signal,form);
  // Only replay choices found in a fresh response. Never accept a client-supplied URL or property ID.
  let step = 0;
  function pick(items: Choice[], label = "Choose your address"): Choice | LocalAnswer {
    const choices = items.filter(item => item.label && item.label.length <= 200);
    if (!choices.length) return failure("No match found. Check your search or try the council calendar.");
    if (choices.length === 1) return choices[0];
    const selected = selections[step++];
    const found = choices.filter(x => x.label === selected);
    if (selected && found.length === 1) return found[0];
    return {kind:"choose", label, choices: [...new Set(choices.map(x => x.label))]};
  }
  const {provider,url} = c;
  if (provider === "dundee" || provider === "fife") {
    const dates = await propertyCalendar(provider,query,pick,signal);
    return Array.isArray(dates) ? dated(dates,[],dates.length && provider==="dundee" ? "Dates from the Dundee MyBins calendar. Check service changes on the day." : undefined) : dates;
  }
  if (provider === "inverclyde") {
    const answer = await inverclyde(query,pick,signal);
    return Array.isArray(answer) ? dated(answer,[],answer.length ? "The council map shows the nearest collection point. Shared bins may differ." : undefined) : answer;
  }
  if(provider === "northLanarkshire" || provider === "westLothian"){
    const source = provider === "northLanarkshire" ? northLanarkshire : westLothian;
    const answer = await source(url,query,pick,signal);
    return Array.isArray(answer) ? dated(answer) : answer;
  }
  const q = encoded(query);
  const links: CalendarLink[] = [];
  let html = "";
  if (provider === "orkney") {
    const base = "https://www.orkney.gov.uk/actions/_orkney/";
    const list = JSON.parse(await get(base+"address/search?q="+q));
    if (!list.success) return unavailable();
    const rows: { addressId:string; address:string }[] = list.addresses;
    const choice = pick(rows.filter(row => /^\d+$/.test(row.addressId)).map(row => ({id:row.addressId,label:row.address})));
    if ("kind" in choice) return choice;
    const data = JSON.parse(await get(base+"bin-collection/lookup-address?addressId="+choice.id));
    if (!data.success || data.address?.addressId !== choice.id) return unavailable();
    const dates: CollectionDay[] = [];
    for (const [key, entries] of Object.entries(data.binCollectionArea)) {
      const label = data.binConfig[key]?.label;
      if (typeof label === "string" && Array.isArray(entries)) {
        for (const item of entries) dates.push({date:item.date,bin:label});
      }
    }
    return dated(validDays(dates));
  } else if (provider === "borders" || (provider === "edinburgh" && parseRepresentativePostcode(query))) {
    // Only read the two published data arrays. The council page also contains executable scripts.
    const session = formSession(provider==="edinburgh" ? "https://edinburgh.bartecmunicipal.com/PublicDashboard" : url, signal);
    const search = hiddenFields(await session());
    search.set("SelectedPostcode",query);
    const addresses = await session(search,"?handler=SearchPostcode");
    const rows: {UPRN:number; Premises:string}[] = JSON.parse(addresses.match(/DataUtil\.parse\.isJson\((\[[\s\S]*?\])\)/)?.[1] ?? "[]");
    const choice = pick(rows.filter(row=>Number.isSafeInteger(row.UPRN)).map(row=>({id:String(row.UPRN),label:row.Premises})));
    if ("kind" in choice) return choice;
    const select = hiddenFields(addresses);
    select.set("SelectedPostcode",query);
    select.set("SelectedPremises",choice.id);
    const calendar = await session(select,"?handler=SelectPrem");
    const days: CollectionDay[] = [];
    for (const match of calendar.matchAll(/DataUtil\.parse\.isJson\((\[[\s\S]*?\])\)/g)) {
      for (const item of JSON.parse(match[1])) {
        if (String(item.UPRN) === choice.id && item.AppointmentType === "Job" && item.Status === "Not Started"
          && typeof item.Subject === "string" && typeof item.StartTime === "string") {
          if(provider==="edinburgh" && /xmas tree|christmas tree/i.test(item.Subject))continue;
          let bin=cleanText(item.Subject);
          if(provider==="edinburgh") {
            bin=bin.replace(/^\d+L\s+/i,"").replace(/^Residual$/i,"Grey bin").replace(/^Recycling$/i,"Green recycling");
            if(/garden waste/i.test(bin))bin+=" (permit)";
          }
          days.push({date:item.StartTime.slice(0,10),bin});
        }
      }
    }
    if(provider==="edinburgh" && !validDays(days).length) return failure("No household rounds found. If you use shared bins, check the labels. You can also search by street name.");
    return dated(validDays(days));
  } else if (provider === "aberdeenshire") {
    const session = formSession(url,signal);
    const search = hiddenFields(await session());
    search.set("PageModel.searchTerms",query);
    search.set("SearchButton","Search");
    const list = await session(search);
    const choice = pick(Array.from(list.matchAll(/href="(\/Apps\/Waste-Collections\/Routes\/Route\/\d+)">([^<]+)</g),
      m => ({id:m[1],label:cleanText(m[2])})));
    if ("kind" in choice) return choice;
    html = await get(new URL(url).origin+choice.id);
  } else if (provider === "southLanarkshire") {
    const session = formSession(url,signal);
    const start = await session();
    const field = start.match(/name="(q[0-9a-f]+)_0_0"/)?.[1];
    const action = start.match(/name="callback" value="([^"]+)"/)?.[1];
    if (!field || !action) return unavailable();
    const search = hiddenFields(start);
    search.set(field+"_0_0",query);
    search.set("callback",cleanText(action).replace(/&#x([a-f0-9]+);/gi,(_,n) => String.fromCharCode(parseInt(n,16))));
    const list = await session(search);
    const choice = pick(Array.from(list.matchAll(/<option\s+value="(\d+)"[^>]*>([^<]+)</g),
      m => ({id:m[1],label:cleanText(m[2])})).filter(row => !/cannot find/i.test(row.label)));
    if ("kind" in choice) return choice;
    const selected = hiddenFields(list);
    selected.set(field+"_0_0",query);
    selected.set(field+"_1_0",choice.id);
    selected.set("next","Next");
    html = await session(selected);
  } else if (provider === "stirling" || provider === "eastAyrshire") {
    const area = provider === "stirling" ? "StirlingUK" : "EastAyrshireUK";
    const service = provider === "stirling" ? "50013" : "50014";
    const api="https://api.eu.recollect.net/api/";
    const matches: {type:string;name:string;place_id:string}[] = JSON.parse(await get(api+"areas/"+area+"/services/waste/address-suggest?locale=en-GB&q="+q));
    const choice = pick(matches.filter(x=>x.type==="parcel" && /^[A-F\d-]{36}$/i.test(x.place_id)).map(x=>({id:x.place_id,label:x.name})));
    if ("kind" in choice) return choice;
    const today=localDate();
    const events: {day:string;flags:{event_type?:string;subject:string}[]}[] = JSON.parse(await get(api+"places/"+choice.id+"/services/"+service+"/events?nomerge=1&hide=reminder_only&after="+today+"&before="+shiftDay(today,60)+"&locale=en-GB")).events;
    return dated(validDays(events.flatMap(event=>event.flags.filter(f=>f.event_type==="pickup" && f.subject).map(f=>({bin:cleanText(f.subject),date:event.day})))));
  } else if (provider === "glasgow") {
    const base = "https://onlineservices.glasgow.gov.uk/forms/refuseandrecyclingcalendar/AddressSearch.aspx";
    const prefix = "ctl00$Application$Addresses$";
    const search = async (page: string, action: string) => {
      const data = formFields(page);
      data.set(prefix+"Search",query);
      if (action.startsWith("Select")) data.set("__EVENTTARGET",prefix+action);
      else { data.set(prefix+action+".x","5"); data.set(prefix+action+".y","5"); }
      return get(base,data);
    };
    html = await search(await get(base),"ImageButton");
    for (let i=0; i<4; i++) {
      const rows = Array.from(html.matchAll(/id="Application_Addresses_((?:Select|Expand)\d+)"[^\r\n]*?<td>([^<]+)<\/td>/g),
        m => ({id:m[1],label:cleanText(m[2])}));
      const choice = pick(rows, rows.some(x => x.id.startsWith("Expand")) ? "Choose your street or home" : undefined);
      if ("kind" in choice) return choice;
      html = await search(html,choice.id);
      if (choice.id.startsWith("Select")) break;
    }
    const id = html.match(/PrintCalendar\.aspx\?UPRN=(\d+)/)?.[1];
    if (!id) return unavailable();
    const cal = base.replace("AddressSearch.aspx","PrintCalendar.aspx?UPRN="+id);
    const year = Number(localDate().slice(0,4));
    const years = [year,year+1].filter(y => y === year || html.includes("Year="+y));
    const pages = await Promise.all(years.map(y => get(cal+"&Year="+y).catch(() => "")));
    return dated(validDays([...collectionRows(html,provider),...pages.flatMap((p,i) => glasgowPrint(p,years[i]))]));
  } else if (provider === "falkirk") {
    const rows: {address:string;uprn:string}[] = JSON.parse(await get(url+"osg/search/"+q));
    const choice = pick(rows.filter(x => /^\d+$/.test(x.uprn)).map(x => ({id:x.uprn,label:x.address})));
    if ("kind" in choice) return choice;
    const data = JSON.parse(await get(url+"api/collections/"+choice.id));
    if (String(data.uprn) !== String(choice.id)) return unavailable();
    return dated(validDays(data.collections.flatMap((x: {type:string;dates:string[]}) =>
      x.dates.map(date => ({bin:x.type,date:date.slice(0,10)})))));
  } else if (provider === "eastDun") {
    const origin = new URL(url).origin;
    const rows: {addressLine1:string; postcode:string; uprn:string; encrypted:string}[] =
      JSON.parse(await get(origin+"/umbraco/api/bincollection/GetUPRNs?address="+q));
    const choice = pick(rows.filter(x => /^\d+$/.test(x.uprn)).map(x => ({
      id:x.uprn,label:x.addressLine1+", "+x.postcode,token:x.encrypted,
    })));
    if ("kind" in choice) return choice;
    html = await get(url+"collections/?uprn="+choice.id+"&m="+encoded(choice.token ?? ""));
  } else if (provider === "clacks" || provider === "westDun" || provider === "renfrewshire" || provider === "dumfries" || provider === "eastLothian") {
    const clacks = provider === "clacks";
    const west = provider === "westDun";
    const list = await get(url + (clacks ? "?pc="+q+"&search=1" : west ? "?postcode="+q : "/find?postcode="+q.replace("%20","%2B")));
    const rows = clacks ? Array.from(list.matchAll(/href="\/environment\/wastecollection\/id\/(\d+)\/">([^<]+)<\/a>/gi),
      m => ({id:m[1],label:cleanText(m[2])})) : options(list);
    const choice = pick(rows);
    if ("kind" in choice) return choice;
    html = await get(url + (clacks ? "id/"+choice.id+"/" : west ? "?uprn="+choice.id : "/view/"+choice.id));
    if (provider === "renfrewshire") {
      const pdf = html.match(/href="(\/sites\/default\/files\/waste-calendars\/[\w.\/-]+\.pdf)"/)?.[1];
      if (pdf) links.push({title:"Printable calendar",href:new URL(url).origin+pdf});
    }
  } else if (provider === "moray") {
    let list = await get(url+"refuse_roads.php?"+(parseRepresentativePostcode(query)?"pcode=":"strname=")+q);
    if (list.includes('href="disp_streets.php')) {
      const street = pick(Array.from(list.matchAll(/href="disp_streets\.php\?sname=([^"]+)">([^<]+)</gi),
        m => ({id:m[1],label:cleanText(m[2])})), "Choose your street");
      if ("kind" in street) return street;
      list = await get(url+"disp_streets.php?sname="+encoded(street.id));
    }
    const choice = pick(Array.from(list.matchAll(/href="disp_bins\.php\?id=(\d+)">([^<]+)</gi),
      m => ({id:m[1],label:cleanText(m[2])})));
    if ("kind" in choice) return choice;
    html = await get(url+"disp_bins.php?id="+choice.id);
  } else if (provider === "edinburgh" || provider === "shetland") {
    const origin = new URL(url).origin;
    const list = await get(origin+"/directory/search?directoryID="+(provider==="edinburgh" ? "10251" : "12")+"&keywords="+q+"&search=Search+directory");
    const road = pick(Array.from(list.matchAll(/href="(\/directory-record\/\d+\/[\w-]+)">([^<]+)</gi),
      m => ({id:m[1],label:cleanText(m[2])})), "Choose your street");
    if ("kind" in road) return road;
    html = await get(origin+road.id);
    for (const m of html.matchAll(/href="(https:\/\/[\w.]+\/downloads\/file\/\d+\/[\w-]+)"/g)) {
      if (new URL(m[1]).origin !== origin) continue;
      const year = m[1].match(/\/(20\d\d)-/)?.[1];
      if (!year || year >= localDate().slice(0,4)) links.push({title:year ? year+" calendar" : "Kerbside calendar",href:m[1]});
    }
    const text=cleanText(html);
    const weekday = text.match(/Calendar code (Mon|Tue|Wed|Thu|Fri|Sat|Sun)_/i)?.[1];
    const day = ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"].find(x => weekday && x.startsWith(weekday));
    const pair = text.match(/Recycling Collection Day (\w+day) Rubbish Collection Day (\w+day)/i);
    const calendar=links.find(link=>link.title==="2027 calendar");
    if (provider==="shetland" && calendar && pair) {
      const vehicle=text.match(/Vehicle (.+?) Post Codes/)?.[1]??"";
      const dates=shetlandDays(calendar.href,pair[1],pair[2],vehicle);
      if(dates.length)return dated(dates,[],road.label+" · Check for changes in the last two weeks of December 2027.");
    }
    const note = day ? "Usual collection day for "+road.label+" · "+day :
      pair ? road.label+" · Recycling on "+pair[1]+", rubbish on "+pair[2] : undefined;
    return dated([],links,note);
  } else if (provider === "argyll") {
    const first = formFields(await get(url));
    first.set("postcode", query);
    first.set("form_id","abc_bins_dates_lookup_form");
    first.set("op","Search for my bin collection details");
    const result = await get(url,first);
    const choice = pick(options(result));
    if ("kind" in choice) return choice;
    const form = formFields(result);
    form.set("address",choice.id);
    form.set("postcode",query);
    form.set("op","Search for my bin collection details");
    html = await get(url,form);
    for (const m of html.matchAll(/href="(https:\/\/files\.argyll-bute\.gov\.uk\/media\/binroutes\/(20\d\d)\/[\w-]+\.pdf)"/g)) {
      if (m[2]>=localDate().slice(0,4)) links.push({title:m[2]+" calendar",href:m[1]});
    }
  } else return {kind:"council",slug:c.slug};
  return dated(collectionRows(html,provider),links);
}

export async function lookupCouncilBins(input: {slug?: unknown;query?: unknown;selections?: unknown}): Promise<LocalAnswer> {
  const council = binCouncils.find(c => c.slug===input?.slug);
  const query = typeof input?.query==="string" ? input.query.trim().replace(/\s+/g," ") : "";
  const selections = input?.selections ?? [];
  const code = parseRepresentativePostcode(query);
  if (!council || !Array.isArray(selections) || selections.length>4 || selections.some(x => typeof x!=="string" || x.length>200))
    return failure("Start a new search.");
  if(council.provider==="islands")return islandDates(query,selections);
  const address = council.provider === "stirling" || council.provider === "eastAyrshire";
  if (address && !/^[\p{L}\d .,’'&-]{3,80}$/u.test(query)) return failure("Enter a house number and street.");
  const street = ["edinburgh","glasgow","eastDun","falkirk","moray","orkney","inverclyde"].includes(council.provider);
  if (!address && !code && (!street || !/^[\p{L} .,’'&-]{3,55}$/u.test(query))) return failure(street ? "Enter a street name or a full postcode." : "Enter a full postcode.");
  if (code && !selections.length) {
    const match = await lookupPostcodeArea(code.compact);
    if (match.ok) {
      const area = binCouncils.find(x => x.code===match.area.councilCode);
      if (area && area.slug!==council.slug) return {kind:"council",slug:area.slug};
    } else if (match.reason!=="unavailable") return failure(POSTCODE_MESSAGES[match.reason]);
  }
  if (address && code) return failure("Enter a house number and street so we can match your collection round.");
  try {
    return await readSource(council,code?.formatted ?? query,selections,AbortSignal.timeout(12500));
  } catch (error) {
    // Do not log URLs, request bodies, selected addresses or upstream error text.
    const reason = error instanceof Error && /^Council returned [0-9]{3}$/.test(error.message)
      ? error.message : error instanceof Error ? error.name : "Unknown";
    console.warn("Bin calendar unavailable", council.slug, reason);
    return unavailable();
  }
}
