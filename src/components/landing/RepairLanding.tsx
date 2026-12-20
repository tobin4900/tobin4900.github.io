import { Space_Grotesk, Inter } from "next/font/google";
import { BookingForm } from "./BookingForm";
import { RepairPriceChecker } from "./RepairPriceChecker";
import { CtaBand, Faq, Icon, MobileBar, Ribbon, SiteFooter, Wrap, themeStyle } from "./kit";
import { RevealAll } from "./RevealAll";

const d = Space_Grotesk({ subsets: ["latin"], display: "swap" });
const b = Inter({ subsets: ["latin"], display: "swap" });

const theme = themeStyle({
  bg: "#ffffff", ink: "#0b1220", muted: "#55607a", accent: "#1d4ed8", accentInk: "#ffffff",
  soft: "#eef3ff", line: "#dbe3f3", dark: "#0b1220", darkInk: "#ffffff", r: "10px",
  fontD: d.style.fontFamily, fontB: b.style.fontFamily,
});

const brands = ["Apple", "Samsung", "OnePlus", "Xiaomi", "Realme", "Vivo", "Oppo", "Motorola"];

export function RepairLanding() {
  return (
    <div className="lp min-h-screen pb-16 md:pb-0" style={theme}>
      <Ribbon />
      <header className="lp-line sticky top-0 z-30 border-b bg-white/95 backdrop-blur">
        <Wrap className="flex h-16 items-center justify-between">
          <a href="#top" className="lp-display flex items-center gap-2 text-xl font-bold"><Icon name="device" className="lp-accent h-6 w-6" />QuickFix</a>
          <nav className="hidden gap-8 text-sm font-medium md:flex" aria-label="Page"><a href="#price">Prices</a><a href="#how">How it works</a><a href="#why">Why us</a><a href="#faq">FAQ</a></nav>
          <a href="#book" className="lp-btn !px-4 !py-2.5 text-sm"><Icon name="phone" className="h-4 w-4" />Call now</a>
        </Wrap>
      </header>

      <section id="top" className="lp-dark relative isolate overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/photos/repair/a.jpg" alt="" aria-hidden className="absolute inset-0 -z-20 h-full w-full object-cover" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-[#0b1220]/70" />
        <Wrap className="grid items-center gap-12 py-16 lg:grid-cols-[1.2fr_1fr] lg:py-24">
          <div>
            <p className="inline-block rounded-full border border-white/25 px-3 py-1 text-xs font-medium text-white/80">Walk in. Walk out in an hour.</p>
            <h1 className="lp-display mt-5 text-5xl font-bold leading-[1.02] tracking-tight text-balance sm:text-7xl">Broken phone? Fixed while you wait.</h1>
            <p className="mt-5 max-w-lg text-lg text-white/70">Screens, batteries, charging ports and water damage. Quality parts, honest prices and a 90-day warranty on every repair.</p>
            <div className="mt-8 flex flex-wrap gap-3"><a href="#price" className="lp-btn">Check repair price</a><a href="#visit" className="lp-btn-ghost !border-white/40 !text-white">Visit the shop</a></div>
            <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-white/80">
              {["Free diagnosis", "90-day warranty", "No fix, no charge"].map((t) => <li key={t} className="flex items-center gap-2"><Icon name="check" className="h-4 w-4 text-[#7aa2ff]" />{t}</li>)}
            </ul>
          </div>
          <div id="price"><RepairPriceChecker /></div>
        </Wrap>
      </section>

      <section aria-label="Our workbench" className="pt-10">
        <Wrap>
          <ul className="grid grid-cols-2 gap-3 sm:gap-4">
            {[["a", "Technician repairing a phone under a work lamp"], ["c", "Technician working at a microscope on a circuit board"]].map(([f, al]) => (
              <li key={f} className="overflow-hidden rounded-2xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/photos/repair/${f === "a" ? "b" : "c"}.jpg`} alt={al} loading="lazy" className="aspect-[4/3] w-full object-cover sm:aspect-[3/2]" />
              </li>
            ))}
          </ul>
        </Wrap>
      </section>

      <section className="lp-line border-b py-8">
        <Wrap>
          <p className="lp-muted text-center text-sm">We repair all major brands</p>
          <ul className="mt-4 flex flex-wrap justify-center gap-x-10 gap-y-2">{brands.map((x) => <li key={x} className="lp-display text-xl font-semibold opacity-60">{x}</li>)}</ul>
        </Wrap>
      </section>

      <section id="how" className="py-16 sm:py-24">
        <Wrap>
          <h2 className="lp-display max-w-xl text-4xl font-bold leading-tight sm:text-5xl">Three steps. Usually under an hour.</h2>
          <ol className="mt-12 grid gap-6 md:grid-cols-3">
            {[["Bring it in", "Walk in or book a free pickup. No appointment needed."], ["We diagnose it free", "A technician checks the device and tells you the exact price before starting."], ["Collect it fixed", "Most repairs are done within an hour. You pay only after you are happy."]].map(([t, x], i) => (
              <li key={t} className="lp-soft lp-r p-7"><span className="lp-display lp-accent text-5xl font-bold">{i + 1}</span><h3 className="mt-4 text-xl font-semibold">{t}</h3><p className="lp-muted mt-2">{x}</p></li>
            ))}
          </ol>
        </Wrap>
      </section>

      <section id="why" className="lp-soft py-16 sm:py-24">
        <Wrap className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <h2 className="lp-display text-4xl font-bold leading-tight sm:text-5xl">Why people trust QuickFix.</h2>
          <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {([["shield", "90-day warranty", "If the same fault returns, we fix it again at no cost."], ["clock", "Same-day repairs", "Screen and battery jobs are done while you wait."], ["check", "Quality-tested parts", "The part grade is shown to you before we fit it."], ["truck", "Free pickup and drop", "Within 5 km. Just call and we will come to you."]] as const).map(([i, t, x]) => (
              <div key={t}><Icon name={i} className="lp-accent h-6 w-6" /><dt className="mt-3 text-lg font-semibold">{t}</dt><dd className="lp-muted mt-1">{x}</dd></div>
            ))}
          </dl>
        </Wrap>
      </section>

      <section id="visit" className="py-16 sm:py-24">
        <Wrap className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="lp-display text-4xl font-bold leading-tight sm:text-5xl">Book a slot or just walk in.</h2>
            <ul className="mt-8 space-y-4">
              <li className="flex gap-3"><Icon name="pin" className="lp-accent mt-0.5 h-5 w-5" />Shop 14, City Mall Road, Pune 411001</li>
              <li className="flex gap-3"><Icon name="clock" className="lp-accent mt-0.5 h-5 w-5" />Every day, 10 AM to 9 PM</li>
              <li className="flex gap-3"><Icon name="phone" className="lp-accent mt-0.5 h-5 w-5" />+91 98XXX XXXXX</li>
            </ul>
          </div>
          <BookingForm cta="Book my repair" success="We have noted your repair. See you soon." fields={[
            { name: "name", label: "Your name" },
            { name: "phone", label: "Mobile number", type: "tel" },
            { name: "device", label: "Device and model", placeholder: "e.g. Samsung Galaxy A34" },
            { name: "issue", label: "What is wrong?", type: "textarea" },
          ]} />
        </Wrap>
      </section>

      <section id="faq" className="lp-soft py-16 sm:py-24">
        <Wrap className="grid gap-10 lg:grid-cols-[1fr_1.5fr]">
          <h2 className="lp-display text-4xl font-bold leading-tight sm:text-5xl">Questions.</h2>
          <Faq items={[
            ["Will I lose my data?", "Screen, battery and port repairs do not touch your data. We still recommend a backup."],
            ["What if you cannot fix it?", "Then you pay nothing for the repair. The diagnosis is always free."],
            ["How long does a screen replacement take?", "About 45 to 60 minutes for most phones."],
            ["Do you repair water-damaged phones?", "Yes. The sooner you bring it in, the better the chance of saving it."],
          ]} />
        </Wrap>
      </section>
      <CtaBand title="Get your phone fixed today." sub="Walk in or book a slot. Free diagnosis, no fix no charge." cta="Book my repair" href="#visit" phone="+91 98XXX XXXXX" bg="/photos/repair/c.jpg" />
      <SiteFooter name="QuickFix Mobiles" blurb="Fast, honest mobile repairs with a 90-day warranty." address="Shop 14, City Mall Road, Pune 411001" phone="+91 98XXX XXXXX" hours={[["Every day", "10 AM to 9 PM"]]} />
      <RevealAll />
      <MobileBar label="Book repair" href="#visit" />
    </div>
  );
}
