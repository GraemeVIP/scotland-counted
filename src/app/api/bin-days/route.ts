import { lookupBins } from "@/lib/binLookup";
import { readLimitedBody } from "@/lib/requestBody";

export async function POST(request: Request) {
  const headers = { "Cache-Control": "private, no-store" };
  try {
    const input = JSON.parse(new TextDecoder().decode(await readLimitedBody(request, 512)));
    return Response.json(await lookupBins(input), { headers });
  } catch {
    return Response.json({ kind: "error", message: "Check the street or postcode and try again." }, { status: 400, headers });
  }
}
