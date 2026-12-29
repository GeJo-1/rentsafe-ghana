import { test } from "node:test";
import assert from "node:assert/strict";
import { addTxn, settle } from "../src/lib/domain/payments.ts";

const base = { key: "a", payer: "K", recipient: "A", purpose: "Rent", amount: 100, method: "MTN Mobile Money" };

test("no double payment, and failed ones can be retried", () => {
  const paid = addTxn([], { ...base, status: "Successful" });
  assert.throws(() => addTxn(paid, { ...base, status: "Successful" }));
  const failed = addTxn([], { ...base, status: "Failed" });
  assert.equal(addTxn(failed, { ...base, status: "Successful" }).length, 2);
});

test("a pending payment settles only once", () => {
  const list = addTxn([], { ...base, status: "Pending confirmation" });
  const done = settle(list, list[0].ref, "Successful");
  assert.throws(() => settle(done, list[0].ref, "Successful"));
});
