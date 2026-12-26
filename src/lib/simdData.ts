import { councilCodeForZone, SIMD_EDITION, splitPostcode, zoneFromCode, type ZoneRow, type ZoneShapes } from "./simd";

/**
 * Loads the SIMD files a visitor needs, in the browser.
 *
 * The Scottish Government's own postcode list comes first. postcodes.io fills
 * in the ward, MP and map pin, and covers postcodes too new for that list. It
 * is a helper, never the source of a score: it once changed which data zone its
 * main field meant, and that put wrong area names on this page.
 */
const ROOT = `/data/simd/${SIMD_EDITION}`;

type CouncilZones = { start: number; rows: ZoneRow[]; outside: Record<string, [name: string, rank: number]> };

const cache = new Map<string, Promise<unknown>>();

/** Null means the file does not exist. Any other failure throws and can be retried. */
function load<T>(path: string): Promise<T | null> {
  let hit = cache.get(path) as Promise<T | null> | undefined;
  if (!hit) {
    hit = fetch(`${ROOT}/${path}`).then((r) => {
      if (r.status === 404) return null;
      if (!r.ok) throw new Error(`${path}: ${r.status}`);
      return r.json() as Promise<T>;
    });
    hit.catch(() => cache.delete(path));
    cache.set(path, hit);
  }
  return hit;
}

async function need<T>(path: string): Promise<T> {
  const value = await load<T>(path);
  if (value === null) throw new Error(`${path} is missing`);
  return value;
}

export const loadShapes = (councilCode: string) => need<ZoneShapes>(`shapes/${councilCode}.json`);

export type Neighbour = { zone: number; name: string; rank: number };
export type Zone = { zone: number; councilCode: string; row: ZoneRow; near: Neighbour[] };

export async function loadZone(zone: number): Promise<Zone> {
  const councilCode = councilCodeForZone(zone);
  const { start, rows, outside } = await need<CouncilZones>(`zones/${councilCode}.json`);
  const row = rows[zone - start];
  const near = row[row.length - 1] as number[];
  return {
    zone,
    councilCode,
    row,
    near: near
      .map((n) => {
        const [name, rank] = outside[n] ?? rows[n - start];
        return { zone: n, name, rank };
      })
      .sort((a, b) => a.rank - b.rank),
  };
}

export async function zoneForPostcode(raw: string): Promise<number | null> {
  const p = splitPostcode(raw);
  if (!p) return null;
  const endings = await load<Record<string, number>>(`pc/${p.first}.json`);
  return endings?.[p.second] ?? null;
}

export type PostcodeDetails = {
  country: string | null;
  zone: number | null;
  ward: string | null;
  seat: string | null;
  at: [number, number] | null;
};

/** Undefined: the service failed. Null: it has no such live postcode. */
export async function postcodeDetails(postcode: string): Promise<PostcodeDetails | null | undefined> {
  try {
    const response = await fetch(`https://api.postcodes.io/postcodes/${encodeURIComponent(postcode)}`, {
      cache: "no-store",
      signal: AbortSignal.timeout(6000),
    });
    if (response.status === 404) return null;
    if (!response.ok) return undefined;
    const { result: r } = await response.json();
    return {
      country: r.country ?? null,
      // lsoa11 is the 2011 data zone SIMD 2020 ranks. Plain lsoa is the 2022 one.
      zone: r.codes?.lsoa11 ? zoneFromCode(r.codes.lsoa11) : null,
      ward: r.admin_ward ?? null,
      seat: r.parliamentary_constituency_2024 ?? r.parliamentary_constituency ?? null,
      at: r.longitude != null && r.latitude != null ? [r.longitude, r.latitude] : null,
    };
  } catch {
    return undefined;
  }
}

/** Rank and the seven domain ranks for every zone. Only the list checker needs it. */
export type AllZones = [name: string, rank: number, ...domains: number[]][];
export const loadAllZones = () => need<AllZones>("all.json");

/** The zone for each postcode in a list, null where the official list has no match. */
export async function zonesForPostcodes(postcodes: string[], onProgress: (share: number) => void): Promise<(number | null)[]> {
  const firsts = [...new Set(postcodes.map((p) => p.split(" ")[0]))];
  let done = 0;
  const queue = [...firsts];
  await Promise.all(
    Array.from({ length: Math.min(6, queue.length) }, async () => {
      for (let first = queue.pop(); first; first = queue.pop()) {
        await load(`pc/${first}.json`);
        done += 1;
        onProgress(done / firsts.length);
      }
    }),
  );
  return Promise.all(postcodes.map(zoneForPostcode));
}
