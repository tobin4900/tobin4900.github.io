import { Bricolage_Grotesque, Schibsted_Grotesk } from "next/font/google";
import { BookingForm } from "./BookingForm";
import { RepairPriceChecker } from "./RepairPriceChecker";
import { devices, issues } from "./repairData";
import { CtaBand, Faq, Icon, MobileBar, Ribbon, SiteFooter, Wrap, themeStyle } from "./kit";
import { RevealAll } from "./RevealAll";

const d = Bricolage_Grotesque({ subsets: ["latin"], display: "swap" });
const b = Schibsted_Grotesk({ subsets: ["latin"], display: "swap" });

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

      <section className="lp-line overflow-hidden border-b py-5" aria-label="Brands we repair">
        <ul className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 px-4 text-sm font-medium">
          <li className="lp-muted mr-2 hidden sm:block">We repair</li>
          {brands.map((x) => <li key={x} className="lp-soft rounded-full px-4 py-1.5">{x}</li>)}
        </ul>
      </section>

      <section id="how" className="py-16 sm:py-24">
        <Wrap>
          <p className="lp-accent text-sm font-semibold uppercase tracking-widest">How a repair goes</p>
          <h2 className="lp-display mt-2 max-w-xl text-4xl font-bold leading-tight sm:text-5xl">From walk-in to fixed, usually in under an hour.</h2>
          <div className="mt-12 grid items-start gap-10 lg:grid-cols-[1.2fr_1fr]">
            <ol className="relative space-y-8 before:absolute before:bottom-3 before:left-[1.05rem] before:top-3 before:w-px before:bg-[color:var(--line)] sm:before:left-[1.4rem]">
              {[["0 min", "You walk in", "Or book a free pickup. No appointment needed.", "pin"], ["10 min", "Free diagnosis", "A technician checks the phone and finds the exact fault.", "wrench"], ["15 min", "You approve the price", "The final price is told upfront. No surprise at the counter.", "check"], ["45 min", "Fixed, tested, handed back", "You test it at the counter and pay only when happy.", "shield"]].map(([t, h, d, ic], i) => (
                <li key={h} className="rv relative flex gap-5 sm:gap-7">
                  <span className={`relative z-10 grid h-9 w-9 shrink-0 place-items-center rounded-full sm:h-12 sm:w-12 ${i === 3 ? "lp-accent-bg" : "border bg-white lp-line"}`}><Icon name={ic as "pin"} className="h-4 w-4 sm:h-5 sm:w-5" /></span>
                  <div className="pb-1"><p className="lp-display lp-accent text-sm font-bold tracking-wider">{t}</p><h3 className="mt-0.5 text-xl font-semibold">{h}</h3><p className="lp-muted mt-1 max-w-md">{d}</p></div>
                </li>
              ))}
            </ol>
            <div className="relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/photos/repair/b.jpg" alt="Technician repairing a phone under a work lamp" loading="lazy" className="aspect-[4/5] w-full rounded-3xl object-cover" />
              <div className="absolute -bottom-5 left-4 rounded-2xl bg-white p-4 shadow-xl sm:-left-6"><p className="lp-muted text-xs">Typical screen repair</p><p className="lp-display text-3xl font-bold">45 to 60 min</p></div>
            </div>
          </div>
        </Wrap>
      </section>

      <section id="rates" className="lp-dark py-16 sm:py-24">
        <Wrap>
          <p className="text-sm font-semibold uppercase tracking-widest text-[#7aa2ff]">Rate card</p>
          <h2 className="lp-display mt-2 text-4xl font-bold leading-tight sm:text-5xl">Prices you can see before you walk in.</h2>
          <div className="mt-10 overflow-x-auto rounded-2xl border border-white/15">
            <table className="w-full min-w-[34rem] text-left">
              <thead><tr className="bg-white/[0.06] text-sm"><th className="px-5 py-4 font-medium text-white/60">Repair</th>{devices.map((d) => <th key={d} className="px-5 py-4 font-semibold">{d}</th>)}</tr></thead>
              <tbody className="divide-y divide-white/10">
                {Object.entries(issues).map(([k, v]) => <tr key={k}><td className="px-5 py-4 font-medium">{k}</td>{v.map((p, i) => <td key={i} className="lp-display px-5 py-4 text-lg">₹{p.toLocaleString("en-IN")}</td>)}</tr>)}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm text-white/55">Estimates for common models. The final price is confirmed after a free check.</p>
        </Wrap>
      </section>

      <section id="why" className="py-16 sm:py-24">
        <Wrap>
          <h2 className="lp-display max-w-xl text-4xl font-bold leading-tight sm:text-5xl">Why people trust QuickFix.</h2>
          <div className="mt-12 grid gap-4 md:grid-cols-3 md:grid-rows-2">
            <div className="lp-accent-bg flex flex-col justify-between rounded-3xl p-8 md:row-span-2"><Icon name="shield" className="h-8 w-8" /><div><p className="lp-display text-7xl font-bold leading-none sm:text-8xl">90</p><p className="mt-1 text-xl font-semibold">day warranty</p><p className="mt-3 opacity-85">If the same fault returns, we fix it again at no cost.</p></div></div>
            <div className="lp-soft rounded-3xl p-7"><Icon name="clock" className="lp-accent h-6 w-6" /><h3 className="mt-4 text-lg font-semibold">Same-day repairs</h3><p className="lp-muted mt-1">Screen and battery jobs are done while you wait.</p></div>
            <div className="lp-soft rounded-3xl p-7"><Icon name="truck" className="lp-accent h-6 w-6" /><h3 className="mt-4 text-lg font-semibold">Free pickup and drop</h3><p className="lp-muted mt-1">Within 5 km. Just call and we will come to you.</p></div>
            <div className="relative isolate overflow-hidden rounded-3xl p-7 text-white md:col-span-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/photos/repair/c.jpg" alt="Technician working at a microscope on a circuit board" loading="lazy" className="absolute inset-0 -z-20 h-full w-full object-cover" />
              <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0b1220] via-[#0b1220]/80 to-[#0b1220]/20" />
              <Icon name="check" className="h-6 w-6 text-[#7aa2ff]" /><h3 className="mt-4 max-w-xs text-xl font-semibold">Quality-tested parts</h3><p className="mt-1 max-w-sm text-white/75">The part grade is shown to you before we fit it, and every repair is tested before you pay.</p>
            </div>
          </div>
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
