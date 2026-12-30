"use client";

import { useState } from "react";
import { TenancyRecord } from "@/components/record/tenancy-record";
import { Select } from "@/components/ui/select";
import { useDatabase } from "@/lib/data/store";
import { tenanciesFor } from "@/lib/domain/rules";

export default function Page() {
  const db = useDatabase();
  const list = tenanciesFor(db, "yaw").map((t) => ({ id: t.id, value: `${db.people.find((p) => p.id === t.tenantId)!.name}, ${db.units.find((u) => u.id === t.unitId)!.name}` }));
  const [chosen, setChosen] = useState("");
  const current = list.find((t) => t.value === chosen) ?? list[0];
  if (!current) return <p>No managed tenancies.</p>;
  return (
    <>
      <div className="mb-6 max-w-md print:hidden"><Select label="Tenancy" value={current.value} options={list.map((t) => ({ value: t.value, icon: "agreement" as const }))} onChange={setChosen} /></div>
      <TenancyRecord key={current.id} me="yaw" tenancyId={current.id} />
    </>
  );
}
