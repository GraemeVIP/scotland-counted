import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { articleTopic, groupByTopic, topics } from "./topics.ts";

// posts.ts resolves through the @/ alias, which the test runner cannot follow, so read it as source.
const source = readFileSync(fileURLToPath(new URL("./posts.ts", import.meta.url)), "utf8");
const postSlugs = [...source.slice(source.indexOf("export const posts: Post[]")).matchAll(/^ {4}slug: "([^"]+)"/gm)].map((m) => m[1]);

test("every article is in exactly one topic", () => {
  assert.ok(postSlugs.length >= 89, `only found ${postSlugs.length} articles`);
  const listed = topics.flatMap((topic) => topic.slugs);
  assert.equal(new Set(listed).size, listed.length, "an article is listed in two topics");
  assert.deepEqual(postSlugs.filter((slug) => !articleTopic(slug)), [], "add these articles to src/lib/data/topics.ts");
  assert.deepEqual(listed.filter((slug) => !postSlugs.includes(slug)), [], "these topic entries have no article");
});

test("topic ids are unique and safe as page anchors", () => {
  const ids = topics.map((topic) => topic.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const id of ids) assert.match(id, /^[a-z][a-z-]+$/);
});

test("grouping keeps the order it was given and drops empty topics", () => {
  const groups = groupByTopic([{ slug: "life-expectancy-glasgow" }, { slug: "scammed-bank-refund-scotland" }, { slug: "scotland-ae-waiting-times" }]);
  assert.deepEqual(groups.map((group) => group.topic.id), ["bills-banks-and-scams", "nhs-and-health"]);
  assert.deepEqual(groups[1].items.map((item) => item.slug), ["life-expectancy-glasgow", "scotland-ae-waiting-times"]);
});
