"use client";

import Link from "next/link";
import { useState } from "react";
import { Building, useList } from "@/components/hostels/shared";
import { View } from "@/components/media/gallery";
import { useMedia } from "@/components/media/store";
import { BlockPicker } from "@/components/ui/block-picker";
import { MoneyInput } from "@/components/ui/money-input";
import { Select } from "@/components/ui/select";
import { useAllHomes } from "./store";
import { homes as samples, type Home } from "@/lib/data/homes";
import { publicView } from "@/lib/domain/media";

export const cedi = (n: number) => `GH₵ ${n.toLocaleString("en-GH")}`;
const types = ["Any type", "Single room", "Chamber and hall", "Studio", "Apartment", "House"];
const regions = ["All regions", ...new Set(samples.map((h) => h.region))];
const sorts = ["Recently updated", "Lowest price", "Highest price"];
const options = (list: string[]) => list.map((value) => ({ value, icon: "property" as const }));
const toggle = (on: boolean) => `rounded-lg px-3 py-2 text-sm font-semibold ${on ? "btn-3d" : "slab"}`;
const blank = { query: "", region: "All regions", type: "Any type", beds: 0, max: "", furnished: false, parking: false, now: false, saved: false, sort: "Recently updated" };

function Cover({ home }: { home: Home }) {
  const cover = publicView(useMedia(`home:${home.id}`))[0];
  return cover?.type.startsWith("image") ? <View item={cover} className="h-44 w-full rounded-2xl object-cover" /> : <Building floors={1 + (home.beds % 3)} />;
}

export function Find() {
  const homes = useAllHomes().filter((h) => h.status === "Published");
  const [f, setF] = useState(blank);
  const set = (change: Partial<typeof blank>) => setF({ ...f, ...change });
  const [saved, save] = useList("rs-home-saved");
  const [compared, compare] = useList("rs-home-compare", 4);
  const shown = homes
    .filter((h) => (f.region === "All regions" || h.region === f.region) && (f.type === "Any type" || h.type === f.type) && h.beds >= f.beds && (!f.max || h.rent <= Number(f.max)))
    .filter((h) => (!f.furnished || h.furnished) && (!f.parking || h.parking) && (!f.now || h.available === "Available now") && (!f.saved || saved.includes(h.id)))
    .filter((h) => `${h.title} ${h.area}`.toLowerCase().includes(f.query.trim().toLowerCase()))
    .sort((a, b) => (f.sort === "Lowest price" ? a.rent - b.rent : f.sort === "Highest price" ? b.rent - a.rent : b.updated.localeCompare(a.updated)));
  const table = homes.filter((h) => compared.includes(h.id));
  const rows: [string, (h: Home) => string][] = [["Location", (h) => h.area], ["Rent a month", (h) => cedi(h.rent)], ["Advance", (h) => `${h.advance} months`], ["Deposit", (h) => cedi(h.deposit)], ["Charges", (h) => h.charges], ["Beds and baths", (h) => `${h.beds} and ${h.baths}`], ["Furnished", (h) => (h.furnished ? "Yes" : "No")], ["Parking", (h) => (h.parking ? "Yes" : "No")], ["Available", (h) => h.available]];

  return (
    <>
      <div className="slab mt-6 space-y-4 rounded-3xl p-5">
        <input type="search" aria-label="Search location" placeholder="Search town or neighbourhood" value={f.query} onChange={(e) => set({ query: e.target.value })} className="field" />
        <div className="grid gap-4 sm:grid-cols-3">
          <Select label="Region" value={f.region} options={options(regions)} onChange={(region) => set({ region })} />
          <Select label="Property type" value={f.type} options={options(types)} onChange={(type) => set({ type })} />
          <Select label="Sort by" value={f.sort} options={options(sorts)} onChange={(sort) => set({ sort })} />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <BlockPicker label="Bedrooms, at least (0 is any)" value={f.beds} options={[0, 1, 2, 3]} onChange={(beds) => set({ beds })} />
          <MoneyInput label="Maximum rent a month" value={f.max} step={250} onChange={(max) => set({ max })} />
        </div>
        <div className="flex flex-wrap gap-3">
          {([["furnished", "Furnished"], ["parking", "Parking"], ["now", "Available now"], ["saved", "Saved only"]] as const).map(([key, label]) => (
            <button key={key} type="button" aria-pressed={f[key]} onClick={() => set({ [key]: !f[key] })} className={toggle(f[key])}>{label}</button>
          ))}
          <button type="button" onClick={() => setF(blank)} className="text-sm font-semibold text-primary underline">Clear filters</button>
        </div>
      </div>
      <p role="status" className="mt-6 text-sm text-muted">{shown.length} sample {shown.length === 1 ? "home" : "homes"}</p>
      <ul className="mt-3 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((h) => (
          <li key={h.id} className="slab flex flex-col gap-3 rounded-3xl rounded-tr-none p-4">
            <Cover home={h} />
            <h2 className="font-display text-xl font-bold">{h.title}</h2>
            <p className="text-sm text-muted">{h.area}. {h.type}, {h.beds} bed, {h.baths} bath</p>
            <p className="font-display text-2xl font-bold">{cedi(h.rent)}<span className="text-sm font-medium text-muted"> a month</span></p>
            <p className="text-xs text-muted">{h.furnished ? "Furnished" : "Unfurnished"}. {h.available}. Not assessed. Updated {h.updated}</p>
            <div className="mt-auto flex flex-wrap gap-3">
              <Link href={`/rentals/${h.id}`} className={toggle(true)}>View</Link>
              <button type="button" aria-pressed={saved.includes(h.id)} onClick={() => save(h.id)} className={toggle(saved.includes(h.id))}>{saved.includes(h.id) ? "Saved" : "Save"}</button>
              <button type="button" aria-pressed={compared.includes(h.id)} onClick={() => compare(h.id)} className={toggle(compared.includes(h.id))}>{compared.includes(h.id) ? "Comparing" : "Compare"}</button>
            </div>
          </li>
        ))}
      </ul>
      {table.length > 1 && (
        <div className="slab mt-10 overflow-x-auto rounded-3xl p-5" tabIndex={0} role="region" aria-label="Property comparison">
          <table className="w-full min-w-[32rem] text-left text-sm">
            <thead><tr><td />{table.map((h) => <th key={h.id} className="p-2 font-display">{h.title}</th>)}</tr></thead>
            <tbody>
              {rows.map(([label, cell]) => (
                <tr key={label} className="border-t border-line align-top"><th scope="row" className="p-2 text-muted">{label}</th>{table.map((h) => <td key={h.id} className="p-2">{cell(h)}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
