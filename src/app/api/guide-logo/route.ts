import { checkBotId } from "botid/server";
import { resolveLogo } from "@/lib/guides/resolve-logo.js";
import { readLimitedBody } from "@/lib/requestBody";
import { site } from "@/lib/site";

export const runtime = "nodejs";

export async function POST(request: Request) {
  // The development server can canonicalise 127.0.0.1 to localhost internally.
  const origin = request.headers.get("origin");
  const dev = process.env.NODE_ENV === "development";
  const allowed = dev
    ? !!origin && /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin) && new URL(origin).host === request.headers.get("host")
    : origin === site.url && new URL(request.url).origin === site.url;
  if (!allowed || (!dev && (await checkBotId()).isBot)) {
    return new Response(null, { status: 403 });
  }
  if (request.headers.get("content-type") !== "application/json") return new Response(null, { status: 415 });
  try {
    const { source, input } = JSON.parse(new TextDecoder().decode(await readLimitedBody(request, 3000)));
    if (typeof input !== "string" || !["web", "facebook", "instagram"].includes(source)) {
      return new Response(null, { status: 400 });
    }
    const result = await resolveLogo(source, input, AbortSignal.timeout(12000));
    return Response.json(result, { headers: { "Cache-Control": "private, no-store" } });
  } catch {
    return new Response(null, { status: 422 });
  }
}
