"use client";

import Link from "next/link";
import { useState } from "react";
import { publicView } from "@/lib/domain/media";
import { defaults, offer, searchHostels, type Filters } from "@/lib/domain/search";
import type { Hostel } from "@/lib/data/hostels";
import { View } from "@/components/media/gallery";
import { useMedia } from "@/components/media/store";
import { BlockPicker } from "@/components/ui/block-picker";
import { MoneyInput } from "@/components/ui/money-input";
import { Select } from "@/components/ui/select";
import { Building, useList } from "./shared";
import { useHostels } from "./store";

const amenities = ["Wi-Fi", "Water tank", "Generator", "Kitchen", "Laundry", "Security guard", "Parking", "Study room"];
const cedi = (n: number) => `GH₵ ${n.toLocaleString("en-GH")}`;
const toggle = (active: boolean) => `rounded-lg px-3 py-2 text-sm font-semibold ${active ? "btn-3d" : "slab"}`;

function Cover({ hostel }: { hostel: Hostel }) {
  const cover = publicView(useMedia(`hostel:${hostel.id}`))[0];
  return cover && cover.type.startsWith("image") ? <View item={cover} className="h-44 w-full rounded-2xl object-cover" /> : <Building floors={2 + (hostel.name.length % 3)} />;
}

export function Search({ savedOnly = false }: { savedOnly?: boolean }) {
  const all = useHostels();
  const [f, setFilters] = useState<Filters>(defaults);
  const set = (change: Partial<Filters>) => setFilters({ ...f, ...change });
  const [more, setMore] = useState(false);
  const [saved, toggleSaved] = useList("rs-saved");
  const [compared, toggleCompare] = useList("rs-compare", 4);
  const shown = searchHostels(savedOnly ? all.filter((h) => saved.includes(h.id)) : all, f);
  const table = all.filter((h) => compared.includes(h.id));
  const rows: [string, (h: Hostel) => string][] = [["Price a year", (h) => cedi(h.price)], ["Distance", (h) => `${h.km} km`], ["Room", (h) => h.rooms?.map((r) => r.type).join(", ") ?? h.room], ["Spaces", (h) => String(h.spaces)], ["Charges", (h) => h.extra], ["Facilities", (h) => h.facilities.join(", ")]];

  return (
    <>
      <div className="slab mt-6 space-y-4 rounded-3xl p-5">
        <input type="search" aria-label="Search hostels" placeholder="Search hostel, area or campus" value={f.query} onChange={(e) => set({ query: e.target.value })} className="field" />
        <BlockPicker label="Campus" value={f.campus} options={["All", "UG", "KNUST", "UCC", "UPSA"]} onChange={(campus) => set({ campus })} />
        <div className="flex flex-wrap gap-3">
          <button type="button" aria-expanded={more} onClick={() => setMore(!more)} className={toggle(more)}>More filters</button>
          <button type="button" onClick={() => setFilters(defaults)} className="slab rounded-lg px-3 py-2 text-sm font-semibold">Clear all</button>
        </div>
        {more && (
          <div className="rise space-y-4">
            <BlockPicker label="Room type" value={f.room} options={["Any", "Single", "2 in a room", "4 in a room"]} onChange={(room) => set({ room })} />
            <div className="grid gap-4 sm:grid-cols-2">
              <MoneyInput label="Minimum a year" value={f.min ? String(f.min) : ""} step={500} onChange={(v) => set({ min: Number(v) })} />
              <MoneyInput label="Maximum a year" value={f.max ? String(f.max) : ""} step={500} onChange={(v) => set({ max: Number(v) })} />
            </div>
            <BlockPicker label="Within km of campus (0 means any)" value={f.km} options={[0, 1, 2, 5]} onChange={(km) => set({ km })} />
            <div className="flex flex-wrap gap-2">
              {amenities.map((a) => (
                <button key={a} type="button" aria-pressed={f.facilities.includes(a)} onClick={() => set({ facilities: f.facilities.includes(a) ? f.facilities.filter((x) => x !== a) : [...f.facilities, a] })} className={toggle(f.facilities.includes(a))}>{a}</button>
              ))}
              <button type="button" aria-pressed={f.openOnly} onClick={() => set({ openOnly: !f.openOnly })} className={toggle(f.openOnly)}>Has spaces</button>
            </div>
          </div>
        )}
        <Select label="Sort by" value={f.sort} options={(["Nearest to campus", "Lowest price", "Highest price", "Recently updated"] as const).map((value) => ({ value, icon: "timeline" as const }))} onChange={(sort) => set({ sort })} />
      </div>

      <p role="status" className="mt-6 text-sm text-muted">{shown.length} sample {shown.length === 1 ? "hostel" : "hostels"}</p>
      <ul className="mt-3 grid gap-7 sm:grid-cols-2">
        {shown.map((h) => {
          const o = offer(h, f.room)!;
          return (
            <li key={h.id} className="slab flex flex-col gap-3 rounded-3xl rounded-tr-none p-4 transition duration-300 hover:-translate-y-1.5">
              <Cover hostel={h} />
              <h2 className="font-display text-xl font-bold">{h.name}</h2>
              <p className="text-sm text-muted">{h.area}, {h.km} km from {h.campus}</p>
              <p className="font-display text-2xl font-bold">{cedi(o.price)}<span className="text-sm font-medium text-muted"> a bed, a year</span></p>
              <p className={`text-sm font-semibold ${o.spaces ? "text-primary" : "text-danger"}`}>{o.room}, {o.spaces ? `${o.spaces} available` : "full"}</p>
              <p className="text-xs text-muted">{h.facilities.slice(0, 4).join(", ")}. Not assessed.</p>
              <div className="mt-auto flex flex-wrap gap-3">
                <Link href={`/hostels/${h.id}`} className="btn-3d rounded-lg px-4 py-2 text-sm font-semibold">View details</Link>
                <button type="button" aria-pressed={saved.includes(h.id)} onClick={() => toggleSaved(h.id)} className={toggle(saved.includes(h.id))}>{saved.includes(h.id) ? "Saved" : "Save"}</button>
                <button type="button" aria-pressed={compared.includes(h.id)} disabled={!compared.includes(h.id) && compared.length >= 4} onClick={() => toggleCompare(h.id)} className={`${toggle(compared.includes(h.id))} disabled:opacity-50`}>{compared.includes(h.id) ? "Comparing" : "Compare"}</button>
              </div>
            </li>
          );
        })}
        {shown.length === 0 && <li className="text-muted">{savedOnly && !saved.length ? "Nothing saved yet." : "Nothing matches. Try clearing a filter."}</li>}
      </ul>

      <section id="compare" className="slab mt-10 scroll-mt-20 rounded-3xl p-5">
        <h2 className="font-display text-2xl font-bold">Comparison ({table.length} of 4)</h2>
        {table.length < 2 ? (
          <p className="mt-2 text-sm text-muted">Choose Compare on two or more hostels.</p>
        ) : (
          <div className="mt-4 overflow-x-auto" tabIndex={0} role="region" aria-label="Comparison table">
            <table className="w-full min-w-[32rem] text-left text-sm">
              <thead>
                <tr><td />{table.map((h) => <th key={h.id} className="p-2 font-display text-base">{h.name}<button type="button" onClick={() => toggleCompare(h.id)} className="block text-xs font-semibold text-muted underline">Remove</button></th>)}</tr>
              </thead>
              <tbody>
                {rows.map(([label, cell]) => (
                  <tr key={label} className="border-t border-line align-top">
                    <th scope="row" className="p-2 text-muted">{label}</th>
                    {table.map((h) => <td key={h.id} className="p-2 font-medium">{cell(h)}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  );
}
