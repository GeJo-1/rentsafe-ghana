import { test } from "node:test";
import assert from "node:assert/strict";
import * as rules from "../src/lib/domain/rules.ts";
import { seed } from "../src/lib/data/seed.ts";

const kofi = seed.tenancies[0];

test("people only see their own tenancies", () => {
  assert.deepEqual(rules.tenanciesFor(seed, "kofi").map((t) => t.id), ["ten-kofi"]);
  assert.equal(rules.sideOf(seed, "efua", "ten-kofi"), null);
  assert.equal(rules.sideOf(seed, "nana", "ten-kofi"), null);
});

test("you cannot respond to your own side's entry", () => {
  assert.throws(() => rules.respond(seed, "kofi", "p3", "acknowledged"));
  assert.throws(() => rules.respond(seed, "yaw", "p5", "acknowledged"));
});

test("a dispute needs a reason", () => {
  assert.throws(() => rules.respond(seed, "ama", "p3", "disputed", "   "));
});

test("acknowledging moves the paid-up date and keeps the old history", () => {
  assert.equal(rules.paidUpTo(seed, kofi, true), "2026-12-31");
  const after = rules.respond(seed, "ama", "p3", "acknowledged");
  assert.equal(rules.paidUpTo(after, kofi, true), "2027-06-30");
  assert.equal(after.responses.length, seed.responses.length + 1);
  assert.equal(rules.statusOf(seed, "p3"), "Awaiting acknowledgement");
});

test("a disputed payment does not count", () => {
  const after = rules.respond(seed, "yaw", "p3", "disputed", "Amount is wrong");
  assert.equal(rules.paidUpTo(after, kofi), "2026-12-31");
});

test("a correction replaces an entry without deleting it", () => {
  const after = { ...seed, payments: [...seed.payments, { ...seed.payments[4], id: "p7", amount: 450000, corrects: "p5" }] };
  assert.equal(rules.statusOf(after, "p5"), "Corrected");
  assert.equal(after.payments.length, seed.payments.length + 1);
});

test("warns about too much rent in advance", () => {
  assert.equal(rules.advanceWarning(kofi), null);
  assert.ok(rules.advanceWarning({ ...kofi, advanceMonths: 12 }));
});
