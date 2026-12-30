"use client";

import Link from "next/link";
import { useState } from "react";
import { BlockPicker } from "@/components/ui/block-picker";
import { MoneyInput } from "@/components/ui/money-input";
import { Select } from "@/components/ui/select";
import type { Home } from "@/lib/data/homes";
import { checkHome } from "@/lib/domain/listing";
import { listingsStore, type Status } from "./store";

const types: Home["type"][] = ["Single room", "Chamber and hall", "Studio", "Apartment", "House"];
const regions = ["Greater Accra", "Ashanti", "Western", "Central", "Eastern", "Northern", "Volta"];
const options = <T extends string>(list: T[]) => list.map((value) => ({ value, icon: "property" as const }));
const empty = { title: "", area: "", rent: "", deposit: "" };

export function MyListings({ by = "Ama Owusu" }: { by?: string }) {
  const all = listingsStore.use();
  const mine = all.filter((h) => h.by === by);
  const [text, setText] = useState(empty);
  const [type, setType] = useState<Home["type"]>("Apartment");
  const [region, setRegion] = useState(regions[0]);
  const [beds, setBeds] = useState(1);
  const [baths, setBaths] = useState(1);
  const [furnished, setFurnished] = useState("Unfurnished");
  const [parking, setParking] = useState("No parking");
  const [message, setMessage] = useState("");
  const setStatus = (id: string, status: Status) => listingsStore.save(all.map((h) => (h.id === id ? { ...h, status, updated: new Date().toISOString().slice(0, 10) } : h)));
  const small = "slab rounded-lg px-3 py-2 text-sm font-semibold";

  return (
    <>
      <ul className="mt-6 space-y-4">
        {mine.map((h) => (
          <li key={h.id} className="slab rounded-2xl p-5">
            <p className="font-display text-lg font-bold">{h.title}</p>
            <p className="text-sm text-muted">{h.area}, GH₵ {h.rent.toLocaleString("en-GH")} a month. <strong>{h.status}</strong></p>
            <div className="mt-3 flex flex-wrap gap-3">
              {h.status !== "Published" && <button type="button" className="btn-3d rounded-lg px-3 py-2 text-sm font-semibold" onClick={() => setStatus(h.id, "Published")}>Publish</button>}
              {h.status === "Published" && <button type="button" className={small} onClick={() => setStatus(h.id, "Rented")}>Mark rented</button>}
              {h.status !== "Withdrawn" && <button type="button" className={small} onClick={() => setStatus(h.id, "Withdrawn")}>Withdraw</button>}
              <Link href={`/rentals/${h.id}`} className={small}>Preview</Link>
              <Link href={by === "Yaw Asante" ? "/manager/media" : "/landlord/media"} className={small}>Add photos</Link>
            </div>
          </li>
        ))}
        {mine.length === 0 && <li className="text-muted">You have not created a listing yet.</li>}
      </ul>

      <form
        className="slab mt-8 space-y-4 rounded-3xl p-5"
        onSubmit={(e) => {
          e.preventDefault();
          const listing = {
            id: `mine-${all.length + 1}`, title: text.title.trim(), area: text.area.trim(), type, region, beds, baths,
            rent: text.rent ? Number(text.rent) : NaN, deposit: Number(text.deposit || 0), advance: 6,
            charges: "Ask the landlord about utility charges", furnished: furnished === "Furnished", parking: parking === "Parking",
            available: "Available now", by, updated: new Date().toISOString().slice(0, 10), status: "Draft" as const,
          };
          try {
            checkHome(listing);
            listingsStore.save([...all, listing]);
            setText(empty);
            setMessage("Saved as a draft. Publish it to show it on Find a Home.");
          } catch (error) {
            setMessage((error as Error).message);
          }
        }}
      >
        <h2 className="font-display text-2xl font-bold">New listing</h2>
        <label className="block text-sm font-semibold">Title<input className="field" maxLength={60} value={text.title} onChange={(e) => setText({ ...text, title: e.target.value })} /></label>
        <label className="block text-sm font-semibold">Neighbourhood and town<input className="field" maxLength={60} value={text.area} onChange={(e) => setText({ ...text, area: e.target.value })} /></label>
        <div className="grid gap-4 sm:grid-cols-2">
          <Select label="Type" value={type} options={options(types)} onChange={setType} />
          <Select label="Region" value={region} options={options(regions)} onChange={setRegion} />
        </div>
        <BlockPicker label="Bedrooms" value={beds} options={[1, 2, 3, 4]} onChange={setBeds} />
        <BlockPicker label="Bathrooms" value={baths} options={[1, 2, 3]} onChange={setBaths} />
        <BlockPicker label="Furnishing" value={furnished} options={["Unfurnished", "Furnished"]} onChange={setFurnished} />
        <BlockPicker label="Parking" value={parking} options={["No parking", "Parking"]} onChange={setParking} />
        <MoneyInput label="Rent a month" value={text.rent} step={100} onChange={(rent) => setText((t) => ({ ...t, rent }))} />
        <MoneyInput label="Security deposit" value={text.deposit} step={100} onChange={(deposit) => setText((t) => ({ ...t, deposit }))} />
        <p className="text-sm text-muted">Advance is set to six months.</p>
        <p role="status" className="text-sm font-semibold">{message}</p>
        <button className="btn-3d rounded-lg px-5 py-3 text-sm font-semibold">Save draft</button>
      </form>
    </>
  );
}
