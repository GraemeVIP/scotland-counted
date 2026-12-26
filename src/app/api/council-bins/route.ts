import { lookupCouncilBins } from "@/lib/councilBins";
import { readLimitedBody } from "@/lib/requestBody";

export async function POST(request: Request) {
  const headers = { "Cache-Control": "private, no-store" };
  try {
    const input = JSON.parse(new TextDecoder().decode(await readLimitedBody(request, 2048)));
    return Response.json(await lookupCouncilBins(input), { headers });
  } catch {
    return Response.json({kind:"error",message:"Check your search and try again."}, {headers,status:400});
  }
}
