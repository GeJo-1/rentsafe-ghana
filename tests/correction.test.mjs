import { test } from "node:test";
import assert from "node:assert/strict";
import { correctPayment, statusOf } from "../src/lib/domain/rules.ts";
import { seed } from "../src/lib/data/seed.ts";

test("the recording side corrects a disputed entry and keeps the original", () => {
  const after = correctPayment(seed, "ama", "p5", 450000);
  assert.equal(statusOf(after, "p5"), "Corrected");
  assert.equal(after.payments.at(-1).corrects, "p5");
  assert.equal(after.payments.length, seed.payments.length + 1);
});

test("others cannot correct it", () => {
  assert.throws(() => correctPayment(seed, "kwame", "p5", 450000));
  assert.throws(() => correctPayment(seed, "ama", "p1", 450000));
});
