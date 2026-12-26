import test from "node:test";
import assert from "node:assert/strict";
import { calendarFile, fromCalendar, fromRound, localDate, type Round } from "./binSchedule.ts";

const mainland:Round={
  CALENDAR:"3B", COLLECTION_DAY:"Thursday",BROWN_DAY:"Wednesday",ELEC_CALENDAR:null,
  BLUE_DATE: Date.UTC(2027,0,14), PURPLE_DATE:Date.UTC(2026,11,31), GREY_DATE:Date.UTC(2027,0,7), BROWN_DATE:Date.UTC(2027,0,6)
};
test("the calendar omits the festive brown pause and shows three weekly recycling",()=>{
  const days=fromRound(mainland,"2026-12-26");
  assert.deepEqual(days.slice(0,4).map(d=>d.date),["2026-12-31","2027-01-07","2027-01-14","2027-01-20"]);
  assert.equal(days[3].colour,"Brown");
  assert.equal(fromRound(mainland,"2027-12-02").length,0);
});
test("Arran uses the island changes and has two bin types",()=>{
  const dates=fromRound({CALENDAR:"Arran",COLLECTION_DAY:"Tuesday",BROWN_DAY:null,ELEC_CALENDAR:null,
    BLUE_DATE:Date.UTC(2027,0,5),GREY_DATE:Date.UTC(2026,11,29)},"2026-12-26");
  assert.deepEqual(dates.slice(0,3).map(d=>d.date),["2026-12-30","2027-01-06","2027-01-12"]);
  assert.equal(dates[0].moved,true);
  assert.equal(new Set(dates.map(d=>d.colour)).size,2);
});
test("an already advanced Friday anchor still includes the postponed Sunday",()=>{
  const days=fromRound({...mainland,COLLECTION_DAY:"Friday",BLUE_DATE:Date.UTC(2027,0,15),
    PURPLE_DATE:Date.UTC(2027,0,1),GREY_DATE:Date.UTC(2027,0,8)},"2026-12-26");
  assert.deepEqual(days.slice(0,2).map(d=>d.date),["2026-12-27","2027-01-03"]);
});
test("official calendar reads exceptions, special events and skips reminder text",()=>{
 const rows=fromCalendar([
   "BEGIN:VCALENDAR","BEGIN:VEVENT","DTSTART;TZID=Europe/London:20261204T070000",
   "RRULE:FREQ=WEEKLY;INTERVAL=3;BYDAY=FR;UNTIL=20270131T000000Z",
   "EXDATE:20261225T070000,2027"," 0101T070000","SUMMARY:Blue bin collection day","END:VEVENT",
   "BEGIN:VEVENT","DTSTART;TZID=Europe/London:20261227T070000","SUMMARY:Blue bin Christmas collection day","END:VEVENT",
   "BEGIN:VEVENT","DTSTART;TZID=Europe/London:20261228T070000","SUMMARY:Download your new bin collection calendar","END:VEVENT","END:VCALENDAR"
 ].join("\r\n"),"2026-12-20");
 assert.deepEqual(rows,[{date:"2026-12-27",colour:"Blue",moved:true},{date:"2027-01-15",colour:"Blue"}]);
});
test("use the Scottish date through summer time, and keep house details off reminders",()=>{
 assert.equal(localDate(new Date("2027-06-02T23:30:00Z")),"2027-06-03");
 const ics=calendarFile({street:{id:48600371,name:"Cambusdoon Place",place:"Kilwinning"},arran:false,days:fromRound(mainland,"2026-12-26"),calendar:null,until:"2027-12-01"});
 assert.ok(ics.includes("DTSTART;VALUE=DATE:20261231\r\nDTEND;VALUE=DATE:20270101"));
 assert.ok(ics.includes("TRIGGER:-PT5H"));
 assert.ok(!ics.includes("Cambusdoon Place"));
});
