import { site, telUrl, whatsappUrl } from "@/lib/site";

export function Hero() {
  return (
    <section id="top" className="pt-32 sm:pt-40">
      <div className="mx-auto grid max-w-6xl gap-14 px-5 sm:px-8 lg:grid-cols-[1.35fr_1fr] lg:items-end">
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

        <aside aria-label="Pricing" className="border-t-2 border-fg pt-5 lg:pb-2">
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
      <div className="mx-auto mt-16 max-w-6xl px-5 sm:mt-20 sm:px-8" aria-label="Sample websites">
        <ul className="grid grid-cols-2 items-start gap-4 sm:grid-cols-3 sm:gap-6">
          {[
            ["urban-nest-interiors", "Urban Nest Interiors sample website", "sm:mt-10"],
            ["smilecare-dental", "SmileCare Dental sample website", ""],
            ["spice-route-restaurant", "Spice Route restaurant sample website", "hidden sm:block sm:mt-16"],
          ].map(([slug, alt, cls]) => (
            <li key={slug} className={cls}>
              <a href={`/demo/${slug}/`} target="_blank" rel="noopener noreferrer" className="block overflow-hidden rounded-xl border border-border-strong bg-white shadow-[0_20px_50px_-20px_rgba(28,26,22,0.35)] transition-transform hover:-translate-y-1">
                <span className="flex items-center gap-1.5 border-b border-border-strong bg-[#f1ede4] px-3 py-2" aria-hidden>
                  <span className="h-2 w-2 rounded-full bg-[#d9d2c3]" /><span className="h-2 w-2 rounded-full bg-[#d9d2c3]" /><span className="h-2 w-2 rounded-full bg-[#d9d2c3]" />
                </span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/previews/${slug}.jpg`} alt={alt} width={1280} height={800} className="aspect-[8/5] w-full object-cover object-top" />
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="h-16 sm:h-24" aria-hidden />
    </section>
  );
}
