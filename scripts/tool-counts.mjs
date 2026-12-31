// From a linked checkout: vercel env run -e production -- node scripts/tool-counts.mjs [YYYY-MM-DD]
import { readTotals, ukDay } from "../src/lib/toolTotals.ts";

const day = process.argv[2] ?? ukDay();
if (!/^\d{4}-\d{2}-\d{2}$/.test(day) || ukDay(new Date(day + "T12:00:00Z")) !== day)
  throw new Error("Use a UK calendar date in YYYY-MM-DD format");
const { totals, etag } = await readTotals(day);
console.log("Scotland Counted | UK day", day);
if (!etag) {
  console.log("No counts recorded for this date.");
} else {
  console.table({
    "Advice accepted by Web3Forms": totals.advice_accepted ?? 0,
    "Letter drafts started": totals.draft_started ?? 0,
    "Letter drafts copied or saved": totals.draft_exported ?? 0,
    "Benefits checks started": totals.benefits_started ?? 0,
    "Benefits results shown": totals.benefits_completed ?? 0,
    "£100 council lookups": totals.energy_council_lookup ?? 0,
    "£100 checks started": totals.energy_started ?? 0,
    "£100 results shown": totals.energy_completed ?? 0,
  });
  const guides = Object.entries(totals).filter(([key]) => key.startsWith("guide/")).sort().map(([key, count]) => {
    const [, guide, council, format, branding] = key.split("/");
    return { guide, council, format, branding, count };
  });
  if (guides.length) console.table(guides);
}
