import areas from "./areas.json" with { type: "json" };
import { binCouncil } from "../data/binCouncils.ts";
import { localRecycling } from "../data/localRecycling.ts";
import { binDate } from "../binSchedule.ts";
import type { CollectionDay } from "../councilDates.ts";

export const editions = ["home","charity","housing","work","family"] as const;
export type Edition = typeof editions[number];
export const localAreas = areas;
export type Area = typeof areas[number];
export type Piece =
  | { kind:"path"; path:string; colour:string; opacity:number }
  | { kind:"box"; x:number; y:number; w:number; h:number; colour:string }
  | { kind:"text"; text:string; x:number; y:number; size:number; max:number; bold:boolean; colour:string; url?:string };
export type Page = { parts:Piece[]; caption:string; url:string; key:Edition; name:string; title:string };
const site="https://scotlandcounted.org.uk";
const holidays="https://www.gov.uk/bank-holidays";
const colours={home:"#083b81",charity:"#006060",housing:"#173e64",work:"#153776",family:"#41348c"};
const labels={
  home:["Home guide","Which bin goes out?","Bin guide"],
  charity:["Community advice","Money, rent or debt?","Check benefits"],
  housing:["Tenant guide","Report a repair","Repair help"],
  work:["Staff leave","Book 4 days off","Bank holidays"],
  family:["School dates","School breaks 2027","Term dates"],
};
const fields={
  home:["My next bin","My GP","Pharmacy or school"],
  charity:["Our name","Our hours and contact details"],
  housing:["Landlord","Out of hours"],
  work:["Our team","How to book leave","Leave year"],
  family:["School or group","Office hours and contact details"],
};
const ink="#0b2447",muted="#394e6a",action="#084ca3",pale="#edf4fd",paper="#ffffff",rule="#cddae9";
const tel=(v:string)=>"tel:"+v.replace(/\s/g,"");
function short(iso:string | null){
  if(!iso)return "Check with school";
  return binDate(iso)+(iso.startsWith("2028")?" 2028":"");
}
function friendly(text:string){
  return text.replace(/\s+/g," ").trim().replace(/\.$/,"")
    .replace("Food scraps, leftovers, tea bags, coffee grounds and compostable food packaging","Food scraps, leftovers, tea bags and coffee grounds")
    .replace("Tins, cans, aerosols, foil, food and drink cartons, plastic bottles, pots, tubs and trays","Tins, foil, empty aerosols, cartons, plastic bottles and tubs")
    .replace("Paper, card, drinks cartons, plastic bottles, pots, tubs and trays, cans, tins, foil and empty aerosols","Paper, card, cartons, plastic bottles, cans and foil")
    .replace("Paper, card, cans, clean foil, cartons, plastic bottles, tubs, bags and wrappers, excluding black bags","Paper, card, cans, clean foil, cartons, plastic bottles and tubs")
    .replace("Plastic bottles, pots, tubs and trays, cans, tins, empty aerosols and juice cartons","Plastic bottles and tubs, cans, empty aerosols and juice cartons")
    .replace("Glass bottles and jars, plastic containers, tins, cans, aerosols and clean foil","Glass jars and bottles, plastic containers, tins, cans and foil");
}
export function profile(slug:string){
  const area=areas.find(row=>row.slug===slug);
  if(!area)throw Error("Unknown local guide");
  return area;
}

