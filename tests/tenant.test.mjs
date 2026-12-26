import { test } from "node:test";
import assert from "node:assert/strict";
import * as rules from "../src/lib/domain/rules.ts";
import { seed } from "../src/lib/data/seed.ts";

const next = { tenancyId: "ten-kofi", amount: 720000, method: "Cash", from: "2027-07-01", to: "2027-12-31" };

test("a tenant's payment reaches the landlord for review", () => {
  const after = rules.recordPayment(seed, "kofi", next);
  const added = after.payments.at(-1);
  assert.equal(rules.canRespond(after, "ama", added), true);
  assert.equal(rules.canRespond(after, "kofi", added), false);
});

test("bad payments are refused", () => {
  assert.throws(() => rules.recordPayment(seed, "efua", next));
  assert.throws(() => rules.recordPayment(seed, "kofi", { ...next, amount: 0 }));
  assert.throws(() => rules.recordPayment(seed, "kofi", { ...next, from: "2027-01-01" }));
  assert.throws(() => rules.recordPayment(seed, "kofi", { ...next, to: "2028-06-30" }));
});

test("periods are whole months and stop at the tenancy end", () => {
  assert.equal(rules.periodEnd("2027-07-01", 6, "2027-12-31"), "2027-12-31");
  assert.equal(rules.periodEnd("2027-07-01", 1, "2027-12-31"), "2027-07-31");
  assert.equal(rules.periodEnd("2027-11-01", 6, "2027-12-31"), "2027-12-31");
});

test("a reported repair starts as Submitted", () => {
  const after = rules.reportRepair(seed, "kofi", { tenancyId: "ten-kofi", title: " Broken lock ", category: "Doors and windows", description: "", priority: "High", photos: [] });
  assert.equal(after.maintenance.at(-1).status, "Submitted");
  assert.equal(after.maintenance.at(-1).title, "Broken lock");
});
