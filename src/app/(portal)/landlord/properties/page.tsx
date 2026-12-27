"use client";

import Link from "next/link";
import { useState } from "react";
import { Panel } from "@/components/dashboard/panel";
import { IconTile } from "@/components/icons";
import { save, useDatabase } from "@/lib/data/store";
import { addProperty, addUnit, isActive, updateProperty } from "@/lib/domain/rules";

const ME = "ama";
const TODAY = "2026-12-26";

export default function Properties() {
  const db = useDatabase();
  const [name, setName] = useState("");
  const [area, setArea] = useState("");
  const [units, setUnits] = useState<Record<string, string>>({});
  const [error, setError] = useState("");
  const [editing, setEditing] = useState<string | null>(null);

  function attempt(action: () => void) {
    try {
      action();
      setError("");
    } catch (e) {
      setError((e as Error).message);
    }
  }

  return (
    <>
      <h1 className="font-display text-3xl font-bold">Properties</h1>
      <p role="alert" className="mt-2 text-sm font-semibold text-danger">{error}</p>
      <div className="mt-4 grid items-start gap-6 md:grid-cols-2">
        {db.properties.filter((p) => p.ownerId === ME).map((property) => (
          <Panel key={property.id} title={property.name}>
            <div className="mb-4 flex items-center gap-3">
              <IconTile name="property" size={44} />
              <p className="flex-1 text-sm text-muted">{property.area}</p>
              <button type="button" aria-expanded={editing === property.id} onClick={() => setEditing(editing === property.id ? null : property.id)} className="slab rounded-lg px-3 py-1.5 text-sm font-semibold">
                Edit
              </button>
            </div>
            {editing === property.id && (
              <form className="rise mb-4 space-y-3" onSubmit={(e) => { e.preventDefault(); const data = new FormData(e.currentTarget); attempt(() => { save(updateProperty(db, ME, property.id, String(data.get("name")), String(data.get("area")))); setEditing(null); }); }}>
                <label className="block text-sm font-semibold">Name<input name="name" defaultValue={property.name} className="field" /></label>
                <label className="block text-sm font-semibold">Location<input name="area" defaultValue={property.area} className="field" /></label>
                <button className="btn-3d rounded-lg px-4 py-2 text-sm font-semibold">Save changes</button>
              </form>
            )}
            <ul className="grid grid-cols-2 gap-3">
              {db.units.filter((u) => u.propertyId === property.id).map((unit) => {
                const tenancy = db.tenancies.find((t) => t.unitId === unit.id && (isActive(t, TODAY) || t.start > TODAY));
                return (
                  <li key={unit.id}>
                    <Link href={tenancy ? `/landlord/tenancies/${tenancy.id}` : `/landlord/tenancies/new?unit=${unit.id}`} className={`block h-full rounded-xl p-3 text-sm ${tenancy ? "btn-3d" : "well"}`}>
                      <span className="block font-bold">{unit.name}</span>
                      {tenancy ? (tenancy.start > TODAY ? "Starting soon" : "Occupied") : "Vacant. Add tenancy"}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <form className="mt-4 flex items-end gap-3" onSubmit={(e) => { e.preventDefault(); attempt(() => { save(addUnit(db, ME, property.id, units[property.id] ?? "")); setUnits({ ...units, [property.id]: "" }); }); }}>
              <label className="flex-1 text-sm font-semibold">
                New unit
                <input className="field" value={units[property.id] ?? ""} onChange={(e) => setUnits({ ...units, [property.id]: e.target.value })} />
              </label>
              <button className="slab rounded-lg px-4 py-2.5 text-sm font-semibold">Add</button>
            </form>
          </Panel>
        ))}
        <Panel title="Add a property">
          <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); attempt(() => { save(addProperty(db, ME, name, area)); setName(""); setArea(""); }); }}>
            <label className="block text-sm font-semibold">Name<input className="field" value={name} onChange={(e) => setName(e.target.value)} /></label>
            <label className="block text-sm font-semibold">Location<input className="field" placeholder="Adenta, Accra" value={area} onChange={(e) => setArea(e.target.value)} /></label>
            <button className="btn-3d rounded-lg px-5 py-3 text-sm font-semibold">Save property</button>
          </form>
        </Panel>
      </div>
    </>
  );
}
