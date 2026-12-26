import { localDate } from "./binSchedule.ts";

export type CollectionDay = { date: string; bin: string };
export type LocalAnswer =
  | { kind: "choose"; label: string; choices: string[] }
  | { kind: "dates"; days: CollectionDay[]; links: CalendarLink[]; note?: string }
  | { kind: "council"; slug: string }
  | { kind: "error"; message: string };
export type CalendarLink = { title: string; href: string };

export function cleanText(html: string) {
  return html.replace(/<[^>]*>/g, " ").replace(/&(?:amp|#38);/gi, "&").replace(/&(?:apos|#39|#039|rsquo);/gi, "’")
    .replace(/&nbsp;/gi, " ").replace(/&quot;/gi, '"').replace(/\s+/g, " ").trim();
}

const months = "January February March April May June July August September October November December".split(" ");
export function dateKey(value: string, today: string) {
  const date = value.match(/\b(\d{1,2}) (January|February|March|April|May|June|July|August|September|October|November|December)(?: (20\d\d))?\b/);
  if (!date) return value.match(/^\d{4}-\d{2}-\d{2}(?:T|$)/)?.[0].slice(0, 10) ?? "";
  const month = months.indexOf(date[2]) + 1;
  if (!month) return "";
  const year = date[3] ?? today.slice(0, 4);
  const iso = [year, String(month).padStart(2, "0"), date[1].padStart(2, "0")].join("-");
  // A council may omit the year. Never project a past collection into next year.
  if (!date[3] && !value.includes(new Date(iso + "T12:00Z").toLocaleDateString("en-GB", {weekday:"long", timeZone:"UTC"}))) return "";
  return iso;
}

export function collectionRows(html: string, provider: string, today = localDate()) {
  const days: CollectionDay[] = [];
  function add(bin: string, date: string) {
    days.push({ bin: cleanText(bin), date: dateKey(cleanText(date), today) });
  }
  if (provider === "renfrewshire") {
    const json = html.match(/<script type="application\/json" id="collections-data">([\s\S]*?)<\/script>/)?.[1];
    if (json) {
      const schedule: Record<string, Record<string, {ShortName:string; ScheduledStart:string} | null>> = JSON.parse(json);
      for (const [date, entries] of Object.entries(schedule)) {
        for (const event of Object.values(entries)) {
          if (event?.ShortName && event.ScheduledStart.startsWith(date)) add(event.ShortName+" bin",date);
        }
      }
    }
  } else if (provider === "dumfries") {
    const range = cleanText(html).match(/(\w+) (20\d\d) to (\w+) (20\d\d)/);
    if (range) {
      const start = months.indexOf(range[1]);
      for (const section of html.split('class="waste-collection__month">').slice(1)) {
        const month = months.indexOf(section.match(/<h3>(\w+)<\/h3>/)?.[1] ?? "");
        if (month < 0 || start < 0) continue;
        const year = month < start ? range[4] : range[2];
        for (const row of section.matchAll(/class="waste-collection__day--day">(\d+)<\/span>\s*<span class="waste-collection__day--type">([^<]+)</g)) {
          add(row[2],row[1]+" "+months[month]+" "+year);
        }
      }
    }
  } else if (provider === "aberdeenshire" || provider === "southLanarkshire") {
    const south = provider === "southLanarkshire";
    const table = south ? html.split('id="bin-table"')[1]?.split("</table>")[0] ?? "" : html;
    for (const row of table.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/gi)) {
      const cells = [...row[1].matchAll(/<td\b[^>]*>([\s\S]*?)<\/td>/gi)];
      const date = cleanText(cells[south ? 2 : 0]?.[1] ?? "").match(/^(\d\d)\/(\d\d)\/(20\d\d)/);
      if (date && cells[1]) add(cells[1][1].split("</a>")[0],date[3]+"-"+date[2]+"-"+date[1]);
    }
  } else if (provider === "westDun") {
    for (const block of html.split('class="round-name">').slice(1)) {
      for (const m of block.matchAll(/class="date-string">([^<]+)</g)) add(cleanText(block.split("<")[0]).replace(/^(Blue|Green|Grey|Brown)$/i,"$1 bin"), m[1]);
    }
  } else if (provider === "moray") {
    for (const m of html.matchAll(/Your ([^<]+?) will be collected ([^<]+)\.<\/p>/gi)) add(m[1],m[2]);
  } else if (provider === "eastLothian") {
    for (const m of html.matchAll(/<li class="waste-collection__day">([\s\S]*?)<\/li>/g)) {
      const bin = m[1].match(/class="waste-collection__day--type">([\s\S]*?)<\/span>/)?.[1];
      const date = m[1].match(/datetime="([\d-]+)"/)?.[1];
      if (bin && date) add(bin,date);
    }
  } else if (provider === "glasgow") {
    for (const m of html.matchAll(/<td title="([^"]+)" class="CalendarDayStyle"[^>]*>([\s\S]*?)<\/td>/g)) {
      for (const b of m[2].matchAll(/\/Bins\/(?:cal_)?(green|blue|purple|grey|brown|food)\.png/gi)) add(b[1] + " bin",m[1]);
    }
  } else {
    for (const row of html.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/gi)) {
      const cells = Array.from(row[1].matchAll(/<t[dh]\b[^>]*>([\s\S]*?)<\/t[dh]>/gi), cell => cleanText(cell[1]));
      if (cells.length !== 2 || !cells[0] || /\d/.test(cells[0])) continue;
      if (provider === "clacks" && !row[1].includes("wc-bin-name")) continue;
      if (provider === "eastDun" && !row[1].includes('class="days"')) continue;
      if (provider === "argyll" && !/\b(?:Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)\b/.test(cells[1])) continue;
      add(cells[0],cells[1]);
    }
  }
  return validDays(days,today);
}

