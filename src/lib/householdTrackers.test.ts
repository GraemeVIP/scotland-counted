import assert from "node:assert/strict";
import { test } from "node:test";
import { readFileSync } from "node:fs";
import { councils } from "./data/councils.ts";
import { suppliers } from "./data/warmHome.ts";
import { schoolSupport, schoolTotal } from "./data/schoolHolidayPayments.ts";
import { plans, taxScenario } from "./data/councilPlans.ts";
import { councilTaxByBand, BAND_LETTERS } from "./data/councilTax.ts";
import { budgetRanking, councilRent, gapRanking, rentGap, repayment } from "./housing.ts";
import { rentAreas, sizes } from "./data/rentAreas.ts";
import { employmentRate } from "./data/employment2026.ts";
import { homePrices } from "./data/homePrices.ts";

test("school and tax trackers cover the same 32 councils with direct sources",()=>{
  for(const data of [schoolSupport,plans,homePrices,councilRent,employmentRate]) assert.deepEqual(Object.keys(data).sort(),councils.map(c=>c.slug).sort());
  for(const {slug} of councils) {
    const local=schoolSupport[slug];
    for(const url of [local.apply,local.guide,plans[slug].source]) assert.equal(new URL(url).protocol,"https:");
    assert.ok(homePrices[slug]>0);
  }
});
test("different age rates, missing amounts and invalid child counts",()=>{
  const moray = schoolSupport.moray.breaks["Christmas 2026"];
  assert.equal(schoolTotal(moray,1,1),54.50);
  assert.equal(schoolTotal(schoolSupport.falkirk.breaks["Easter 2027"],1,2),75);
  assert.equal(schoolTotal(schoolSupport["north-ayrshire"].breaks["Christmas 2026"],1,0),null);
  assert.equal(schoolTotal(moray,0.5,1),null);
  assert.equal(schoolTotal(moray,0,0),null);
});
test("supplier directory separates closures and unknowns",()=>{
  assert.equal(new Set(suppliers.map(s=>s.name)).size,24);
  assert.equal(suppliers.find(s=>s.name==="Utilita")?.status,"Closed");
  assert.equal(suppliers.find(s=>s.name==="Boost Energy")?.status,"Check with supplier");
  for (const s of suppliers) assert.equal(new URL(s.url).protocol,"https:");
});
test("all 90 published comparisons agree with the downloadable calculation",()=>{
  const csv=readFileSync("public/data/scotland-rent-gaps-2026.csv","utf8").trim().split("\n").slice(1);
  assert.equal(csv.length,90);
  assert.equal(rentAreas.length,18);
  let cheaper=0;
  for(const [i,size] of sizes.entries()) {
    const ranked=gapRanking(i,"mean");
    assert.ok(ranked.every(row=>row.gap>0));
    const low=gapRanking(i,"lower");
    cheaper+=low.filter(r=>r.gap>0).length;
    for(const r of ranked){
      const row=csv.find(x=>x.startsWith(r.area+","+size+","))!.split(",");
      assert.equal(Number(row[8]),r.gap);
      assert.equal(Number(row[9]),low.find(x=>x.area===r.area)?.gap);
    }
  }
  assert.equal(cheaper,75);
  assert.equal(gapRanking(2,"lower").filter(r=>r.gap>0).length,15);
  assert.equal(gapRanking(2,"mean")[0].gap,367.76);
});
test("rent below the cap, a smaller actual award and impossible inputs",()=>{
  assert.equal(rentGap(490,590)?.gap,0);
  assert.equal(rentGap(650,590)?.annual,720);
  assert.equal(rentGap(650,590,450)?.gap,200);
  assert.equal(rentGap(650,590,591),null);
  assert.equal(rentGap(-100,590),null);
});
test("percentage applies to tax alone, and unknown is not a freeze",()=>{
  for (const {slug} of councils) for(const band of BAND_LETTERS){
    assert.equal(taxScenario(slug,band,undefined).rise,null);
    assert.equal(taxScenario(slug,band,0).future,councilTaxByBand[slug][band]);
    assert.equal(taxScenario(slug,band,5).water,taxScenario(slug,band,0).water);
  }
  assert.equal(taxScenario("fife","D",5).rise,78.69);
  assert.equal(plans["dundee-city"].rate,undefined);
});
test("renting and buying both compare all areas using independent incomes",()=>{
  const opts={salary:30000, otherSalary:20000,single:false,band:"D",buy:false,size:2,deposit:20000,interest:5,years:25,monthlyCosts:300,extraIncome:0};
  const ranked=budgetRanking(opts);
  assert.equal(ranked.length,32);
  assert.ok(ranked.every((r,i)=>Number.isFinite(r.left)&&(!i||r.left<=ranked[i-1].left)));
  assert.equal(ranked.find(r=>r.slug==="fife")?.housing,885.65);
  const single=budgetRanking({...opts,single:true});
  assert.equal(single[0].net,budgetRanking({...opts,otherSalary:0})[0].net);
  assert.ok(Math.abs(single[0].tax-ranked.find(r=>r.slug===single[0].slug)!.tax*.75)<.01);
  assert.equal(budgetRanking({...opts,buy:true}).length,32);
  assert.equal(repayment(100000,100000,5,25),0);
  assert.equal(repayment(140000,20000,0,10),1000);
  assert.equal(repayment(220000,20000,5,25).toFixed(2),"1169.18");
});
