import { checkBotId } from "botid/server";
import { site } from "@/lib/site";
import { interestCount, recordInterest } from "@/lib/countStore";
import { readLimitedBody } from "@/lib/requestBody";

export async function GET() {
  try {
    return Response.json({ count: await interestCount() }, {
      headers: { "Cache-Control": "public, max-age=0, s-maxage=15" },
    });
  } catch {
    return new Response(null, { status: 503 });
  }
}

export async function POST(request: Request) {
  if (process.env.VERCEL_ENV !== "production" || request.headers.get("origin") !== site.url ||
      new URL(request.url).origin !== site.url || (await checkBotId()).isBot) {
    return new Response(null, { status: 403 });
  }
  let email;
  try {
    email = new TextDecoder().decode(await readLimitedBody(request, 1024)).trim();
    if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return new Response(null, { status: 400 });
    }
  } catch {
    return new Response(null, { status: 400 });
  }
  try {
    await recordInterest(email);
    return Response.json({ count: await interestCount() });
  } catch {
    return new Response(null, { status: 503 });
  }
}
