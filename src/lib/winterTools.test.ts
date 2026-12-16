import { test } from "node:test";
import assert from "node:assert/strict";
import { paymentGap, paymentDate } from "./paymentGap.ts";
import { compareElectricity } from "./winterCosts.ts";
import { creditByCouncil, creditCheck } from "./data/energyCredit.ts";
import { councils } from "./data/councils.ts";
import { calculate } from "./tax/engine.ts";
import { universityEntry } from "./data/universityEntry.ts";

test("early payments, including consecutive early weekly payments, keep their original cycle", () => {
  for (const [day, gap] of [[24,29],[25,30],[28,33],[32,29],[35,32]]) {
    assert.equal(paymentGap(Date.UTC(2026,11,day), 4).gap, gap);
  }
  const due = Date.UTC(2026,11,28);
  assert.equal(paymentDate(paymentGap(due,4).next), "Monday 25 January 2027");
  assert.equal(paymentGap(due,1).gap, 8);
  assert.equal(paymentGap(due,4,true).gap,28);
  assert.throws(() => paymentGap(Date.UTC(2026,11,26),4));
});
test("the tracker covers each council once and does not infer a band from a postcode", () => {
  assert.deepEqual(Object.keys(creditByCouncil).sort(),councils.map(c=>c.slug).sort());
  assert.equal(Object.keys(creditByCouncil).length,32);
  for (const c of Object.values(creditByCouncil)) assert.equal(new URL(c.url).protocol,"https:");
  assert.match(creditCheck("D","","main"),/covered/);
  assert.match(creditCheck("E","yes","main"),/covered/);
  assert.match(creditCheck("E","no","main"),/only covers/);
  assert.match(creditCheck("H","","main"),/Check your bill/);
  assert.match(creditCheck("A","","other"),/Check with/);
  assert.match(creditCheck("","","main"),/Choose/);
});
test("electricity includes 31 daily charges only for a home", () => {
  const heater = compareElectricity(124,"south","debit",false);
  assert.equal(heater.change.toFixed(2),"8.01");
  assert.equal(compareElectricity(0,"north","prepay",true).january.total.toFixed(2),"17.07");
  assert.equal(compareElectricity(250,"south","credit",true).january.total.toFixed(2),"107.69");
  assert.throws(()=>compareElectricity(-2,"north","debit",true));
});
test("draft thresholds leave current calculations intact", () => {
  for(const [pay,difference] of [[12570,0],[16676,1.39],[25759.5,1.39],[30117,7.3],[43663,7.3],[125141,7.3]]) {
    const current=calculate(pay,"scotland");
    const draft=calculate(pay,"scotland",{draft2027:true});
    assert.equal((draft.net-current.net).toFixed(2),difference.toFixed(2));
    assert.equal(draft.ni.total,current.ni.total);
    assert.equal(calculate(pay,"ruk",{draft2027:true}).net,calculate(pay,"ruk").net);
  }
});
test("university guide links to distinct sources", () => {
  assert.equal(new Set(universityEntry.map(u=>u.name)).size,18);
  for (const u of universityEntry) assert.match(new URL(u.url).hostname,/\.ac\.uk$/);
});
