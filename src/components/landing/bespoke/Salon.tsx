import { BookingForm } from "../BookingForm";
import { Faq, Icon, MobileBar, Ribbon, SiteFooter, Stars, Visit, Wrap } from "../kit";
import { RevealAll } from "../RevealAll";
import { salon as c, salonTheme } from "./data";

const P = (f: string) => `/photos/salon/${f}.jpg`;
const A = c.photos!.alt;

/** Aura Salon: editorial, centred masthead, overlapping photographs and a printed-menu price list. */
export function Salon() {
  return (
    <div className="lp min-h-screen pb-16 md:pb-0" style={salonTheme}>
      <Ribbon />
      <header className="lp-line border-b">
        <Wrap className="grid h-20 grid-cols-[1fr_auto_1fr] items-center">
          <nav className="hidden gap-8 text-[13px] font-medium uppercase tracking-[0.2em] md:flex" aria-label="Page"><a href="#menu">Menu</a><a href="#story">Salon</a><a href="#team">Stylists</a></nav>
          <a href="#top" className="lp-display col-start-2 text-center text-2xl tracking-[0.12em] sm:text-3xl">AURA<span className="lp-accent block text-[10px] font-normal uppercase tracking-[0.5em]">salon &amp; spa</span></a>
          <div className="col-start-3 text-right"><a href="#book" className="lp-btn !rounded-full !px-5 !py-2.5 text-xs uppercase tracking-widest">Book</a></div>
        </Wrap>
      </header>

      <section id="top" className="overflow-hidden pt-14 sm:pt-20">
        <Wrap className="text-center">
          <p className="lp-accent text-xs font-semibold uppercase tracking-[0.4em]">{c.tag}</p>
          <h1 className="lp-display mx-auto mt-6 max-w-5xl text-balance text-[2.8rem] italic leading-[1] sm:text-7xl lg:text-[6.5rem]">{c.headline}</h1>
          <p className="lp-muted mx-auto mt-6 max-w-lg text-lg leading-relaxed">{c.sub}</p>
          <div className="mt-8 flex justify-center gap-3"><a href="#book" className="lp-btn !rounded-full !px-8">{c.cta}</a><a href="#menu" className="lp-btn-ghost !rounded-full">See the menu</a></div>
        </Wrap>
        <Wrap className="mt-12 grid grid-cols-[1fr_1.5fr_1fr] gap-3 sm:gap-5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={P("c")} alt={A[2]} className="h-56 w-full rounded-3xl object-cover sm:h-72 lg:h-80" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={P("b")} alt={A[1]} className="h-56 w-full rounded-3xl object-cover sm:h-72 lg:h-80" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={P("a")} alt={A[0]} className="h-56 w-full rounded-3xl object-cover sm:h-72 lg:h-80" />
        </Wrap>
        <div className="lp-dark mt-12 overflow-hidden py-4" aria-hidden>
          <p className="lp-display whitespace-nowrap text-center text-lg italic tracking-wide opacity-90 sm:text-2xl">Hair &nbsp;·&nbsp; Colour &nbsp;·&nbsp; Skin &nbsp;·&nbsp; Nails &nbsp;·&nbsp; Bridal &nbsp;·&nbsp; Hair &nbsp;·&nbsp; Colour</p>
        </div>
      </section>

      <section id="menu" className="py-20 sm:py-28">
        <Wrap className="max-w-4xl">
          <p className="lp-accent text-center text-xs font-semibold uppercase tracking-[0.4em]">The menu</p>
          <h2 className="lp-display mt-3 text-center text-4xl sm:text-6xl">Services &amp; prices</h2>
          <ul className="mt-14 space-y-7">
            {c.services.map(([n, d, p]) => (
              <li key={n} className="rv">
                <div className="flex items-baseline gap-3"><span className="lp-display text-xl sm:text-2xl">{n}</span><span aria-hidden className="lp-line min-w-6 flex-1 translate-y-[-4px] border-b border-dotted" /><span className="lp-accent whitespace-nowrap text-lg font-semibold">{p}</span></div>
                <p className="lp-muted mt-1 max-w-xl">{d}</p>
              </li>
            ))}
          </ul>
        </Wrap>
      </section>

      <section id="story" className="lp-soft py-20 sm:py-28">
        <Wrap className="grid items-center gap-12 lg:grid-cols-2">
          <div className="relative">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={P("d")} alt="Styling stations with illuminated round mirrors" className="aspect-[4/5] max-h-[34rem] w-full rounded-3xl object-cover" />
            <div className="lp-dark absolute -bottom-6 right-4 max-w-[15rem] rounded-2xl p-5 sm:-right-6"><p className="lp-display text-4xl">9 yrs</p><p className="mt-1 text-sm opacity-80">of looking after Bandra, one appointment at a time.</p></div>
          </div>
          <div>
            <p className="lp-accent text-xs font-semibold uppercase tracking-[0.4em]">Why Aura</p>
            <h2 className="lp-display mt-3 text-4xl leading-tight sm:text-5xl">A salon that feels like a pause.</h2>
            <ol className="mt-10 space-y-8">
              {c.why.map(([, t, d], i) => (
                <li key={t} className="flex gap-5"><span className="lp-display lp-accent text-4xl italic">0{i + 1}</span><div><p className="text-lg font-semibold">{t}</p><p className="lp-muted mt-1">{d}</p></div></li>
              ))}
            </ol>
          </div>
        </Wrap>
      </section>

      <section id="team" className="py-20 sm:py-28">
        <Wrap>
          <h2 className="lp-display text-center text-4xl sm:text-6xl">Meet your stylists</h2>
          <div className="mx-auto mt-14 grid max-w-4xl gap-10 sm:grid-cols-3">
            {c.people!.map(([n, r, d, img]) => (
              <div key={n} className="rv text-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img} alt={n} className="mx-auto aspect-[4/5] w-full max-w-[16rem] rounded-3xl object-cover object-top" />
                <p className="lp-display mt-5 text-2xl">{n}</p><p className="lp-accent text-sm font-semibold uppercase tracking-widest">{r}</p><p className="lp-muted mt-2 text-sm">{d}</p>
              </div>
            ))}
          </div>
        </Wrap>
      </section>

      <section id="reviews" className="lp-dark py-20 text-center sm:py-28">
        <Wrap className="max-w-3xl">
          <Stars />
          <blockquote className="lp-display mt-6 text-balance text-3xl italic leading-snug sm:text-5xl">“{c.quotes[0][0]}”</blockquote>
          <p className="mt-5 text-sm uppercase tracking-[0.3em] opacity-70">{c.quotes[0][1]}</p>
          <div className="mt-12 grid gap-8 border-t border-white/15 pt-10 text-left sm:grid-cols-2">
            {c.quotes.slice(1).map(([q, n]) => <div key={n}><p className="leading-relaxed opacity-90">“{q}”</p><p className="mt-3 text-sm opacity-60">{n}</p></div>)}
          </div>
        </Wrap>
      </section>

      <section id="book" className="py-20 sm:py-28">
        <Wrap className="grid gap-12 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <h2 className="lp-display text-4xl leading-tight sm:text-6xl">{c.formTitle}</h2>
            <p className="lp-muted mt-4 max-w-md text-lg">{c.formSub}</p>
            <ul className="mt-8 space-y-3">{c.highlights.map((h) => <li key={h} className="flex gap-3"><Icon name="sparkle" className="lp-accent mt-0.5 h-5 w-5 shrink-0" />{h}</li>)}</ul>
            <div className="mt-10"><Visit address={c.address} hours={c.hours} phone={c.phone} /></div>
          </div>
          <BookingForm fields={c.fields} cta={c.formCta} success={c.success} />
        </Wrap>
      </section>

      <section className="pb-20"><Wrap className="max-w-3xl"><h2 className="lp-display mb-6 text-3xl">Good to know</h2><Faq items={c.faq} /></Wrap></section>
      <SiteFooter name={c.name} blurb={c.blurb} address={c.address} phone={c.phone} hours={c.hours} />
      <MobileBar label="Book" />
      <RevealAll />
    </div>
  );
}
