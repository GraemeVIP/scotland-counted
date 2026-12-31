import { get, put, BlobPreconditionFailedError } from "@vercel/blob";
import { getCouncil } from "./data/councils.ts";
import type { GuideAction, ToolAction } from "./toolCount.ts";

const actions = new Set<ToolAction>([
  "advice_accepted", "draft_started", "draft_exported", "benefits_started", "benefits_completed",
  "energy_started", "energy_completed", "energy_council_lookup",
]);

export function validAction(value: string): value is ToolAction | GuideAction {
  if (actions.has(value as ToolAction)) return true;
  const match = /^guide\/(home|family|work|housing|charity|bins)\/([a-z-]+)\/(pdf|image|calendar|print|share|qr)\/(logo|plain)$/.exec(value);
  if (!match || match[0] !== value) return false;
  const [, kind, council, format, branding] = match;
  if (!getCouncil(council)) return false;
  if (kind === "bins" && format !== "calendar") return false;
  if (format === "calendar" && !["bins", "work", "family"].includes(kind)) return false;
  return branding === "plain" || (kind !== "home" && format !== "calendar" && format !== "qr");
}

export function ukDay(date = new Date()) {
  return date.toLocaleDateString("en-CA", { timeZone: "Europe/London" });
}

export type Totals = Record<string, number>;
const path = (date: string) => `tool-counts/${date}.json`;

export async function readTotals(day: string) {
  const file = await get(path(day), { access: "private", useCache: false });
  if (!file) return { totals: {} as Totals, etag: undefined };
  if (file.statusCode !== 200) throw new Error("Could not load daily totals");
  const totals: Totals = await new Response(file.stream).json();
  return { totals, etag: file.blob.etag };
}

// Store only daily sums. A conditional write prevents concurrent submissions
// overwriting each other. Retry conflicts, never an ambiguous successful write.
export async function incrementTotal(action: string, day = ukDay()) {
  if (!validAction(action)) throw new Error("Unsupported tool action");
  for (let attempt = 0; ; attempt++) {
    const { totals, etag } = await readTotals(day);
    totals[action] = (totals[action] ?? 0) + 1;
    try {
      await put(path(day), JSON.stringify(totals), {
        access: "private", addRandomSuffix: false, contentType: "application/json",
        ...(etag ? { ifMatch: etag } : { allowOverwrite: false }),
      });
      return;
    } catch (error) {
      if (attempt >= 4 || !(error instanceof BlobPreconditionFailedError ||
        (!etag && error instanceof Error && /already exists/i.test(error.message)))) throw error;
      await new Promise(resolve => setTimeout(resolve, 60 * (attempt + 1) + Math.random() * 90));
    }
  }
}