export function layout(slug:string,key:Edition,dates:CollectionDay[]=[]):Page{
  const area=profile(slug);
  const c=binCouncil(slug);
  const name=slug==="na-h-eileanan-siar"?"Western Isles":c.name;
  const local=localRecycling[slug]!;
  const [edition,title,caption]=labels[key];
  const url={home:site+c.path,charity:site+"/benefits-calculator",housing:area.repairUrl,work:holidays,family:area.schoolUrl}[key];
  const parts:Piece[]=[];
  function box(x:number,y:number,w:number,h:number,colour:string){parts.push({kind:"box",x,y,w,h,colour});}
  function path(value:string,colour:string,opacity=1){parts.push({kind:"path",path:value,colour,opacity});}
  function softBox(x:number,y:number,w:number,h:number,r:number,colour:string) {
    path(["M",x+r,y,"H",x+w-r,"Q",x+w,y,x+w,y+r,"V",y+h-r,"Q",x+w,y+h,x+w-r,y+h,"H",x+r,"Q",x,y+h,x,y+h-r,"V",y+r,"Q",x,y,x+r,y,"Z"].join(" "),colour);
  }
  function text(value:string,x:number,y:number,size=12,max=526,bold=false,colour=ink,url?:string){
    if(value)parts.push({kind:"text",text:value,x,y,size,max,bold,colour,url});
  }
  function heading(label:string,y:number,link?:[string,string]){
    text(label,30,y,17,link?354:530,true);
    if(link)text(link[0],406,y,11.5,155,true,action,link[1]);
  }
  function line(y:number){box(30,y,535,0.75,rule)}
  function callout(y:number,heading:string,detail:string,href?:string){
    box(30,y,535,53,"#fff3c6");box(30,y,4,53,"#f4b926");
    text(heading,43,y+20,13.5,506,true,href?action:ink,href);
    text(detail,43,y+39,12,505);
  }
  function contact(y:number,label:string,value:string,href:string){
    line(y);
    text(label,36,y+21,12.5,329,true);
    text(value,373,y+21,13,185,true,action,href);
  }
  function schoolTable(y:number,height:number){
    box(30,y,535,23,pale);
    for(const [label,x] of [["Break",38],["First weekday off",192],["Back at school",376]] as const)text(label,x,y+16,11.5,155,true,muted);
    const breaks=["February","Spring","Summer","October","Christmas"];
    breaks.forEach((month,i)=>{
      const row=area.holidays.find(d=>d.name===month);
      const rowY=y+23+i*height;
      const baseline=rowY+height/2+4.5;
      if(i%2===1)box(30,rowY,535,height,"#f6f9fe");
      text(month,38,baseline,12,138,true);
      text(row ? short(row.start):"Check with school",192,baseline,12,164);
      text(short(row?.back??null),376,baseline,12,181,true,action,area.schoolUrl);
      line(rowY+height);
    });
  }
  function bank(y:number){
    heading("Scottish bank holidays 2027",y,["Check the dates",holidays]);
    const cells=[["Jan","1 and 4"],["Mar","26"],["May","3 and 31"],["Aug","2"],["Nov","30"],["Dec","27 and 28"]];
    cells.forEach(([month,days],i)=>{
      const x=30+(i%3)*180, top=y+10+Math.floor(i/3)*32;
      box(x,top,174,28,pale);text(month,x+9,top+19,12,48,true);text(days,x+73,top+19,13,96,true);
    });
  }
  function utilities(y:number){
    heading("Numbers to keep",y);
    const entries=[["Power cut","105"],["NHS 24","111"],["Scottish Water","0800 0778 778"],["Gas leak · call outside","0800 111 999"]];
    entries.forEach(([label,phone],i)=>{
      const x=30+(i%2)*270, top=y+10+Math.floor(i/2)*36;
      box(x,top,265,32,pale);text(label,x+8,top+21,11.5,137,true);text(phone,x+148,top+21,12,112,true,action,tel(phone));
    });
    text("In an emergency, call 999.",31,y+102,12,195,true);
    text(slug==="north-lanarkshire"?"Waste team":"Council",286,y+102,12,100,true);
    text(area.phone!,392,y+102,13,165,true,action,tel(area.phone!));
  }
  // Fixed A4 coordinates keep logos, QR codes and editable fields in the same places as the North Ayrshire sheets.
  text(edition,401,45,16,162,true);
  box(401,52,47,3,"#f9c735");
  softBox(30,69,535,133,12,colours[key]);
  path("M 294 69 H 350 L 533 202 H 476 Z",paper,.09);
  path("M 316 202 H 373 L 556 70 H 499 Z",paper,.08);
  softBox(435,77,117,116,7,paper);
  text(name,48,97,14,372,true,"#e4efff");
  text(title,48,132,28,370,true,paper);
  if(key!=="housing"){
    const sub={home:dates.length?"Your next collections":"Keep this by your bins",charity:"Free advice and local contacts",work:"9 days away · 1 to 9 May",family:"First day off and first day back"}[key];
    text(sub,48,160,17,366,true,paper);
  }
  const subtitles = {home:"Scan to check your area’s bin guide.",charity:"Choose the kind of help you need below.",housing:"Tell your landlord what needs fixed.",work:"For Monday to Friday staff with the May bank holiday off.",family:"Check your own school for extra days off."};
  text(subtitles[key],48,182,12,375,false,"#e7f2ff");
  if(key==="home"){
    heading(dates.length?"Your next collections":"What goes where?",231,["Local bin guide",site+c.path]);
    if(dates.length){
      dates.slice(0,4).forEach((d,i)=>{
        const top=244+i*32;
        box(30,top,535,29,i===0?"#dcecff":pale);
        const label=friendly(d.bin);
        if(label.length<=41)text(label,39,top+20,13,303,true);
        else {
          const split=label.lastIndexOf(" ",42);
          const stop=split>20?split:42;
          text(label.slice(0,stop),39,top+12,11.25,307,true);
          text(label.slice(stop).trim().slice(0,42),39,top+25,11.25,307,true);
        }
        text(binDate(d.date,true),357,top+20,13,201,true,action);
      });
      text("Check for changes before you put your bins out.",32,390,11.5,525,false,muted);
    }else{
      const rows=local.bins.slice(0,5);
      rows.forEach(([bin,what],i)=>{
        const y=244+i*29;
        box(30,y,535,26,i%2?paper:pale);
        const paints:Record<string,string>={blue:"#1764bd",purple:"#8331a6",green:"#11845e",grey:"#64738a",brown:"#8b512a",black:"#222d40",red:"#a93437",orange:"#d96512",burgundy:"#892341"};
        const shade=paints[bin.toLowerCase().match(/blue|purple|green|grey|brown|black|red|orange|burgundy/)?.[0]||""]||"#60738a";
        softBox(36,y+8,9,11,1,shade);box(35,y+5,11,2,shade);
        text(bin.replace("Green container for ","Green · ").replace("sticker · Uist and Barra","· Uist and Barra"),52,y+18,11.5,144,true);
        text(friendly(what).split(". ")[0],203,y+18,11.5,355);
      });
      const note=slug==="glasgow-city"?"Houses only. For shared bins, check the labels on your bin store.":
        slug==="east-ayrshire"?"If you still have a trolley, check the trolley guide before sorting.":
        slug==="na-h-eileanan-siar"?"Uist and Barra use coloured stickers on black bins. Check the sticker.":
        slug==="orkney-islands"?"Mainland and Shapinsay. Other islands have separate arrangements.":
        "More items and local exceptions are in the bin guide.";
      text(note,33,406,11.5,525,false,muted);
    }
    bank(437);
    heading("School breaks 2027",536,["School calendar",area.schoolUrl]);
    const datesFor=area.holidays.filter(d=>d.start && d.back);
    const summaries=datesFor.map(d=>d.name+" · "+short(d.start).replace(/^\w+ /,"")+" to "+short(d.back).replace(/^\w+ /,""));
    box(30,548,535,61,"#fff3c6");
    text("First day off to first day back",39,564,11.5,501,true);
    text(summaries.slice(0,3).join("    /    "),39,582,11.5,510);
    text(summaries.slice(3).join("    /    ") || "Check autumn and Christmas dates with the school.",39,599,11.5,510);
    utilities(633);
  }
  if(key==="family"){
    heading("When are pupils off?",235,["Council term dates",area.schoolUrl]);
    schoolTable(250,42);
    callout(500,"Check before booking",area.schoolNote || "Individual schools may have extra closure days.",area.schoolUrl);
    heading("Help for families",589);
    contact(604,"School costs and benefits","Check support",site+"/benefits-calculator");
    contact(642,"Local money advice","Find help",area.adviceUrl);
    contact(680,slug==="north-lanarkshire"?"Council contacts":"Council enquiries",slug==="north-lanarkshire"?"Contact the council":area.phone!,slug==="north-lanarkshire"?area.contactUrl:tel(area.phone!));
  }
  if(key==="work"){
    heading("When to book leave",234,["Bank holidays",holidays]);
    box(30,246,535,22,pale);
    text("Book these days",38,262,11.5,170,true);text("Time off",234,262,11.5,170,true);text("Days off",490,262,11.5,69,true);
    [["Tue 4 to Fri 7 May","Sat 1 to Sun 9 May","9"],["Tue 1 to Fri 4 June","Sat 29 May to Sun 6 June","9"],["Tue 3 to Fri 6 August","Sat 31 July to Sun 8 August","9"],["Mon 29 November","Sat 27 to Tue 30 November","4"],["Wed 29 to Fri 31 Dec","Sat 25 Dec to Sun 2 Jan 2028","9"]].forEach(([a,b,c],i)=>{
      const y=289+i*28;text(a,38,y,12,185,true);text(b,234,y,12,240);text(c,504,y,12,40,true,action);line(y+7);
    });
    text("These examples assume weekends and Scottish bank holidays off. Check your rota.",33,433,11.5,528,false,muted);
    bank(467);
    heading("School dates for your team",571,["School calendar",area.schoolUrl]);
    schoolTable(581,25);
  }
  if(key==="charity"){
    heading("Start here",236,["Local advice",area.adviceUrl]);
    contact(250,"Local money and welfare support","Find a local adviser",area.adviceUrl);
    contact(289,slug==="north-lanarkshire"?"Council contacts":"Council enquiries",slug==="north-lanarkshire"?"Contact the council":area.phone!,slug==="north-lanarkshire"?area.contactUrl:tel(area.phone!));
    contact(328,"Housing and repairs","Housing contacts",area.repairUrl);
    contact(367,"Check for unclaimed benefits","Check benefits",site+"/benefits-calculator");
    callout(424,"Before you call","Have the latest bill or letter handy. Tell the adviser about any deadline.");
    heading("Free advice by phone",518);
    contact(538,"General advice · Citizens Advice Scotland","0800 028 1456","tel:08000281456");
    contact(578,"Energy bills · Home Energy Scotland","0808 808 2282","tel:08088082282");
    contact(618,"Debt advice · StepChange","0800 138 1111","tel:08001381111");
    callout(673,"Keep a note","Write down who you spoke to, the date and what they agreed to do.");
  }
  if(key==="housing"){
    heading("Who can help?",234,["Housing contacts",area.repairUrl]);
    contact(248,area.repairLabel??(area.repairPhone?"Council tenants · repairs":"Housing association tenants"),area.repairPhone||"Find your landlord",area.repairPhone?tel(area.repairPhone):area.repairUrl);
    contact(289,"Rent and money worries","Local advice",area.adviceUrl);
    contact(330,"Recycling and collections","Your local bin guide",site+c.path);
    callout(382,"When you report a repair","Give the date, say which room it affects and ask for a job number.");
    heading("Keep a record",470);
    text("Date reported",34,503,12,130,true);box(130,506,145,1,muted);
    text("Job number",302,503,12,110,true);box(392,506,155,1,muted);
    text("Who you spoke to",34,547,12,155,true);box(160,550,387,1,muted);
    text("Next visit",34,591,12,140,true);box(132,594,415,1,muted);
    utilities(634);
  }
  const names=fields[key];
  names.forEach((field,i)=>{
    const x=30+i*537/names.length;
    box(x,748,535/names.length-1,44,"#eaf1fc");
    text(field,x+9,763,11.25,535/names.length-18,true,muted);
  });
  text("Make your own guide",32,816,11.5,157,false,muted);
  text("scotlandcounted.org.uk/local-guides",190,816,11.5,363,true,action,site+"/local-guides?council="+slug);
  return {parts,caption,url,key,name,title};
}

