"use client";

import { useState } from "react";

const format = (n: number) => n.toLocaleString("en-GB", { maximumFractionDigits: 1 });
const panel = "min-w-0 rounded-xl border border-[var(--rule)] bg-[var(--surface)] p-5 text-base leading-relaxed sm:p-6";
const link = "font-semibold text-[var(--action-text)] underline underline-offset-4";

// HL1 T1a and T3b (two years), T4b. PREVENT1 T1a, T13a and T15a. Local cells are rounded where indicated in the CSV.
const councils: [string, number, number, number, number, number, number, number | null, number, number][] = [
  ["Aberdeen City", 1747, 2126, 110, 190, 405, 2737, 735, 3015, 170],
  ["Aberdeenshire", 884, 932, 60, 60, 125, 505, 410, 570, 125],
  ["Angus", 684, 666, 20, 15, 40, 477, 435, 635, 55],
  ["Argyll & Bute", 458, 461, 20, 25, 40, 826, 620, 760, 135],
  ["Clackmannanshire", 647, 645, 20, 20, 40, 642, 0, 640, 5],
  ["Dumfries & Galloway", 1217, 1105, 55, 75, 165, 573, 365, 740, 175],
  ["Dundee City", 1638, 1510, 85, 60, 80, 761, 190, 745, 75],
  ["East Ayrshire", 848, 833, 30, 40, 70, 311, 200, 320, 75],
  ["East Dunbartonshire", 253, 277, 20, 20, 25, 66, 5, 65, 0],
  ["East Lothian", 729, 642, 35, 20, 45, 358, 15, 365, 40],
  ["East Renfrewshire", 442, 388, 35, 30, 75, 369, 115, 345, 70],
  ["Edinburgh", 3895, 4431, 205, 365, 590, 5930, 3860, 4505, 270],
  ["Eilean Siar", 139, 138, 0, 10, 25, 0, null, 0, 0],
  ["Falkirk", 1058, 1108, 30, 20, 20, 743, 270, 940, 95],
  ["Fife", 2651, 2642, 175, 155, 235, 919, 140, 825, 95],
  ["Glasgow City", 8477, 8027, 1050, 1260, 1135, 16148, 6760, 16240, 755],
  ["Highland", 1368, 1469, 90, 105, 185, 135, 120, 190, 60],
  ["Inverclyde", 413, 400, 20, 20, 30, 849, 0, 815, 60],
  ["Midlothian", 734, 664, 30, 35, 35, 748, 155, 745, 20],
  ["Moray", 512, 475, 55, 25, 35, 839, 680, 905, 55],
  ["North Ayrshire", 1184, 1071, 20, 20, 30, 1352, 255, 1350, 20],
  ["North Lanarkshire", 2188, 2135, 5, 0, 15, 3530, 1960, 3775, 600],
  ["Orkney", 114, 160, 5, 10, 15, 8, 10, 15, 0],
  ["Perth & Kinross", 861, 879, 45, 45, 110, 2242, 1415, 2370, 210],
  ["Renfrewshire", 1026, 1134, 20, 45, 60, 2565, 1575, 2440, 185],
  ["Scottish Borders", 762, 815, 15, 20, 60, 336, 240, 355, 25],
  ["Shetland", 108, 97, 5, 5, 5, 154, 135, 125, 10],
  ["South Ayrshire", 696, 751, 40, 55, 105, 1110, 400, 1095, 50],
  ["South Lanarkshire", 2698, 2643, 25, 25, 25, 2213, 1380, 2255, 205],
  ["Stirling", 685, 658, 50, 40, 75, 199, 85, 170, 20],
  ["West Dunbartonshire", 995, 1054, 30, 40, 100, 319, 90, 350, 35],
  ["West Lothian", 1135, 1107, 60, 95, 115, 433, 285, 515, 130],
];

