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

test("the notification uses the article metadata and keeps the consent workflow intact", () => {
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
  assert.equal(result.get("subject"), "The Count | Winter email request");
  assert.match(String(result.get("message")), /ask me to confirm/);
  assert.equal(result.has("extra"), false);
});
