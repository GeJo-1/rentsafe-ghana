"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { BlockPicker } from "@/components/ui/block-picker";
import { DatePicker } from "@/components/ui/date-picker";
import { MoneyInput } from "@/components/ui/money-input";
import { Select } from "@/components/ui/select";
import { save, useDatabase } from "@/lib/data/store";
import { advanceWarning, createTenancy, tenanciesFor } from "@/lib/domain/rules";

const ME = "ama";

export function NewTenancyForm() {
  const db = useDatabase();
  const router = useRouter();
  const asked = useSearchParams().get("unit");
  const mine = db.properties.filter((p) => p.ownerId === ME);
  const options = db.units.flatMap((u) => {
    const property = mine.find((p) => p.id === u.propertyId);
    return property ? [{ id: u.id, value: `${u.name}, ${property.name}`, icon: "unit" as const }] : [];
  });

  const [unit, setUnit] = useState<string | null>(null);
  const [tenantName, setTenant] = useState("");
  const [start, setStart] = useState("2027-01-01");
  const [end, setEnd] = useState("2027-12-31");
  const [rent, setRent] = useState("");
  const [advanceMonths, setAdvance] = useState(6);
  const [error, setError] = useState("");

  const chosen = options.find((o) => (unit ? o.value === unit : o.id === asked)) ?? options[0];
  const warning = advanceWarning({ start, end, advanceMonths });
  if (!chosen) return <p>Add a unit first. You have {tenanciesFor(db, ME).length} tenancies.</p>;

  return (
    <form
      className="slab space-y-5 rounded-3xl p-6"
      onSubmit={(e) => {
        e.preventDefault();
        try {
          const result = createTenancy(db, ME, { unitId: chosen.id, tenantName, start, end, monthlyRent: Math.round(Number(rent) * 100), advanceMonths });
          save(result.db);
          router.push(`/landlord/tenancies/${result.id}`);
        } catch (problem) {
          setError((problem as Error).message);
        }
      }}
    >
      <Select label="Unit" value={chosen.value} options={options} onChange={setUnit} />
      <label className="block text-sm font-semibold">Tenant’s name<input className="field" value={tenantName} onChange={(e) => setTenant(e.target.value)} /></label>
      <div className="grid gap-4 sm:grid-cols-2">
        <DatePicker label="Start date" value={start} onChange={setStart} />
        <DatePicker label="End date" value={end} onChange={setEnd} />
      </div>
      <MoneyInput label="Monthly rent" value={rent} step={100} onChange={setRent} />
      <BlockPicker label="Months of advance" value={advanceMonths} options={[1, 3, 6, 12, 24]} onChange={setAdvance} />
      {warning && <p role="alert" className="well rounded-xl border-2 border-warn p-4 text-sm font-semibold text-warn">{warning}</p>}
      <p role="alert" className="text-sm font-semibold text-danger">{error}</p>
      <button className="btn-3d rounded-lg px-5 py-3 text-sm font-semibold">{warning ? "Record anyway" : "Save tenancy"}</button>
    </form>
  );
}
