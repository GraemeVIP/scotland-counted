import { topics } from "./countTopics.ts";
import { formKey } from "./webForm.ts";

export function winterSignupData(input: FormData, token: string, title: string, articleUrl: string, weekly = false) {
  const email = input.get("email");
  if (input.get("botcheck") || !token.trim() || typeof email !== "string" ||
      email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return null;

  // Send only the canonical article, never the visitor's query string or hash.
  const data = new FormData();
  data.set("access_key", formKey);
  data.set("subject", "The Count | Registration of interest");
  data.set("from_name", "Scotland Counted");
  data.set("email", email.trim());
  const choices = topics.filter(topic => input.getAll("topics").includes(topic));
  data.set("interests", choices.join(", ") || "No preference");
  if (weekly) {
    if (!choices.length) return null;
    data.set("subject", "The Count | Weekly newsletter sign-up | Local guides");
    data.set("source", "Local guides download");
    data.set("message", "Yes, please send me The Count once a week on my chosen topics when it launches.");
    data.set("h-captcha-response", token);
    return data;
  }
  if (title && articleUrl) {
    data.set("article", title);
    data.set("article_url", articleUrl);
  }
  data.set("message", "I’m interested in The Count. Please let me know if it launches.");
  data.set("h-captcha-response", token);
  return data;
}
