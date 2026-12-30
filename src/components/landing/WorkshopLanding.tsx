import { Barlow_Condensed, Barlow } from "next/font/google";
import { BookingForm } from "./BookingForm";
import { CtaBand, Faq, Icon, MobileBar, Ribbon, SiteFooter, Wrap, themeStyle } from "./kit";
import { RevealAll } from "./RevealAll";

const d = Barlow_Condensed({ subsets: ["latin"], weight: ["500", "600", "700"], display: "swap" });
const b = Barlow({ subsets: ["latin"], weight: ["400", "500", "600"], display: "swap" });

const theme = themeStyle({
  bg: "#17171a", ink: "#f4f4f0", muted: "#a3a3a8", accent: "#f5b800", accentInk: "#17171a",
  soft: "#202024", line: "#34343a", dark: "#f5b800", darkInk: "#17171a", r: "18px", field: "#202024",
  fontD: d.style.fontFamily, fontB: b.style.fontFamily,
});

const packs: [string, string, string[]][] = [
  ["Basic Service", "₹2,200", ["Engine oil and filter", "20-point inspection", "Top-up of all fluids"]],
  ["Full Service", "₹4,800", ["Everything in Basic", "Brake and AC check", "Wash and interior vacuum"]],
  ["Brake Overhaul", "₹3,500", ["Pads and discs checked", "Brake fluid replaced", "Road test"]],
];
const checks = ["Engine oil and filter", "Brake pads and discs", "Battery health", "Tyre wear and pressure", "Suspension and steering", "AC cooling", "Coolant level", "Lights and wipers"];

