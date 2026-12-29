import { test } from "node:test";
import assert from "node:assert/strict";
import { defaults, searchHostels } from "../src/lib/domain/search.ts";
import { hostels } from "../src/lib/data/hostels.ts";

const ids = (change) => searchHostels(hostels, { ...defaults, ...change }).map((h) => h.id);

test("filters combine", () => {
  assert.deepEqual(ids({ campus: "UG", facilities: ["Generator"] }), ["sample-palm"]);
  assert.deepEqual(ids({ max: 4000 }), ["sample-amamoma"]);
  assert.ok(!ids({ openOnly: true }).includes("sample-kotei"));
  assert.deepEqual(ids({ room: "Single" }), ["sample-palm"]);
});
