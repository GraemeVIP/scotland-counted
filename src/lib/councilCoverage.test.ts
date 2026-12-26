import { test } from "node:test";
import assert from "node:assert/strict";
import {northLanarkshireDates,westLothianDates} from "./binForms.ts";
import {highlandCalendar,highlandRounds} from "./highlandRounds.ts";
import {islandDates} from "./islandRoutes.ts";
import {exactProperties,dundeeDates,fifeDates} from "./propertyCalendars.ts";
import {readSchedule,singleLookup} from "./singleBinLookup.ts";
import {collectionChange} from "./data/binChanges.ts";
import {binCouncils} from "./data/binCouncils.ts";
import {localAreas,editions,layout,schoolCalendar} from "./guides/layout.ts";

const today="2026-12-26";

test("North Lanarkshire multi-bin cells and West Lothian next dates",()=>{
  const html='<table><caption>January 2027</caption><tr><td>1</td><td class="general-waste--food-and-garden">26</td></tr></table>';
  assert.deepEqual(northLanarkshireDates(html,today).map(d=>d.bin),["General waste","Food and garden"]);
  assert.throws(()=>northLanarkshireDates(html.replace("food-and-garden","unknown"),today));
  const input='<input name="WLBINCOLLECTION_PAGE2_COLLECTIONS" value="'+JSON.stringify([{binName:"Blue Bin",nextCollectionISO:"2027-01-18"}]).replaceAll('"',"&quot;")+'">';
  assert.deepEqual(westLothianDates(input,today),[{bin:"Blue Bin",date:"2027-01-18"}]);
});

test("Dundee excludes DD11 matches from DD1 and only keeps the right council",()=>{
  const row=(POST_CODE:string,LA_CODE:number,UPRN:number)=>({address:"Sample",attributes:{POST_CODE,LA_CODE,UPRN}});
  assert.deepEqual(exactProperties([row("DD11 1AA",9059,8),row("DD1 1AA",9059,9),row("DD1 1AA",9066,10)],"dd11aa",9059),[{id:"9",label:"Sample"}]);
  assert.equal(dundeeDates([{title:"Grey Bin",start:"2027-01-01"},{title:"Grey Bin",start:"2027-01-05"}],today).length,1);
  assert.deepEqual(fifeDates([{colour:"Brown",date:"Tuesday, December 29, 2026"}],today),[{date:"2026-12-29",bin:"Brown bin"}]);
  assert.deepEqual(fifeDates([{colour:"Blue",date:"Friday, January 1, 2027"},{colour:"Blue",date:"Sunday, January 3, 2027"}],today),[{date:"2027-01-03",bin:"Blue bin"}]);
});

test("the Highland catalogue has 48 separate council PDFs and no invented festive dates",()=>{
  assert.equal(highlandRounds.length,48);
  assert.equal(new Set(highlandRounds.map(r=>r.hash)).size,48);
  for(const round of highlandRounds){
    const answer=highlandCalendar(round.code,today);
    assert.ok(answer.kind==="dates");
    assert.ok(answer.days.length>=51 && answer.days.every(day=>day.date!=="2027-01-01"));
  }
  assert.notDeepEqual(highlandCalendar("wed2",today),highlandCalendar("wed4",today));
  assert.equal(highlandCalendar("wed2","2028-01-01").kind,"error");
});

test("Western Isles asks about overlapping routes and stops at the last published date",()=>{
  const choices=islandDates("Balallan",[],today);
  assert.ok(choices.kind==="choose");
  const chosen=islandDates("Balallan",[choices.choices.find(c=>c.includes("organic"))!],today);
  assert.ok(chosen.kind==="dates");
  assert.equal(chosen.days[0].date,"2026-12-31");
  assert.equal(islandDates("Balallan",[],"2027-07-01").kind,"error");
  assert.equal(collectionChange("fife","2027-03-01"),null);
});

test("no provider request without consent, no saving nearby or projected dates",async()=>{
  assert.equal((await singleLookup({slug:"angus",postcode:"DD8 1AN"},new AbortController().signal)).kind,"problem");
  const day=new Date(Date.now()+7*86400000).toISOString().slice(0,10);
  const result={council:{id:"S12000041",lookup_url:"https://www.angus.gov.uk/"},address_match:"exact",date_completeness:"next_only",date_confidence:"published_calendar",collections:[{name:"Blue bin",dates:[day]}]};
  const exact=readSchedule(result,"S12000041");
  assert.ok(exact.kind==="confirmed" && exact.canSave);
  assert.equal(readSchedule({...result,provisional:true},"S12000041").kind,"problem");
  const projected=readSchedule({...result,date_confidence:"council_projection"},"S12000041");
  assert.ok(projected.kind==="confirmed" && !projected.canSave);
});

test("the other 31 councils have all five local guides with checked return dates only",()=>{
  assert.deepEqual(localAreas.map(a=>a.slug).sort(),binCouncils.map(c=>c.slug).filter(s=>s!=="north-ayrshire").sort());
  for(const area of localAreas){
    const calendar=schoolCalendar(area);
    assert.equal(area.holidays.length,5);
    assert.equal(calendar.split("BEGIN:VEVENT").length-1,area.holidays.filter(h=>h.start).length);
    for(const h of area.holidays)if(h.back)assert.ok(h.back>h.start,area.slug);
    if(area.slug==="moray"){
      assert.match(calendar,/DTSTART;VALUE=DATE:20270211/);
      assert.match(calendar,/16 Feb for Keith and Speyside/);
      assert.match(calendar,/17 Feb for other groups/);
    }
    for(const kind of editions){
      const sheet=layout(area.slug,kind);
      assert.match(sheet.url,/^https:\/\//);
      assert.ok(sheet.parts.some(x=>x.kind==="text"&&x.text===sheet.name));
      for(const part of sheet.parts)if(part.kind==="text"){
        assert.ok(part.size>=11 && part.y<842);
        assert.doesNotMatch(part.text,/North Ayrshire|01294 310000/);
      }
    }
  }
});

import { shetlandDays } from "./shetlandDays.ts";
test("Shetland maps the council's two different weeks, including festive exceptions",()=>{
  const east="https://www.shetland.gov.uk/downloads/file/14004/2027-eastisles-lerwick-scalloway";
  const west="https://www.shetland.gov.uk/downloads/file/14005/2027-centralnorthsouthwest";
  const lerwick=shetlandDays(east,"Monday","Monday","Lerwick",today);
  const brae=shetlandDays(west,"Wednesday","Wednesday","North/West",today);
  assert.equal(lerwick.length,51);
  assert.equal(lerwick[0].date,"2026-12-29");
  assert.equal(lerwick[1].bin,"Blue · paper and card");
  assert.equal(brae[0].date,"2026-12-30");
  assert.equal(brae[1].bin,"Black bags · rubbish");
  assert.equal(shetlandDays(east,"Friday","Friday","Lerwick",today)[0].date,"2027-01-03");
  assert.equal(shetlandDays(east,"Monday","Monday","Lerwick","2027-12-20").length,0);
  assert.equal(shetlandDays("unknown","Monday","Monday","Lerwick",today).length,0);
});
