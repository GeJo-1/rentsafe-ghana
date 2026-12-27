import { test } from "node:test";
import assert from "node:assert/strict";
import * as rules from "../src/lib/domain/rules.ts";
import { seed } from "../src/lib/data/seed.ts";

test("a resolution needs the other side to accept it", () => {
  let db = rules.raiseIssue(seed, "kofi", { tenancyId: "ten-kofi", category: "Repairs", title: "Tap", description: "Still leaking" }, "2026-12-26T10:00:00Z");
  const id = db.issues[0].id;
  assert.equal(id, "RS-2026-0001");
  db = rules.addIssueEvent(db, "ama", id, "propose", "New tap on Monday");
  assert.throws(() => rules.addIssueEvent(db, "yaw", id, "accept"));
  db = rules.addIssueEvent(db, "kofi", id, "accept");
  assert.equal(rules.issueStatus(db, db.issues[0]), "Resolved");
});
