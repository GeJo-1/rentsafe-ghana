import { test } from "node:test";
import assert from "node:assert/strict";
import * as r from "../src/lib/domain/rules.ts";
import { seed } from "../src/lib/data/seed.ts";

test("a tenant keeps one account across landlords, privately", () => {
  let db = r.endTenancy(seed, "ama", "ten-kofi", "2026-12-26");
  const made = r.createTenancy(db, "nana", { unitId: "k1", tenantName: "Kofi B", start: "2027-01-01", end: "2027-12-31", monthlyRent: 70000, advanceMonths: 6 });
  db = r.sendInvitation(made.db, "nana", made.id, "kofi@example.com");
  const code = db.invitations.at(-1).code;
  assert.throws(() => r.answerInvitation(db, code, "someone@else.com", "Accepted"));
  db = r.answerInvitation(db, code, "Kofi@example.com", "Accepted");
  const history = r.historyFor(db, "kofi");
  assert.equal(history.current[0].id, made.id);
  assert.equal(history.previous[0].id, "ten-kofi");
  assert.equal(r.sideOf(db, "nana", "ten-kofi"), null);
  assert.equal(r.sideOf(db, "ama", made.id), null);
  assert.throws(() => r.answerInvitation(db, code, "kofi@example.com", "Accepted"));
});
