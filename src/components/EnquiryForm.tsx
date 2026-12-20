"use client";

import { useRef, useState } from "react";
import { OTHER, businessTypes } from "@/lib/content";
import { submitEnquiry, type Channel } from "@/lib/enquiry";

type Errors = Partial<Record<"name" | "phone" | "business", string>>;
const field = "w-full rounded-md border border-border-strong bg-surface px-3.5 py-3 text-sm placeholder:text-subtle focus:border-fg focus:outline-none";

export function EnquiryForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [custom, setCustom] = useState(false);
  const [sent, setSent] = useState<Channel | null>(null);

  async function send(channel: Channel) {
    const f = new FormData(formRef.current!);
    if (f.get("website")) return; // honeypot
    const v = (k: string) => String(f.get(k) ?? "").trim();
    const business = v("business") === OTHER ? v("custom") : v("business");
    const d = { name: v("name"), phone: v("phone"), business, message: v("message") };

    const next: Errors = {};
    if (d.name.length < 2) next.name = "Please enter your name.";
    if (d.phone.replace(/\D/g, "").length < 10) next.phone = "Please enter a 10-digit mobile number.";
    if (!business) next.business = v("business") === OTHER ? "Please write your business type." : "Please choose your business type.";
    setErrors(next);
    if (Object.keys(next).length) return;

    await submitEnquiry(d, channel);
    setSent(channel);
  }

  const clear = (k: keyof Errors) => () => errors[k] && setErrors((e) => ({ ...e, [k]: undefined }));
  const err = (k: keyof Errors) => (errors[k] ? <p role="alert" className="mt-1.5 text-xs text-accent">{errors[k]}</p> : null);

  return (
    <form ref={formRef} onSubmit={(e) => { e.preventDefault(); send("whatsapp"); }} noValidate className="space-y-5 rounded-md border border-border bg-white/60 p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium">Your name</label>
          <input id="name" name="name" autoComplete="name" onChange={clear("name")} className={field} />
          {err("name")}
        </div>
        <div>
          <label htmlFor="phone" className="mb-1.5 block text-sm font-medium">Mobile number</label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" inputMode="numeric" onChange={clear("phone")} className={field} />
          {err("phone")}
        </div>
      </div>

      <div>
        <label htmlFor="business" className="mb-1.5 block text-sm font-medium">Type of business</label>
        <select
          id="business"
          name="business"
          defaultValue=""
          onChange={(e) => { setCustom(e.target.value === OTHER); clear("business")(); }}
          className={field}
        >
          <option value="" disabled>Select</option>
          {businessTypes.map((t) => <option key={t}>{t}</option>)}
          <option>{OTHER}</option>
        </select>
        {custom && (
          <input name="custom" aria-label="Your business type" placeholder="e.g. Tuition centre, boutique, clinic" onChange={clear("business")} className={`${field} mt-3`} autoFocus />
        )}
        {err("business")}
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium">Anything I should know? <span className="font-normal text-subtle">(optional)</span></label>
        <textarea id="message" name="message" rows={4} placeholder="Your budget, what you want on the site, or links you like." className={field} />
      </div>

      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden>
        <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <button type="submit" className="rounded-full bg-fg px-6 py-3.5 text-sm font-medium text-bg hover:opacity-90">Send on WhatsApp</button>
        <button type="button" onClick={() => send("email")} className="rounded-full border border-border-strong px-6 py-3.5 text-sm font-medium hover:bg-black/[0.04]">Send by email</button>
      </div>
      <p role="status" aria-live="polite" className="text-sm text-muted">
        {sent === "whatsapp" && "WhatsApp should have opened with your message. Just press send."}
        {sent === "email" && "Your email app should have opened with your message. Just press send."}
      </p>
    </form>
  );
}
