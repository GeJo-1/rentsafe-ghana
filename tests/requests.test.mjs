import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequest, nextSteps } from "../src/lib/domain/requests.ts";

const hostel = { id: "h", spaces: 2 };

test("a reservation is not confirmed until accepted", () => {
  const [request] = createRequest([], hostel, "Reservation", "");
  assert.ok(!nextSteps(request).student.includes("Confirmed"));
  assert.ok(nextSteps({ ...request, status: "Accepted" }).student.includes("Confirmed"));
});

test("refuses full hostels and duplicates", () => {
  assert.throws(() => createRequest([], { id: "h", spaces: 0 }, "Reservation", ""));
  const list = createRequest([], hostel, "Reservation", "");
  assert.throws(() => createRequest(list, hostel, "Reservation", ""));
});

test("listing changes are validated", async () => {
  const { checkListing } = await import("../src/lib/domain/requests.ts");
  assert.throws(() => checkListing({ price: 0, spaces: 1 }));
  assert.throws(() => checkListing({ price: 100, spaces: -1 }));
});

test("search figures come from the rooms", async () => {
  const { summarise, checkNewListing } = await import("../src/lib/domain/requests.ts");
  const rooms = [{ type: "Single", price: 9000, spaces: 1 }, { type: "4 in a room", price: 4000, spaces: 0 }, { type: "2 in a room", price: 6000, spaces: 3 }];
  assert.deepEqual(summarise(rooms), { price: 6000, room: "2 in a room", spaces: 4 });
  assert.throws(() => checkNewListing({ name: "A", area: "B", km: 1, rooms: [] }));
});