export function CouncilHousing() {
  const [index, setIndex] = useState(15);
  const [name, previous, current, before, now, recent, approaches, advice, closed, unknown] = councils[index];
  const figures: [string, number | null][] = [
    ["Homelessness applications in 2024/25", previous],
    ["Homelessness applications in 2025/26", current],
    ["Slept rough the night before applying in 2024/25", before],
    ["Slept rough at some point in the three months before applying in 2025/26", recent],
  ];
  const prevention: [string, number | null][] = [
    ["Approaches to Housing Options", approaches],
    ["Information or signposting was the highest level of help recorded", advice],
    ["Cases closed during the year", closed],
    ["Of those closed, contact lost or outcome unknown", unknown],
  ];
  function list(values: typeof figures) {
    return (
      <dl className="mt-2 divide-y divide-[var(--rule)]">
        {values.map(([label, value]) => <div key={label} className="flex justify-between gap-4 py-3"><dt>{label}</dt><dd className="font-bold tabular-nums">{value === null ? "N/A" : format(value)}</dd></div>)}
      </dl>
    );
  }
  return (
    <section aria-label="Homelessness and prevention by council" className={`${panel} max-[390px]:px-3`}>
      <label className="block font-bold" htmlFor="housing-council">Choose a council</label>
      <select className="mt-2 w-full rounded-lg border border-[var(--ink-2)] bg-[var(--surface)] p-3 text-lg" id="housing-council" value={index} onChange={e => setIndex(+e.target.value)}>
        {councils.map(([area], i) => <option key={area} value={i}>{area}</option>)}
      </select>
      <div aria-live="polite" aria-atomic="true">
        <p className="mt-4 rounded-lg bg-[var(--action-tint)] p-4">
          <strong className="block text-3xl tabular-nums">{format(now)}</strong>
          {now === 0 ? "after rounding. This can hide a small number of reports of sleeping rough the night before applying." : "applications reporting that someone slept rough the night before they applied."} {name}, 2025/26.
        </p>
        {list(figures)}
        {now > recent && <p className="mb-4 font-semibold">The figure for one night is higher than the one for three months here. The council needs to check how it recorded the two answers.</p>}
        {name === "East Dunbartonshire" && <p className="mb-4">A change of computer system affected this council’s 2024/25 figures. Treat changes with care.</p>}
        <h3 className="mt-3 border-t border-[var(--rule)] pt-4 text-lg font-bold">Housing Options in 2025/26</h3>
        {name === "East Renfrewshire" && <p className="mt-2 font-semibold">These advice figures are from 2022/23. The government carried them forward because it had no new records.</p>}
        {name === "Eilean Siar" ? <p className="mt-2">No approaches were recorded in this return. It can’t tell us whether people got help elsewhere.</p> : list(prevention)}
      </div>
      <p className="mt-3">Local rough sleeping counts and most local advice figures are rounded to five. The two rough sleeping questions can cover the same people. Cases opened and cases closed can be different groups.</p>
      <details className="mt-5">
        <summary className="cursor-pointer font-bold">See all 32 councils</summary>
        <table className="mt-4 w-full text-left text-[15px] tabular-nums sm:text-base max-[390px]:[&_tr>:nth-child(2)]:hidden">
          <caption className="pb-3 text-left font-semibold">Applications reporting a night sleeping rough immediately before applying. Change since 2024/25, rounded counts.</caption>
          <thead><tr><th scope="col">Council</th>{["24/25", "25/26", "Change"].map(year => <th key={year} scope="col" className="pl-2 text-right">{year}</th>)}</tr></thead>
          <tbody className="divide-y divide-[var(--rule)]">
            {councils.map(([area, , , start, end]) => (
              <tr key={area} className={area === name ? "bg-[var(--action-tint)]" : ""}>
                <th scope="row" className="py-2 font-medium [overflow-wrap:anywhere] max-[390px]:max-w-36">{area}</th>
                <td className="pl-2 text-right">{format(start)}</td><td className="pl-2 text-right">{format(end)}</td>
                <td className="pl-2 text-right font-bold">{end > start ? "+" : ""}{format(end - start)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
      <a className={`mt-5 block ${link}`} href="/data/homelessness-prevention-councils.csv" download>Download the rough sleeping and prevention figures (CSV)</a>
      <a className={`mt-3 block ${link}`} href="/data/homelessness-scotland-councils.csv" download>Download the temporary housing and empty homes figures (CSV)</a>
    </section>
  );
}
