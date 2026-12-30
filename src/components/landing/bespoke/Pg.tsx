import { BookingForm } from "../BookingForm";
import { Faq, Icon, MobileBar, Ribbon, SiteFooter, Stars, Visit, Wrap } from "../kit";
import { RevealAll } from "../RevealAll";
import { pg as c, pgTheme } from "./data";

const P = (f: string) => `/photos/pg/${f}.jpg`;
const A = c.photos!.alt;
const rent = c.services.slice(0, 3);
const more = c.services.slice(3);
const inclusions = ["Breakfast and dinner", "High-speed WiFi", "Laundry", "Housekeeping", "Power backup", "RO drinking water"];

/** Nest PG: practical and warm. Room-type comparison, an inclusions checklist and a move-in timeline made for students and young professionals. */
export function Pg() {
  return (
    <div className="lp min-h-screen pb-16 md:pb-0" style={pgTheme}>
      <Ribbon />
      <header className="sticky top-0 z-30 bg-[var(--bg)]/95 backdrop-blur">
        <Wrap className="flex h-16 items-center justify-between">
          <a href="#top" className="flex items-center gap-2 text-xl font-bold"><span className="lp-accent-bg grid h-9 w-9 place-items-center rounded-xl"><Icon name="home" className="h-5 w-5" /></span>Nest <span className="lp-muted text-sm font-medium">PG &amp; Hostel</span></a>
          <nav className="hidden gap-8 text-sm font-medium md:flex" aria-label="Page"><a href="#rooms">Rooms</a><a href="#included">What&apos;s included</a><a href="#movein">Move in</a><a href="#visit">Location</a></nav>
          <a href="#book" className="lp-btn !px-5 !py-2.5 text-sm">Book a visit</a>
        </Wrap>
      </header>

      <section id="top" className="overflow-hidden pb-16 pt-8 sm:pt-14">
        <Wrap className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-[var(--soft)] px-4 py-1.5 text-sm font-semibold"><span className="h-2 w-2 rounded-full bg-emerald-500" />{c.heroFact![1]} beds available</p>
            <h1 className="mt-5 text-balance text-[2.6rem] font-extrabold leading-[1.03] tracking-tight sm:text-6xl">A safe, comfortable home <span className="lp-accent">away from home.</span></h1>
            <p className="lp-muted mt-5 max-w-lg text-lg leading-relaxed">{c.sub}</p>
            <div className="mt-7 flex flex-wrap items-center gap-4"><a href="#book" className="lp-btn !px-7 !py-4">{c.cta}</a><p className="lp-muted text-sm">Rooms from <b className="text-[color:var(--ink)]">₹7,000</b> a month</p></div>
            <ul className="mt-9 grid gap-2.5 sm:grid-cols-2">{c.highlights.map((h) => <li key={h} className="flex gap-2.5 text-sm font-medium"><Icon name="check" className="lp-accent h-5 w-5 shrink-0" />{h}</li>)}</ul>
          </div>
          <div className="grid grid-cols-[1.15fr_0.85fr] gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={P("a")} alt={A[0]} className="col-span-2 aspect-[16/10] w-full rounded-3xl object-cover" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={P("b")} alt={A[1]} className="aspect-[4/3] w-full rounded-3xl object-cover" />
            <div className="lp-accent-bg grid place-items-center rounded-3xl p-5 text-center"><div><p className="text-4xl font-extrabold">250+</p><p className="text-sm opacity-90">residents call Nest home</p></div></div>
          </div>
        </Wrap>
      </section>

      <section id="rooms" className="lp-soft py-20 sm:py-24">
        <Wrap>
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-5xl">Choose your room</h2>
          <p className="lp-muted mt-3 max-w-lg">One simple monthly rent. Food, WiFi and laundry are already included.</p>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {rent.map(([n, d, p], i) => (
              <div key={n} className={`rv relative flex flex-col rounded-3xl p-7 ${i === 1 ? "lp-dark shadow-xl md:-translate-y-3" : "bg-white"}`}>
                {i === 1 && <span className="lp-accent-bg absolute -top-3 left-7 rounded-full px-3 py-1 text-xs font-bold">Most booked</span>}
                <p className="text-lg font-bold">{n}</p>
                <p className="mt-4"><span className="text-4xl font-extrabold">{p!.split(" / ")[0]}</span><span className="text-sm opacity-60"> / month</span></p>
                <p className="mt-3 flex-1 opacity-75">{d}</p>
                <a href="#book" className={`mt-6 rounded-xl py-3 text-center font-semibold ${i === 1 ? "lp-accent-bg" : "lp-btn"}`}>Book this room</a>
              </div>
            ))}
          </div>
          <div className="mt-5 grid gap-5 sm:grid-cols-3">{more.slice(0, 2).map(([n, d, p]) => <div key={n} className="flex items-center justify-between gap-4 rounded-2xl bg-white p-5"><div><p className="font-bold">{n}</p><p className="lp-muted text-sm">{d}</p></div><p className="lp-accent whitespace-nowrap font-bold">{p}</p></div>)}<div className="lp-accent-bg flex items-center justify-between rounded-2xl p-5"><p className="font-bold">{more[2][0]}</p><p className="font-bold">{more[2][2]}</p></div></div>
        </Wrap>
      </section>

      <section id="included" className="py-20 sm:py-28">
        <Wrap className="grid gap-14 lg:grid-cols-[1fr_1fr] lg:gap-24">
          <div>
            <p className="lp-accent text-sm font-bold uppercase tracking-widest">One rent, no extras</p>
            <h2 className="mt-3 text-balance text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl">What your rent already covers</h2>
            <ul className="mt-10">
              {inclusions.map((i) => (
                <li key={i} className="rv flex items-baseline gap-3 py-3 text-lg"><span className="font-semibold">{i}</span><span aria-hidden className="lp-line min-w-6 flex-1 border-b border-dotted" /><span className="lp-accent text-sm font-bold uppercase tracking-wider">Included</span></li>
              ))}
            </ul>
          </div>
          <div className="lg:pt-24">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={P("a")} alt={A[0]} loading="lazy" className="aspect-[5/4] w-full rounded-2xl object-cover" />
            <div className="mt-10 space-y-7">
              {c.why.map(([, t, d]) => (
                <div key={t} className="rv border-l-2 border-[color:var(--accent)] pl-5"><p className="text-xl font-bold">{t}</p><p className="lp-muted mt-1 max-w-md">{d}</p></div>
              ))}
            </div>
          </div>
        </Wrap>
      </section>

      <section id="movein" className="lp-dark py-20 sm:py-24">
        <Wrap>
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-5xl">{c.stepsTitle}</h2>
          <ol className="mt-12 grid gap-8 md:grid-cols-3">{c.steps!.map(([t, d], i) => <li key={t} className="relative border-l-2 border-[color:var(--accent)] pl-6"><span className="lp-accent text-sm font-bold uppercase tracking-widest">Step {i + 1}</span><p className="mt-1 text-xl font-bold">{t}</p><p className="mt-2 opacity-70">{d}</p></li>)}</ol>
        </Wrap>
      </section>

      <section id="reviews" className="py-20 sm:py-24">
        <Wrap><h2 className="text-3xl font-extrabold tracking-tight sm:text-5xl">From our residents</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">{c.quotes.map(([q, n]) => <figure key={n} className="lp-line rounded-3xl border p-6"><Stars /><blockquote className="mt-3 leading-relaxed">“{q}”</blockquote><figcaption className="lp-muted mt-4 text-sm font-medium">{n}</figcaption></figure>)}</div></Wrap>
      </section>

      <section id="book" className="lp-soft py-20 sm:py-28">
        <Wrap className="grid gap-12 lg:grid-cols-[1fr_1.1fr]">
          <div><h2 className="text-balance text-3xl font-extrabold tracking-tight sm:text-5xl">{c.formTitle}</h2><p className="lp-muted mt-4 text-lg">{c.formSub}</p><div className="mt-8"><Visit address={c.address} hours={c.hours} phone={c.phone} /></div></div>
          <BookingForm fields={c.fields} cta={c.formCta} success={c.success} />
        </Wrap>
      </section>
      <section className="py-20"><Wrap className="max-w-3xl"><Faq items={c.faq} /></Wrap></section>
      <SiteFooter name={c.name} blurb={c.blurb} address={c.address} phone={c.phone} hours={c.hours} />
      <MobileBar label="Book a visit" />
      <RevealAll />
    </div>
  );
}
