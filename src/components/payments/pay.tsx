"use client";

import { useState } from "react";
import { createStore } from "@/components/hostels/store";
import { BlockPicker } from "@/components/ui/block-picker";
import { Select } from "@/components/ui/select";
import { cedis, day } from "@/lib/domain/format";
import { addTxn, settle, type Txn } from "@/lib/domain/payments";

export const txnStore = createStore<Txn[]>("rs-txns", []);
const methods = ["MTN Mobile Money", "Telecel Cash", "AT Money", "Visa", "Mastercard", "Bank transfer"] as const;

type Props = { id: string; payer: string; recipient: string; purpose: string; amount: number; onSuccess: (ref: string) => void };

export function Pay({ id, payer, recipient, purpose, amount, onSuccess }: Props) {
  const [method, setMethod] = useState<(typeof methods)[number]>(methods[0]);
  const [outcome, setOutcome] = useState<Txn["status"]>("Successful");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  function pay() {
    setBusy(true);
    setMessage("Processing the simulated payment…");
    setTimeout(() => {
      try {
        const next = addTxn(txnStore.read(), { key: id, payer, recipient, purpose, amount, method, status: outcome });
        txnStore.save(next);
        setMessage(outcome === "Failed" ? "The payment failed. Nothing was recorded as paid. You can try again." : outcome === "Successful" ? "Payment successful (simulated). A sample receipt is below." : "Pending. It is not paid yet. Check it in the history below.");
        if (outcome === "Successful") onSuccess(next.at(-1)!.ref);
      } catch (error) {
        setMessage((error as Error).message);
      }
      setBusy(false);
    }, 900);
  }

  return (
    <div className="mt-4 space-y-4">
      <dl className="well rounded-2xl p-4 text-sm">
        {[["To", recipient], ["For", purpose], ["Amount", cedis(amount)], ["Processing charge", "None in this demo"], ["Refunds", "Depend on your agreed terms and are not automatic"]].map(([term, value]) => (
          <div key={term} className="flex justify-between gap-3 py-1"><dt className="text-muted">{term}</dt><dd className="text-right font-semibold">{value}</dd></div>
        ))}
      </dl>
      <Select label="Payment method (demo)" value={method} options={methods.map((value) => ({ value, icon: "payment" as const }))} onChange={setMethod} />
      <BlockPicker label="Demo outcome" value={outcome} options={["Successful", "Pending confirmation", "Failed"]} onChange={setOutcome} />
      <button type="button" disabled={busy} onClick={pay} className="btn-3d rounded-lg px-5 py-3 text-sm font-semibold disabled:opacity-50">Pay {cedis(amount)} (simulated)</button>
      <p className="text-xs text-muted">No money moves. Never enter a card number, PIN or one-time code.</p>
      <p role="status" className="text-sm font-semibold">{message}</p>
    </div>
  );
}

export function History({ mine, onSettled }: { mine: (t: Txn) => boolean; onSettled?: (t: Txn) => void }) {
  const all = txnStore.use();
  const list = all.filter(mine).reverse();
  return (
    <section className="mt-8">
      <h2 className="font-display text-xl font-semibold">Transactions</h2>
      {list.length === 0 && <p className="mt-2 text-sm text-muted">No simulated transactions yet.</p>}
      <ul className="mt-3 space-y-3">
        {list.map((t) => (
          <li key={t.ref} className="slab rounded-2xl p-4 text-sm">
            <p className="font-semibold">{cedis(t.amount)}, {t.status}</p>
            <p className="text-muted">{t.purpose}. {t.ref}</p>
            {t.status === "Successful" && (
              <details className="mt-2">
                <summary className="cursor-pointer font-semibold text-primary">Sample receipt</summary>
                <div className="well mt-2 rounded-xl border-2 border-dashed border-warn p-4">
                  <p className="font-bold text-warn">DEMO RECEIPT. No money was paid.</p>
                  <p>From {t.payer} to {t.recipient}</p>
                  <p>{cedis(t.amount)} by {t.method}, {day(t.at)}</p>
                </div>
              </details>
            )}
            {t.status === "Pending confirmation" && onSettled && (
              <div className="mt-3 flex gap-3">
                {(["Successful", "Failed"] as const).map((status) => (
                  <button key={status} type="button" className="slab rounded-lg px-3 py-2 font-semibold" onClick={() => { txnStore.save(settle(txnStore.read(), t.ref, status)); if (status === "Successful") onSettled(t); }}>Simulate {status.toLowerCase()}</button>
                ))}
              </div>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