export function schoolCalendar(area:Area) {
  const escape=(s:string)=>s.replace(/[\\;,]/g,"\\$&").replace(/\r?\n/g,"\\n");
  const place=area.slug.replaceAll("-"," ");
  const events=area.holidays.flatMap(({name,start,back})=>{
    if(!start)return [];
    if(back)return ["BEGIN:VEVENT","UID:"+area.slug+"-"+start+"@scotlandcounted.org.uk","DTSTAMP:20261226T000000Z",
      "DTSTART;VALUE=DATE:"+start.replaceAll("-",""),"DTEND;VALUE=DATE:"+back.replaceAll("-",""),
      "SUMMARY:"+escape(name+" school break · "+place),"END:VEVENT"];
    const nextDay=new Date(Date.parse(start+"T12:00:00Z")+86400000).toISOString().slice(0,10);
    const detail=area.schoolNote || "Check your school for the exact return date.";
    return ["BEGIN:VEVENT","UID:"+area.slug+"-"+start+"@scotlandcounted.org.uk","DTSTAMP:20261226T000000Z",
      "DTSTART;VALUE=DATE:"+start.replaceAll("-",""),"DTEND;VALUE=DATE:"+nextDay.replaceAll("-",""),
      "SUMMARY:"+escape(name+" school break starts · "+place),
      "DESCRIPTION:"+escape(detail),"END:VEVENT"];
  });
  return ["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Scotland Counted//School breaks//EN",...events,"END:VCALENDAR",""].join("\r\n");
}
