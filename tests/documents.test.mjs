import { test } from "node:test";
import assert from "node:assert/strict";
import { addDocument, documentsFor } from "../src/lib/domain/rules.ts";
import { seed } from "../src/lib/data/seed.ts";

const doc = { tenancyId: "ten-kofi", title: "Notes", category: "Other", data: "data:image/png;base64,AA", privateToSide: true };

test("private documents stay on one side", () => {
  const db = addDocument(seed, "ama", doc);
  assert.equal(documentsFor(db, "yaw").length, 1);
  assert.equal(documentsFor(db, "kofi").length, 0);
});

test("strangers cannot add to a tenancy", () => {
  assert.throws(() => addDocument(seed, "efua", doc));
});
