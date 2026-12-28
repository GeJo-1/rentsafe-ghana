"use client";

import { useState } from "react";
import { validEmail } from "@/components/auth/shell";
import { SiteFooter } from "@/components/marketing/site-footer";
import { SiteHeader } from "@/components/marketing/site-header";
import { Select } from "@/components/ui/select";

const types = ["University or college", "Hostel association", "Accommodation business", "Property company", "Legal or professional service", "Government institution", "Other"];
const topics = ["Accommodation", "Rental documentation", "Education", "Administrative support", "Other"];
const options = (list: string[]) => list.map((value) => ({ value, icon: "shared" as const }));

export default function Partnerships() {
  const [form, setForm] = useState({ organisation: "", person: "", email: "", message: "" });
  const [type, setType] = useState(types[0]);
  const [topic, setTopic] = useState(topics[0]);
  const [result, setResult] = useState({ text: "", ok: false });
  const field = (key: keyof typeof form, label: string) => (
    <label className="block text-sm font-semibold">{label}<input autoComplete="off" className="field" value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} /></label>
  );

  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-xl px-5 py-12">
        <h1 className="font-display text-4xl font-bold">Partner with us</h1>
        <p className="mt-3 text-muted">RentSafe has no partnerships, government endorsement or institutional integrations today.</p>
        <p className="mt-4 rounded-xl border-2 border-warn p-3 text-sm font-semibold text-warn">Preview form. Nothing you type is saved or sent.</p>
        <form
          noValidate
          className="slab mt-6 space-y-4 rounded-3xl p-6"
          onSubmit={(e) => {
            e.preventDefault();
            const complete = Object.values(form).every((v) => v.trim()) && validEmail(form.email);
            setResult(complete ? { ok: true, text: "The form is complete. This preview did not send it." } : { ok: false, text: "Fill in every field, with a valid email address." });
          }}
        >
          {field("organisation", "Organisation name")}
          <Select label="Organisation type" value={type} options={options(types)} onChange={setType} />
          {field("person", "Contact person")}
          {field("email", "Contact email")}
          <Select label="Enquiry category" value={topic} options={options(topics)} onChange={setTopic} />
          <label className="block text-sm font-semibold">Message<textarea rows={4} className="field" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} /></label>
          <p role="status" className={`text-sm font-semibold ${result.ok ? "text-primary" : "text-danger"}`}>{result.text}</p>
          <button className="btn-3d w-full rounded-lg py-3 text-sm font-semibold">Check enquiry</button>
        </form>
      </main>
      <SiteFooter />
    </>
  );
}
