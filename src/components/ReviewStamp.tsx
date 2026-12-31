export type Review = { date: string; subject?: string; source?: string };

// These are editorial records. A render, deploy or unrelated edit never resets them.
export const taxReview = { date: "2026-12-31", subject: "Scottish tax and National Insurance rates", source: "https://www.gov.uk/scottish-income-tax" };
export const councilReview = { date: "2026-12-31", subject: "Council Tax and water charges", source: "https://www.gov.scot/publications/council-tax-datasets/" };
export const schoolRevision = "2026-12-31";

function when(iso: string) {
  return <time dateTime={iso}>{new Date(iso + "T12:00:00Z").toLocaleDateString("en-GB", {
    day: "numeric", month: "long", year: "numeric", timeZone: "Europe/London",
  })}</time>;
}

export default function ReviewStamp({ updated, review, dark = false }: {
  updated?: string;
  review?: Review;
  dark?: boolean;
}) {
  if (!updated && !review) return null;
  const subject = review?.subject;
  return (
    <div className={`ui my-3 flex items-start gap-2 text-[15px] leading-normal ${dark ? "text-[#e1ecff]" : "text-[var(--ink-2)]"}`}>
      <svg aria-hidden="true" className="mt-0.5 shrink-0" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18m-12 5 2 2 4-4"/>
      </svg>
      <div className="min-w-0">
        {review && <div className="font-semibold">Last checked {when(review.date)}</div>}
        {subject && <div className="font-medium">{review.source
          ? <a className="underline underline-offset-4" href={review.source}>{subject}</a>
          : subject}</div>}
        {updated && updated !== review?.date && <div className="font-semibold">Last updated {when(updated)}</div>}
      </div>
    </div>
  );
}
