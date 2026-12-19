import { H2 } from "@/components/Prose";
import { sourcesById } from "@/lib/data/sources";

const events = [
  ["2021", "Staff raised the alarm", "Two members of staff at Aberdeen Royal Infirmary raised concerns about 45 patients. They’d had surgery on their liver or pancreas between 2015 and 2021.", "grampian-hiscox", 47],
  ["September 2022", "Two surgeons checked the notes", "They found the same mistakes kept happening. Their report said 19 people died who could have been saved. NHS Grampian, which runs the hospital, got the report but didn’t publish it.", "grampian-report", 4],
  ["October 2022", "The health secretary was told", "Officials briefed Humza Yousaf, the health secretary. Nobody made a formal note of that meeting. The board sent patients who needed complex operations to Edinburgh.", "hpb-first", 44],
  ["From May 2023", "Some operations started again", "An expert helped the team and backed a return to lower risk work. After another patient died in December 2024, he advised stopping one type of pancreas surgery.", "grampian-wigmore", 8],
  ["From June 2023", "A surgeon wrote to the government", "Dr Mohammed Habib wanted a public inquiry. He wrote four times between June 2023 and May 2026. Civil servants dealt with all four letters.", "hpb-emails", 491],
  ["August 2025", "A member of staff spoke up again", "They questioned how the hospital had looked into the deaths. Later that year, Scotland’s NHS watchdog asked a surgeon from Cambridge to help.", "hpb-emails", 47],
  ["November 2025", "Another patient died during surgery", "The board later admitted that its review hadn’t looked closely enough at the decisions the surgeons made during the operation.", "hpb-emails", 357],
  ["January 2026", "The board stopped more operations", "The surgeon raised urgent concerns. The board stopped operations to remove parts of the liver or pancreas. It later said sorry for failing to tell the public at the time.", "grampian-board", 4],
  ["19 November 2026", "The public saw the report", "Dr Habib made the 2022 findings public. Eight days later the board published the report itself.", "grampian-release", 0],
  ["December 2026", "Who knew what?", "MSPs agreed to set up a committee to find out how NHS bosses and the government dealt with the warnings. A separate review is under way.", "hpb-debate", 63],
] as const;

export default function GrampianTimeline({ compact = false }: { compact?: boolean }) {
  const list = (
    <ol className="ml-2 border-l-2 border-[var(--rule)] pl-5 text-[var(--ink-2)]">
      {events.map(([date, title, detail, id, page]) => (
        <li className="relative pb-5 last:pb-0" key={date}>
          <span aria-hidden="true" className="absolute -left-[27px] top-1.5 size-3 rounded-full bg-[var(--action-text)]" />
          <a className="text-base font-bold text-[var(--action-text)] underline underline-offset-4" href={sourcesById[id].url + (page ? `#page=${page}` : "")} aria-label={`${date}, open the original record`}>{date}</a>
          <p className="mt-1 text-lg font-bold text-[var(--ink)]">{title}</p>
          <p className="text-lg leading-relaxed">{detail}</p>
        </li>
      ))}
    </ol>
  );

  return compact ? (
    <details id="timeline" className="rounded-xl border border-[var(--rule)] bg-[var(--surface)] p-5">
      <summary className="cursor-pointer text-lg font-bold">What happened at NHS Grampian? Read the short timeline</summary>
      <div className="mt-5">{list}</div>
    </details>
  ) : (
    <>
      <H2 id="timeline">What happened in Aberdeen?</H2>
      {list}
    </>
  );
}
