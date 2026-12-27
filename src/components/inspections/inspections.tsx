"use client";

import { useState } from "react";
import { IconTile } from "@/components/icons";
import { BlockPicker } from "@/components/ui/block-picker";
import { DatePicker } from "@/components/ui/date-picker";
import { Select } from "@/components/ui/select";
import { save, useDatabase } from "@/lib/data/store";
import { day } from "@/lib/domain/format";
import { canRespondToInspection, createInspection, respondToInspection, tenanciesFor, type NewInspection } from "@/lib/domain/rules";
import type { Database, Inspection, Room } from "@/lib/domain/types";

const blank = (name: string): Room => ({ name, condition: "Good", note: "", photos: [] });

// Shrinks a photo so that it fits in browser storage.
async function shrink(file: File): Promise<string> {
  const image = await createImageBitmap(file);
  const scale = Math.min(1, 640 / Math.max(image.width, image.height));
  const canvas = document.createElement("canvas");
  canvas.width = image.width * scale;
  canvas.height = image.height * scale;
  canvas.getContext("2d")!.drawImage(image, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL("image/jpeg", 0.7);
}

function Photos({ room }: { room: Room }) {
  return (
    <ul className="mt-2 flex flex-wrap gap-3">
      {room.photos.map((src, i) => (
        <li key={i} className="slab -rotate-2 rounded-lg p-1.5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt={`${room.name}, photo ${i + 1}`} className="h-20 w-24 rounded object-cover" />
        </li>
      ))}
    </ul>
  );
}

function Report({ db, me, report, title }: { db: Database; me: string; report: Inspection; title: string }) {
  const [note, setNote] = useState("");
  const last = report.responses?.at(-1);
  const status = !report.createdBy ? "Sample entry" : !last ? "Awaiting acknowledgement" : last.kind === "disputed" ? "Disputed" : "Acknowledged";

  return (
    <li className="slab rounded-2xl p-5">
      <div className="flex items-center gap-4">
        <IconTile name="inspection" size={44} />
        <div>
          <p className="font-semibold">{report.type}, {day(report.date)}</p>
          <p className="text-sm text-muted">{title}. {status}</p>
        </div>
      </div>
      {!report.rooms && <p className="mt-3 text-sm text-muted">No room details recorded.</p>}
      {report.rooms?.map((room) => (
        <div key={room.name} className="well mt-3 rounded-xl p-3">
          <p className="text-sm font-semibold">
            {room.name}: <span className={room.condition === "Damaged" ? "text-danger" : room.condition === "Fair" ? "text-warn" : "text-primary"}>{room.condition}</span>
          </p>
          {room.note && <p className="text-sm">{room.note}</p>}
          <Photos room={room} />
        </div>
      ))}
      {report.responses?.map((r) => (
        <p key={r.at} className="mt-2 text-sm">
          {db.people.find((p) => p.id === r.by)?.name} {r.kind} on {day(r.at)}{r.note && `: “${r.note}”`}
        </p>
      ))}
      {canRespondToInspection(db, me, report.id) && (
        <div className="mt-4 space-y-3">
          <input aria-label="Comment on this report" placeholder="Comment (required to dispute)" value={note} onChange={(e) => setNote(e.target.value)} className="field" />
          <div className="flex gap-3">
            <button type="button" onClick={() => save(respondToInspection(db, me, report.id, "acknowledged", note))} className="btn-3d rounded-lg px-4 py-2 text-sm font-semibold">
              Acknowledge
            </button>
            <button type="button" disabled={!note.trim()} onClick={() => save(respondToInspection(db, me, report.id, "disputed", note))} className="slab rounded-lg px-4 py-2 text-sm font-semibold disabled:opacity-50">
              Dispute
            </button>
          </div>
          <p className="text-xs text-muted">Acknowledging is permanent and is not a legal signature.</p>
        </div>
      )}
    </li>
  );
}

export function Inspections({ me }: { me: string }) {
  const db = useDatabase();
  const tenancies = tenanciesFor(db, me);
  const label = (tenancyId: string) => {
    const tenancy = db.tenancies.find((t) => t.id === tenancyId)!;
    const unit = db.units.find((u) => u.id === tenancy.unitId)!;
    return `${db.people.find((p) => p.id === tenancy.tenantId)!.name}, ${unit.name}`;
  };
  const options = tenancies.map((t) => ({ value: label(t.id), icon: "unit" as const }));

  const [open, setOpen] = useState(false);
  const [chosen, setChosen] = useState("");
  const [type, setType] = useState<NewInspection["type"]>("Move-in");
  const [date, setDate] = useState("2026-12-26");
  const [rooms, setRooms] = useState<Room[]>(["Living room", "Bedroom", "Kitchen", "Bathroom"].map(blank));
  const [error, setError] = useState("");

  const tenancy = tenancies.find((t) => label(t.id) === chosen) ?? tenancies[0];
  const reports = db.inspections.filter((i) => tenancies.some((t) => t.id === i.tenancyId)).sort((a, b) => b.date.localeCompare(a.date));
  const update = (index: number, change: Partial<Room>) => setRooms((all) => all.map((r, i) => (i === index ? { ...r, ...change } : r)));

  return (
    <div className="mx-auto max-w-3xl">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-display text-3xl font-bold">Inspections</h1>
        {tenancy && (
          <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="btn-3d rounded-lg px-4 py-2.5 text-sm font-semibold">
            {open ? "Close form" : "New inspection"}
          </button>
        )}
      </div>

      {open && (
        <form
          className="slab rise mt-6 space-y-5 rounded-3xl p-5"
          onSubmit={(e) => {
            e.preventDefault();
            try {
              save(createInspection(db, me, { tenancyId: tenancy.id, type, date, rooms }));
              setRooms(rooms.map((r) => blank(r.name)));
              setOpen(false);
              setError("");
            } catch (problem) {
              setError((problem as Error).message);
            }
          }}
        >
          <Select label="Tenancy" value={label(tenancy.id)} options={options} onChange={setChosen} />
          <BlockPicker label="Type" value={type} options={["Move-in", "Periodic", "Move-out"]} onChange={setType} />
          <DatePicker label="Date" value={date} onChange={setDate} />
          {rooms.map((room, index) => (
            <fieldset key={index} className="well space-y-3 rounded-2xl p-4">
              <legend className="sr-only">{room.name}</legend>
              <div className="flex items-center gap-3">
                <input aria-label="Room name" value={room.name} onChange={(e) => update(index, { name: e.target.value })} className="field font-semibold" />
                <button type="button" onClick={() => setRooms(rooms.filter((_, i) => i !== index))} className="text-sm font-semibold text-muted underline">
                  Remove
                </button>
              </div>
              <BlockPicker label={`Condition of ${room.name || "room"}`} value={room.condition} options={["Good", "Fair", "Damaged"]} onChange={(condition) => update(index, { condition })} />
              <input aria-label={`Notes on ${room.name}`} placeholder="Notes" value={room.note} onChange={(e) => update(index, { note: e.target.value })} className="field" />
              <label className="slab inline-block cursor-pointer rounded-lg px-4 py-2 text-sm font-semibold focus-within:outline-2 focus-within:outline-primary">
                Add photos ({room.photos.length}/3)
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  multiple
                  className="sr-only"
                  onChange={async (e) => {
                    const files = Array.from(e.target.files ?? []).slice(0, 3 - room.photos.length);
                    e.target.value = "";
                    try {
                      const photos = await Promise.all(files.map(shrink));
                      update(index, { photos: [...room.photos, ...photos] });
                    } catch {
                      setError("That photo could not be read.");
                    }
                  }}
                />
              </label>
              <Photos room={room} />
            </fieldset>
          ))}
          <button type="button" onClick={() => setRooms([...rooms, blank("")])} className="slab rounded-lg px-4 py-2 text-sm font-semibold">
            Add a room
          </button>
          <p role="alert" className="text-sm font-semibold text-danger">{error}</p>
          <button className="btn-3d rounded-lg px-5 py-3 text-sm font-semibold">Save report</button>
        </form>
      )}

      <ul className="mt-6 space-y-5">
        {reports.map((report) => (
          <Report key={report.id} db={db} me={me} report={report} title={label(report.tenancyId)} />
        ))}
        {reports.length === 0 && <li className="text-muted">No inspections yet.</li>}
      </ul>
    </div>
  );
}
