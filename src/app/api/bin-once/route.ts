import { readLimitedBody } from "@/lib/requestBody";
import { singleLookup } from "@/lib/singleBinLookup";

// Deliberately local-only. No background checks or recurring API access.
export async function POST(request:Request){
  if(process.env.NODE_ENV!=="development")return new Response(null,{status:404});
  const origin=request.headers.get("origin");
  if(!origin || !/^http:\/\/(127\.0\.0\.1|localhost)(:\d+)?$/.test(origin) ||
     new URL(origin).host!==request.headers.get("host") || request.headers.get("content-type")!=="application/json")
    return new Response(null,{status:403});
  const headers={"Cache-Control":"private, no-store"};
  try{
    const json=JSON.parse(new TextDecoder().decode(await readLimitedBody(request,1400)));
    return Response.json(await singleLookup(json,AbortSignal.any([request.signal,AbortSignal.timeout(30000)])),{headers});
  }catch{
    return Response.json({kind:"problem",message:"The date check couldn’t finish. Try again later."},{headers});
  }
}
