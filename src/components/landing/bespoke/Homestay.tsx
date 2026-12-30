import { BookingForm } from "../BookingForm";
import { Faq, Icon, MobileBar, Ribbon, SiteFooter, Stars, Visit, Wrap, type IconName } from "../kit";
import { RevealAll } from "../RevealAll";
import { stay as c, stayTheme } from "./data";

const P = (f: string) => `/photos/homestay/${f}.jpg`;
const A = c.photos!.alt;
const roomPhoto = ["d", "a", "c", "b"];
const roomPos = ["object-center", "object-center", "object-[50%_70%]", "object-center"];
const amenity: [IconName, string][] = [["leaf", "Kerala breakfast"], ["car", "Free parking"], ["wifi", "Wi-Fi"], ["user", "Hosts on call"], ["truck", "Airport pickup"], ["sparkle", "Daily cleaning"]];

/** Coastline: an immersive resort-style page. Full-height photo, floating availability bar, alternating room features. */
export function Homestay() {
  return (
    <div className="lp min-h-screen pb-16 md:pb-0" style={stayTheme}>
      <Ribbon />
      <section id="top" className="relative isolate flex min-h-[85vh] flex-col text-white sm:min-h-[92vh]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={P("a")} alt={A[0]} className="absolute inset-0 -z-20 h-full w-full object-cover" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-[#0d2a33]/70 via-[#0d2a33]/25 to-[#0d2a33]/85" />
        <Wrap className="flex h-20 w-full items-center justify-between">
          <a href="#top" className="lp-display flex items-center gap-2 text-2xl"><Icon name="bed" className="h-6 w-6" />Coastline</a>
          <nav className="hidden gap-8 text-sm font-medium md:flex" aria-label="Page"><a href="#rooms">Rooms</a><a href="#stay">The stay</a><a href="#reviews">Guests</a><a href="#visit">Find us</a></nav>
          <a href="#book" className="rounded-full border border-white/70 px-5 py-2 text-sm font-medium hover:bg-white/15">Book direct</a>
        </Wrap>
        <Wrap className="flex flex-1 flex-col justify-center pb-10 pt-10">
          <p className="flex items-center gap-2 text-sm font-medium tracking-wide"><Icon name="pin" className="h-4 w-4" />{c.tag}</p>
          <h1 className="lp-display mt-4 max-w-3xl text-balance text-5xl leading-[1.02] sm:text-7xl lg:text-8xl">{c.headline}</h1>
          <p className="mt-5 max-w-md text-lg text-white/85">Sea-view rooms, home-cooked breakfast and hosts who treat you like family.</p>
        </Wrap>
        <Wrap className="relative z-10 w-full sm:translate-y-1/2">
          <form action="#book" className="grid gap-px overflow-hidden rounded-2xl bg-white text-[color:var(--ink)] shadow-2xl sm:grid-cols-[1fr_1fr_1fr_auto]">
            <label className="block p-4 sm:p-5"><span className="lp-muted text-xs font-semibold uppercase tracking-widest">Check-in</span><input type="date" className="mt-1 block w-full bg-transparent font-medium outline-none" aria-label="Check-in date" /></label>
            <label className="block p-4 sm:border-l sm:border-[color:var(--line)] sm:p-5"><span className="lp-muted text-xs font-semibold uppercase tracking-widest">Check-out</span><input type="date" className="mt-1 block w-full bg-transparent font-medium outline-none" aria-label="Check-out date" /></label>
            <label className="block p-4 sm:border-l sm:border-[color:var(--line)] sm:p-5"><span className="lp-muted text-xs font-semibold uppercase tracking-widest">Guests</span><select className="mt-1 block w-full bg-transparent font-medium outline-none" aria-label="Guests" defaultValue="2"><option value="1">1 guest</option><option value="2">2 guests</option><option value="3">3 guests</option><option value="5">4 to 5 guests</option></select></label>
            <button type="submit" className="lp-btn !rounded-none !px-8 !py-5 text-base">Check availability</button>
          </form>
        </Wrap>
      </section>

      <section className="px-5 pb-6 pt-10 sm:pt-32">
        <Wrap className="grid gap-8 text-center sm:grid-cols-3">
          {c.stats.map(([v, l]) => <div key={l}><p className="lp-display text-5xl">{v}</p><p className="lp-muted mt-1 text-sm uppercase tracking-widest">{l}</p></div>)}
        </Wrap>
      </section>

      <section id="rooms" className="py-16 sm:py-24">
        <Wrap>
          <p className="lp-accent text-center text-sm font-semibold uppercase tracking-[0.3em]">Where you will sleep</p>
          <h2 className="lp-display mt-3 text-center text-4xl sm:text-6xl">Rooms and rates</h2>
          <div className="mt-14 space-y-14 sm:space-y-20">
            {c.services.map(([n, d, p], i) => (
              <article key={n} className={`rv grid items-center gap-8 lg:grid-cols-2 lg:gap-16 ${i % 2 ? "lg:[&>div:first-child]:order-2" : ""}`}>
                <div className="overflow-hidden rounded-[1.5rem]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={P(roomPhoto[i])} alt={A[["a", "b", "c", "d"].indexOf(roomPhoto[i])]} className={`aspect-[4/3] w-full object-cover ${roomPos[i]}`} />
                </div>
                <div>
                  <p className="lp-accent text-sm font-semibold uppercase tracking-widest">Room 0{i + 1}</p>
                  <h3 className="lp-display mt-2 text-4xl sm:text-5xl">{n}</h3>
                  <p className="lp-muted mt-4 max-w-md text-lg leading-relaxed">{d}</p>
                  <p className="mt-6 flex items-center gap-5"><span className="lp-display text-3xl">{p}</span><a href="#book" className="lp-btn-ghost !rounded-full">Check dates</a></p>
                </div>
              </article>
            ))}
          </div>
        </Wrap>
      </section>

      <section id="stay" className="lp-dark py-20 sm:py-28">
        <Wrap className="grid items-start gap-12 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <h2 className="lp-display text-4xl leading-tight sm:text-6xl">Everything you need, nothing you don&apos;t.</h2>
            <ul className="mt-8 space-y-5">{c.why.map(([ic, t, d]) => <li key={t} className="flex gap-4"><Icon name={ic} className="mt-1 h-6 w-6 shrink-0 text-[#7fd0e6]" /><div><p className="text-lg font-semibold">{t}</p><p className="opacity-70">{d}</p></div></li>)}</ul>
          </div>
          <div className="self-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-[#7fd0e6]">Included with every room</p>
            <ul className="mt-5 flex flex-wrap gap-3">{amenity.map(([ic, l]) => <li key={l} className="flex items-center gap-2.5 rounded-full border border-white/20 px-5 py-3 text-sm font-medium"><Icon name={ic} className="h-5 w-5 text-[#7fd0e6]" />{l}</li>)}</ul>
            <p className="mt-8 max-w-md opacity-70">Check-in from 12 noon, check-out by 11 AM. Early check-in is possible when the room is free.</p>
          </div>
        </Wrap>
      </section>

      <section className="py-16 sm:py-20">
        <Wrap className="grid gap-4 sm:grid-cols-[1.3fr_1fr] sm:gap-5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={P("c")} alt={A[2]} loading="lazy" className="h-64 w-full rounded-3xl object-cover sm:h-80 lg:h-[26rem]" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={P("b")} alt={A[1]} loading="lazy" className="h-64 w-full rounded-3xl object-cover object-[50%_20%] sm:h-80 lg:h-[26rem]" />
        </Wrap>
      </section>

      <section id="reviews" className="py-20 sm:py-28">
        <Wrap className="max-w-5xl text-center">
          <Stars /><blockquote className="lp-display mx-auto mt-5 max-w-3xl text-balance text-3xl leading-snug sm:text-5xl">“{c.quotes[0][0]}”</blockquote><p className="lp-muted mt-4">{c.quotes[0][1]}</p>
          <div className="mt-12 grid gap-6 text-left sm:grid-cols-2">{c.quotes.slice(1).map(([q, n]) => <div key={n} className="lp-soft rounded-2xl p-6"><p className="leading-relaxed">“{q}”</p><p className="lp-muted mt-3 text-sm">{n}</p></div>)}</div>
        </Wrap>
      </section>

      <section id="book" className="lp-soft py-20 sm:py-28">
        <Wrap className="grid gap-12 lg:grid-cols-2">
          <div><h2 className="lp-display text-4xl sm:text-6xl">{c.formTitle}</h2><p className="lp-muted mt-4 text-lg">{c.formSub}</p><ul className="mt-6 space-y-2">{c.highlights.map((h) => <li key={h} className="flex gap-3"><Icon name="check" className="lp-accent h-5 w-5" />{h}</li>)}</ul><div className="mt-8"><Visit address={c.address} hours={c.hours} phone={c.phone} /></div></div>
          <BookingForm fields={c.fields} cta={c.formCta} success={c.success} />
        </Wrap>
      </section>
      <section className="py-20"><Wrap className="max-w-3xl"><Faq items={c.faq} /></Wrap></section>
      <SiteFooter name={c.name} blurb={c.blurb} address={c.address} phone={c.phone} hours={c.hours} />
      <MobileBar label="Check availability" />
      <RevealAll />
    </div>
  );
}
