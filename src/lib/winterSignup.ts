import { formKey } from "./webForm.ts";

export function winterSignupData(input: FormData, token: string, title: string, articleUrl: string) {
  const email = input.get("email");
  if (input.get("botcheck") || !token.trim() || typeof email !== "string" ||
      email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return null;

  // Send only the canonical article, never the visitor's query string or hash.
  const data = new FormData();
  data.set("access_key", formKey);
  data.set("subject", "The Count | Winter email request");
  data.set("from_name", "Scotland Counted");
  data.set("email", email.trim());
  data.set("article", title);
  data.set("article_url", articleUrl);
  data.set("message", "Please ask me to confirm one weekly Scotland Counted email until 31 January 2027.");
  data.set("h-captcha-response", token);
  return data;
}
