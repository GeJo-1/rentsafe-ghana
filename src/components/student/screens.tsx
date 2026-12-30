"use client";

import Link from "next/link";
import { useState } from "react";
import { ResetDemo } from "@/components/demo/reset";
import { createStore, requestStore, useHostels } from "@/components/hostels/store";
import { BlockPicker } from "@/components/ui/block-picker";
import { Select } from "@/components/ui/select";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { day } from "@/lib/domain/format";

type Review = { hostelId: string; scores: number[]; text: string; at: string; reserved: boolean };
type Report = { ref: string; hostelId: string; category: string; text: string; status: "Submitted" | "Under review"; at: string };
const reviews = createStore<Review[]>("rs-reviews", []);
const reports = createStore<Report[]>("rs-reports", []);
const profile = createStore("rs-student", { name: "", campus: "UG", budget: 7000 });
const aspects = ["Cleanliness", "Security", "Water", "Electricity", "Value for money"];
const asOptions = (list: string[]) => list.map((value) => ({ value, icon: "property" as const }));

export function ReviewList({ hostelId }: { hostelId?: string }) {
  const all = reviews.use();
  const hostels = useHostels();
  const list = all.filter((r) => !hostelId || r.hostelId === hostelId).reverse();
  return (
    <ul className="mt-3 space-y-3">
      {list.map((r) => (
        <li key={r.at} className="slab rounded-2xl p-4 text-sm">
          <p className="font-semibold">{hostels.find((h) => h.id === r.hostelId)?.name}, {(r.scores.reduce((a, b) => a + b, 0) / r.scores.length).toFixed(1)} out of 5</p>
          <p>{r.text}</p>
          <p className="text-xs text-muted">{day(r.at)}. {r.reserved ? "Reserved in this demo; stay not verified." : "Unverified review."}</p>
        </li>
      ))}
      {list.length === 0 && <li className="text-sm text-muted">No reviews yet.</li>}
    </ul>
  );
}

function useHostelChoice() {
  const hostels = useHostels();
  const [name, setName] = useState("");
  const hostel = hostels.find((h) => h.name === name) ?? hostels[0];
  return { hostel, picker: <Select label="Hostel" value={hostel.name} options={asOptions(hostels.map((h) => h.name))} onChange={setName} /> };
}

export function Reviews() {
  const { hostel, picker } = useHostelChoice();
  const [scores, setScores] = useState([3, 3, 3, 3, 3]);
  const [text, setText] = useState("");
  const [message, setMessage] = useState("");
  return (
    <>
      <ReviewList />
      <form
        className="slab mt-6 space-y-4 rounded-3xl p-5"
        onSubmit={(e) => {
          e.preventDefault();
          if (text.trim().length < 10) return setMessage("Write at least ten characters about your experience.");
          const reserved = requestStore.read().some((r) => r.hostelId === hostel.id && r.status === "Confirmed");
          reviews.save([...reviews.read().filter((r) => r.hostelId !== hostel.id), { hostelId: hostel.id, scores, text: text.trim(), at: new Date().toISOString(), reserved }]);
          setText("");
          setMessage("Saved in this browser. Writing again for the same hostel replaces it.");
        }}
      >
        {picker}
        {aspects.map((a, i) => <BlockPicker key={a} label={a} value={scores[i]} options={[1, 2, 3, 4, 5]} onChange={(n) => setScores(scores.map((s, x) => (x === i ? n : s)))} />)}
        <label className="block text-sm font-semibold">Your experience<textarea rows={3} maxLength={600} className="field" value={text} onChange={(e) => setText(e.target.value)} /></label>
        <p role="status" className="text-sm font-semibold">{message}</p>
        <button className="btn-3d rounded-lg px-5 py-3 text-sm font-semibold">Post review</button>
      </form>
    </>
  );
}

export function Reports() {
  const list = reports.use();
  const hostels = useHostels();
  const { hostel, picker } = useHostelChoice();
  const categories = ["Misleading photos", "Wrong price", "Hidden charges", "Room not available", "Suspected fraud", "Operator conduct", "Other"];
  const [category, setCategory] = useState(categories[0]);
  const [text, setText] = useState("");
  const [message, setMessage] = useState("");
  return (
    <>
      <form
        className="slab mt-6 space-y-4 rounded-3xl p-5"
        onSubmit={(e) => {
          e.preventDefault();
          if (!text.trim()) return setMessage("Say what happened.");
          const ref = `RPT-${String(list.length + 1).padStart(4, "0")}`;
          reports.save([...list, { ref, hostelId: hostel.id, category, text: text.trim(), status: "Submitted", at: new Date().toISOString() }]);
          setText("");
          setMessage(`${ref} saved. Nothing was sent to anyone.`);
        }}
      >
        {picker}
        <Select label="Concern" value={category} options={asOptions(categories)} onChange={setCategory} />
        <label className="block text-sm font-semibold">What happened?<textarea rows={3} maxLength={600} className="field" value={text} onChange={(e) => setText(e.target.value)} /></label>
        <p role="status" className="text-sm font-semibold">{message}</p>
        <button className="btn-3d rounded-lg px-5 py-3 text-sm font-semibold">Submit report</button>
      </form>
      <ul className="mt-6 space-y-3">
        {[...list].reverse().map((r) => (
          <li key={r.ref} className="slab rounded-2xl p-4 text-sm">
            <p className="font-semibold">{r.ref}: {r.category}, {r.status}</p>
            <p className="text-muted">{hostels.find((h) => h.id === r.hostelId)?.name}. {r.text}</p>
            {r.status === "Submitted" && <button type="button" className="mt-2 font-semibold text-primary underline" onClick={() => reports.save(list.map((x) => (x.ref === r.ref ? { ...x, status: "Under review" } : x)))}>Simulate review started</button>}
          </li>
        ))}
      </ul>
    </>
  );
}