export function validDays(days: CollectionDay[], today = localDate()) {
  const result = new Map<string, CollectionDay>();
  for (const {bin,date} of days) {
    if (!bin || bin.length > 95 || /[\r\n]/.test(bin) || !/^\d{4}-\d{2}-\d{2}$/.test(date) || date < today) continue;
    const time = Date.parse(date);
    if (!Number.isFinite(time) || time - Date.parse(today) > 370 * 86400000 || new Date(time).toISOString().slice(0,10) !== date) continue;
    result.set(date + bin, { bin, date });
  }
  return [...result.values()].sort((a,b) => a.date.localeCompare(b.date));
}

export function localCalendar(days: CollectionDay[], slug: string) {
  const stamp = new Date().toISOString().replace(/[-:]/g,"").split(".")[0]+"Z";
  const unique = new Map<string, CollectionDay>();
  for (const item of days) {
    // Fife's festive change moves Friday 1 January 2027 collections to Sunday 3 January 2027; never shift already-adjusted dates twice.
    const date = slug === "fife" && item.date === "2027-01-01" ? "2027-01-03" : item.date;
    unique.set(date + item.bin, { bin: item.bin, date });
  }
  const events = [...unique.values()].sort((a,b) => a.date.localeCompare(b.date)).flatMap(({bin,date}) => {
    const label = bin.replace(/[\\;,]/g, "\\$&");
    return ["BEGIN:VEVENT","UID:"+slug+"-"+date+"-"+encodeURIComponent(bin)+"@scotlandcounted.org.uk",
      "DTSTAMP:"+stamp,"DTSTART;VALUE=DATE:"+date.replaceAll("-",""),"SUMMARY:"+label+" collection",
      "BEGIN:VALARM","ACTION:DISPLAY","TRIGGER:-PT5H","DESCRIPTION:Put out "+label,"END:VALARM","END:VEVENT"];
  });
  return ["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Scotland Counted//Bin dates//EN",...events,"END:VCALENDAR",""].join("\r\n");
}

export function glasgowPrint(html: string, year: number, today = localDate()) {
  const days: CollectionDay[] = [];
  if (!html.includes('id="Year">'+year+"<")) return [];
  for (const month of html.split('id="printFooter"')[0].split(/<table id="(?=[A-Za-z]+_Calendar")/).slice(1)) {
    const index = months.indexOf(month.split("_Calendar")[0])+1;
    if (!index) continue;
    for (const cell of month.split('class="calendar-day"').slice(1)) {
      const day = cell.match(/colspan="2">(\d+)<\/td>/)?.[1];
      if (!day) continue;
      const date = year+"-"+String(index).padStart(2,"0")+"-"+day.padStart(2,"0");
      for (const m of cell.split("</table>")[0].matchAll(/\/Bins\/cal_([a-z]+)\.png/gi)) {
        days.push({date,bin:m[1][0].toUpperCase()+m[1].slice(1).toLowerCase()+" bin"});
      }
    }
  }
  return validDays(days,today);
}
