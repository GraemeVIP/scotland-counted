import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { topics, mixed, mixedQuestions, topicPath } from "./scotlandQuizzes.ts";

test("every topic offers six different sourced questions and a playable link", () => {
  const all = topics.flatMap(t => t.questions);
  assert.equal(topics.length, 9);
  assert.equal(new Set(all.map(q => q.id)).size, 54);
  assert.equal(new Set(all.map(q => q.question)).size, 54);
  assert.equal(new Set(topics.map(t => topicPath(t.id))).size, topics.length);
  assert.equal(topicPath("poverty"), "/poverty-in-scotland-quiz");
  for (const t of [...topics, mixed]) {
    assert.ok(existsSync(new URL("../../../public/images/editorial/"+t.image+".webp", import.meta.url)), t.image);
  }
  for (const topic of topics) {
    assert.equal(topic.questions.length, 6);
    assert.equal(new Set(topic.questions.map(q=>q.answer)).size, 3,topic.id);
    for (const q of topic.questions) {
      assert.equal(q.options.length,3);
      assert.equal(new Set(q.options).size,3);
      assert.ok(q.options[q.answer], q.id);
      assert.match(q.href,/^(https:\/\/|\/[^/])/);
      assert.ok(q.reveal && q.headline && q.hrefLabel, q.id);
    }
  }
});

test("nine mixed rounds cover all topics and all questions exactly once", () => {
  const seen = new Set<string>();
  for (let i=0;i<topics.length;i++) {
    const questions = mixedQuestions(i);
    assert.equal(questions.length,6);
    assert.equal(topics.filter(t=>questions.some(q=>t.questions.includes(q))).length,6);
    for (const q of questions) seen.add(q.id);
    const link = new URL(topicPath("mixed",i),"https://scotlandcounted.org.uk");
    assert.equal(Number(link.searchParams.get("round")),i);
  }
  assert.equal(seen.size,54);
});

test("the three additional subject areas have separate rounds",()=>{
  for(const id of ["nhs","housing","expenses"]) assert.equal(topics.find(t=>t.id===id)?.questions.length,6);
});
