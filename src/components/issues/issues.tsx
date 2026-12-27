"use client";

import { useState } from "react";
import { IconTile } from "@/components/icons";
import { DatePicker } from "@/components/ui/date-picker";
import { Select } from "@/components/ui/select";
import { save, useDatabase } from "@/lib/data/store";
import { day } from "@/lib/domain/format";
import { addIssueEvent, issueStatus, issueSteps, raiseIssue, tenanciesFor } from "@/lib/domain/rules";
import type { Database, Issue, IssueEvent } from "@/lib/domain/types";

const categories = ["Rent and payments", "Repairs", "Deposit", "Agreement terms", "Conduct", "Other"] as const;
const words: Record<IssueEvent["kind"], [button: string, past: string]> = {
  message: ["Reply", "replied"],
  action: ["Record agreed action", "recorded an action"],
  propose: ["Propose resolution", "proposed a resolution"],
  accept: ["Accept resolution", "accepted the resolution"],
  reject: ["Disagree", "disagreed"],
  escalate: ["Mark escalated", "marked this escalated"],
  close: ["Close issue", "closed the issue"],
};

function Card({ db, me, issue }: { db: Database; me: string; issue: Issue }) {
  const [text, setText] = useState("");
  const [due, setDue] = useState("2027-01-15");
  const [error, setError] = useState("");
  const name = (id: string) => db.people.find((p) => p.id === id)?.name;
  const steps = issueSteps(db, me, issue);

  return (
    <li className="slab rounded-2xl p-5">
      <p className="text-xs font-bold text-muted">{issue.id}, {issue.category}</p>
      <h2 className="font-display text-xl font-semibold">{issue.title}</h2>
      <p className="text-sm font-bold text-warn">{issueStatus(db, issue)}</p>
      <p className="well mt-3 rounded-xl p-3 text-sm">{issue.description}</p>
      <p className="mt-1 text-xs text-muted">Reported by {name(issue.raisedBy)} on {day(issue.raisedAt)}. This is their account, not a verified finding.</p>
      <ol className="mt-3 space-y-2 border-l-2 border-line pl-4">
        {issue.events.map((event, i) => (
          <li key={i} className="text-sm">
            <span className="font-semibold">{name(event.by)} {words[event.kind][1]}</span>, {day(event.at)}
            {event.text && `: ${event.text}`}
            {event.due && <span className="block text-xs text-muted">Due {day(event.due)}</span>}
          </li>
        ))}
      </ol>
      {steps.length > 0 && (
        <div className="mt-4 space-y-3">
          {!steps.includes("close") && <textarea aria-label={`Write on ${issue.id}`} rows={2} maxLength={500} placeholder="Write here" value={text} onChange={(e) => setText(e.target.value)} className="field" />}
          {steps.includes("action") && <DatePicker label="Due date, for an action" value={due} onChange={setDue} />}
          <div className="flex flex-wrap gap-3">
            {steps.map((step, i) => (
              <button
                key={step}
                type="button"
                className={`rounded-lg px-4 py-2 text-sm font-semibold ${i === 0 ? "btn-3d" : "slab"}`}
                onClick={() => {
                  try {
                    save(addIssueEvent(db, me, issue.id, step, text, due));
                    setText("");
                    setError("");
                  } catch (problem) {
                    setError((problem as Error).message);
                  }
                }}
              >
                {words[step][0]}
              </button>
            ))}
          </div>
          <p role="alert" className="text-sm font-semibold text-danger">{error}</p>
        </div>
      )}
    </li>
  );
}

export function Issues({ me }: { me: string }) {
  const db = useDatabase();
  const tenancies = tenanciesFor(db, me);
  const label = (id: string) => {
    const tenancy = db.tenancies.find((t) => t.id === id)!;
    return `${db.people.find((p) => p.id === tenancy.tenantId)!.name}, ${db.units.find((u) => u.id === tenancy.unitId)!.name}`;
  };
  const [chosen, setChosen] = useState("");
  const [category, setCategory] = useState<(typeof categories)[number]>("Rent and payments");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const tenancy = tenancies.find((t) => label(t.id) === chosen) ?? tenancies[0];
  const mine = (db.issues ?? []).filter((i) => tenancies.some((t) => t.id === i.tenancyId)).reverse();

  return (
    <div className="mx-auto max-w-3xl">
      <div className="flex items-center gap-4">
        <IconTile name="disputed" size={48} />
        <h1 className="font-display text-3xl font-bold">Issues</h1>
      </div>
      <p className="mt-2 text-sm text-muted">Recorded between the parties only. Nothing here is sent to Rent Control, and escalating does not file a complaint.</p>
      <ul className="mt-6 space-y-5">
        {mine.map((issue) => (
          <Card key={issue.id} db={db} me={me} issue={issue} />
        ))}
        {mine.length === 0 && <li className="text-muted">No issues reported.</li>}
      </ul>
      {tenancy && (
        <form
          className="slab mt-8 space-y-4 rounded-3xl p-5"
          onSubmit={(e) => {
            e.preventDefault();
            try {
              save(raiseIssue(db, me, { tenancyId: tenancy.id, category, title, description }));
              setTitle("");
              setDescription("");
              setError("");
            } catch (problem) {
              setError((problem as Error).message);
            }
          }}
        >
          <h2 className="font-display text-xl font-semibold">Report an issue</h2>
          <Select label="Tenancy" value={label(tenancy.id)} options={tenancies.map((t) => ({ value: label(t.id), icon: "unit" as const }))} onChange={setChosen} />
          <Select label="Category" value={category} options={categories.map((value) => ({ value, icon: "disputed" as const }))} onChange={setCategory} />
          <label className="block text-sm font-semibold">Title<input className="field" maxLength={80} value={title} onChange={(e) => setTitle(e.target.value)} /></label>
          <label className="block text-sm font-semibold">What happened?<textarea className="field" rows={4} maxLength={1000} value={description} onChange={(e) => setDescription(e.target.value)} /></label>
          <p role="alert" className="text-sm font-semibold text-danger">{error}</p>
          <button className="btn-3d rounded-lg px-5 py-3 text-sm font-semibold">Submit issue</button>
        </form>
      )}
    </div>
  );
}
