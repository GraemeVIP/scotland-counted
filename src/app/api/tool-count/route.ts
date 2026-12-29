import { readLimitedBody } from "@/lib/requestBody";
import { site } from "@/lib/site";
import { isLikelyAutomatedUserAgent } from "@/lib/analyticsBot";
import { incrementTotal, validAction } from "@/lib/toolTotals";

export async function POST(request: Request) {
  const { headers } = request;
  if (process.env.VERCEL_ENV !== "production" || new URL(request.url).origin !== site.url ||
      headers.get("origin") !== site.url ||
      (headers.has("sec-fetch-site") && headers.get("sec-fetch-site") !== "same-origin") ||
      isLikelyAutomatedUserAgent(headers.get("user-agent") ?? "")) {
    return new Response(null, { status: 403 });
  }
  if (headers.get("content-type")?.split(";")[0] !== "text/plain") return new Response(null, { status: 415 });
  let action;
  try {
    action = new TextDecoder().decode(await readLimitedBody(request, 96));
  } catch {
    return new Response(null, { status: 400 });
  }
  if (!validAction(action)) return new Response(null, { status: 400 });
  try {
    await incrementTotal(action);
    return new Response(null, { status: 204 });
  } catch {
    return new Response(null, { status: 503 });
  }
}
