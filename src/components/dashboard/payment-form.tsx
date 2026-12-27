"use client";

import { useState } from "react";
import { BlockPicker } from "@/components/ui/block-picker";
import { MoneyInput } from "@/components/ui/money-input";
import { Select } from "@/components/ui/select";
import { save } from "@/lib/data/store";
import { cedis, day } from "@/lib/domain/format";
import { periodEnd, recordPayment, uncoveredFrom } from "@/lib/domain/rules";
import type { Database, Payment, Tenancy } from "@/lib/domain/types";
import { FileDrop } from "./file-drop";

export function PaymentForm({ db, me, tenancy }: { db: Database; me: string; tenancy: Tenancy }) {
  const [months, setMonths] = useState(6);
  const [amount, setAmount] = useState<string | null>(null); // null follows the rent
  const [method, setMethod] = useState<Payment["method"]>("Mobile Money");
  const [reference, setReference] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [message, setMessage] = useState({ text: "", bad: false });

  const from = uncoveredFrom(db, tenancy);
  const to = from ? periodEnd(from, months, tenancy.end) : null;
  const value = amount ?? String((tenancy.monthlyRent * months) / 100);

  return (
    <>
      {from && to ? (
        <form
          className="space-y-4"
          onSubmit={(event) => {
            event.preventDefault();
            try {
              save(
                recordPayment(db, me, {
                  tenancyId: tenancy.id,
                  amount: Math.round(Number(value) * 100),
                  method,
                  from,
                  to,
                  reference: reference.trim() || undefined,
                  evidence: file ? { name: file.name, size: file.size } : undefined,
                }),
              );
              setMessage({ text: `Submitted ${cedis(Math.round(Number(value) * 100))}. It is now waiting for your landlord.`, bad: false });
              setAmount(null);
              setReference("");
              setFile(null);
            } catch (error) {
              setMessage({ text: (error as Error).message, bad: true });
            }
          }}
        >
          <BlockPicker label="Months covered" filled value={months} options={[1, 2, 3, 4, 5, 6]} onChange={(n) => { setMonths(n); setAmount(null); }} />
          <MoneyInput label="Amount" value={value} step={tenancy.monthlyRent / 100} onChange={setAmount} />
          <div className="grid gap-4 sm:grid-cols-2">
            <Select
              label="Method"
              value={method}
              onChange={setMethod}
              options={[
                { value: "Mobile Money", icon: "message", hint: "Add the transaction ID" },
                { value: "Bank transfer", icon: "property", hint: "Add the bank reference" },
                { value: "Cash", icon: "payment", hint: "Attach a signed receipt" },
              ]}
            />
            <label className="text-sm font-semibold">
              Reference (optional)
              <input value={reference} onChange={(e) => setReference(e.target.value)} maxLength={40} className="field" />
            </label>
          </div>
          <p className="text-sm text-muted">Covers {day(from)} to {day(to)}.</p>
          <FileDrop file={file} onFile={setFile} />
          <button type="submit" className="btn-3d rounded-lg px-5 py-3 text-sm font-semibold">
            Submit for acknowledgement
          </button>
        </form>
      ) : (
        <p className="text-muted">Every month of this tenancy already has a payment recorded.</p>
      )}
      <p role="status" className={`mt-3 text-sm font-semibold ${message.bad ? "text-danger" : "text-primary"}`}>{message.text}</p>
    </>
  );
}
