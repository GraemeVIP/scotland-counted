import Link from "@/components/IntentLink";
import { ExplainText } from "@/components/ExplainServer";

/**
 * Editorial standard note shown at the end of articles so readers can verify
 * where figures come from, how they are checked, and how errors are handled.
 */
export default function AuthorBio({ className = "", paymentGuide = false }: { className?: string; paymentGuide?: boolean }) {
  return (
    <aside
      className={`rounded-[var(--r-m)] bg-[var(--surface-2)] border border-[var(--rule)] p-6 sm:p-7 ${className}`}
    >
      <p className="ui text-[15px] font-[600] text-[var(--ink-2)] mb-3">How this page was checked</p>

      <p className="text-[16.5px] leading-[1.6] text-[var(--ink-2)] max-w-[60ch]">
        {paymentGuide ? <>
          We used the Scottish Government rules to check who gets the £100. We checked each council’s own site for dates and refunds.
          Where we couldn’t find a date, we say so. You can open the council link in your result.
        </> : <ExplainText>
          Scotland Counted is an independent record of life in Scotland, from money and health to crime
          and politics. It is not a newspaper. We take figures from the original publisher, such as the Scottish Government,
          the ONS, DWP records, IPSA (the body that pays MPs&apos; expenses), the UK and Scottish
          Parliaments or named academic work. If we can only get a figure from a news report, we say so.
          Where the figures point to a fix, we suggest one and show how we got there.
        </ExplainText>}
      </p>

      <p className="text-[16.5px] leading-[1.6] text-[var(--ink-2)] mt-3 max-w-[60ch]">
        <ExplainText>
          <strong className="text-[var(--ink)]">How we stay independent.</strong> Scotland Counted
          is free, volunteer run and has no paywalls or adverts. We decide what to investigate and
          publish. We correct mistakes in public and log each change.
        </ExplainText>
      </p>

      <div className="flex flex-wrap gap-x-5 gap-y-2 mt-4 pt-4 border-t border-[var(--rule)] text-[15px]">
        <Link href="/about#governance">How Scotland Counted is funded</Link>
        <Link href="/methods">How every figure was counted</Link>
        <Link href="/corrections">Corrections</Link>
        <Link href="/contact">Contact us</Link>
      </div>
    </aside>
  );
}
