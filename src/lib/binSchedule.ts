export const binColours = ["Blue", "Purple", "Brown", "Grey"] as const;
export type Colour = typeof binColours[number];
export type Collection = { date: string; colour: Colour; moved?: boolean };
export type Street = { id: number; name: string; place: string };
export type Schedule = { street: Street; arran: boolean; days: Collection[]; calendar: string | null; until: string };
export type BinRequest = { query: string; street?: number } | { street: number; query?: string };
export type BinResult =
  | { kind: "streets"; streets: Street[]; more: boolean }
  | { kind: "postcode"; street: Street; postcodes: string[] }
  | { kind: "addresses"; street: Street; addresses: { label: string; round: number }[]; rounds: Schedule[] }
  | { kind: "schedule"; schedule: Schedule }
  | { kind: "error"; message: string };

export const binPage = "/north-ayrshire-bin-collection";
export const councilCalendar = "https://www.north-ayrshire.gov.uk/bins-litter-and-recycling/bin-collection-days";
export const alerts = "https://www.north-ayrshire.gov.uk/service-alerts";
export const handoffKey = "sc-bin-guide";
export const periodEnd = "2027-12-01";
const dayMs = 86400000;
export function localDate(now = new Date()) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/London", year: "numeric", month: "2-digit", day: "2-digit" }).format(now);
}
export function binDate(value: string, long = false) {
  return new Date(value + "T12:00:00Z").toLocaleDateString("en-GB", {
    timeZone: "Europe/London", weekday: long ? "long" : "short", day: "numeric", month: long ? "long" : "short",
  }).replace(",", "");
}
export function shiftDay(value: string, offset: number) {
  return new Date(Date.parse(value) + dayMs * offset).toISOString().slice(0, 10);
}

// The council publishes changes separately from its rolling dates. Check the
// previous occurrence too, since a postponed collection may still be ahead.
const islandMoves = new Set(["2026-12-28","2026-12-29","2026-12-30","2027-01-04","2027-01-05","2027-01-06"]);
function adjusted(date: string, colour: Colour, arran: boolean) {
  if (arran) return islandMoves.has(date) ? shiftDay(date, 1) : date;
  if (colour === "Brown") return date >= "2026-12-25" && date <= "2027-01-10" ? null : date;
  return date === "2026-12-25" || date === "2027-01-01" ? shiftDay(date, 2) : date;
}

export type Round = {
  CALENDAR: string; COLLECTION_DAY: string; BROWN_DAY: string | null; ELEC_CALENDAR: string | null;
} & Partial<Record<`${Uppercase<Colour>}_DATE`, number | null>>;

const iso = (s: string) => s.slice(0,4) + "-" + s.slice(4,6) + "-" + s.slice(6,8);
const sortDays = (a: Collection, b: Collection) => a.date.localeCompare(b.date) || a.colour.localeCompare(b.colour);

// Only expand the council's weekly VEVENTs and single holiday replacements.
// Ignore alarms, tree recycling notices and other non-collection entries.
export function fromCalendar(text: string, today: string) {
  const events = text.replace(/\r?\n[ \t]/g, "").replaceAll("\r", "").split("BEGIN:VEVENT").slice(1);
  const result = new Map<string, Collection>();
  for (const block of events) {
    const fields = block.split(/BEGIN:VALARM|END:VEVENT/)[0];
    const name = fields.match(/^SUMMARY:(Blue|Brown|Grey|Purple) bin (?:Christmas |NewYear )?collection day\s*$/im)?.[1];
    const colour = binColours.find(c => c.toLowerCase() === name?.toLowerCase());
    const start = fields.match(/^DTSTART[^:]*:(\d{8})/m)?.[1];
    if (!start || !colour) continue;
    const rule = fields.match(/^RRULE:(.*)/m)?.[1];
    const step = Number(rule?.match(/INTERVAL=(\d+)/)?.[1]) * 7;
    const end = rule?.match(/UNTIL=(\d{8})/)?.[1];
    if (rule && (!end || ![14,21].includes(step) || !rule.startsWith("FREQ=WEEKLY"))) continue;
    const exceptions = new Set([...fields.matchAll(/^EXDATE[^:]*:(.*)/gm)].flatMap(m =>
      m[1].split(",").map(iso)));
    const limit = end ? iso(end) : iso(start);
    for (let date = iso(start); date <= limit && date <= periodEnd; date = shiftDay(date, step || 1)) {
      if (date >= today && !exceptions.has(date)) {
        result.set(date + colour, { date, colour, ...(!rule && { moved: true }) });
      }
    }
  }
  return [...result.values()].sort(sortDays);
}

export function fromRound(row: Round, today: string) {
  const arran = row.CALENDAR === "Arran";
  const result: Collection[] = [];
  for (const colour of binColours) {
    if (arran && (colour === "Brown" || colour === "Purple")) continue;
    const anchor = row[`${colour.toUpperCase()}_DATE` as keyof Round];
    if (typeof anchor !== "number" || !anchor) continue;
    const cycle = arran || colour === "Brown" ? 14 : 21;
    const day = new Date(anchor).toISOString().slice(0,10);
    const expected = colour === "Brown" ? row.BROWN_DAY : row.COLLECTION_DAY;
    if (new Date(day).toLocaleDateString("en-GB", { weekday:"long", timeZone:"UTC" }) !== expected) return [];
    let date = shiftDay(day, Math.floor((Date.parse(today) - anchor) / dayMs / cycle) * cycle);
    for (; date <= periodEnd; date = shiftDay(date,cycle)) {
      const actual = adjusted(date, colour, arran);
      if (actual && actual >= today && actual <= periodEnd) result.push({colour,date:actual,...(date !== actual && {moved:true})});
    }
  }
  return result.sort(sortDays);
}

export function calendarFile(schedule: Schedule) {
  const events = schedule.days.flatMap(({date,colour}) => [
    "BEGIN:VEVENT", "UID:na-" + schedule.street.id + "-" + colour + "-" + date + "@scotlandcounted.org.uk",
    "DTSTAMP:" + new Date().toISOString().replace(/[-:]/g,"").slice(0,15) + "Z",
    "DTSTART;VALUE=DATE:" + date.replaceAll("-",""),
    "DTEND;VALUE=DATE:" + shiftDay(date,1).replaceAll("-",""),
    "SUMMARY:" + colour + " bin out by 7am", "TRANSP:TRANSPARENT",
    "BEGIN:VALARM","ACTION:DISPLAY","TRIGGER:-PT5H","DESCRIPTION:Put out the " + colour.toLowerCase() + " bin","END:VALARM","END:VEVENT",
  ]);
  return ["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Scotland Counted//North Ayrshire bins//EN","CALSCALE:GREGORIAN",...events,"END:VCALENDAR",""].join("\r\n");
}
