"use client";

import Link from "next/link";
import { useState } from "react";
import { BlockPicker } from "@/components/ui/block-picker";
import type { Hostel } from "@/lib/data/hostels";
import { checkListing, checkNewListing, type RoomType } from "@/lib/domain/requests";
import { addedStore } from "./store";

const types = ["Single", "2 in a room", "4 in a room"] as const;
const amenities = ["Wi-Fi", "Water tank", "Generator", "Kitchen", "Laundry", "Security guard", "Parking", "Study room"];
const today = () => new Date().toISOString().slice(0, 10);
const num = (value: string) => (value.trim() ? Number(value) : NaN);

export function RoomEditor({ hostel, onDone }: { hostel: Hostel; onDone: (message: string) => void }) {
  return (
    <form
      className="mt-3 space-y-3"
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        try {
          const rooms = hostel.rooms!.map((r, i) => ({ type: r.type, ...checkListing({ price: num(String(data.get(`price${i}`))), spaces: num(String(data.get(`spaces${i}`))) }) }));
          addedStore.save(addedStore.read().map((h) => (h.id === hostel.id ? { ...h, rooms, updated: today() } : h)));
          onDone(`${hostel.name} updated.`);
        } catch (error) {
          onDone((error as Error).message);
        }
      }}
    >
      {hostel.rooms!.map((r, i) => (
        <fieldset key={r.type} className="flex items-end gap-3">
          <legend className="text-sm font-bold">{r.type}</legend>
          <label className="flex-1 text-sm">Price<input key={r.price} name={`price${i}`} defaultValue={r.price} inputMode="numeric" className="field" /></label>
          <label className="w-20 text-sm">Spaces<input key={r.spaces} name={`spaces${i}`} defaultValue={r.spaces} inputMode="numeric" className="field" /></label>
        </fieldset>
      ))}
      <button className="slab rounded-lg px-4 py-2 text-sm font-semibold">Save rooms</button>
    </form>
  );
}

export function NewListing() {
  const [text, setText] = useState({ name: "", area: "", km: "", extra: "" });
  const [campus, setCampus] = useState<Hostel["campus"]>("UG");
  const [rooms, setRooms] = useState(types.map(() => ({ price: "", spaces: "" })));
  const [chosen, setChosen] = useState<string[]>([]);
  const [error, setError] = useState("");
  const [created, setCreated] = useState("");
  const field = (key: keyof typeof text, label: string) => (
    <label className="block text-sm font-semibold">{label}<input className="field" maxLength={60} value={text[key]} onChange={(e) => setText({ ...text, [key]: e.target.value })} /></label>
  );

  return (
    <form
      className="slab mt-8 space-y-4 rounded-3xl p-5"
      onSubmit={(e) => {
        e.preventDefault();
        const priced: RoomType[] = types.flatMap((type, i) => (rooms[i].price.trim() ? [{ type, price: num(rooms[i].price), spaces: num(rooms[i].spaces) }] : []));
        try {
          checkNewListing({ name: text.name, area: text.area, km: num(text.km), rooms: priced });
          const list = addedStore.read();
          const id = `new-${list.length + 1}`;
          addedStore.save([...list, { id, name: text.name.trim(), area: text.area.trim(), campus, km: num(text.km), extra: text.extra.trim() || "None listed", facilities: chosen, rooms: priced, price: 0, spaces: 0, room: priced[0].type, updated: today() }]);
          setCreated(id);
          setError("");
          setText({ name: "", area: "", km: "", extra: "" });
          setRooms(types.map(() => ({ price: "", spaces: "" })));
          setChosen([]);
        } catch (problem) {
          setError((problem as Error).message);
        }
      }}
    >
      <h2 className="font-display text-2xl font-bold">Add a listing</h2>
      <p className="text-sm text-muted">Use an invented hostel. It is saved only in this browser.</p>
      {field("name", "Hostel name")}
      {field("area", "Area")}
      <BlockPicker label="Campus" value={campus} options={["UG", "KNUST", "UCC", "UPSA"]} onChange={setCampus} />
      {field("km", "Distance to campus (km)")}
      {types.map((type, i) => (
        <fieldset key={type} className="well flex items-end gap-3 rounded-xl p-3">
          <legend className="text-sm font-bold">{type} (leave price empty if none)</legend>
          {(["price", "spaces"] as const).map((key) => (
            <label key={key} className="flex-1 text-sm">{key === "price" ? "Price a year (GH₵)" : "Spaces"}<input inputMode="numeric" className="field" value={rooms[i][key]} onChange={(e) => setRooms(rooms.map((r, n) => (n === i ? { ...r, [key]: e.target.value } : r)))} /></label>
          ))}
        </fieldset>
      ))}
      {field("extra", "Extra charges and deposits")}
      <div className="flex flex-wrap gap-2">
        {amenities.map((a) => (
          <button key={a} type="button" aria-pressed={chosen.includes(a)} onClick={() => setChosen(chosen.includes(a) ? chosen.filter((x) => x !== a) : [...chosen, a])} className={`rounded-lg px-3 py-2 text-sm font-semibold ${chosen.includes(a) ? "btn-3d" : "slab"}`}>{a}</button>
        ))}
      </div>
      <p role="alert" className="text-sm font-semibold text-danger">{error}</p>
      <button className="btn-3d rounded-lg px-5 py-3 text-sm font-semibold">Create listing</button>
      {created && <p role="status" className="text-sm font-semibold">Created. <Link href={`/hostels/${created}`} className="text-primary underline">View it as a student</Link></p>}
    </form>
  );
}
