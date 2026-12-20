import { site, telUrl, whatsappUrl } from "@/lib/site";

export function Hero() {
  return (
    <section id="top" className="pt-32 sm:pt-40">
      <div className="mx-auto grid max-w-6xl gap-14 px-5 sm:px-8 lg:grid-cols-[1.35fr_1fr] lg:items-center">
        <div>
          <h1 className="font-display text-[2.9rem] leading-[1.02] tracking-tight text-balance sm:text-7xl">
            A website that brings your local business more customers.
          </h1>
          <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted">
            I build clean, fast landing pages for dental clinics, restaurants, repair shops, interior designers,
            workshops and stores anywhere in India. Visitors can call, message or book you in one tap.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#demos" className="inline-flex items-center justify-center rounded-full bg-fg px-6 py-3.5 text-sm font-medium text-bg hover:opacity-90">
              See live demos
            </a>
            <a href={whatsappUrl("Hi, I'd like a website for my business.")} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center rounded-full border border-border-strong px-6 py-3.5 text-sm font-medium hover:bg-black/[0.04]">
              Message on WhatsApp
            </a>
          </div>
        </div>

        <aside aria-label="Pricing" className="rounded-2xl border border-border-strong bg-white/60 p-6 sm:p-8">
          <p className="text-sm text-muted">Websites starting as low as</p>
          <p className="font-display text-7xl leading-none tracking-tight sm:text-8xl">{site.startingPrice}</p>
          <p className="mt-3 inline-block rounded-full bg-accent px-3 py-1 text-xs font-semibold text-white">Price is negotiable</p>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Tight budget? Tell me what you can spend and what you need, and we will find a version that fits.
          </p>
          <a href={telUrl} className="mt-5 inline-block text-sm font-medium underline underline-offset-4">
            Call {site.whatsappDisplay}
          </a>
        </aside>
      </div>
      <div className="h-16 sm:h-24" aria-hidden />
    </section>
  );
}
