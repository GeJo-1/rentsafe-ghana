import { test } from "node:test";
import assert from "node:assert/strict";
import { canRemove, checkFile, move, publicView } from "../src/lib/domain/media.ts";

const item = (id, order, extra) => ({ id, order, purpose: "presentation", published: true, cover: false, ...extra });

test("evidence is never public or removable", () => {
  const evidence = item("e", 0, { purpose: "evidence" });
  assert.equal(publicView([evidence, item("d", 1, { published: false })]).length, 0);
  assert.equal(canRemove(evidence), false);
});

test("reorders and checks files", () => {
  assert.deepEqual(move([item("a", 0), item("b", 1)], "b", -1).map((m) => m.id), ["b", "a"]);
  assert.ok(checkFile("image/gif", 10));
  assert.equal(checkFile("video/mp4", 100), null);
});
