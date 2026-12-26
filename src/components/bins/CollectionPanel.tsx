"use client";

import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import { binDate } from "@/lib/binSchedule";
import type { CalendarLink, CollectionDay } from "@/lib/councilDates";
import s from "./collection.module.css";
import { BinIcon } from "./BinArtwork";

const colours = {
  purple: "#a962f6", blue: "#3788f8", grey: "#8d9baf", brown: "#bb7947",
  green: "#18ab79", red: "#e84551", burgundy: "#ae426a", yellow: "#eeb838",
  orange: "#f17a30", black: "#435167", silver: "#b3becf",
};

function tone(name: string) {
  const colour = Object.keys(colours).find(key => new RegExp("\\b"+key+"\\b","i").test(name));
  return colour ? colours[colour as keyof typeof colours] : "#6187be";
}

function baseBinName(name: string) {
  return name.split(" · ")[0].trim();
}

function weekdayName(iso: string) {
  return new Date(iso + "T12:00:00Z").toLocaleDateString("en-GB", { weekday: "long", timeZone: "UTC" });
}

function mode<T>(values: T[]): T | null {
  if (!values.length) return null;
  const counts = new Map<T, number>();
  for (const v of values) counts.set(v, (counts.get(v) ?? 0) + 1);
  let best: T | null = null;
  let bestCount = 0;
  for (const [v, count] of counts) {
    if (count > bestCount) { best = v; bestCount = count; }
  }
  return best;
}

type BinSummary = {
  bin: string;
  nextDate: string;
  pattern: string | null;
};

function summariseSchedule(days: CollectionDay[]): BinSummary[] {
  const grouped = new Map<string, string[]>();
  for (const d of days) {
    const name = baseBinName(d.bin);
    const list = grouped.get(name) ?? [];
    if (!list.includes(d.date)) list.push(d.date);
    grouped.set(name, list);
  }

  const summaries: BinSummary[] = [];
  for (const [bin, rawDates] of grouped) {
    const dates = [...rawDates].sort();
    const gaps: number[] = [];
    for (let i = 1; i < dates.length; i++) {
      const diff = Math.round((Date.parse(dates[i] + "T12:00:00Z") - Date.parse(dates[i - 1] + "T12:00:00Z")) / 86400000);
      if (diff === 7 || diff === 14 || diff === 21 || diff === 28) gaps.push(diff);
    }
    const regularGap = mode(gaps);
    const dayName = mode(dates.map(weekdayName));
    let pattern: string | null = null;
    if (regularGap && dayName) {
      const weeks = regularGap / 7;
      pattern = weeks === 1 ? `Every ${dayName}` : `Every ${weeks} weeks on ${dayName}`;
    }
    summaries.push({ bin, nextDate: dates[0], pattern });
  }
  return summaries.sort((a, b) => a.nextDate.localeCompare(b.nextDate));
}

const paths = {
  calendar:"M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7q0-2 2-2ZM7 3v4m10-4v4M3 10h18m-14 5h2m4 0h2",
  guide:"M5 3h10l4 4v14H5zM14 3v5h5M9 12h6m-6 4h4",
  pin:"M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",
};
function Icon({name}:{name:keyof typeof paths}) {
  return <svg width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" aria-hidden="true"><path d={paths[name]}/></svg>;
}

type Props = {
  days: CollectionDay[];
  street?: string;
  detail?: string;
  deadline?: string;
  holiday?: boolean;
  save?: () => void;
  change?: () => void;
  guide?: {href:string; prepare:() => void};
  calendar?: string;
  links?: CalendarLink[];
  showAll?: boolean;
  share?: ReactNode;
};

export function CollectionPanel({days,street,detail,deadline,holiday,change,guide,calendar,links=[],share,save,showAll}:Props){
  const first = days[0];
  const next = days.filter(d=>d.date===first.date);
  const bins = next.map(d=>baseBinName(d.bin)).join(" + ");
  const schedule = summariseSchedule(days);
  const thisYear = String(new Date().getUTCFullYear());

  return <div className={s.panel} data-bin-result="" style={{"--bin":tone(first.bin)} as CSSProperties}>
    {street && <div className={s.location}>
      <span><Icon name="pin"/>{street}</span>
      {change && <button type="button" onClick={change}>Change street</button>}
    </div>}
    <div className={s.grid}>
      <div className={s.lead}>
        <div className={s.art}><BinIcon name={baseBinName(first.bin)}/></div>
        <div className={s.when}>
          <span className={s.label}>{holiday?"Holiday collection":"Next collection"}</span>
          <h3>{bins}</h3>
          <p><time dateTime={first.date}>{binDate(first.date,true)}</time>{deadline && <span> · {deadline}</span>}</p>
          {detail && <p className={s.detail}>{detail}</p>}
        </div>
      </div>
      {schedule.length > 0 && <div className={s.next}>
        <span className={s.label}>Your bin days</span>
        <ol>
          {schedule.map(item => (
            <li key={item.bin}>
              <i style={{background:tone(item.bin)}} aria-hidden="true"/>
              <div className={s.binMeta}>
                <span>{item.bin}</span>
                {item.pattern && <small>{item.pattern}</small>}
              </div>
              <time dateTime={item.nextDate}>
                {binDate(item.nextDate)}{item.nextDate.slice(0,4)!==thisYear ? " "+item.nextDate.slice(0,4) : ""}
              </time>
            </li>
          ))}
        </ol>
      </div>}
    </div>
    <div className={s.actions}>
      {calendar && <Link className={s.main} href={calendar} prefetch={false}><Icon name="calendar"/>Full bin guide</Link>}
      {showAll && save && <button type="button" onClick={save} className={s.main}><Icon name="calendar"/>Download calendar (.ics)</button>}
      {guide && <Link className={!calendar && !(showAll && save) ? s.main : undefined} href={guide.href} prefetch={false} onClick={guide.prepare}><Icon name="guide"/>Put on a printable guide</Link>}
      {links.map(link=><a key={link.href} href={link.href} rel="noreferrer" target="_blank">{link.title} ↗</a>)}
      {!street && change && <button className={s.change} type="button" onClick={change}>New search</button>}
    </div>
    {share}
  </div>;
}
