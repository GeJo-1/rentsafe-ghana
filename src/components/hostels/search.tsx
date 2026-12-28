"use client";

import Link from "next/link";
import { useState } from "react";
import { BlockPicker } from "@/components/ui/block-picker";
import { Select } from "@/components/ui/select";
import { Building, useList } from "./shared";
import { useHostels } from "./store";

const campuses = ["All", "UG", "KNUST", "UCC", "UPSA"] as const;
const budgets = ["Any price", "Up to 5,000", "Up to 7,000", "Up to 10,000"] as const;
const sorts = ["Nearest to campus", "Lowest price", "Recently updated"] as const;

export function Search() {
  const hostels = useHostels();
  const [campus, setCampus] = useState<(typeof campuses)[number]>("All");
  const [budget, setBudget] = useState<(typeof budgets)[number]>("Any price");
  const [sort, setSort] = useState<(typeof sorts)[number]>("Nearest to campus");
  const [query, setQuery] = useState("");
  const [savedOnly, setSavedOnly] = useState(false);
  const [saved, toggleSaved] = useList("rs-saved");
  const [compared, toggleCompare] = useList("rs-compare", 4);

  const max = budget === "Any price" ? Infinity : Number(budget.replace(/\D/g, ""));
  const shown = hostels
    .filter((h) => (campus === "All" || h.campus === campus) && h.price <= max && (!savedOnly || saved.includes(h.id)))
    .filter((h) => `${h.name} ${h.area} ${h.facilities.join(" ")}`.toLowerCase().includes(query.trim().toLowerCase()))
    .sort((a, b) => (sort === "Lowest price" ? a.price - b.price : sort === "Nearest to campus" ? a.km - b.km : b.updated.localeCompare(a.updated)));
  const table = hostels.filter((h) => compared.includes(h.id));
  const rows = [["Price a year", ...table.map((h) => `GH₵ ${h.price.toLocaleString("en-GH")}`)], ["Distance", ...table.map((h) => `${h.km} km`)], ["Room", ...table.map((h) => h.room)], ["Spaces", ...table.map((h) => String(h.spaces))], ["Charges", ...table.map((h) => h.extra)], ["Facilities", ...table.map((h) => h.facilities.join(", "))]];

  return (
    <>
      <div className="slab mt-6 space-y-4 rounded-3xl p-5">
        <input type="search" aria-label="Search hostels" placeholder="Search name, area or facility" value={query} onChange={(e) => setQuery(e.target.value)} className="field" />
        <BlockPicker label="Campus" value={campus} options={[...campuses]} onChange={setCampus} />
        <div className="grid gap-4 sm:grid-cols-2">
          <Select label="Budget a year (GH₵)" value={budget} options={budgets.map((value) => ({ value, icon: "payment" as const }))} onChange={setBudget} />
          <Select label="Sort by" value={sort} options={sorts.map((value) => ({ value, icon: "timeline" as const }))} onChange={setSort} />
        </div>
        <button type="button" aria-pressed={savedOnly} onClick={() => setSavedOnly(!savedOnly)} className={`rounded-lg px-4 py-2 text-sm font-semibold ${savedOnly ? "btn-3d" : "slab"}`}>
          Saved only ({saved.length})
        </button>
      </div>

      <p role="status" className="mt-6 text-sm text-muted">{shown.length} sample hostels</p>
      <ul className="mt-3 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((h) => (
          <li key={h.id} className="slab flex flex-col gap-3 rounded-3xl rounded-tr-none p-4 transition duration-300 hover:-translate-y-1.5">
            <Building floors={2 + (h.name.length % 3)} />
            <Link href={`/hostels/${h.id}`} className="font-display text-xl font-bold underline-offset-4 hover:underline">{h.name}</Link>
            <p className="text-sm text-muted">{h.area}, {h.km} km from {h.campus}</p>
            <p className="font-display text-2xl font-bold">GH₵ {h.price.toLocaleString("en-GH")}<span className="text-sm font-medium text-muted"> a bed, a year</span></p>
            <p className={`text-sm font-semibold ${h.spaces ? "text-primary" : "text-danger"}`}>{h.room}, {h.spaces ? `${h.spaces} spaces` : "full"}</p>
            <div className="mt-auto flex gap-3">
              <button type="button" aria-pressed={saved.includes(h.id)} onClick={() => toggleSaved(h.id)} className={`rounded-lg px-3 py-2 text-sm font-semibold ${saved.includes(h.id) ? "btn-3d" : "slab"}`}>
                {saved.includes(h.id) ? "Saved" : "Save"}
              </button>
              <button type="button" aria-pressed={compared.includes(h.id)} disabled={!compared.includes(h.id) && compared.length >= 4} onClick={() => toggleCompare(h.id)} className={`rounded-lg px-3 py-2 text-sm font-semibold disabled:opacity-50 ${compared.includes(h.id) ? "btn-3d" : "slab"}`}>
                {compared.includes(h.id) ? "Comparing" : "Compare"}
              </button>
            </div>
          </li>
        ))}
        {shown.length === 0 && <li className="text-muted">No sample hostel matches. Try a wider budget or another campus.</li>}
      </ul>

      {table.length > 1 && (
        <section className="slab mt-10 rounded-3xl p-5">
          <h2 className="font-display text-2xl font-bold">Comparison ({table.length} of 4)</h2>
          <div className="mt-4 overflow-x-auto" tabIndex={0} role="region" aria-label="Comparison table">
            <table className="w-full min-w-[34rem] text-left text-sm">
              <thead>
                <tr><td />{table.map((h) => <th key={h.id} className="p-2 font-display text-base">{h.name}</th>)}</tr>
              </thead>
              <tbody>
                {rows.map(([label, ...cells]) => (
                  <tr key={label} className="border-t border-line align-top">
                    <th scope="row" className="p-2 text-muted">{label}</th>
                    {cells.map((cell, i) => <td key={i} className="p-2 font-medium">{cell}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </>
  );
}
