import { mailtoUrl, profileLinks, site, telUrl, whatsappUrl } from "@/lib/site";
import { EnquiryForm } from "./EnquiryForm";
import { Section } from "./section";

const row = "flex items-center justify-between border-b border-border py-4 hover:text-accent";

export function Contact() {
  return (
    <Section id="contact">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div>
          <h2 className="font-display text-4xl leading-[1.05] tracking-tight text-balance sm:text-5xl">
            Let us talk about your website.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
            The fastest way is a call or a WhatsApp message. I usually reply the same day.
          </p>
          <ul className="mt-8 border-t border-border">
            <li><a href={telUrl} className={row}><span><span className="block text-xs text-subtle">Call</span>{site.whatsappDisplay}</span><span aria-hidden>→</span></a></li>
            <li><a href={whatsappUrl("Hi, I'd like a website for my business.")} target="_blank" rel="noopener noreferrer" className={row}><span><span className="block text-xs text-subtle">WhatsApp</span>{site.whatsappDisplay}</span><span aria-hidden>→</span></a></li>
            <li><a href={mailtoUrl()} className={row}><span><span className="block text-xs text-subtle">Email</span>{site.email}</span><span aria-hidden>→</span></a></li>
            {profileLinks.map((p) => (
              <li key={p.key}><a href={p.href} target="_blank" rel="noopener noreferrer" className={row}><span>{p.label}</span><span aria-hidden>→</span></a></li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-muted">Websites start as low as {site.startingPrice}, and the price is negotiable. Do not let budget stop you from asking.</p>
        </div>
        <EnquiryForm />
      </div>
    </Section>
  );
}