export function WorkshopLanding() {
  return (
    <div className="lp min-h-screen pb-16 md:pb-0" style={theme}>
      <Ribbon />
      <header className="lp-line sticky top-0 z-30 border-b bg-[#17171a]/95 backdrop-blur">
        <Wrap className="flex h-16 items-center justify-between">
          <a href="#top" className="lp-display flex items-center gap-2 text-2xl font-bold uppercase tracking-wide"><Icon name="wrench" className="lp-accent h-6 w-6" />Metro Auto</a>
          <nav className="hidden gap-8 text-sm font-medium uppercase tracking-wider md:flex" aria-label="Page"><a href="#packages">Packages</a><a href="#check">Checklist</a><a href="#faq">FAQ</a></nav>
          <a href="#book" className="lp-btn !px-5 !py-2.5 text-sm uppercase tracking-wider">Book service</a>
        </Wrap>
      </header>

      <section id="top" className="relative isolate overflow-hidden py-16 sm:py-28">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/photos/workshop/a.jpg" alt="" aria-hidden className="absolute inset-0 -z-20 h-full w-full object-cover" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-[#101012]/70" />
        <Wrap className="grid items-end gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="lp-accent text-sm font-semibold uppercase tracking-[0.25em]">Multi-brand car service · Hyderabad</p>
            <h1 className="lp-display mt-4 text-6xl font-bold uppercase leading-[0.92] sm:text-9xl">Service done right. First time.</h1>
            <p className="lp-muted mt-6 max-w-xl text-lg">Trained mechanics, fixed prices and a photo update at every step. Book online and drop your car off on your schedule.</p>
            <div className="mt-8 flex flex-wrap gap-3"><a href="#book" className="lp-btn uppercase tracking-wider">Book a slot</a><a href="#book" className="lp-btn-ghost !border-white/40 !text-white"><Icon name="phone" className="h-4 w-4" />+91 98XXX XXXXX</a></div>
          </div>
          <ul className="lp-line border-t">
            {[["12,000+", "Cars serviced"], ["4.8 / 5", "Customer rating"], ["6 months", "Warranty on repairs"]].map(([v, l]) => (
              <li key={l} className="lp-line flex items-baseline justify-between border-b py-4"><span className="lp-muted">{l}</span><span className="lp-display lp-accent text-4xl font-bold">{v}</span></li>
            ))}
          </ul>
        </Wrap>
      </section>

      <section aria-label="Our workshop" className="pt-16 sm:pt-24">
        <Wrap>
          <ul className="grid grid-cols-2 gap-3 sm:gap-4">
            {[["b", "Mechanic working under a car on a lift"], ["c", "Mechanic checking a car in a clean service bay"]].map(([f, al]) => (
              <li key={f} className="overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/photos/workshop/${f}.jpg`} alt={al} loading="lazy" className="lp-r aspect-[4/3] w-full object-cover sm:aspect-[3/2]" />
              </li>
            ))}
          </ul>
        </Wrap>
      </section>

      <section id="packages" className="lp-soft py-16 sm:py-24">
        <Wrap>
          <h2 className="lp-display text-5xl font-bold uppercase sm:text-7xl">Service packages</h2>
          <p className="lp-muted mt-2">Prices shown for hatchbacks. Sedans and SUVs are quoted on booking.</p>
          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {packs.map(([n, p, f], i) => (
              <li key={n} className={`lp-line lp-r border p-7 ${i === 1 ? "lp-accent-bg" : ""}`}>
                <h3 className="lp-display text-3xl font-bold uppercase">{n}</h3>
                <p className="lp-display mt-2 text-6xl font-bold">{p}</p>
                <ul className="mt-6 space-y-2 text-sm">{f.map((x) => <li key={x} className="flex gap-2"><Icon name="check" className="mt-0.5 h-4 w-4 shrink-0" />{x}</li>)}</ul>
                <a href="#book" className={`mt-7 block rounded-xl py-3 text-center text-sm font-semibold uppercase tracking-wider ${i === 1 ? "bg-[#17171a] text-white" : "lp-accent-bg"}`}>Book this</a>
              </li>
            ))}
          </ul>
        </Wrap>
      </section>

      <section id="check" className="py-16 sm:py-24">
        <Wrap className="grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <h2 className="lp-display text-5xl font-bold uppercase sm:text-7xl">What we check on every car</h2>
            <p className="lp-muted mt-4 text-lg">You get a digital report with photos, so you approve only the work that is actually needed.</p>
          </div>
          <ul className="grid gap-x-8 sm:grid-cols-2">
            {checks.map((c) => <li key={c} className="lp-line flex items-center gap-3 border-b py-4"><Icon name="check" className="lp-accent h-5 w-5" />{c}</li>)}
          </ul>
        </Wrap>
      </section>

      <section id="book" className="lp-dark py-16 sm:py-24 relative isolate overflow-hidden">
        <Wrap className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="lp-display text-5xl font-bold uppercase leading-none sm:text-7xl">Book your slot</h2>
            <p className="mt-4 max-w-md text-lg opacity-80">Pick a day and we will confirm the time. Free pickup within 5 km.</p>
            <ul className="mt-8 space-y-3 font-medium"><li className="flex gap-3"><Icon name="pin" className="h-5 w-5" />Plot 8, Industrial Area, Hyderabad</li><li className="flex gap-3"><Icon name="clock" className="h-5 w-5" />Mon to Sat, 8 AM to 7 PM</li></ul>
          </div>
          <div className="text-[#f4f4f0]">
            <BookingForm cta="Request booking" success="We will call to confirm your slot." fields={[
              { name: "name", label: "Your name" },
              { name: "phone", label: "Mobile number", type: "tel" },
              { name: "car", label: "Car make and model", placeholder: "e.g. Maruti Swift" },
              { name: "pack", label: "Package", type: "select", options: packs.map((p) => p[0]) },
              { name: "date", label: "Preferred date", type: "date" },
            ]} />
          </div>
        </Wrap>
      </section>

      <section id="faq" className="py-16 sm:py-24">
        <Wrap className="grid gap-10 lg:grid-cols-[1fr_1.5fr]">
          <h2 className="lp-display text-5xl font-bold uppercase sm:text-6xl">FAQ</h2>
          <Faq items={[
            ["How long does a service take?", "A basic service takes about 3 hours. A full service is usually done the same day."],
            ["Do you use genuine parts?", "Yes. We use genuine or OEM-quality parts and show you the bill for each one."],
            ["Will you do extra work without asking?", "Never. Anything beyond the booked package needs your approval first."],
          ]} />
        </Wrap>
      </section>
      <CtaBand title="Keep your car running right." sub="Book a slot online. Free pickup within 5 km." cta="Book your slot" href="#book" phone="+91 98XXX XXXXX" bg="/photos/workshop/c.jpg" />
      <SiteFooter name="Metro Auto Workshop" blurb="Honest multi-brand car service with fixed prices." address="Plot 8, Industrial Area, Hyderabad" phone="+91 98XXX XXXXX" hours={[["Monday to Saturday", "8 AM to 7 PM"]]} soft />
      <RevealAll />
      <MobileBar label="Book service" href="#book" callHref="#book" />
    </div>
  );
}
