import { test } from "node:test";
import assert from "node:assert/strict";
import * as rules from "../src/lib/domain/rules.ts";
import { seed } from "../src/lib/data/seed.ts";

const terms = { unitId: "c2", tenantName: "Akua Darko", start: "2027-01-01", end: "2027-12-31", monthlyRent: 100000, advanceMonths: 6 };

test("a landlord can let a vacant unit", () => {
  const { db, id } = rules.createTenancy(seed, "ama", terms);
  assert.equal(rules.sideOf(db, "ama", id), "landlord");
});

test("refuses double letting and other people's units", () => {
  assert.throws(() => rules.createTenancy(seed, "ama", { ...terms, unitId: "b2" }));
  assert.throws(() => rules.createTenancy(seed, "nana", terms));
  assert.throws(() => rules.addUnit(seed, "ama", "legon", "unit b2"));
});
