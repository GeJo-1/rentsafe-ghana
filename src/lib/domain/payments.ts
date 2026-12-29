// Simulated only: no money moves and no payment details are collected.
export type Txn = { ref: string; key: string; payer: string; recipient: string; purpose: string; amount: number; method: string; status: "Successful" | "Pending confirmation" | "Failed"; at: string };

/** Adds an attempt. One key can be paid once, and nothing new starts while one is pending. */
export function addTxn(list: Txn[], input: Omit<Txn, "ref" | "at">, at = new Date().toISOString()): Txn[] {
  if (list.some((t) => t.key === input.key && t.status !== "Failed")) throw new Error("This has already been paid or is still pending.");
  return [...list, { ...input, ref: `DEMO-${String(list.length + 1).padStart(5, "0")}`, at }];
}

/** Only a pending payment can change, so a repeated notice cannot count twice. */
export function settle(list: Txn[], ref: string, status: "Successful" | "Failed"): Txn[] {
  if (!list.some((t) => t.ref === ref && t.status === "Pending confirmation")) throw new Error("This payment is not pending.");
  return list.map((t) => (t.ref === ref ? { ...t, status } : t));
}
