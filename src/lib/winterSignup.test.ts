import test from "node:test";
import assert from "node:assert/strict";
import { winterSignupData } from "./winterSignup.ts";
import { postPath } from "./routeMap.ts";

const title = "When will you get the £100 energy payment in Scotland?";
const url = "https://scotlandcounted.org.uk" + postPath("100-energy-payment-scotland");

test("a missing challenge response, trap field or invalid email prevents a request", () => {
  const form = new FormData();
  form.set("email", "reader@example.org");
  assert.equal(winterSignupData(form, "", title, url), null);
  form.set("botcheck", "on");
  assert.equal(winterSignupData(form, "sample", title, url), null);
  form.delete("botcheck");
  form.set("email", "bad");
  assert.equal(winterSignupData(form, "sample", title, url), null);
});

test("the notification uses the article metadata and records interest without a subscription", () => {
  const form = new FormData();
  form.set("email", "reader@example.org");
  form.set("article_url", "https://example.org/?postcode=private");
  form.set("article", "untrusted");
  form.set("extra", "ignored");
  const result = winterSignupData(form, "sample", title, url);
  assert.ok(result);
  assert.equal(result.get("article_url"), "https://scotlandcounted.org.uk/100-energy-payment-scotland");
  assert.equal(result.get("article"), title);
  assert.equal(result.get("h-captcha-response"), "sample");
  assert.equal(result.get("email"), "reader@example.org");
  assert.equal(result.get("subject"), "The Count | Registration of interest");
  assert.equal(result.get("message"), "I’m interested in The Count. Please let me know if it launches.");
  assert.equal(result.has("extra"), false);
});

test("only offered topics go to the inbox and general pages send no location", () => {
  const form = new FormData();
  form.set("email", "reader@example.org");
  for (const item of ["Energy and bills", "Private text", "Housing and rent", "Housing and rent"]) form.append("topics", item);
  const data = winterSignupData(form, "token", "", "");
  assert.equal(data?.get("interests"), "Energy and bills, Housing and rent");
  assert.equal(data?.has("article_url"), false);
});

import { countHook } from "./countTopics.ts";

test("article hooks distinguish similar words and prioritise the main subject", () => {
  assert.match(countHook("glasgow-sex-crime-rise-migrants"), /crimes/);
  assert.match(countHook("scottish-mps-london-homes-152-sitting-days"), /claim/);
  assert.match(countHook("how-to-contact-your-mp-or-msp"), /who can help/);
  assert.match(countHook("100-energy-payment-scotland"), /£100/);
});
