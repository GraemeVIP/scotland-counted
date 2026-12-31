import { test } from "node:test";
import assert from "node:assert/strict";
import { paymentGap, paymentDate } from "./paymentGap.ts";
import { compareElectricity } from "./winterCosts.ts";
import { creditByCouncil, studentQuestion, studentResult, creditStart, type Step, paymentAdvice, splitCredit, type Balance, type Method, type Result } from "./data/energyCredit.ts";
import { councils } from "./data/councils.ts";
import { calculate } from "./tax/engine.ts";
import { compareScottishPay } from "./tax/payComparison.ts";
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
});
test("£100 decisions distinguish exempt homes, reductions and unknown answers", () => {
  function follow(...answers: string[]) {
    let step: Step = creditStart;
    for (const answer of answers) {
      assert.ok("choices" in step);
      const choice: [string, Step] | undefined = step.choices.find(([label]) => label.startsWith(answer));
      assert.ok(choice, answer);
      step = choice[1];
    }
    assert.ok("verdict" in step);
    return step.verdict;
  }
  const bill = ["Main", "There"];
  const exempt = ["Main", "Exempt"];
  assert.equal(follow(...bill, "Band A"), "yes");
  assert.equal(follow(...bill, "Band E", "Yes"), "yes");
  assert.equal(follow(...bill, "Band E", "No"), "no");
  assert.equal(follow(...bill, "Band E", "I’m"), "check");
  assert.equal(follow(...bill, "I don’t", "Yes"), "yes");
  assert.equal(follow(...bill, "I don’t", "No"), "check");
  for (const why of ["Council", "Everyone was under", "Everyone was a care", "Everyone qualified"])
    assert.equal(follow(...exempt, why), "yes");
  assert.equal(follow(...exempt, "Another"), "check");
  assert.equal(follow(...exempt, "Only water", "Yes"), "yes");
  assert.equal(follow(...exempt, "Only water", "No"), "check");
  assert.equal(follow(...exempt, "The home", "Band A", "Neither"), "yes");
  assert.equal(follow(...exempt, "The home", "Band E"), "no");
  assert.equal(follow(...exempt, "The home", "Halls"), "check");
  assert.equal(follow("Second"), "no");
  assert.equal(follow("Empty", "It was exempt"), "yes");
  assert.equal(follow("Empty", "It was empty"), "no");
  assert.equal(follow("Main", "I’m"), "check");
  assert.equal(follow("Main", "Included"), "check");
  assert.equal(follow("Main", "A charge"), "no");
  assert.equal(follow("I moved"), "check");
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

test("the council, method and total balance determine payment advice", () => {
  const advice = (slug: string, method: Method, balance: Balance, kind?: Result["kind"]) =>
    paymentAdvice(creditByCouncil[slug], method, balance, kind).join(" ");
  assert.match(advice("east-ayrshire", "", "", "student"), /31 March 2027/);
  assert.match(advice("east-ayrshire", "ten", "paid", "reduction"), /April 2027/);
  assert.match(advice("east-ayrshire", "ten", "standard"), /January 2027/);
  assert.match(advice("east-ayrshire", "twelve", "standard"), /March 2027/);
  assert.match(advice("north-ayrshire", "twelve", "standard"), /split across/);
  assert.match(advice("south-lanarkshire", "ten", "low"), /bank account/);
  assert.match(advice("south-lanarkshire", "manual", "paid"), /write separately/);
  assert.match(advice("north-lanarkshire", "ten", "paid"), /directly into/);
  assert.match(advice("north-lanarkshire", "payroll", "standard"), /February or March/);
  assert.match(advice("north-lanarkshire", "manual", "low"), /31 July/);
  assert.match(advice("west-lothian", "", "standard"), /17 December/);
  assert.match(advice("west-lothian", "", "paid"), /5 January/);
  assert.match(advice("west-dunbartonshire", "", "", "exempt"), /01389 737444/);
  assert.match(advice("dundee-city", "", "", "exempt"), /paragraph 16/);
  assert.doesNotMatch(advice("dundee-city", "", "", "student"), /paragraph 16/);
  assert.match(advice("perth-and-kinross", "", "paid"), /January 2027/);
  assert.match(advice("fife", "", "water", "reduction"), /water and sewerage/);
  assert.match(advice("midlothian", "", "paid"), /couldn’t confirm/);
  for (const area of Object.values(creditByCouncil)) {
    assert.ok(area.note || area.phone || area.email);
    assert.ok(paymentAdvice(area, "", "", "exempt").length);
    assert.ok(paymentAdvice(area, "", "paid").length);
  }
});

test("remaining account credit uses whole pennies", () => {
  assert.deepEqual(splitCredit("60"), {cleared:60, credit:40});
  assert.deepEqual(splitCredit("99.99"), {cleared:99.99, credit:0.01});
  for (const invalid of ["", "0", "100", "1.234", "-1", "1e1", "NaN"]) assert.equal(splitCredit(invalid), null);
});

test("the latest notices replace early press dates and distinguish credits from refunds", () => {
  const glasgow = creditByCouncil["glasgow-city"];
  assert.match(glasgow.timing!, /31 January 2027/);
  assert.match(glasgow.note!, /SGEP/);
  assert.match(paymentAdvice(glasgow, "", "", "exempt").join(" "), /bank transfer/);
  assert.match(paymentAdvice(glasgow, "ten", "paid").join(" "), /2027\/28/);
  const east = creditByCouncil["east-renfrewshire"];
  assert.match(east.url, /article\/8251/);
  assert.match(east.timing!, /Credit added/);
  assert.match(paymentAdvice(east, "twelve", "standard").join(" "), /last Direct Debit/);
  assert.match(paymentAdvice(east, "", "low").join(" "), /2027\/28/);
  assert.match(paymentAdvice(east, "", "", "student").join(" "), /letter/);
  assert.match(creditByCouncil["dundee-city"].timing!, /Credit added/);
  assert.match(creditByCouncil.angus.url, /angus.gov.uk\/news/);
  for(const area of Object.values(creditByCouncil)) {
    assert.equal("report" in area, false);
    assert.doesNotMatch(JSON.stringify(area), /before Christmas/i);
  }
});

test("West Lothian water balances explain both dates without sending people round in circles", () => {
  const west = creditByCouncil["west-lothian"];
  const advice = paymentAdvice(west, "", "water", "water").join(" ");
  assert.match(advice, /17 December 2026/);
  assert.match(advice, /5 January 2027/);
  assert.doesNotMatch(advice, /choose|select/i);
  assert.match(paymentAdvice(west,"","low","water").join(" "), /5 January/);
  assert.match(paymentAdvice(west,"","standard","water").join(" "), /17 December/);
  assert.doesNotMatch(paymentAdvice(creditByCouncil["east-ayrshire"], "", "", "exempt").join(" "), /15 January/);
});

test("Student flats require a property check and council-specific exclusions", () => {
  const [[, restricted], [, ordinary], [, unsure]] = studentQuestion.choices;
  assert.equal(studentResult(restricted).verdict, "check");
  for (const [slug, area] of Object.entries(creditByCouncil)) {
    const excluded = ["glasgow-city","stirling","west-dunbartonshire"].includes(slug);
    assert.equal(studentResult(restricted,area).verdict, excluded ? "no" : "check", slug);
    assert.equal(studentResult(ordinary,area).verdict,"yes");
    assert.equal(studentResult(unsure,area).verdict,"check");
    assert.match(studentResult(unsure,area).reason,/HMO/);
  }
});
test("A typed pound sign is optional and invalid balances stay invalid", () => {
  for (const s of ["60", "£60", " £ 60.00 "]) assert.deepEqual(splitCredit(s),{cleared:60, credit:40});
  for (const s of ["£", "££60", "£0", "£100", "£1.256", "6£0"]) assert.equal(splitCredit(s),null);
});

test("the wage guides compare net pay using the Scottish bands for each year", () => {
  const pay = compareScottishPay(12.71 * 37.5 * 52, 13.21 * 37.5 * 52);
  assert.equal(pay.now.net.toFixed(2), "21404.11");
  assert.equal(pay.next.net.toFixed(2), "22107.50");
  assert.equal(pay.annualChange.toFixed(2), "703.39");
  assert.equal(pay.monthlyChange.toFixed(2), "58.62");
  assert.equal((pay.next.net - calculate(pay.next.gross, "scotland").net).toFixed(2), "1.39");
  assert.equal(compareScottishPay(10.85 * 20 * 52, 11.27 * 20 * 52).monthlyChange.toFixed(2), "36.40");
});

test("Western Isles distinguishes bills, paid accounts and eligible exemptions", () => {
  const area = creditByCouncil["na-h-eileanan-siar"];
  assert.match(area.url, /council-tax\/energy-payment$/);
  assert.match(area.timing!, /January 2027/);
  for (const method of ["ten", "twelve", "dd"] as const)
    assert.match(paymentAdvice(area, method, "standard").join(" "), /automatically/);
  assert.match(paymentAdvice(area, "manual", "standard").join(" "), /next one/);
  assert.match(paymentAdvice(area, "dd", "paid").join(" "), /2027\/28/);
  assert.match(paymentAdvice(area, "manual", "low").join(" "), /balance/);
  const exempt = paymentAdvice(area, "dd", "paid", "exempt").join(" ");
  assert.match(exempt, /separately/);
  assert.doesNotMatch(exempt, /January|Direct Debit/);
});
