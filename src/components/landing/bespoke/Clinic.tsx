import { BookingForm } from "../BookingForm";
import { Faq, Icon, MobileBar, Ribbon, SiteFooter, Stars, Visit, Wrap, type IconName } from "../kit";
import { RevealAll } from "../RevealAll";
import { clinic as c, clinicTheme } from "./data";

const P = (f: string) => `/photos/clinic/${f}.jpg`;
const A = c.photos!.alt;
const icons: IconName[] = ["user", "shield", "heart", "plus", "sparkle", "calendar"];

/** CareWell: calm and clinical. The booking form sits in the hero, with a timings strip and a department directory beneath. */
export function Clinic() {
  return (
    <div className="lp min-h-screen pb-16 md:pb-0" style={clinicTheme}>
      <Ribbon />
      <div className="lp-dark text-sm"><Wrap className="flex flex-wrap items-center justify-between gap-2 py-2"><span className="flex items-center gap-2"><Icon name="clock" className="h-4 w-4" />Mon to Sat 9 AM to 1 PM, 4 PM to 8 PM</span><span>{c.footnote}</span></Wrap></div>
      <header className="lp-line sticky top-0 z-30 border-b bg-white/95 backdrop-blur">
        <Wrap className="flex h-[68px] items-center justify-between">
          <a href="#top" className="lp-display flex items-center gap-2.5 text-xl font-semibold"><span className="lp-accent-bg grid h-9 w-9 place-items-center rounded-lg"><Icon name="heart" className="h-5 w-5" /></span>CareWell<span className="lp-muted hidden text-sm font-normal sm:inline">Family Clinic</span></a>
          <nav className="hidden gap-8 text-sm font-medium md:flex" aria-label="Page"><a href="#departments">Departments</a><a href="#doctors">Doctors</a><a href="#why">Why CareWell</a><a href="#visit">Find us</a></nav>
          <a href="#book" className="lp-btn !px-5 !py-2.5 text-sm"><span className="hidden sm:inline">Book consultation</span><span className="sm:hidden">Book</span></a>
        </Wrap>
      </header>

      <section id="top" className="relative isolate overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={P("b")} alt={A[1]} className="absolute inset-0 -z-20 h-full w-full object-cover object-[50%_30%]" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-[#f6f5fb] via-[#f6f5fb]/90 to-[#f6f5fb]/35" />
        <Wrap className="grid items-center gap-10 py-14 lg:grid-cols-[1.1fr_0.9fr] lg:py-20">
          <div>
            <p className="lp-accent flex items-center gap-2 text-sm font-semibold"><Icon name="pin" className="h-4 w-4" />{c.tag}</p>
            <h1 className="lp-display mt-4 text-balance text-[2.5rem] font-semibold leading-[1.08] sm:text-6xl">Caring doctors for every member of your family.</h1>
            <p className="lp-muted mt-5 max-w-lg text-lg leading-relaxed">{c.sub}</p>
            <ul className="mt-7 grid gap-3 sm:grid-cols-2">{c.highlights.map((h) => <li key={h} className="flex items-center gap-2.5 font-medium"><span className="lp-accent-bg grid h-6 w-6 place-items-center rounded-full"><Icon name="check" className="h-3.5 w-3.5" /></span>{h}</li>)}</ul>
            <dl className="mt-9 flex gap-8">{c.stats.map(([v, l]) => <div key={l}><dd className="lp-display text-2xl font-semibold sm:text-3xl">{v}</dd><dt className="lp-muted text-xs sm:text-sm">{l}</dt></div>)}</dl>
          </div>
          <div id="book" className="scroll-mt-24 rounded-2xl bg-white p-1 shadow-2xl"><div className="p-5 sm:p-6"><p className="lp-display text-2xl font-semibold">{c.formTitle}</p><p className="lp-muted mb-4 mt-1 text-sm">{c.formSub}</p><BookingForm fields={c.fields} cta={c.formCta} success={c.success} /></div></div>
        </Wrap>
      </section>

      <section id="departments" className="py-20 sm:py-24">
        <Wrap>
          <div className="max-w-xl"><p className="lp-accent text-sm font-semibold uppercase tracking-widest">Departments</p><h2 className="lp-display mt-2 text-3xl font-semibold sm:text-5xl">{c.servicesTitle}</h2></div>
          <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-[color:var(--line)] bg-[color:var(--line)] sm:grid-cols-2 lg:grid-cols-3">
            {c.services.map(([n, d, p], i) => (
              <div key={n} className="rv group bg-white p-7 transition hover:bg-[var(--soft)]"><div className="flex items-center justify-between"><span className="lp-accent-bg grid h-11 w-11 place-items-center rounded-xl"><Icon name={icons[i]} /></span><span className="lp-accent text-sm font-semibold">{p}</span></div><h3 className="mt-5 text-lg font-semibold">{n}</h3><p className="lp-muted mt-2 text-[15px] leading-relaxed">{d}</p></div>
            ))}
          </div>
        </Wrap>
      </section>

      <section id="doctors" className="lp-soft py-20 sm:py-24">
        <Wrap>
          <h2 className="lp-display text-3xl font-semibold sm:text-5xl">{c.peopleTitle}</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {c.people!.map(([n, r, d, img]) => (
              <article key={n} className="rv lp-card overflow-hidden rounded-2xl bg-white">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img} alt={n} className="aspect-square w-full object-cover object-top" />
                <div className="p-6"><p className="lp-accent text-xs font-semibold uppercase tracking-widest">{r}</p><h3 className="lp-display mt-1 text-2xl font-semibold">{n}</h3><p className="lp-muted mt-2 text-sm">{d}</p><a href="#book" className="lp-btn-ghost mt-5 !py-2.5 text-sm">Book with {n.split(" ")[1]}</a></div>
              </article>
            ))}
          </div>
        </Wrap>
      </section>

      <section id="why" className="py-20 sm:py-28">
        <Wrap className="grid items-center gap-12 lg:grid-cols-2">
          <div className="grid grid-cols-2 gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={P("a")} alt={A[0]} className="aspect-[3/4] w-full rounded-2xl object-cover" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={P("c")} alt={A[2]} className="mt-10 aspect-[3/4] w-full rounded-2xl object-cover" />
          </div>
          <div><h2 className="lp-display text-3xl font-semibold sm:text-5xl">Care that respects your time.</h2><ul className="mt-8 space-y-6">{c.why.map(([ic, t, d]) => <li key={t} className="flex gap-4"><span className="lp-accent-bg grid h-11 w-11 shrink-0 place-items-center rounded-xl"><Icon name={ic} /></span><div><p className="text-lg font-semibold">{t}</p><p className="lp-muted mt-1">{d}</p></div></li>)}</ul></div>
        </Wrap>
      </section>

      <section id="reviews" className="lp-dark py-20 sm:py-24">
        <Wrap><h2 className="lp-display text-3xl font-semibold sm:text-5xl">Patients, in their words</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">{c.quotes.map(([q, n]) => <figure key={n} className="rounded-2xl border border-white/15 p-6"><Stars /><blockquote className="mt-3 leading-relaxed opacity-90">“{q}”</blockquote><figcaption className="mt-4 text-sm opacity-60">{n}</figcaption></figure>)}</div></Wrap>
      </section>

      <section className="py-20"><Wrap className="grid gap-10 lg:grid-cols-[1.2fr_1fr]"><Faq items={c.faq} /><Visit address={c.address} hours={c.hours} phone={c.phone} /></Wrap></section>
      <SiteFooter name={c.name} blurb={c.blurb} address={c.address} phone={c.phone} hours={c.hours} />
      <MobileBar label="Book consultation" />
      <RevealAll />
    </div>
  );
}
