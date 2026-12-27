import { test } from "node:test";
import assert from "node:assert/strict";
import * as rules from "../src/lib/domain/rules.ts";
import { seed } from "../src/lib/data/seed.ts";

test("accepted terms are locked", () => {
  assert.throws(() => rules.setTerms(seed, "ama", "ten-kofi", { deposit: 100 }));
});

test("invite, then accept, and only the landlord's side can", () => {
  const { db, id } = rules.createTenancy(seed, "ama", { unitId: "c2", tenantName: "Akua", start: "2027-01-01", end: "2027-12-31", monthlyRent: 1, advanceMonths: 1 });
  const sent = rules.advanceInvite(db, "ama", id);
  assert.equal(sent.tenancies.at(-1).invite, "Sent");
  assert.equal(rules.advanceInvite(sent, "ama", id).tenancies.at(-1).invite, "Accepted");
  assert.throws(() => rules.advanceInvite(db, "kofi", id));
});
