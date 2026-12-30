import { NextResponse } from "next/server";
import { councils } from "@/lib/data/councils";
import { POSTCODE_MESSAGES, lookupPostcodeArea } from "@/lib/postcode";
import { representativePostcodeFromRequest } from "@/lib/representatives";
import {
  getCouncilSchoolSummary,
  nearbySchoolsInCouncil,
  searchScottishSchools,
} from "@/lib/data/scottishSchools";
import { getCouncilTermDates } from "@/lib/data/schoolTermDates";
import { schoolSupport } from "@/lib/data/schoolHolidayPayments";
import { COUNCIL_SEARCH_NAMES } from "@/lib/routeMap";

export const dynamic = "force-dynamic";

const NO_STORE_HEADERS = { "Cache-Control": "no-store, max-age=0" };

function compactSchool(s: ReturnType<typeof searchScottishSchools>[number]) {
  return {
    seed: s.seed,
    slug: s.slug,
    name: s.name,
    council: s.council,
    councilName: COUNCIL_SEARCH_NAMES[s.council] ?? s.council,
    sector: s.sector,
    nursery: s.nursery,
    gaelic: s.gaelic,
    specialUnit: s.specialUnit,
    denom: s.denom,
    postcode: s.postcode,
    address: s.address,
    roll: s.roll,
    ptr: s.ptr,
    classSize: s.classSize,
    asnPct: s.asnPct,
    fsmPct: s.fsmPct,
  };
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q") ?? "";
  const council = searchParams.get("council") ?? undefined;
  const sector = searchParams.get("sector") ?? undefined;
  const limit = Math.min(60, Math.max(1, Number(searchParams.get("limit") ?? 24) || 24));

  const results = searchScottishSchools(q, {
    council: council && council !== "all" ? council : undefined,
    sector: sector && sector !== "all" ? sector : undefined,
    limit,
  });

  return NextResponse.json(
    { schools: results.map(compactSchool), totalReturned: results.length },
    { headers: NO_STORE_HEADERS }
  );
}

export async function POST(request: Request) {
  const postcode = await representativePostcodeFromRequest(request);
  if (!postcode) {
    return NextResponse.json(
      { error: "Enter a full Scottish postcode, for example G12 8QQ or EH1 1RE." },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  const result = await lookupPostcodeArea(postcode.compact);
  if (!result.ok) {
    return NextResponse.json(
      { error: POSTCODE_MESSAGES[result.reason] },
      { status: result.reason === "unavailable" ? 502 : 400, headers: NO_STORE_HEADERS }
    );
  }

  const council = councils.find((item) => item.code === result.area.councilCode);
  if (!council) {
    return NextResponse.json(
      { error: "That postcode is outside Scotland's 32 council areas." },
      { status: 404, headers: NO_STORE_HEADERS }
    );
  }

  const formatted = result.area.postcode || postcode.formatted;
  const schools = nearbySchoolsInCouncil(council.slug, formatted, 30);
  const summary = getCouncilSchoolSummary(council.slug);
  const termDates = getCouncilTermDates(council.slug);
  const support = schoolSupport[council.slug];

  return NextResponse.json(
    {
      postcode: formatted,
      council: {
        slug: council.slug,
        name: COUNCIL_SEARCH_NAMES[council.slug] ?? council.name,
      },
      summary,
      termDates: termDates ?? null,
      supportUrl: support?.apply ?? null,
      schools: schools.map(compactSchool),
    },
    { headers: NO_STORE_HEADERS }
  );
}
