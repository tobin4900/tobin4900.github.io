import { BookingForm } from "../BookingForm";
import { Faq, Icon, MobileBar, Ribbon, SiteFooter, Visit, Wrap } from "../kit";
import { RevealAll } from "../RevealAll";
import { real as c, realTheme } from "./data";

const P = (f: string) => `/photos/realty/${f}.jpg`;
const A = c.photos!.alt;

/** Keystone: a property-portal feel. Search panel over the skyline, price-tagged listing cards and a corporate stats bar. */
export function Realty() {
  return (
    <div className="lp min-h-screen pb-16 md:pb-0" style={realTheme}>
      <Ribbon />
      <header className="lp-line sticky top-0 z-30 border-b bg-white/95 backdrop-blur">
        <Wrap className="flex h-16 items-center justify-between">
          <a href="#top" className="lp-display flex items-center gap-2 text-xl font-bold"><span className="lp-accent-bg grid h-9 w-9 place-items-center rounded"><Icon name="building" className="h-5 w-5" /></span>Keystone<span className="lp-accent">Realty</span></a>
          <nav className="hidden gap-8 text-sm font-medium md:flex" aria-label="Page"><a href="#listings">Properties</a><a href="#services">Services</a><a href="#why">Why Keystone</a><a href="#reviews">Clients</a></nav>
          <a href="#book" className="lp-btn !px-5 !py-2.5 text-sm"><span className="hidden sm:inline">Talk to an advisor</span><span className="sm:hidden">Call back</span></a>
        </Wrap>
      </header>

      <section id="top" className="relative isolate pb-8 pt-14 text-white sm:pt-24 lg:pb-28">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={P("a")} alt={A[0]} className="absolute inset-0 -z-20 h-full w-full object-cover" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-[#14213d]/85 via-[#14213d]/55 to-[#14213d]/85" />
        <Wrap>
          <p className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-sm backdrop-blur"><Icon name="pin" className="h-4 w-4" />{c.tag}</p>
          <h1 className="lp-display mt-5 max-w-3xl text-balance text-[2.5rem] font-bold leading-[1.05] sm:text-6xl">Buy, sell or rent with people you can trust.</h1>
          <p className="mt-4 max-w-xl text-lg text-white/80">Verified listings, clear paperwork and one advisor from first visit to registration.</p>
        </Wrap>
        <Wrap className="relative z-10 mt-8 lg:absolute lg:inset-x-0 lg:-bottom-12 lg:mt-0">
          <form action="#book" className="grid gap-3 rounded-xl bg-white p-4 text-[color:var(--ink)] shadow-2xl sm:grid-cols-2 sm:p-5 lg:grid-cols-[1fr_1fr_1fr_auto]">
            {[["I want to", ["Buy", "Rent", "Sell"]], ["Property type", ["Apartment", "Villa", "Plot"]], ["Budget", c.fields[3].options!]].map(([l, o]) => (
              <label key={String(l)} className="block"><span className="lp-muted text-xs font-semibold uppercase tracking-wider">{String(l)}</span><select className="lp-input mt-1" defaultValue={(o as string[])[0]}>{(o as string[]).map((x) => <option key={x}>{x}</option>)}</select></label>
            ))}
            <button className="lp-btn self-end !py-3.5">Find properties</button>
          </form>
        </Wrap>
      </section>

      <section id="listings" className="pb-20 pt-14 lg:pt-32">
        <Wrap>
          <div className="flex items-end justify-between gap-6"><div><p className="lp-accent text-sm font-semibold uppercase tracking-widest">Handpicked</p><h2 className="lp-display mt-2 text-3xl font-bold sm:text-5xl">{c.listingsTitle}</h2></div><a href="#book" className="lp-accent hidden items-center gap-1 font-semibold sm:flex">See all<Icon name="arrow" className="h-4 w-4" /></a></div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {c.listings!.map(([t, m, price, img], i) => (
              <article key={t} className="rv lp-card lp-line overflow-hidden rounded-xl border bg-white">
                <div className="relative">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img} alt={t} className="aspect-[4/3] w-full object-cover" />
                  <span className="lp-accent-bg absolute left-3 top-3 rounded px-2.5 py-1 text-xs font-semibold">{i === 1 ? "New launch" : i === 2 ? "Premium" : "Ready to move"}</span>
                  <span className="absolute bottom-3 left-3 rounded bg-white px-3 py-1.5 text-lg font-bold shadow">{price}</span>
                </div>
                <div className="p-5"><h3 className="font-bold">{t}</h3><p className="lp-muted mt-1.5 text-sm leading-relaxed">{m}</p><a href="#book" className="lp-accent mt-4 inline-flex items-center gap-1 text-sm font-semibold">Book a site visit<Icon name="arrow" className="h-4 w-4" /></a></div>
              </article>
            ))}
          </div>
        </Wrap>
      </section>

      <section className="lp-dark py-12">
        <Wrap className="grid grid-cols-3 gap-4 text-center">{c.stats.map(([v, l]) => <div key={l}><p className="lp-display text-3xl font-bold sm:text-5xl">{v}</p><p className="mt-1 text-xs opacity-70 sm:text-sm">{l}</p></div>)}</Wrap>
      </section>

      <section id="services" className="py-20 sm:py-28">
        <Wrap className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="lp-accent text-sm font-semibold uppercase tracking-widest">What we do</p><h2 className="lp-display mt-2 text-3xl font-bold sm:text-5xl">{c.servicesTitle}</h2>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={P("c")} alt={A[1]} className="mt-8 aspect-[4/3] w-full rounded-xl object-cover" />
          </div>
          <ul className="lp-line divide-y divide-[color:var(--line)] border-y">
            {c.services.map(([n, d], i) => <li key={n} className="flex gap-5 py-6"><span className="lp-accent lp-display text-2xl font-bold">0{i + 1}</span><div><p className="text-lg font-bold">{n}</p><p className="lp-muted mt-1">{d}</p></div></li>)}
          </ul>
        </Wrap>
      </section>

      <section id="why" className="lp-soft py-20 sm:py-24">
        <Wrap className="grid gap-6 md:grid-cols-3">{c.why.map(([ic, t, d]) => <div key={t} className="rounded-xl bg-white p-7 shadow-sm"><span className="lp-accent-bg grid h-12 w-12 place-items-center rounded-lg"><Icon name={ic} /></span><h3 className="mt-5 text-lg font-bold">{t}</h3><p className="lp-muted mt-2">{d}</p></div>)}</Wrap>
      </section>

      <section id="reviews" className="py-20 sm:py-24">
        <Wrap><h2 className="lp-display text-3xl font-bold sm:text-5xl">Families who found their home</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">{c.quotes.map(([q, n]) => <figure key={n} className="lp-line rounded-xl border p-7"><span className="lp-accent lp-display text-5xl leading-none">“</span><blockquote className="mt-1 leading-relaxed">{q}</blockquote><figcaption className="lp-muted mt-5 text-sm font-semibold">{n}</figcaption></figure>)}</div></Wrap>
      </section>

      <section id="book" className="lp-dark py-20 sm:py-28">
        <Wrap className="grid gap-12 lg:grid-cols-[1fr_1.1fr]">
          <div><h2 className="lp-display text-balance text-3xl font-bold leading-tight sm:text-5xl">{c.ctaTitle}</h2><p className="mt-4 max-w-md text-lg opacity-75">{c.formSub}</p><ul className="mt-8 space-y-3">{c.highlights.map((h) => <li key={h} className="flex gap-3"><Icon name="check" className="mt-0.5 h-5 w-5 text-[#ff6b81]" />{h}</li>)}</ul></div>
          <div className="text-[color:var(--ink)]"><BookingForm fields={c.fields} cta={c.formCta} success={c.success} /></div>
        </Wrap>
      </section>
      <section className="py-20"><Wrap className="grid gap-10 lg:grid-cols-[1.2fr_1fr]"><Faq items={c.faq} /><Visit address={c.address} hours={c.hours} phone={c.phone} /></Wrap></section>
      <SiteFooter name={c.name} blurb={c.blurb} address={c.address} phone={c.phone} hours={c.hours} />
      <MobileBar label="Talk to an advisor" />
      <RevealAll />
    </div>
  );
}
