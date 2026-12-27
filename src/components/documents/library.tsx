"use client";

import { useRef, useState } from "react";
import { IconTile, type IconName } from "@/components/icons";
import { BlockPicker } from "@/components/ui/block-picker";
import { Select } from "@/components/ui/select";
import { save, useDatabase } from "@/lib/data/store";
import { day } from "@/lib/domain/format";
import { addDocument, documentsFor, tenanciesFor, type LibraryItem } from "@/lib/domain/rules";

const icons: Record<LibraryItem["category"], IconName> = { Agreement: "agreement", Receipt: "evidence", Photo: "inspection", Notice: "notification", Other: "documents" };
const filters = ["All", "Agreement", "Receipt", "Photo", "Notice", "Other"] as const;

export function Library({ me }: { me: string }) {
  const db = useDatabase();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [viewing, setViewing] = useState<LibraryItem | null>(null);
  const [category, setCategory] = useState<"Notice" | "Other">("Notice");
  const [chosen, setChosen] = useState("");
  const [title, setTitle] = useState("");
  const [file, setFile] = useState<{ name: string; data: string } | null>(null);
  const [hidden, setHidden] = useState(false);
  const [message, setMessage] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);

  const tenancies = tenanciesFor(db, me);
  const label = (id: string) => {
    const tenancy = db.tenancies.find((t) => t.id === id)!;
    return `${db.people.find((p) => p.id === tenancy.tenantId)!.name}, ${db.units.find((u) => u.id === tenancy.unitId)!.name}`;
  };
  const tenancy = tenancies.find((t) => label(t.id) === chosen) ?? tenancies[0];
  const all = documentsFor(db, me);
  const shown = all.filter((d) => (filter === "All" || d.category === filter) && `${d.title} ${label(d.tenancyId)}`.toLowerCase().includes(search.toLowerCase()));

  function read(next?: File) {
    if (!next) return;
    if (!["application/pdf", "image/jpeg", "image/png", "image/webp"].includes(next.type) || next.size > 1024 * 1024) return setMessage("Use a PDF or image up to 1 MB.");
    const reader = new FileReader();
    reader.onload = () => {
      setFile({ name: next.name, data: String(reader.result) });
      setTitle((current) => current || next.name);
      setMessage("");
    };
    reader.readAsDataURL(next);
  }

  return (
    <>
      <h1 className="font-display text-3xl font-bold">Documents</h1>
      <div className="mt-6 space-y-4">
        <input type="search" aria-label="Search documents" placeholder="Search by title, tenant or unit" value={search} onChange={(e) => setSearch(e.target.value)} className="field" />
        <BlockPicker label="Category" value={filter} options={[...filters]} onChange={setFilter} />
      </div>

      <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((doc) => (
          <li key={doc.id} className="group slab rounded-2xl rounded-tr-none p-5">
            <IconTile name={icons[doc.category]} size={44} />
            <p className="mt-4 break-words font-semibold">{doc.title}</p>
            <p className="text-xs text-muted">
              {doc.category}, {label(doc.tenancyId)}
              {doc.at && `, ${day(doc.at)}`}
            </p>
            <p className="text-xs text-muted">{doc.privateToSide ? "Only your side can see this" : "Both sides can see this"}</p>
            {doc.data ? (
              <button type="button" onClick={() => { setViewing(doc); dialog.current?.showModal(); }} className="slab mt-3 rounded-lg px-4 py-2 text-sm font-semibold">
                Preview
              </button>
            ) : (
              <p className="mt-3 text-xs font-semibold text-warn">File not stored in this demo</p>
            )}
          </li>
        ))}
        {shown.length === 0 && <li className="text-muted">{all.length ? "Nothing matches your search." : "No documents yet. Add the first one below."}</li>}
      </ul>

      {tenancy && (
        <form
          className="slab mt-8 max-w-xl space-y-4 rounded-3xl p-5"
          onSubmit={(e) => {
            e.preventDefault();
            try {
              save(addDocument(db, me, { tenancyId: tenancy.id, title, category, data: file?.data, privateToSide: hidden }));
              setTitle("");
              setFile(null);
              setMessage("Added.");
            } catch (error) {
              setMessage((error as Error).message);
            }
          }}
        >
          <h2 className="font-display text-xl font-semibold">Add a document</h2>
          <label onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); read(e.dataTransfer.files[0]); }} className="well flex cursor-pointer items-center gap-3 rounded-2xl border-2 border-dashed border-line p-4 text-sm font-semibold focus-within:border-primary">
            <IconTile name="documents" size={40} />
            {file?.name ?? "Drop a PDF or image, or choose one (up to 1 MB)"}
            <input type="file" accept=".pdf,.jpg,.jpeg,.png,.webp" className="sr-only" onChange={(e) => { read(e.target.files?.[0]); e.target.value = ""; }} />
          </label>
          <label className="block text-sm font-semibold">Title<input className="field" value={title} onChange={(e) => setTitle(e.target.value)} /></label>
          <Select label="Tenancy" value={label(tenancy.id)} options={tenancies.map((t) => ({ value: label(t.id), icon: "unit" as const }))} onChange={setChosen} />
          <BlockPicker label="Kind" value={category} options={["Notice", "Other"]} onChange={setCategory} />
          <BlockPicker label="Who can see it" value={hidden ? "My side only" : "Both sides"} options={["Both sides", "My side only"]} onChange={(v) => setHidden(v === "My side only")} />
          <button className="btn-3d rounded-lg px-5 py-3 text-sm font-semibold">Add to library</button>
          <p role="status" className="text-sm font-semibold text-muted">{message}</p>
        </form>
      )}

      <dialog ref={dialog} aria-label={viewing?.title} onClose={() => setViewing(null)} className="m-auto w-[min(48rem,94vw)] rounded-3xl border border-line bg-surface p-5 text-ink backdrop:bg-black/60">
        {viewing?.data && (
          <>
            <p className="mb-3 break-words font-semibold">{viewing.title}</p>
            {viewing.data.startsWith("data:image") ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={viewing.data} alt={viewing.title} className="max-h-[65vh] w-full object-contain" />
            ) : (
              <iframe src={viewing.data} title={viewing.title} className="h-[65vh] w-full" />
            )}
            <div className="mt-4 flex gap-3">
              <a href={viewing.data} download={viewing.title} className="btn-3d rounded-lg px-4 py-2 text-sm font-semibold">Download</a>
              <button type="button" onClick={() => dialog.current?.close()} className="slab rounded-lg px-4 py-2 text-sm font-semibold">Close</button>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
