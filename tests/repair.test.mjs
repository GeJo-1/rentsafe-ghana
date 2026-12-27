import { test } from "node:test";
import assert from "node:assert/strict";
import { advanceRepair } from "../src/lib/domain/rules.ts";
import { seed } from "../src/lib/data/seed.ts";

test("a manager moves a repair on and the update is kept", () => {
  const after = advanceRepair(seed, "yaw", "m1", "Plumber booked");
  const repair = after.maintenance.find((m) => m.id === "m1");
  assert.equal(repair.status, "Completed");
  assert.equal(repair.updates[0].note, "Plumber booked");
});

test("a tenant cannot move it", () => {
  assert.throws(() => advanceRepair(seed, "kofi", "m1"));
});
