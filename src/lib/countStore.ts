import { createHmac } from "node:crypto";
import { list, put, del } from "@vercel/blob";

export function interestId(email: string) {
  const key = process.env.COUNT_KEY;
  if (!key) throw new Error("Missing counter key");
  return createHmac("sha256", key).update(email.trim().toLowerCase()).digest("hex");
}

// Only a keyed identifier is stored. The request and its topics stay in the inbox.
export async function recordInterest(email: string) {
  await put("interest/" + interestId(email), "1", {
    access: "private", addRandomSuffix: false, allowOverwrite: true,
  });
}

export async function removeInterest(email: string) {
  await del("interest/" + interestId(email));
}

export async function interestCount() {
  let cursor: string | undefined;
  let count = 0;
  do {
    const page = await list({ prefix: "interest/", cursor });
    count += page.blobs.length;
    cursor = page.cursor;
  } while (cursor);
  return count;
}
