import { test } from "node:test";
import assert from "node:assert/strict";
import * as r from "../src/lib/domain/rules.ts";
import { seed } from "../src/lib/data/seed.ts";

test("one account per contact, and it survives a change", () => {
  const { db, id } = r.registerTenant(seed, "Akua", "Akua@Example.com");
  assert.equal(r.historyFor(db, id).current.length, 0);
  assert.throws(() => r.registerTenant(db, "Other", "akua@example.com"));
  assert.throws(() => r.changeContact(db, id, "kofi@example.com"));
  assert.equal(r.changeContact(db, id, "0240000000").people.at(-1).id, id);
});
