import { test } from "node:test";
import assert from "node:assert/strict";
import * as rules from "../src/lib/domain/rules.ts";
import { seed } from "../src/lib/data/seed.ts";

const room = { name: "Kitchen", condition: "Good", note: "", photos: [] };
const input = { tenancyId: "ten-kofi", type: "Periodic", date: "2026-12-26", rooms: [room] };

test("only the other side responds to a report", () => {
  const db = rules.createInspection(seed, "ama", input);
  const id = db.inspections.at(-1).id;
  assert.equal(rules.canRespondToInspection(db, "kofi", id), true);
  assert.equal(rules.canRespondToInspection(db, "yaw", id), false);
});

test("damage needs a description", () => {
  assert.throws(() => rules.createInspection(seed, "ama", { ...input, rooms: [{ ...room, condition: "Damaged" }] }));
});
