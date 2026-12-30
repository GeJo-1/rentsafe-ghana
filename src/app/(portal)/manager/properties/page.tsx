"use client";

import { IconTile } from "@/components/icons";
import { useDatabase } from "@/lib/data/store";
import { isActive } from "@/lib/domain/rules";

const TODAY = "2026-12-26";

export default function Page() {
  const db = useDatabase();
  const properties = db.properties.filter((p) => p.managerId === "yaw");
  const name = (id: string) => db.people.find((p) => p.id === id)?.name;

  return (
    <>
      <h1 className="font-display text-3xl font-bold">Managed portfolio</h1>
      <p className="mt-1 text-sm text-muted">Only properties assigned to you are shown. Sample data.</p>
      <ul className="mt-6 grid gap-6 md:grid-cols-2">
        {properties.map((property) => {
          const units = db.units.filter((u) => u.propertyId === property.id);
          return (
            <li key={property.id} className="group slab rounded-3xl p-5">
              <div className="flex items-center gap-4">
                <IconTile name="property" size={52} />
                <div>
                  <h2 className="font-display text-xl font-bold">{property.name}</h2>
                  <p className="text-sm text-muted">{property.area}. Landlord: {name(property.ownerId)}</p>
                </div>
              </div>
              <ul className="mt-4 space-y-3">
                {units.map((unit) => {
                  const tenancy = db.tenancies.find((t) => t.unitId === unit.id && !t.ended && isActive(t, TODAY));
                  return (
                    <li key={unit.id} className="well flex justify-between gap-3 rounded-xl p-3 text-sm">
                      <span className="font-semibold">{unit.name}</span>
                      <span className={tenancy ? "font-semibold text-primary" : "text-muted"}>{tenancy ? name(tenancy.tenantId) : "Vacant"}</span>
                    </li>
                  );
                })}
              </ul>
            </li>
          );
        })}
      </ul>
    </>
  );
}
