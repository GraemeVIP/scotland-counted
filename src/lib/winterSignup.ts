import { topics } from "./countTopics.ts";
import { formKey } from "./webForm.ts";

export function winterSignupData(
  input: FormData,
  title: string,
  articleUrl: string,
  weekly = false,
) {
  const email = input.get("email");
  if (
    input.get("botcheck") ||
    typeof email !== "string" ||
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
  ) {
    return null;
  }

  // Send only the canonical article, never the visitor's query string or hash.
  const data = new FormData();
  data.set("access_key", formKey);
  data.set("from_name", "Scotland Counted");
  data.set("email", email.trim());
  const choices = topics.filter((topic) => input.getAll("topics").includes(topic));
  data.set("interests", choices.join(", ") || "All Scottish updates");
  if (weekly) {
    data.set("subject", "The Count | Weekly email sign up | Local guides");
    data.set("source", "Local guides download");
    data.set("message", "Please sign me up for The Count weekly email.");
    return data;
  }
  data.set("subject", "The Count | Weekly email sign up");
  if (title && articleUrl) {
    data.set("article", title);
    data.set("article_url", articleUrl);
  }
  data.set("message", "Please sign me up for The Count weekly email.");
  return data;
}
