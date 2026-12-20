import { site, whatsappUrl } from "@/lib/site";
import { Heading, Section } from "./section";

const rows = [
  { t: "Landing page", d: "A single, well-designed page with your services, photos, contact details and an enquiry form.", p: `As low as ${site.startingPrice}` },
  { t: "Multi-section business website", d: "More pages, such as a full menu, price list, gallery or blog, for businesses with more to show.", p: "Negotiable, quoted on request" },
  { t: "Booking, ordering or admin panel", d: "Online appointments, order management or a dashboard for you to manage your content.", p: "Negotiable, quoted after a call" },
];

export function Pricing() {
  return (
    <Section id="pricing">
      <Heading
        title="Starting as low as ₹5,000. Always negotiable."
        lead="Every business is different, so the price is too. If the number does not suit you, tell me your budget and we will work something out. I would rather find a fit than lose a good client."
      />
      <ul className="border-t border-fg">
        {rows.map((r) => (
          <li key={r.t} className="grid gap-2 border-b border-border py-7 sm:grid-cols-[1.1fr_1.6fr_auto] sm:items-baseline sm:gap-10">
            <h3 className="text-xl font-medium">{r.t}</h3>
            <p className="text-muted">{r.d}</p>
            <p className="font-display text-3xl sm:text-right">{r.p}</p>
          </li>
        ))}
      </ul>
      <a
        href={whatsappUrl("Hi, I'd like to know the price for a website for my business.")}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-10 inline-flex rounded-full bg-fg px-6 py-3.5 text-sm font-medium text-bg hover:opacity-90"
      >
        Ask for a price on WhatsApp
      </a>
    </Section>
  );
}
