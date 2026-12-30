import { Cormorant_Garamond, Work_Sans } from "next/font/google";
import { BookingForm } from "./BookingForm";
import { CtaBand, Faq, Icon, MobileBar, Ribbon, SiteFooter, Stars, Visit, Wrap, themeStyle, PhotoBg } from "./kit";
import { RevealAll } from "./RevealAll";

const d = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "600"], display: "swap" });
const b = Work_Sans({ subsets: ["latin"], display: "swap" });

const theme = themeStyle({
  bg: "#f5f0e8", ink: "#231c16", muted: "#6b5f52", accent: "#9c4a2a", accentInk: "#ffffff",
  soft: "#ebe3d6", line: "#d9cfbf", dark: "#231c16", darkInk: "#f5f0e8", r: "12px", field: "#fbf8f3",
  fontD: d.style.fontFamily, fontB: b.style.fontFamily,
});

const P = "/photos/interior";
const projects: { img: string; name: string; meta: string; ratio: string; alt: string }[] = [
  { img: "p1", name: "Skyline 3BHK", meta: "Contemporary · Bengaluru · 1,450 sq ft", ratio: "md:col-span-7", alt: "Living room with a wood-panelled feature wall and a tan leather sofa" },
  { img: "p2", name: "Zen Apartment", meta: "Minimal · Pune · 900 sq ft", ratio: "md:col-span-5", alt: "Bright living room with a white TV unit and warm wooden flooring" },
  { img: "detail", name: "Marble Penthouse", meta: "Luxury · Mumbai · 2,800 sq ft", ratio: "md:col-span-5", alt: "Styled corner with a tall vase, lamp and soft furnishings" },
  { img: "p3", name: "Heritage Villa", meta: "Classic · Kochi · 3,200 sq ft", ratio: "md:col-span-7", alt: "Spacious living room with a patterned rug and colourful accents" },
  { img: "p4", name: "Urban Loft", meta: "Industrial · Delhi · 1,100 sq ft", ratio: "md:col-span-6", alt: "Living room with pendant lights and a wooden accent wall" },
  { img: "p5", name: "Studio 2BHK", meta: "Modern · Hyderabad · 1,000 sq ft", ratio: "md:col-span-6", alt: "Compact apartment with a dining nook and large windows" },
];

const services: [string, string][] = [
  ["Full home interiors", "Concept, 3D design, execution and handover, managed by one team."],
  ["Modular kitchens", "Durable, easy-clean kitchens built for how you actually cook."],
  ["Wardrobes and storage", "Custom wardrobes, shoe racks and storage that use every inch."],
  ["Living and dining", "Furniture, false ceilings, lighting and wall finishes."],
  ["Bedrooms and kids rooms", "Calm, practical rooms designed around the people who use them."],
  ["Home offices", "Quiet, well-lit workspaces for working from home."],
];

const packages: [string, string, string, string[]][] = [
  ["Essential", "₹1,100", "per sq ft", ["Modular kitchen and wardrobes", "Basic lighting plan", "Dedicated project manager", "1-year warranty"]],
  ["Premium", "₹1,700", "per sq ft", ["Everything in Essential", "False ceiling and wall finishes", "Custom furniture", "2-year warranty"]],
  ["Luxe", "₹2,600", "per sq ft", ["Everything in Premium", "Imported materials and fittings", "Smart-home wiring", "5-year warranty"]],
];