export function Profile() {
  const me = profile.use();
  const matches = useHostels().filter((h) => h.campus === me.campus && h.price <= me.budget);
  return (
    <>
      <div className="slab mt-6 space-y-4 rounded-3xl p-5">
        <label className="block text-sm font-semibold">Name (optional)<input className="field" value={me.name} onChange={(e) => profile.save({ ...me, name: e.target.value })} /></label>
        <BlockPicker label="Campus" value={me.campus} options={["UG", "KNUST", "UCC", "UPSA"]} onChange={(campus) => profile.save({ ...me, campus })} />
        <BlockPicker label="Budget a year, up to (GH₵)" value={me.budget} options={[4000, 5000, 7000, 10000]} onChange={(budget) => profile.save({ ...me, budget })} />
        <p className="text-xs text-muted">Changes save in this browser.</p>
      </div>
      <h2 className="mt-6 font-display text-xl font-semibold">Matches for you</h2>
      {matches.map((h) => <p key={h.id} className="mt-2 text-sm"><Link href={`/hostels/${h.id}`} className="font-semibold text-primary underline">{h.name}</Link>, GH₵ {h.price.toLocaleString("en-GH")}</p>)}
      {matches.length === 0 && <p className="mt-2 text-sm text-muted">No sample hostel matches yet.</p>}
    </>
  );
}

export function Notifications() {
  const requests = requestStore.use();
  const list = reports.use();
  const hostels = useHostels();
  const notices = [
    ...requests.filter((r) => r.status !== "Sent").map((r) => `${r.kind} ${r.id} at ${hostels.find((h) => h.id === r.hostelId)?.name}: ${r.status}`),
    ...list.filter((r) => r.status !== "Submitted").map((r) => `Report ${r.ref}: ${r.status}`),
  ].reverse();
  return (
    <ul className="mt-6 space-y-3">
      {notices.map((n) => <li key={n} className="slab rounded-2xl p-4 text-sm font-semibold">{n}</li>)}
      {notices.length === 0 && <li className="text-muted">No updates yet. Replies and status changes appear here.</li>}
    </ul>
  );
}

export function Settings() {
  return (
    <div className="slab mt-6 space-y-5 rounded-3xl p-5">
      <h2 className="font-display text-xl font-semibold">Appearance</h2>
      <ThemeToggle />
      <div><ResetDemo /></div>
    </div>
  );
}

const help = [
  ["How do I find a hostel?", "Choose your campus and budget, then open a listing to see room types and charges."],
  ["Is a reservation request a booking?", "No. The operator must accept it, and then you confirm."],
  ["What should I check before paying?", "See the room, confirm who manages it, and get the price and refund terms in writing."],
  ["How do I spot a suspicious offer?", "Be careful if you are pushed to pay before viewing, or the price or ownership is unclear."],
];

export function Help() {
  return (
    <div className="mt-6 space-y-4">
      {help.map(([q, a]) => (
        <details key={q} name="student-help" className="slab rounded-xl px-5">
          <summary className="cursor-pointer py-4 font-semibold">{q}</summary>
          <p className="pb-4 text-muted">{a}</p>
        </details>
      ))}
    </div>
  );
}

// A diagram of distance only. The hostels are invented, so directions mean nothing.
export function CampusMap() {
  const hostels = useHostels();
  const [campus, setCampus] = useState("UG");
  const near = hostels.filter((h) => h.campus === campus);
  const far = Math.max(4, ...near.map((h) => h.km));
  return (
    <>
      <div className="mt-6"><BlockPicker label="Campus" value={campus} options={["UG", "KNUST", "UCC", "UPSA"]} onChange={setCampus} /></div>
      <p className="mt-3 text-sm text-muted">Schematic: the distance from the centre follows the sample figure. Positions and directions are not real.</p>
      <div className="well relative mx-auto mt-4 aspect-square w-full max-w-lg overflow-hidden rounded-3xl">
        {[0.25, 0.5, 0.75].map((r) => <span key={r} aria-hidden className="absolute rounded-full border-2 border-dashed border-line" style={{ inset: `${50 - r * 45}%` }} />)}
        <span className="btn-3d absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-xl px-3 py-2 text-xs font-bold">{campus}</span>
        {near.map((h, i) => {
          const angle = i * 2.3 + 0.6;
          const radius = 10 + (h.km / far) * 26;
          return (
            <Link key={h.id} href={`/hostels/${h.id}`} className="slab absolute w-28 -translate-x-1/2 -translate-y-1/2 rounded-xl p-2 text-center text-xs font-semibold" style={{ left: `${50 + Math.cos(angle) * radius}%`, top: `${50 + Math.sin(angle) * radius}%` }}>
              {h.name}
              <span className="block text-muted">{h.km} km</span>
            </Link>
          );
        })}
      </div>
    </>
  );
}
