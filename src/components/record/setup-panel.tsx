"use client";

import { useState } from "react";
import { Panel } from "@/components/dashboard/panel";
import { IconTile } from "@/components/icons";
import { MoneyInput } from "@/components/ui/money-input";
import { save } from "@/lib/data/store";
import { cedis } from "@/lib/domain/format";
import { advanceInvite, setTerms } from "@/lib/domain/rules";
import type { Database, Tenancy } from "@/lib/domain/types";

type Props = { db: Database; me: string; tenancy: Tenancy; landlord: boolean };

export function SetupPanel({ db, me, tenancy, landlord }: Props) {
  const [deposit, setDeposit] = useState(tenancy.deposit ? String(tenancy.deposit / 100) : "");
  const [conditions, setConditions] = useState(tenancy.conditions ?? "");
  const [message, setMessage] = useState("");
  const editable = landlord && tenancy.invite !== "Accepted";
  const { agreement } = tenancy;

  function attempt(next: () => Database, done: string) {
    try {
      save(next());
      setMessage(done);
    } catch (error) {
      setMessage((error as Error).message);
    }
  }

  function upload(file?: File) {
    if (!file) return;
    if (!["application/pdf", "image/jpeg", "image/png"].includes(file.type) || file.size > 1024 * 1024) return setMessage("Use a PDF, JPG or PNG up to 1 MB.");
    const reader = new FileReader();
    reader.onload = () => attempt(() => setTerms(db, me, tenancy.id, { agreement: { name: file.name, data: String(reader.result) } }), "Agreement attached.");
    reader.readAsDataURL(file);
  }

  return (
    <Panel title="Terms and agreement" className="mt-6">
      <p className="text-sm">
        Invitation: <span className={`font-bold ${tenancy.invite === "Accepted" ? "text-primary" : "text-warn"}`}>{tenancy.invite ?? "Not sent"}</span>
      </p>
      {editable && (
        <button type="button" onClick={() => attempt(() => advanceInvite(db, me, tenancy.id), "Simulated. No message was sent.")} className="btn-3d mt-3 rounded-lg px-4 py-2 text-sm font-semibold print:hidden">
          {tenancy.invite ? "Simulate tenant accepting" : "Send invitation"}
        </button>
      )}

      {editable ? (
        <form className="mt-5 space-y-4 print:hidden" onSubmit={(e) => { e.preventDefault(); attempt(() => setTerms(db, me, tenancy.id, { deposit: Math.round(Number(deposit) * 100), conditions: conditions.trim() }), "Terms saved."); }}>
          <MoneyInput label="Deposit" value={deposit} step={100} onChange={setDeposit} />
          <label className="block text-sm font-semibold">
            Tenancy conditions
            <textarea rows={3} maxLength={1000} value={conditions} onChange={(e) => setConditions(e.target.value)} className="field" />
          </label>
          <div className="flex flex-wrap gap-3">
            <button className="slab rounded-lg px-4 py-2 text-sm font-semibold">Save terms</button>
            <label className="slab flex cursor-pointer items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold focus-within:outline-2 focus-within:outline-primary">
              <IconTile name="agreement" size={24} />
              {agreement ? "Replace agreement" : "Attach agreement"}
              <input type="file" accept=".pdf,.jpg,.jpeg,.png" className="sr-only" onChange={(e) => upload(e.target.files?.[0])} />
            </label>
          </div>
        </form>
      ) : (
        <p className="mt-4 text-sm">
          Deposit: {tenancy.deposit ? cedis(tenancy.deposit) : "none recorded"}. Conditions: {tenancy.conditions || "none recorded"}.
        </p>
      )}

      {agreement && (
        <div className="mt-5 print:hidden">
          <a href={agreement.data} download={agreement.name} className="text-sm font-semibold text-primary underline">
            Download {agreement.name}
          </a>
          {agreement.data.startsWith("data:image") ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={agreement.data} alt="Tenancy agreement" className="well mt-3 max-h-96 rounded-xl p-2" />
          ) : (
            <iframe src={agreement.data} title="Tenancy agreement" className="well mt-3 h-96 w-full rounded-xl p-2" />
          )}
        </div>
      )}
      <p role="status" className="mt-3 text-sm font-semibold text-muted">{message}</p>
    </Panel>
  );
}
