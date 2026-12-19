import { sourcesById } from "@/lib/data/sources";

type Board = [name: string, deaths: number, cases: number];
type Group = { tab: string; title: string; boards: Board[]; page: number };

// Appendix I, PDF pages 185 and 186. The separate volume column uses a
// different measure. All the denominators here are for 90 day mortality.
const groups: Group[] = [
  {
    tab: "Pancreas group",
    title: "Pancreas, first part of the small bowel and lower bile duct",
    page: 185,
    boards: [
      ["Grampian", 14, 79], ["Greater Glasgow and Clyde", 11, 243],
      ["Highland", 2, 53], ["Lothian", 8, 267], ["Tayside", 1, 47],
    ],
  },
  {
    tab: "Gullet",
    title: "Gullet cancer (oesophageal cancer)",
    page: 185,
    boards: [
      ["Tayside", 10, 96], ["Grampian", 7, 96], ["Lanarkshire", 4, 77],
      ["Greater Glasgow and Clyde", 11, 306], ["Highland", 2, 61],
      ["Ayrshire and Arran", 1, 50], ["Lothian", 8, 428], ["Western Isles", 0, 1],
    ],
  },
  {
    tab: "Stomach",
    title: "Stomach cancer (gastric cancer)",
    page: 186,
    boards: [
      ["Tayside", 3, 36], ["Highland", 2, 30], ["Grampian", 1, 39],
      ["Greater Glasgow and Clyde", 3, 121], ["Lothian", 1, 121],
      ["Ayrshire and Arran", 0, 20], ["Lanarkshire", 0, 31],
      ["Dumfries and Galloway", 0, 4], ["Fife", 0, 6],
    ],
  },
];

const rate = (deaths: number, cases: number) => (100 * deaths / cases).toFixed(1) + "%";
// Both board charts use a fixed scale of 0 to 20 percentage points.
const barWidth = (deaths: number, cases: number) => (100 * deaths / cases / 20) * 100 + "%";
const source = sourcesById["hpb-emails"].url;
const link = "font-semibold text-[var(--action-text)] underline underline-offset-4";
const frame = "rounded-2xl border border-[var(--rule)] bg-[var(--surface)] p-4 sm:p-6 text-[var(--ink)]";
const titleClass = "text-[22px] font-bold leading-tight tracking-tight";
const sub = "mt-2 text-base leading-relaxed text-[var(--ink-2)]";

function total(rows: Board[], name: string): Board {
  return [name, rows.reduce((sum, r) => sum + r[1], 0), rows.reduce((sum, r) => sum + r[2], 0)];
}

export function GrampianComparison() {
  const grampian = groups[0].boards[0];
  const rest = total(groups[0].boards.slice(1), "Rest of Scotland");
  return (
    <figure className="rounded-2xl bg-[var(--deep)] p-5 text-white sm:p-7">
      <figcaption className={titleClass}>Grampian’s share of Scotland’s cases and deaths</figcaption>
      <p className="mt-2 text-base leading-relaxed text-[#d2e1fa]">Scotland, 2016 to 2024 · Cancer of the pancreas, the first part of the small bowel or the lower bile duct</p>
      <div className="my-5 grid grid-cols-2 gap-4 border-y border-[#455879] py-5">
        <div><strong className="text-3xl text-[#a4ceff] sm:text-5xl">{rate(grampian[2], grampian[2] + rest[2])}</strong><p className="mt-2 text-base">of cases<br />79 of 689</p></div>
        <div><strong className="text-3xl text-[#ffcb70] sm:text-5xl">{rate(grampian[1], grampian[1] + rest[1])}</strong><p className="mt-2 text-base">of deaths within 90 days<br />14 of 36</p></div>
      </div>
      <p className="text-xl font-bold">How many died within 90 days in each group?</p>
      <div className="my-6 space-y-5">
        {[grampian, rest].map(([name, deaths, cases], i) => (
          <div key={name}>
            <div className="flex flex-wrap items-end justify-between gap-2">
              <div>
                <p className="text-lg font-bold">{name}</p>
                <p className="text-base text-[#d2e1fa]">{deaths} deaths in {cases} cases</p>
              </div>
              <strong className="text-3xl tracking-tight tabular-nums sm:text-4xl" style={{ color: i ? "#a4ceff" : "#ffcb70" }}>{rate(deaths, cases)}</strong>
            </div>
            <div aria-hidden="true" className="mt-2.5 h-5 overflow-hidden rounded-sm bg-[#273857]">
              <div className="h-full" style={{ width: barWidth(deaths, cases), background: i ? "#8dbfff" : "#ffbe52" }} />
            </div>
          </div>
        ))}
        <div aria-hidden="true" className="flex justify-between text-base text-[#d2e1fa]">{[0,5,10,15,20].map(t => <span key={t}>{t}%</span>)}</div>
      </div>
      <p className="border-t border-[#455879] pt-4 text-base leading-relaxed text-[#d2e1fa]">These figures count deaths from any cause. Patients’ health and how far their cancer had spread could differ between hospitals.</p>
      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-base font-semibold text-white">
        <a href={source + "#page=185"} className="underline underline-offset-4">Original figures on page 185</a>
        <a href="/images/editorial/grampian-cancer-surgery-90-days.png" download className="underline underline-offset-4">Save this chart (PNG)</a>
      </div>
    </figure>
  );
}

