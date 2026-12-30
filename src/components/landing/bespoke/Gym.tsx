import { BookingForm } from "../BookingForm";
import { Faq, Icon, MobileBar, Ribbon, SiteFooter, Visit, Wrap } from "../kit";
import { RevealAll } from "../RevealAll";
import { gym as c, gymTheme } from "./data";

const P = (f: string) => `/photos/gym/${f}.jpg`;
const A = c.photos!.alt;
const stroke = { WebkitTextStroke: "2px var(--ink)", color: "transparent" } as const;

/** IronCore: dark, loud and angular. Poster typography, a slanted hero and bold price slabs. */
export function Gym() {
  const [monthly, quarterly, half, annual, ...extra] = c.services;
  const plans = [monthly, quarterly, half, annual];
  return (
    <div className="lp min-h-screen pb-16 uppercase md:pb-0" style={gymTheme}>
      <Ribbon />
      <header className="sticky top-0 z-30 bg-black/90 backdrop-blur">
        <Wrap className="flex h-16 items-center justify-between text-white">
          <a href="#top" className="lp-display flex items-center gap-2 text-2xl font-bold tracking-wider"><Icon name="dumbbell" className="lp-accent h-6 w-6" />IRON<span className="lp-accent">CORE</span></a>
          <nav className="hidden gap-8 text-sm font-semibold tracking-widest md:flex" aria-label="Page"><a href="#plans">Plans</a><a href="#coaches">Coaches</a><a href="#floor">The floor</a><a href="#visit">Visit</a></nav>
          <a href="#book" className="lp-btn !rounded-none !px-5 !py-2.5 text-sm tracking-widest">Free trial</a>
        </Wrap>
      </header>

      <section id="top" className="relative isolate overflow-hidden bg-black text-white [clip-path:polygon(0_0,100%_0,100%_93%,0_100%)]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={P("a")} alt={A[0]} className="absolute inset-0 -z-10 h-full w-full object-cover opacity-45" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-black via-black/70 to-transparent" />
        <Wrap className="pb-28 pt-16 sm:pb-40 sm:pt-28">
          <p className="lp-accent text-sm font-semibold tracking-[0.35em]">{c.tag}</p>
          <h1 className="lp-display mt-4 text-[3.4rem] font-bold leading-[0.92] sm:text-8xl lg:text-[9.5rem]">Train hard.<br /><span style={{ WebkitTextStroke: "2px #fff", color: "transparent" }}>Get stronger.</span><br /><span className="lp-accent">No excuses.</span></h1>
          <p className="mt-6 max-w-md text-base normal-case leading-relaxed text-white/75 sm:text-lg">{c.sub}</p>
          <div className="mt-8 flex flex-wrap gap-3"><a href="#book" className="lp-btn !rounded-none !px-8 !py-4 tracking-widest">{c.cta}</a><a href="#plans" className="!rounded-none border border-white/60 px-8 py-4 text-sm font-semibold tracking-widest text-white hover:bg-white/10">Plans</a></div>
        </Wrap>
      </section>

      <div className="lp-accent-bg -mt-5 overflow-hidden py-4 sm:-mt-8 sm:py-3" aria-hidden>
        <p className="lp-display px-4 text-center text-sm font-bold tracking-[0.2em] sm:whitespace-nowrap sm:text-2xl sm:tracking-[0.25em]">Free trial day ✦ Open 5 AM to 11 PM ✦ Certified coaches ✦ No joining fee</p>
      </div>

      <section className="lp-soft">
        <Wrap className="grid grid-cols-1 divide-y divide-white/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {c.stats.map(([v, l]) => <div key={l} className="px-2 py-8 sm:px-8"><p className="lp-display text-4xl font-bold sm:text-5xl">{v}</p><p className="lp-muted mt-1 text-sm tracking-widest">{l}</p></div>)}
        </Wrap>
      </section>

      <section id="plans" className="py-20 sm:py-28">
        <Wrap>
          <h2 className="lp-display text-5xl font-bold sm:text-7xl">Pick your <span className="lp-accent">plan</span></h2>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {plans.map(([n, d, p], i) => {
              const hot = i === 3;
              return (
                <div key={n} className={`rv relative flex flex-col p-7 ${hot ? "lp-accent-bg" : "lp-soft border border-white/10"}`}>
                  {hot && <span className="absolute -top-3 left-6 bg-white px-3 py-1 text-xs font-bold tracking-widest text-black">Best value</span>}
                  <p className="lp-display text-2xl font-bold tracking-wider">{n}</p>
                  <p className="lp-display mt-5 text-4xl font-bold">{p}</p>
                  <p className={`mt-4 flex-1 text-sm normal-case leading-relaxed ${hot ? "opacity-90" : "lp-muted"}`}>{d}</p>
                  <a href="#book" className={`mt-7 block py-3 text-center text-sm font-bold tracking-widest ${hot ? "bg-black text-white" : "lp-accent-bg"}`}>Join now</a>
                </div>
              );
            })}
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {extra.map(([n, d, p]) => <div key={n} className="lp-line flex items-center justify-between gap-6 border p-6"><div><p className="lp-display text-xl font-bold tracking-wider">{n}</p><p className="lp-muted mt-1 text-sm normal-case">{d}</p></div><p className="lp-accent lp-display whitespace-nowrap text-xl font-bold">{p}</p></div>)}
          </div>
        </Wrap>
      </section>

      <section id="floor" className="lp-soft py-20 sm:py-28">
        <Wrap>
          <div className="grid items-end gap-6 lg:grid-cols-2"><h2 className="lp-display text-5xl font-bold sm:text-7xl">The floor</h2><p className="lp-muted max-w-md normal-case lg:justify-self-end">3,000 sq ft of free weights, machines and open space. Never overcrowded, always clean.</p></div>
          <div className="mt-10 grid gap-3 sm:grid-cols-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={P("b")} alt={A[1]} className="aspect-[4/3] w-full object-cover sm:col-span-2 sm:aspect-auto sm:h-full" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={P("c")} alt={A[2]} className="aspect-[4/3] w-full object-cover sm:aspect-[3/4]" />
          </div>
          <ul className="mt-10 grid gap-6 sm:grid-cols-3">
            {c.why.map(([ic, t, d]) => <li key={t} className="border-l-4 border-[color:var(--accent)] pl-5"><Icon name={ic} className="lp-accent h-6 w-6" /><p className="lp-display mt-2 text-xl font-bold tracking-wider">{t}</p><p className="lp-muted mt-1 text-sm normal-case">{d}</p></li>)}
          </ul>
        </Wrap>
      </section>

      <section id="coaches" className="py-20 sm:py-28">
        <Wrap>
          <h2 className="lp-display text-5xl font-bold sm:text-7xl">Your <span className="lp-accent">coaches</span></h2>
          <div className="mt-12 grid gap-5 sm:grid-cols-3">
            {c.people!.map(([n, r, d, img], i) => (
              <div key={n} className="rv group relative overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img} alt={n} className="aspect-[4/5] w-full object-cover object-top grayscale transition duration-500 group-hover:grayscale-0" />
                <span className="lp-display absolute right-4 top-2 text-6xl font-bold text-white/80" style={{ WebkitTextStroke: "1px #fff", color: "transparent" }}>0{i + 1}</span>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/80 to-transparent p-5 pt-16 text-white"><p className="lp-display text-2xl font-bold tracking-wider">{n}</p><p className="lp-accent text-sm font-semibold tracking-widest">{r}</p><p className="mt-1 text-xs normal-case text-white/70">{d}</p></div>
              </div>
            ))}
          </div>
        </Wrap>
      </section>

      <section className="lp-soft py-20 sm:py-24">
        <Wrap>
          <h2 className="lp-display text-4xl font-bold sm:text-6xl">{c.stepsTitle}</h2>
          <div className="mt-10 grid gap-8 sm:grid-cols-3">
            {c.steps!.map(([t, d], i) => <div key={t}><p className="lp-display text-8xl font-bold leading-none" style={stroke}>0{i + 1}</p><p className="lp-display mt-2 text-2xl font-bold tracking-wider">{t}</p><p className="lp-muted mt-2 normal-case">{d}</p></div>)}
          </div>
        </Wrap>
      </section>

      <section id="book" className="lp-accent-bg py-20 sm:py-28">
        <Wrap className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="lp-display text-5xl font-bold leading-none sm:text-7xl">{c.ctaTitle}</h2>
            <p className="mt-5 max-w-md normal-case opacity-90">{c.formSub}</p>
            <ul className="mt-8 space-y-2 font-semibold tracking-wide">{c.highlights.map((h) => <li key={h} className="flex gap-3"><Icon name="check" className="h-5 w-5" />{h}</li>)}</ul>
          </div>
          <div className="text-[color:var(--ink)] normal-case"><BookingForm fields={c.fields} cta={c.formCta} success={c.success} /></div>
        </Wrap>
      </section>

      <section id="reviews" className="py-20">
        <Wrap className="grid gap-6 sm:grid-cols-3">
          {c.quotes.map(([q, n]) => <figure key={n} className="lp-line border-t-2 border-[color:var(--accent)] border-x border-b p-6"><blockquote className="normal-case leading-relaxed">“{q}”</blockquote><figcaption className="lp-accent mt-4 text-sm font-semibold tracking-widest">{n}</figcaption></figure>)}
        </Wrap>
      </section>

      <section className="pb-20"><Wrap className="grid gap-10 normal-case lg:grid-cols-[1.2fr_1fr]"><Faq items={c.faq} /><Visit address={c.address} hours={c.hours} phone={c.phone} /></Wrap></section>
      <SiteFooter name={c.name} blurb={c.blurb} address={c.address} phone={c.phone} hours={c.hours} />
      <MobileBar label="Free trial" href="#book" />
      <RevealAll />
    </div>
  );
}
