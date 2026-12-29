import { test } from "node:test";
import assert from "node:assert/strict";
import { checkHome } from "../src/lib/domain/listing.ts";

const ok = { title: "Flat", area: "Adenta", rent: 900, advance: 6, deposit: 0, beds: 1, baths: 1 };

test("a listing needs a name, place and price", () => {
  assert.doesNotThrow(() => checkHome(ok));
  assert.throws(() => checkHome({ ...ok, title: " " }));
  assert.throws(() => checkHome({ ...ok, rent: NaN }));
});