// The national paper reports regional rates separately on page 182.
const regions = [
  { region: "North", gullet: 7.5, stomach: 5.7 },
  { region: "West", gullet: 3.7, stomach: 1.7 },
  { region: "South East", gullet: 1.9, stomach: 0.8 },
];

export function RegionalRates() {
  return (
    <figure className={frame}>
      <figcaption className={titleClass}>Deaths within 90 days, by region</figcaption>
      <p className={sub}>Cancer surgery, 2016 to 2024. Both charts run from 0% to 10%.</p>
      {(["gullet", "stomach"] as const).map(type => (
        <div key={type} className="mt-6 space-y-3">
          <p className="text-lg font-bold">{type === "gullet" ? "Gullet cancer" : "Stomach cancer"}</p>
          {regions.map((row, i) => (
            <div key={row.region} className="grid grid-cols-[5.5rem_minmax(0,1fr)_3.2rem] items-center gap-2 text-base sm:gap-4">
              <span>{row.region}</span>
              <div aria-hidden="true" className="h-4 rounded-sm bg-[var(--grid)]">
                <div className="h-full rounded-sm" style={{ width: row[type] * 10 + "%", background: i ? "var(--muted)" : "var(--action-text)" }} />
              </div>
              <strong className="text-right tabular-nums">{row[type].toFixed(1)}%</strong>
            </div>
          ))}
        </div>
      ))}
      <p className="mt-6 text-base"><a className={link} href={source + "#page=182"}>Read the regional comparison on page 182</a></p>
    </figure>
  );
}

const csv = [
  "Period,Cancer group,NHS board of surgery,Deaths within 90 days,Cases assessed,Death rate,PDF page",
  ...groups.flatMap(group => group.boards.map(([name, deaths, cases]) =>
    `2016 to 2024,"${group.title}","${name}",${deaths},${cases},${rate(deaths, cases)},${group.page}`)),
].join("\r\n");

export function BoardRates() {
  return (
    <div className={frame}>
      <fieldset className="min-w-0">
        <legend className={titleClass}>Deaths within 90 days of cancer surgery</legend>
        <p className={sub}>Choose an operation to see the figures for 2016 to 2024.</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {groups.map(({ tab, title, boards, page }, i) => {
            const [, allDeaths, allCases] = total(boards, "Scotland");
            return (
              <div key={tab} className="contents">
                <input id={`operation-${i}`} className="peer sr-only" name="cancer-operation" type="radio" defaultChecked={i === 0} />
                <label htmlFor={`operation-${i}`} className="flex min-h-11 flex-1 cursor-pointer items-center justify-center rounded-lg border border-[var(--rule-strong)] px-2 text-center text-base font-semibold leading-tight peer-checked:border-[var(--action)] peer-checked:bg-[var(--action)] peer-checked:text-[var(--action-ink)] peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[var(--action-text)] print:hidden">{tab}</label>
                <figure className="order-last mt-4 hidden min-w-0 basis-full peer-checked:block print:block">
                  <figcaption className="text-lg font-bold leading-snug">{title}</figcaption>
                  <p className={sub}>Scotland · <strong>{allDeaths} deaths in {allCases.toLocaleString("en-GB")} cases ({rate(allDeaths, allCases)})</strong></p>
                  <ul className="mt-5 space-y-4">
                    {boards.map(([name, deaths, cases]) => (
                      <li key={name}>
                        <div className="flex flex-wrap items-baseline justify-between gap-x-2 text-base">
                          <span className="font-semibold">{name}</span>
                          <span className="ml-auto whitespace-nowrap tabular-nums">{deaths} of {cases} <strong className="ml-1 inline-block min-w-14 text-right">{rate(deaths, cases)}</strong></span>
                        </div>
                        <div aria-hidden="true" className="mt-1.5 h-3 overflow-hidden rounded-sm bg-[var(--grid)]">
                          <div className="h-full bg-[var(--action-text)]" style={{ width: barWidth(deaths, cases) }} />
                        </div>
                      </li>
                    ))}
                  </ul>
                  <p className={sub}>Each bar runs from 0% to 20%. <a className={link} href={source + "#page=" + page}>See the original table</a></p>
                </figure>
              </div>
            );
          })}
        </div>
      </fieldset>
      <div className="mt-4 border-t border-[var(--rule)] pt-4 text-base leading-relaxed">
        <p>Figures are for the board where the operation took place. A zero means no deaths were recorded in those cases. Some boards treated very few people.</p>
        <a download="scotland-cancer-surgery-2016-2024.csv" href={"data:text/csv;charset=utf-8," + encodeURIComponent(csv)} className={link + " mt-3 inline-block"}>Download all three tables (CSV)</a>
      </div>
    </div>
  );
}
