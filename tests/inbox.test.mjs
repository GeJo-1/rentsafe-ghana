import { test } from "node:test";
import assert from "node:assert/strict";
import { noticesFor, sendMessage } from "../src/lib/domain/rules.ts";
import { seed } from "../src/lib/data/seed.ts";

test("a message notifies the other side only, and can be muted", () => {
  const db = sendMessage(seed, "kofi", "ten-kofi", "Hello");
  const mail = (d, who) => noticesFor(d, who).filter((n) => n.kind === "Messages").length;
  assert.equal(mail(db, "ama"), 1);
  assert.equal(mail(db, "kofi"), 0);
  assert.equal(mail(db, "efua"), 0);
  assert.equal(mail({ ...db, muted: { ama: ["Messages"] } }, "ama"), 0);
});
