import { test } from "node:test";
import assert from "node:assert/strict";
import * as rules from "../src/lib/domain/rules.ts";
import { seed } from "../src/lib/data/seed.ts";

const today = "2026-12-26";
const find = (id) => seed.tenancies.find((t) => t.id === id);

test("only current tenancies are active", () => {
  const active = rules.tenanciesFor(seed, "ama").filter((t) => rules.isActive(t, today));
  assert.equal(active.length, 3);
});

test("finds where rent cover runs out", () => {
  assert.equal(rules.uncoveredFrom(seed, find("ten-efua")), "2027-01-01");
  assert.equal(rules.uncoveredFrom(seed, find("ten-kwame")), "2026-09-01"); // disputed
});

test("activity is newest first and private", () => {
  const trail = rules.activityFor(seed, "ama");
  assert.ok(trail.every((a) => a.tenancyId !== "ten-abena"));
  assert.ok(trail[0].at >= trail[1].at);
});