export function InteriorLanding() {
  return (
    <div className="lp min-h-screen pb-16 md:pb-0" style={theme}>
      <Ribbon />

      {/* Hero: full-bleed photograph */}
      <section id="top" className="relative isolate overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`${P}/hero.jpg`} alt="Spacious, warmly lit living room with designer furniture" width={1500} height={1000} className="absolute inset-0 -z-20 h-full w-full object-cover" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-[#1b140f]/85 via-[#1b140f]/55 to-[#1b140f]/10 sm:from-[#1b140f]/80 sm:via-[#1b140f]/40" />
        <header className="relative">
          <Wrap className="flex h-20 items-center justify-between text-white">
            <a href="#top" className="lp-display text-3xl font-semibold tracking-wide">Urban Nest</a>
            <nav className="hidden gap-9 text-sm font-medium md:flex" aria-label="Page"><a href="#work">Projects</a><a href="#services">Services</a><a href="#packages">Packages</a><a href="#visit">Studio</a></nav>
            <a href="#consult" className="hidden border border-white/70 px-5 py-2.5 text-sm font-semibold hover:bg-white hover:text-[#231c16] sm:block">Free consultation</a>
          </Wrap>
        </header>
        <Wrap className="relative pb-20 pt-24 text-white sm:pb-32 sm:pt-40">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-white/80">Interior design · Bengaluru, Pune, Kochi</p>
          <h1 className="lp-display mt-5 max-w-3xl text-balance text-[3rem] font-medium leading-[0.98] tracking-tight sm:text-8xl">Homes that feel like you.</h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/85">Thoughtful design for apartments and villas, from the first sketch to the final handover. One team, one fixed quote.</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#consult" className="lp-btn">Book a free consultation</a>
            <a href="#work" className="inline-flex items-center justify-center border border-white/70 px-6 py-3.5 font-semibold hover:bg-white hover:text-[#231c16]">View our work</a>
          </div>
        </Wrap>
      </section>

      <div className="lp-dark">
        <Wrap>
          <dl className="grid grid-cols-2 gap-y-6 py-8 md:grid-cols-4">
            {[["150+", "Homes delivered"], ["10 yrs", "Of experience"], ["45 days", "Typical 2BHK handover"], ["5 yrs", "Warranty on Luxe"]].map(([v, l]) => (
              <div key={l} className="md:border-l md:border-white/20 md:pl-8 md:first:border-0 md:first:pl-0"><dd className="lp-display text-4xl font-medium sm:text-5xl">{v}</dd><dt className="mt-1 text-sm opacity-70">{l}</dt></div>
            ))}
          </dl>
        </Wrap>
      </div>

      {/* Work */}
      <section id="work" className="py-16 sm:py-28">
        <Wrap>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <h2 className="lp-display max-w-xl text-balance text-4xl font-medium leading-[1.05] sm:text-6xl">Spaces we have designed</h2>
            <p className="lp-muted max-w-sm">A small selection of recent homes. Every project begins with listening to how you live.</p>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-12 md:gap-5">
            {projects.map((p) => (
              <figure key={p.name} className={`group lp-r relative h-72 overflow-hidden sm:h-80 md:h-[24rem] ${p.ratio}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`${P}/${p.img}.jpg`} alt={p.alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-5 pt-16 text-white">
                  <p className="lp-display text-2xl font-medium">{p.name}</p><p className="text-xs text-white/80">{p.meta}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </Wrap>
      </section>

      {/* Services */}
      <section id="services" className="lp-soft py-16 sm:py-28">
        <Wrap className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <h2 className="lp-display text-balance text-4xl font-medium leading-[1.05] sm:text-6xl">Everything under one roof</h2>
            <p className="lp-muted mt-5 max-w-sm text-lg">Design, civil work, carpentry, electrical and painting, coordinated by a single project manager.</p>
            <a href="#consult" className="lp-btn mt-8">Talk to a designer</a>
          </div>
          <ul className="lp-line border-t">
            {services.map(([t, x], i) => (
              <li key={t} className="lp-line grid grid-cols-[3rem_1fr] gap-4 border-b py-6 sm:grid-cols-[4rem_1fr_1.3fr] sm:items-baseline">
                <span className="lp-accent lp-display text-3xl">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="text-xl font-semibold">{t}</h3>
                <p className="lp-muted col-start-2 text-sm sm:col-start-auto sm:text-base">{x}</p>
              </li>
            ))}
          </ul>
        </Wrap>
      </section>

      {/* Packages */}
      <section id="packages" className="py-16 sm:py-28">
        <Wrap>
          <h2 className="lp-display max-w-2xl text-balance text-4xl font-medium leading-[1.05] sm:text-6xl">Clear packages. No hidden costs.</h2>
          <p className="lp-muted mt-4 max-w-lg text-lg">Pick a starting point. Your final quote is fixed in writing before work begins.</p>
          <ul className="mt-12 grid gap-5 md:grid-cols-3">
            {packages.map(([n, p, u, f], i) => (
              <li key={n} className={`lp-card lp-line lp-r flex flex-col border p-8 ${i === 1 ? "lp-dark" : "bg-[var(--field)]"}`}>
                {i === 1 && <span className="lp-accent-bg mb-4 inline-block self-start px-3 py-1 text-xs font-semibold uppercase tracking-wider">Most chosen</span>}
                <h3 className="lp-display text-3xl font-medium">{n}</h3>
                <p className="mt-3"><span className="lp-display text-5xl font-medium">{p}</span> <span className="text-sm opacity-70">{u}</span></p>
                <ul className="mt-7 space-y-3 text-sm">{f.map((x) => <li key={x} className="flex gap-3"><Icon name="check" className="lp-accent mt-0.5 h-4 w-4 shrink-0" />{x}</li>)}</ul>
                <a href="#consult" className={`mt-8 block py-3.5 text-center text-sm font-semibold ${i === 1 ? "lp-accent-bg" : "border border-current"}`}>Get a quote</a>
              </li>
            ))}
          </ul>
        </Wrap>
      </section>

      {/* Process */}
      <section id="process" className="lp-dark py-16 sm:py-24 relative isolate overflow-hidden">
        <PhotoBg src="/photos/interior/p4.jpg" opacity={0.9} />
        <Wrap>
          <h2 className="lp-display text-4xl font-medium sm:text-6xl">How we work</h2>
          <ol className="mt-12 grid gap-10 md:grid-cols-4">
            {[["Consult", "We visit your home, listen to your needs and take measurements."], ["Design", "You see 3D views of every room and get one fixed quote."], ["Build", "Our own carpenters and site team execute, with weekly updates."], ["Handover", "A final walkthrough, a snag list cleared and your warranty card."]].map(([t, x], i) => (
              <li key={t} className="border-t border-white/30 pt-6"><span className="lp-display text-5xl opacity-50">0{i + 1}</span><h3 className="lp-display mt-3 text-3xl font-medium">{t}</h3><p className="mt-2 leading-relaxed opacity-75">{x}</p></li>
            ))}
          </ol>
        </Wrap>
      </section>

      {/* Testimonial */}
      <section id="reviews" className="py-16 sm:py-28">
        <Wrap className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div>
            <Stars />
            <blockquote className="lp-display mt-6 text-balance text-3xl font-medium leading-[1.2] sm:text-5xl">
              “They understood exactly how we live. The kitchen and wardrobes are better than we imagined, and it was ready two days early.”
            </blockquote>
            <p className="lp-muted mt-6 font-medium">Neha and Karthik · Skyline 3BHK, Bengaluru</p>
          </div>
          <ul className="space-y-5">
            {[["Transparent from day one. The quote did not change by a rupee.", "Suresh P., Kochi"], ["Our designer Meera was patient with every change we asked for.", "Aditi B., Pune"]].map(([q, n]) => (
              <li key={n} className="lp-line border-t pt-5"><p className="text-lg leading-relaxed">“{q}”</p><p className="lp-muted mt-2 text-sm">{n}</p></li>
            ))}
          </ul>
        </Wrap>
      </section>

      {/* Consultation */}
      <section id="consult" className="lp-soft py-16 sm:py-28">
        <Wrap className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="lp-display text-balance text-4xl font-medium leading-[1.05] sm:text-6xl">Start with a free consultation</h2>
            <p className="lp-muted mb-8 mt-5 max-w-md text-lg">Tell us about your home. A designer will call you within a day to talk through ideas and a rough budget.</p>
            <BookingForm cta="Request consultation" success="A designer will call you within 24 hours." fields={[
              { name: "name", label: "Your name" },
              { name: "phone", label: "Mobile number", type: "tel" },
              { name: "home", label: "Type of home", type: "select", options: ["1 BHK", "2 BHK", "3 BHK", "Villa", "Office or shop"] },
              { name: "city", label: "City" },
            ]} />
          </div>
          <div className="lg:pt-[8.5rem]"><Visit address="3rd Floor, Brigade Road, Bengaluru 560001" phone="+91 98XXX XXXXX" hours={[["Monday to Saturday", "10 AM to 7 PM"], ["Sunday", "By appointment"]]} /></div>
        </Wrap>
      </section>

      <section id="faq" className="py-16 sm:py-24">
        <Wrap className="grid gap-10 lg:grid-cols-[1fr_1.5fr]">
          <h2 className="lp-display text-4xl font-medium sm:text-5xl">Questions</h2>
          <Faq items={[
            ["How much will my home cost?", "Most 2BHK homes fall between ₹12 and ₹30 lakh depending on the package. You get a fixed quote before we begin."],
            ["How long does it take?", "A typical 2BHK is handed over in about 45 days after design sign-off."],
            ["Can I make changes during the project?", "Yes, up to design sign-off. After that, any change is priced clearly before we do it."],
            ["Do you handle everything?", "Design, civil, carpentry, electrical and painting, all under one project manager."],
          ]} />
        </Wrap>
      </section>

      <CtaBand title="Let us design a home you will love." sub="Start with a free consultation. No obligation." cta="Free consultation" href="#consult" phone="+91 98XXX XXXXX" bg="/photos/interior/p3.jpg" />
      <SiteFooter name="Urban Nest Interiors" blurb="Interior design for apartments and villas across India. Photographs from Pexels." address="3rd Floor, Brigade Road, Bengaluru 560001" phone="+91 98XXX XXXXX" hours={[["Monday to Saturday", "10 AM to 7 PM"], ["Sunday", "By appointment"]]} />
      <MobileBar label="Free consultation" href="#consult" callHref="#visit" />
      <RevealAll />
    </div>
  );
}
