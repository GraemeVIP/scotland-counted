import test from "node:test";
import assert from "node:assert/strict";
import { exampleBudget, purchase, registration, repayment } from "./purchase.ts";

test("valuation shortfall is paid once and LBTT uses the full offer", () => {
  const r = purchase(220000, 200000, 10, "standard");
  assert.deepEqual([r.deposit, r.gap, r.loan, r.tax.totalTax, r.upfront], [20000, 20000, 180000, 1500, 42110]);
  assert.equal(purchase(220000, 200000, 10, "first-time").upfront, 41510);
  assert.equal(purchase(220000, 200000, 10, "additional").upfront, 59710);
});

test("higher value sets registration, lower price sets lending, cash has no security", () => {
  assert.deepEqual(registration(200000, 200000, true), { title: 400, security: 80 });
  const r = purchase(195000, 200001, 100, "standard");
  assert.deepEqual([r.loan, r.gap, r.title, r.security], [0, 0, 530, 0]);
  assert.equal(registration(5000001, 0, false).title, 8250);
});

test("repayment mortgage, zero interest and no borrowing", () => {
  assert.equal(repayment(120000, 0, 20), 500);
  assert.equal(repayment(180000, 5, 25).toFixed(2), "1052.26");
  assert.equal(repayment(0, 5, 25), 0);
});

test("the published worked example adds up", () => {
  const r = exampleBudget();
  assert.deepEqual([r.deposit + r.gap, r.tax.totalTax, r.title, r.security, r.cash], [40000, 1500, 530, 80, 43984]);
});
