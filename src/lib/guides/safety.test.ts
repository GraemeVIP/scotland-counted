import assert from "node:assert/strict";
import { test } from "node:test";
import logoSource from "./logo-source.js";
import { candidates, publicAddress } from "./resolve-logo.js";

test("logo requests remove tracking data and only target public domains", async () => {
  assert.equal(logoSource("example.org/path?name=private", "web").url, "https://example.org/");
  assert.equal(logoSource("@example", "instagram").url, "https://www.instagram.com/example/");
  assert.throws(() => logoSource("https://www.instagram.com/p/example/", "web"));
  assert.throws(() => logoSource("https://localhost:3000", "web"));
  for (const url of ["http://example.org/", "https://127.0.0.1/", "https://[::1]/", "https://user@example.org/", "https://example.org:8000/"]) {
    await assert.rejects(publicAddress(new URL(url)));
  }
  for (const address of ["127.0.0.1", "169.254.169.254", "192.168.2.3", "10.1.2.3", "172.16.1.2"]) {
    await assert.rejects(publicAddress(new URL("https://example.org"), async () => [{ address }]));
  }
});

test("profile previews reject unrelated image hosts", () => {
  const base = new URL("https://www.facebook.com/example/");
  const markup = '<meta property="og:image" content="https://example.org/wrong.png">';
  assert.deepEqual(candidates(markup, base, "facebook"), []);
});
