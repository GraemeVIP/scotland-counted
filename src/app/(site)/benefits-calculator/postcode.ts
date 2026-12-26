import { splitPostcode, councilCodeForZone, SIMD_EDITION } from "@/lib/simd";
// April 2023 Rent Service Scotland FOI 202300368850. Each character maps
// a sorted SIMD postcode suffix to a rental area. '?' means missing or split.
export async function postcodeMatch(raw: string) {
  const pc = splitPostcode(raw);
  if (!pc) return null;
  const [response, { default: table }] = await Promise.all([
    fetch("/data/simd/" + SIMD_EDITION + "/pc/" + pc.first + ".json"),
    import("./rentalLookup.json"),
  ]);
  if (!response.ok) return null;
  const district: Record<string, number> = await response.json();
  const code = district[pc.second];
  if (!Number.isInteger(code)) return null;
  const suffixes = Object.keys(district).sort();
  const row = (table.areas as Record<string, string>)[pc.first];
  const rental =
    row?.length === suffixes.length
      ? table.names[row.charCodeAt(suffixes.indexOf(pc.second)) - 65]
      : undefined;
  return { code: councilCodeForZone(code), rental };
}
