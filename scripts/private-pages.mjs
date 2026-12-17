// The public repository carries only authenticated ciphertext. Plaintext stays
// outside public/ and is served by the password-gated server routes.
import { createCipheriv, createDecipheriv, randomBytes } from "node:crypto";
import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { gzipSync, gunzipSync } from "node:zlib";

const folder = "src/app/private/briefing";
const archive = "private/briefing.enc";
const key = process.env.SC_PRIVATE_BUILD_KEY;
const packing = process.argv[2] === "pack";
const allowed = /^(?:[A-Za-z]+\.tsx?|briefing\.module\.css|access\/route\.ts|files\/\[file\]\/route\.ts|_pack\/[a-z0-9-]+\.(?:jpg|webp|png|csv|zip))$/;

if (packing || process.env.VERCEL_ENV === "production") {
  if (!/^[0-9a-f]{64}$/.test(key ?? "")) throw Error("Private build key missing");
  const secret = Buffer.from(key, "hex");
  if (packing) {
    const files = readdirSync(folder, { recursive: true })
      .filter(name => allowed.test(name))
      .map(name => [name, readFileSync(join(folder, name)).toString("base64")]);
    const iv = randomBytes(12);
    const cipher = createCipheriv("aes-256-gcm", secret, iv);
    const encrypted = cipher.update(gzipSync(JSON.stringify(files)));
    const end = cipher.final();
    mkdirSync(dirname(archive), { recursive: true });
    writeFileSync(archive, Buffer.concat([iv, cipher.getAuthTag(), encrypted, end]));
  } else {
    if ((process.env.SC_BRIEFING_KEY ?? "").length < 24) throw Error("Private access key missing");
    const data = readFileSync(archive);
    const decipher = createDecipheriv("aes-256-gcm", secret, data.subarray(0, 12));
    decipher.setAuthTag(data.subarray(12, 28));
    const payload = Buffer.concat([decipher.update(data.subarray(28)), decipher.final()]);
    const files = JSON.parse(gunzipSync(payload).toString());
    for (const [name, encoded] of files) {
      if (!allowed.test(name)) throw Error("Unexpected private file");
      const path = join(folder, name);
      const bytes = Buffer.from(encoded, "base64");
      mkdirSync(dirname(path), { recursive: true });
      if (existsSync(path) && !readFileSync(path).equals(bytes)) {
        throw Error("Refusing to overwrite changed private source");
      }
      writeFileSync(path, bytes);
    }
  }
}
