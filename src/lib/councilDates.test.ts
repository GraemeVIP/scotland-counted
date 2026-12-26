import {test} from "node:test";
import assert from "node:assert/strict";
import {collectionRows, glasgowPrint, localCalendar, validDays} from "./councilDates.ts";

const today = "2026-12-26";

test("relative day counts do not mask the date, and repeated rows are deduplicated", () => {
  const row = '<tr><td>Grey bin</td><td><strong class="days">4 days</strong> Wednesday, 30 December 2026</td></tr>';
  assert.deepEqual(collectionRows(row.repeat(2),"eastDun",today),[{date:"2026-12-30",bin:"Grey bin"}]);
});

test("a Glasgow calendar uses its printed year and ignores the legend", () => {
  const html = '<div id="Year">2027</div><table id="January_Calendar"><td class="calendar-day"><table><td colspan="2">7</td><img src="../Images/Bins/cal_Blue.png"></table></td></table><div id="printFooter"><img src="../Images/Bins/cal_Grey.png"></div>';
  assert.deepEqual(glasgowPrint(html,2027,today),[{date:"2027-01-07",bin:"Blue bin"}]);
  assert.deepEqual(glasgowPrint(html,2026,today),[]);
});

test("ignore past, impossible and unscheduled dates", () => {
  const rows = ["2026-12-24","2027-02-30","2027-01-02",""].map(date=>({bin:"Food",date}));
  assert.deepEqual(validDays(rows,today),[rows[2]]);
  const html = '<script type="application/json" id="collections-data">{"2027-01-04":{"A":null,"B":{"ShortName":"Blue","ScheduledStart":"2027-01-04T07:00:00"}}}</script>';
  assert.deepEqual(collectionRows(html,"renfrewshire",today),[{bin:"Blue bin",date:"2027-01-04"}]);
});

test("calendar reminders cover only confirmed dates", () => {
  const file = localCalendar([{bin:"Food",date:"2027-01-07"}],"falkirk");
  assert.match(file,/DTSTART;VALUE=DATE:20270107/);
  assert.match(file,/TRIGGER:-PT5H/);
  assert.doesNotMatch(file,/RRULE/);
});

test("Fife calendar moves 1 January 2027 to 3 January without double-shifting adjusted dates", () => {
  const shifted = localCalendar([{bin:"Blue bin",date:"2027-01-01"}],"fife");
  assert.match(shifted,/DTSTART;VALUE=DATE:20270103/);
  assert.doesNotMatch(shifted,/DTSTART;VALUE=DATE:20270101/);
  const alreadyAdjusted = localCalendar([{bin:"Blue bin",date:"2027-01-01"},{bin:"Blue bin",date:"2027-01-03"}],"fife");
  assert.equal(alreadyAdjusted.split("BEGIN:VEVENT").length-1,1);
  assert.match(alreadyAdjusted,/DTSTART;VALUE=DATE:20270103/);
});
