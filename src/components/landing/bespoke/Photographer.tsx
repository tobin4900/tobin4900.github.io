import { BookingForm } from "../BookingForm";
import { Faq, MobileBar, Ribbon, SiteFooter, Stars, Wrap } from "../kit";
import { RevealAll } from "../RevealAll";
import { photo as c, photoTheme } from "./data";

const P = (f: string) => `/photos/photographer/${f}.jpg`;
const A = c.photos!.alt;
const nm: React.CSSProperties = { fontFamily: "var(--font-b)" };

/** Lightframe: a gallery-first portfolio. The photographs lead, the type is quiet and the packages read like a price list. */
export function Photographer() {
  return (
    <div className="lp min-h-screen pb-16 md:pb-0" style={photoTheme}>
      <Ribbon />
      <header className="absolute inset-x-0 z-20 text-white">
        <Wrap className="flex h-20 items-center justify-between">
          <a href="#top" className="lp-display text-2xl tracking-[0.3em]">LIGHTFRAME</a>
          <nav className="hidden gap-10 text-xs font-medium uppercase tracking-[0.25em] md:flex" aria-label="Page"><a href="#work">Work</a><a href="#packages">Packages</a><a href="#process">Process</a><a href="#book">Contact</a></nav>
          <a href="#book" className="rounded-full border border-white/70 px-5 py-2 text-xs uppercase tracking-[0.25em] hover:bg-white hover:text-black">Check date</a>
        </Wrap>
      </header>

      <section id="top" className="relative isolate grid min-h-[100svh] place-items-end text-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={P("a")} alt={A[0]} className="absolute inset-0 -z-20 h-full w-full object-cover object-[50%_30%]" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/20 to-black/40" />
        <Wrap className="w-full pb-14 pt-40 sm:pb-20">
          <p className="text-xs uppercase tracking-[0.4em] text-white/80">{c.tag}</p>
          <h1 className="lp-display mt-4 max-w-4xl text-balance text-5xl leading-[1.02] sm:text-7xl lg:text-8xl">Photographs you will want to look at for years.</h1>
          <div className="mt-8 flex flex-wrap items-center gap-6"><a href="#book" className="lp-btn !rounded-full !px-8 !py-4 text-sm uppercase tracking-[0.2em]">{c.cta}</a><a href="#work" className="text-sm uppercase tracking-[0.2em] underline underline-offset-8">View the work</a></div>
        </Wrap>
      </section>

      <section className="lp-line border-b">
        <Wrap className="grid grid-cols-3 divide-x divide-[color:var(--line)] text-center">
          {c.stats.map(([v, l]) => <div key={l} className="px-2 py-8"><p className="text-3xl sm:text-4xl" style={nm}>{v}</p><p className="lp-muted mt-1 text-[11px] uppercase tracking-[0.25em]">{l}</p></div>)}
        </Wrap>
      </section>

      <section id="work" className="py-20 sm:py-28">
        <Wrap>
          <div className="flex items-end justify-between gap-6"><h2 className="lp-display text-4xl sm:text-6xl">Selected work</h2><p className="lp-muted hidden max-w-xs text-sm sm:block">Weddings, portraits and quiet moments in between.</p></div>
          <div className="mt-10 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
            {[["b", A[1], "object-[50%_35%]"], ["c", A[2], "object-[50%_40%]"], ["d", A[3], "object-[50%_30%]"], ["a", A[0], "object-[50%_30%]"]].map(([f, alt, pos]) => (
              <figure key={f} className="rv group overflow-hidden rounded-3xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={P(f)} alt={alt} className={`aspect-[4/5] w-full object-cover ${pos} transition duration-700 group-hover:scale-[1.04]`} />
              </figure>
            ))}
          </div>
        </Wrap>
      </section>

      <section id="packages" className="lp-dark py-20 sm:py-28">
        <Wrap className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          <div><h2 className="lp-display text-4xl leading-tight sm:text-6xl">Packages</h2><p className="mt-5 max-w-sm opacity-70">Clear prices, nothing hidden. Every package includes a private online gallery and edited photos in three weeks.</p><ul className="mt-8 space-y-4">{c.why.map(([, t, d]) => <li key={t}><p className="font-semibold">{t}</p><p className="text-sm opacity-65">{d}</p></li>)}</ul></div>
          <ul className="divide-y divide-white/15 border-y border-white/15">
            {c.services.map(([n, d, p]) => (
              <li key={n} className="grid gap-1 py-6 sm:grid-cols-[1fr_auto] sm:items-baseline sm:gap-8"><div><p className="lp-display text-2xl sm:text-3xl">{n}</p><p className="mt-1 text-sm opacity-65">{d}</p></div><p className="text-xl text-[#d9b877]" style={nm}>{p}</p></li>
            ))}
          </ul>
        </Wrap>
      </section>

      <section id="process" className="py-20 sm:py-28">
        <Wrap>
          <h2 className="lp-display text-4xl sm:text-6xl">{c.stepsTitle}</h2>
          <div className="mt-12 grid gap-10 md:grid-cols-3">{c.steps!.map(([t, d], i) => <div key={t} className="lp-line border-t pt-6"><p className="lp-accent text-sm tracking-[0.3em]" style={nm}>0{i + 1}</p><p className="lp-display mt-3 text-2xl">{t}</p><p className="lp-muted mt-2">{d}</p></div>)}</div>
        </Wrap>
      </section>

      <section id="reviews" className="lp-soft py-20 sm:py-24">
        <Wrap className="grid items-center gap-12 lg:grid-cols-[1fr_1.3fr]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={P("c")} alt={A[2]} className="aspect-[4/5] w-full rounded-3xl object-cover" />
          <div><Stars /><blockquote className="lp-display mt-5 text-balance text-3xl leading-snug sm:text-5xl">“{c.quotes[0][0]}”</blockquote><p className="lp-muted mt-4 text-sm uppercase tracking-[0.25em]">{c.quotes[0][1]}</p><div className="lp-line mt-10 grid gap-6 border-t pt-8 sm:grid-cols-2">{c.quotes.slice(1).map(([q, n]) => <div key={n}><p className="leading-relaxed">“{q}”</p><p className="lp-muted mt-2 text-sm">{n}</p></div>)}</div></div>
        </Wrap>
      </section>

      <section id="book" className="relative isolate overflow-hidden py-24 text-white sm:py-32">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={P("d")} alt="" aria-hidden loading="lazy" className="absolute inset-0 -z-20 h-full w-full object-cover object-[50%_30%]" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-[#141414]/88" />
        <Wrap className="grid gap-16 lg:grid-cols-[1fr_1fr]">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-white/60">Now booking</p>
            <h2 className="lp-display mt-4 text-balance text-5xl leading-[1.05] sm:text-7xl">{c.ctaTitle}</h2>
            <p className="mt-6 max-w-md text-lg text-white/70">{c.formSub}</p>
            <div className="mt-12 space-y-1 text-white/80">
              <p>{c.address}</p>
              <p>{c.phone}</p>
              {c.hours.map(([d, t]) => <p key={d} className="text-sm text-white/55">{d}: {t}</p>)}
            </div>
          </div>
          <div className="self-center"><BookingForm line fields={c.fields} cta={c.formCta} success={c.success} /></div>
        </Wrap>
      </section>
      <section className="pb-20"><Wrap className="max-w-3xl"><Faq items={c.faq} /></Wrap></section>
      <SiteFooter name={c.name} blurb={c.blurb} address={c.address} phone={c.phone} hours={c.hours} />
      <MobileBar label="Check my date" />
      <RevealAll />
    </div>
  );
}
