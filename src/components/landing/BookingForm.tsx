"use client";

import { useState, type FormEvent } from "react";

export type FormField = {
  name: string;
  label: string;
  type?: "text" | "tel" | "date" | "select" | "textarea";
  options?: string[];
  placeholder?: string;
};

/** Demo-only form: shows a confirmation on submit and sends nothing. */
export function BookingForm({ fields, cta, success }: { fields: FormField[]; cta: string; success: string }) {
  const [name, setName] = useState<string | null>(null);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setName(String(f.get(fields[0].name) || "there").split(" ")[0]);
  }

  if (name !== null)
    return (
      <div className="lp-line lp-r border bg-[color:var(--field)] p-8 text-center" role="status">
        <span className="lp-accent-bg mx-auto grid h-12 w-12 place-items-center rounded-full text-xl">✓</span>
        <p className="lp-display mt-4 text-2xl">Thank you, {name}.</p>
        <p className="lp-muted mt-2">{success}</p>
        <button type="button" onClick={() => setName(null)} className="lp-btn-ghost mt-6">Send another</button>
      </div>
    );

  return (
    <form onSubmit={onSubmit} className="lp-line lp-r space-y-4 border bg-[color:var(--field)] p-6 sm:p-8">
      {fields.map((f) => (
        <div key={f.name}>
          <label htmlFor={f.name} className="mb-1.5 block text-sm font-medium">{f.label}</label>
          {f.type === "select" ? (
            <select id={f.name} name={f.name} required defaultValue="" className="lp-input">
              <option value="" disabled>Select</option>
              {f.options?.map((o) => <option key={o}>{o}</option>)}
            </select>
          ) : f.type === "textarea" ? (
            <textarea id={f.name} name={f.name} rows={3} placeholder={f.placeholder} className="lp-input" />
          ) : (
            <input id={f.name} name={f.name} type={f.type ?? "text"} required placeholder={f.placeholder} className="lp-input" />
          )}
        </div>
      ))}
      <button type="submit" className="lp-btn w-full">{cta}</button>
    </form>
  );
}
