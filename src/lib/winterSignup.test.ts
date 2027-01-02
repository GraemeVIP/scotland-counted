import test from "node:test";
import assert from "node:assert/strict";
import { winterSignupData } from "./winterSignup.ts";
import { postPath } from "./routeMap.ts";
import { countHook } from "./countTopics.ts";

const title = "When will you get the £100 energy payment in Scotland?";
const url = "https://scotlandcounted.org.uk" + postPath("100-energy-payment-scotland");

test("a trap field or invalid email prevents a request", () => {
  const form = new FormData();
  form.set("email", "reader@example.org");
  form.set("botcheck", "on");
  assert.equal(winterSignupData(form, title, url), null);
  form.delete("botcheck");
  form.set("email", "bad");
  assert.equal(winterSignupData(form, title, url), null);
  form.set("email", "");
  assert.equal(winterSignupData(form, title, url), null);
});

test("the sign up uses the canonical article metadata and ignores extra fields", () => {
  const form = new FormData();
  form.set("email", "reader@example.org");
  form.set("article_url", "https://example.org/?postcode=private");
  form.set("article", "untrusted");
  form.set("extra", "ignored");
  const result = winterSignupData(form, title, url);
  assert.ok(result);
  assert.equal(result.get("article_url"), "https://scotlandcounted.org.uk/100-energy-payment-scotland");
  assert.equal(result.get("article"), title);
  assert.equal(result.get("email"), "reader@example.org");
  assert.equal(result.get("subject"), "The Count | Weekly email sign up");
  assert.equal(result.get("interests"), "All Scottish updates");
  assert.equal(result.get("message"), "Please sign me up for The Count weekly email.");
  assert.equal(result.has("extra"), false);
});

test("only offered topics go to the inbox and general pages send no location", () => {
  const form = new FormData();
  form.set("email", "reader@example.org");
  for (const item of ["Energy and bills", "Private text", "Housing and rent", "Housing and rent"]) {
    form.append("topics", item);
  }
  const data = winterSignupData(form, "", "");
  assert.equal(data?.get("interests"), "Energy and bills, Housing and rent");
  assert.equal(data?.has("article_url"), false);
});

test("article hooks distinguish similar words and prioritise the main subject", () => {
  assert.match(countHook("glasgow-sex-crime-rise-migrants"), /crimes/);
  assert.match(countHook("scottish-mps-london-homes-152-sitting-days"), /claim/);
  assert.match(countHook("how-to-contact-your-mp-or-msp"), /who can help/);
  assert.match(countHook("100-energy-payment-scotland"), /£100/);
});

test("guide sign ups allow optional topics and send no private guide fields", () => {
  const form = new FormData();
  form.set("email", "reader@example.org");
  form.append("topics", "Unknown");
  const withoutTopics = winterSignupData(form, "Private", url, true);
  assert.ok(withoutTopics);
  assert.equal(withoutTopics.get("interests"), "All Scottish updates");

  form.append("topics", "Energy and bills");
  form.append("topics", "Energy and bills");
  form.append("topics", "Schools and education");
  form.set("qr", "https://private.example.org/");
  form.set("logo", "private");
  const data = winterSignupData(form, "Private", url, true);
  assert.ok(data);
  assert.equal(data.get("subject"), "The Count | Weekly email sign up | Local guides");
  assert.equal(data.get("email"), "reader@example.org");
  assert.equal(data.get("source"), "Local guides download");
  assert.equal(data.get("interests"), "Energy and bills, Schools and education");
  assert.match(String(data.get("message")), /weekly email/);
  assert.deepEqual(
    [...data.keys()].sort(),
    ["access_key", "email", "from_name", "interests", "message", "source", "subject"],
  );
  form.set("botcheck", "on");
  assert.equal(winterSignupData(form, "", "", true), null);
});
