import type { CSSProperties } from "react";
import { BookingForm, type FormField } from "./BookingForm";
import { CtaBand, Faq, Icon, MobileBar, Ribbon, SiteFooter, Stars, Visit, Wrap, type IconName, PhotoBg } from "./kit";
import { RevealAll } from "./RevealAll";

export type ServiceConfig = {
  name: string;
  logo: IconName;
  tag: string;
  headline: string;
  sub: string;
  cta: string;
  hero: "split" | "center" | "band";
  heroIcon: IconName;
  heroFact?: [string, string];
  phone: string;
  stats: [string, string][];
  highlights: string[];
  servicesTitle: string;
  services: [string, string, string?][];
  listingsTitle?: string;
  listings?: [string, string, string, string?][];
  why: [IconName, string, string][];
  peopleTitle?: string;
  people?: [string, string, string, string?][];
  stepsTitle?: string;
  steps?: [string, string][];
  quotes: [string, string][];
  faq: [string, string][];
  formTitle: string;
  formSub: string;
  formCta: string;
  success: string;
  fields: FormField[];
  address: string;
  hours: [string, string][];
  ctaTitle: string;
  blurb: string;
  footnote?: string;
  /** Use the body font for figures when the display font has unusual numerals. */
  bodyNumerals?: boolean;
  /** Uppercase condensed headline for the band hero (gym style). */
  upper?: boolean;
  navServices?: string;
  /** Photo folder under /photos and file names: first is the hero, the rest form a gallery strip. */
  photos?: { dir: string; files: string[]; alt: string[] };
};

const H2 = "lp-display max-w-2xl text-balance text-3xl leading-[1.1] tracking-tight sm:text-5xl";

/** One carefully-structured landing page, themed and written per business. */
export function ServiceLanding({ cfg, style }: { cfg: ServiceConfig; style: CSSProperties }) {
  const c = cfg;
  const ph = c.photos;
  const src = (i: number) => `/photos/${ph!.dir}/${ph!.files[i]}.jpg`;
  const num: CSSProperties | undefined = c.bodyNumerals ? { fontFamily: "var(--font-b)" } : undefined;
  return (
    <div className="lp min-h-screen pb-16 md:pb-0" style={style}>
      <Ribbon />
      <header className="lp-line sticky top-0 z-30 border-b bg-[var(--bg)]/95 backdrop-blur">
        <Wrap className="flex h-16 items-center justify-between sm:h-[72px]">
          <a href="#top" className="lp-display flex items-center gap-2.5 whitespace-nowrap text-lg font-semibold sm:text-xl">
            <span className="lp-accent-bg lp-r grid h-9 w-9 place-items-center"><Icon name={c.logo} className="h-5 w-5" /></span>
            {c.name}
          </a>
          <nav className="hidden gap-9 text-sm font-medium md:flex" aria-label="Page">
            <a href="#services">{c.navServices ?? "Services"}</a><a href="#why">Why us</a><a href="#reviews">Reviews</a><a href="#visit">Visit</a>
          </nav>
          <span className="hidden sm:block"><a href="#book" className="lp-btn !px-5 !py-2.5 text-sm">{c.cta}</a></span>
        </Wrap>
      </header>

      {c.hero === "split" && (
        <section id="top" className="relative isolate overflow-hidden">
          {ph && <PhotoBg src={src(Math.min(1, ph.files.length - 1))} tint="var(--bg)" opacity={0.8} />}
          <Wrap className="grid items-center gap-14 py-14 lg:grid-cols-[1.1fr_1fr] lg:py-24">
            <div>
              <p className="lp-accent flex items-center gap-2 text-sm font-semibold"><Icon name="pin" className="h-4 w-4" />{c.tag}</p>
              <h1 className="lp-display mt-5 text-[2.7rem] leading-[1.03] tracking-tight text-balance sm:text-6xl lg:text-7xl">{c.headline}</h1>
              <p className="lp-muted mt-6 max-w-lg text-lg leading-relaxed">{c.sub}</p>
              <div className="mt-9 flex flex-wrap gap-3"><a href="#book" className="lp-btn">{c.cta}</a><a href="#services" className="lp-btn-ghost">{c.servicesTitle}</a></div>
              <dl className="lp-line mt-12 grid max-w-md grid-cols-3 gap-3 border-t pt-6">
                {c.stats.map(([v, l]) => <div key={l}><dd className="lp-display text-2xl sm:text-3xl" style={num}>{v}</dd><dt className="lp-muted mt-0.5 text-xs">{l}</dt></div>)}
              </dl>
            </div>
            <div className="relative mx-auto w-full max-w-md lg:max-w-none">
              <div className="lp-soft lp-grain relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-3xl">
                <span aria-hidden className="absolute -right-16 top-28 h-56 w-56 rounded-full border border-[color:var(--accent)] opacity-25" />
                <span aria-hidden className="absolute -left-10 bottom-24 h-36 w-36 rounded-full border border-[color:var(--accent)] opacity-25" />
                {ph ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={src(0)} alt={ph.alt[0]} className="absolute inset-x-[8%] bottom-0 top-[6%] h-[94%] w-[84%] rounded-t-[999px] object-cover" />
                ) : (
                  <div className="lp-accent-bg absolute inset-x-[13%] bottom-0 top-[9%] grid place-items-center rounded-t-[999px]">
                    <Icon name={c.heroIcon} className="h-28 w-28 opacity-95 sm:h-36 sm:w-36" />
                  </div>
                )}
              </div>
              <div className="lp-line lp-r absolute -left-2 bottom-10 border bg-[var(--bg)] p-4 shadow-xl sm:-left-6"><Stars /><p className="mt-1.5 text-xs font-medium">Loved by local customers</p></div>
              {c.heroFact && <div className="lp-line lp-r absolute -right-2 top-14 border bg-[var(--bg)] p-4 shadow-xl sm:-right-6"><p className="lp-muted text-xs">{c.heroFact[0]}</p><p className="mt-0.5 font-semibold">{c.heroFact[1]}</p></div>}
            </div>
          </Wrap>
        </section>
      )}

      {c.hero === "center" && (
        <section id="top" className="lp-soft lp-grain relative isolate overflow-hidden">
          {ph && <PhotoBg src={src(Math.min(1, ph.files.length - 1))} tint="var(--soft)" opacity={0.8} />}
          <span aria-hidden className="absolute -left-24 top-10 h-72 w-72 rounded-full border border-[color:var(--accent)] opacity-20" />
          <span aria-hidden className="absolute -right-20 bottom-0 h-96 w-96 rounded-full border border-[color:var(--accent)] opacity-20" />
          <Wrap className="relative z-[2] py-16 text-center sm:py-28">
            <p className="lp-accent text-sm font-semibold uppercase tracking-[0.2em]">{c.tag}</p>
            <h1 className="lp-display mx-auto mt-6 max-w-4xl text-[2.7rem] leading-[1.03] tracking-tight text-balance sm:text-7xl">{c.headline}</h1>
            <p className="lp-muted mx-auto mt-6 max-w-xl text-lg leading-relaxed">{c.sub}</p>
            <div className="mt-9 flex flex-wrap justify-center gap-3"><a href="#book" className="lp-btn">{c.cta}</a><a href="#services" className="lp-btn-ghost">{c.servicesTitle}</a></div>
            {ph && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={src(0)} alt={ph.alt[0]} className="lp-r mx-auto mt-12 aspect-[4/3] w-full max-w-4xl object-cover object-[50%_30%] shadow-2xl sm:aspect-[16/9]" />
            )}
            <dl className="lp-line mx-auto mt-14 grid max-w-2xl grid-cols-3 gap-4 border-t pt-8">
              {c.stats.map(([v, l]) => <div key={l}><dd className="lp-display text-2xl sm:text-4xl" style={num}>{v}</dd><dt className="lp-muted mt-0.5 text-xs sm:text-sm">{l}</dt></div>)}
            </dl>
          </Wrap>
        </section>
      )}

      {c.hero === "band" && (
        <section id="top" className="lp-dark relative overflow-hidden">
          {ph && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={src(0)} alt={ph.alt[0]} className="absolute inset-0 h-full w-full object-cover opacity-50" />
          )}
          <span aria-hidden className="absolute -right-24 -top-24 h-96 w-96 rounded-full border border-current opacity-10" />
          <span aria-hidden className="absolute -right-8 -top-8 h-64 w-64 rounded-full border border-current opacity-10" />
          <Wrap className="relative grid items-end gap-12 py-16 sm:py-24 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] opacity-70">{c.tag}</p>
              <h1 className={`lp-display mt-4 text-balance font-bold ${c.upper ? "text-[2.8rem] uppercase leading-[0.95] sm:text-8xl" : "text-[2.4rem] leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"}`}>{c.headline}</h1>
              <p className="mt-6 max-w-xl text-lg opacity-75">{c.sub}</p>
              <div className="mt-9 flex flex-wrap gap-3"><a href="#book" className="lp-btn">{c.cta}</a><a href="#services" className="lp-r inline-flex items-center border border-current px-6 py-3.5 font-semibold">{c.servicesTitle}</a></div>
            </div>
            <ul className="border-t border-current/30">
              {c.stats.map(([v, l]) => <li key={l} className="flex items-baseline justify-between gap-4 border-b border-current/30 py-4"><span className="opacity-70">{l}</span><span className="lp-display text-3xl font-bold sm:text-4xl" style={num}>{v}</span></li>)}
            </ul>
          </Wrap>
        </section>
      )}

      <div className="lp-line border-b">
        <Wrap className="flex flex-wrap justify-center gap-x-10 gap-y-2 py-4 text-sm font-medium sm:justify-between">
          {c.highlights.map((h) => <span key={h} className="flex items-center gap-2"><Icon name="check" className="lp-accent h-4 w-4" />{h}</span>)}
        </Wrap>
      </div>

      {ph && ph.files.length > 1 && (
        <section aria-label="Gallery" className="pt-16 sm:pt-24">
          <Wrap>
            <ul className={`grid gap-3 sm:gap-4 ${ph.files.length === 2 ? "grid-cols-1" : ph.files.length === 3 ? "grid-cols-2" : "grid-cols-2 sm:grid-cols-3"}`}>
              {ph.files.slice(1).map((_, i) => (
                <li key={i} className={`overflow-hidden ${ph.files.length === 4 && i === 2 ? "col-span-2 sm:col-span-1" : ""}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src(i + 1)} alt={ph.alt[i + 1] ?? ""} loading="lazy" className={`lp-r w-full object-cover ${ph.files.length === 2 ? "aspect-[16/9] sm:aspect-[21/9]" : ph.files.length === 4 && i === 2 ? "aspect-[2/1] sm:aspect-[4/3]" : "aspect-[4/3]"}`} />
                </li>
              ))}
            </ul>
          </Wrap>
        </section>
      )}

      <section id="services" className="py-16 sm:py-24">
        <Wrap>
          <h2 className={H2}>{c.servicesTitle}</h2>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {c.services.map(([t, d, p], i) => (
              <li key={t} className="lp-card lp-line lp-r flex flex-col border bg-[var(--field)] p-6">
                <span className="lp-accent text-sm font-semibold tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 text-lg font-semibold">{t}</h3>
                <p className="lp-muted mt-1.5 text-sm leading-relaxed">{d}</p>
                {p && <p className="lp-display lp-line mt-auto border-t pt-4 text-xl" style={num}>{p}</p>}
              </li>
            ))}
          </ul>
        </Wrap>
      </section>

      {c.listings && (
        <section className="lp-soft py-16 sm:py-24">
          <Wrap>
            <h2 className={H2}>{c.listingsTitle}</h2>
            <ul className="mt-12 grid gap-5 md:grid-cols-3">
              {c.listings.map(([t, m, p, img]) => (
                <li key={t} className="lp-card lp-line lp-r overflow-hidden border bg-[var(--bg)]">
                  {img ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={img} alt={t} loading="lazy" className="h-52 w-full object-cover" />
                  ) : (
                    <div className="lp-accent-bg lp-grain grid h-40 place-items-center"><Icon name="home" className="h-14 w-14 opacity-90" /></div>
                  )}
                  <div className="p-5"><p className="lp-display text-3xl" style={num}>{p}</p><h3 className="mt-1 font-semibold">{t}</h3><p className="lp-muted mt-1 text-sm">{m}</p><a href="#book" className="lp-accent mt-4 inline-block text-sm font-semibold underline underline-offset-4">Schedule a visit</a></div>
                </li>
              ))}
            </ul>
          </Wrap>
        </section>
      )}

      <section id="why" className="lp-dark py-16 sm:py-20 relative isolate overflow-hidden">
        {ph && <PhotoBg src={src(Math.min(1, ph.files.length - 1))} />}
        <Wrap className="grid gap-10 md:grid-cols-3">
          {c.why.map(([i, t, x]) => (
            <div key={t}><span className="grid h-12 w-12 place-items-center rounded-full border border-current/30"><Icon name={i} className="h-6 w-6" /></span><h3 className="mt-5 text-xl font-semibold">{t}</h3><p className="mt-2 leading-relaxed opacity-75">{x}</p></div>
          ))}
        </Wrap>
      </section>

      {c.people && (
        <section className="py-16 sm:py-24">
          <Wrap>
            <h2 className={H2}>{c.peopleTitle}</h2>
            <ul className="mt-12 grid gap-5 md:grid-cols-3">
              {c.people.map(([n, r, d, img]) => (
                <li key={n} className="lp-card lp-line lp-r flex items-center gap-4 border bg-[var(--field)] p-5 md:flex-col md:items-start md:gap-0">
                  {img ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={img} alt={n} loading="lazy" className="h-20 w-20 shrink-0 rounded-full object-cover object-top md:h-28 md:w-28" />
                  ) : (
                    <span className="lp-soft lp-accent lp-display grid h-14 w-14 shrink-0 place-items-center rounded-full text-2xl md:h-16 md:w-16">{n.replace(/^(Dr\.|Coach|Mr\.|Ms\.)\s*/, "")[0]}</span>
                  )}
                  <div className="md:mt-4"><h3 className="text-lg font-semibold">{n}</h3><p className="lp-accent text-sm font-medium">{r}</p><p className="lp-muted mt-1 text-sm">{d}</p></div>
                </li>
              ))}
            </ul>
          </Wrap>
        </section>
      )}

      {c.steps && (
        <section className="lp-soft py-16 sm:py-24">
          <Wrap>
            <h2 className={H2}>{c.stepsTitle}</h2>
            <ol className="mt-12 grid gap-8 md:grid-cols-3">
              {c.steps.map(([t, x], i) => (
                <li key={t} className="lp-line border-t pt-5"><span className="lp-display lp-accent text-5xl">{i + 1}</span><h3 className="mt-2 text-lg font-semibold">{t}</h3><p className="lp-muted mt-1.5 leading-relaxed">{x}</p></li>
              ))}
            </ol>
          </Wrap>
        </section>
      )}

      <section id="reviews" className="py-16 sm:py-24">
        <Wrap>
          <h2 className={H2}>What our customers say</h2>
          <ul className="mt-12 grid gap-5 md:grid-cols-3">
            {c.quotes.map(([q, n]) => (
              <li key={n} className="lp-card lp-line lp-r flex flex-col border bg-[var(--field)] p-7"><Stars /><p className="mt-5 text-lg leading-relaxed">“{q}”</p><p className="lp-muted mt-auto pt-5 text-sm font-medium">{n}</p></li>
            ))}
          </ul>
        </Wrap>
      </section>

      <section id="book" className="lp-soft py-16 sm:py-24">
        <Wrap className="grid gap-10 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <h2 className={H2}>{c.formTitle}</h2>
            <p className="lp-muted mb-8 mt-4 max-w-md text-lg">{c.formSub}</p>
            <BookingForm cta={c.formCta} success={c.success} fields={c.fields} />
          </div>
          <div className="lg:pt-[7.5rem]"><Visit address={c.address} hours={c.hours} phone={c.phone} /></div>
        </Wrap>
      </section>

      <section id="faq" className="py-16 sm:py-24">
        <Wrap className="grid gap-10 lg:grid-cols-[1fr_1.5fr]">
          <h2 className={H2}>Common questions</h2>
          <Faq items={c.faq} />
        </Wrap>
      </section>

      <CtaBand title={c.ctaTitle} sub={c.blurb} cta={c.cta} phone={c.phone} bg={ph ? src(ph.files.length - 1) : undefined} />
      <SiteFooter name={c.name} blurb={c.footnote ? `${c.blurb} ${c.footnote}` : c.blurb} address={c.address} phone={c.phone} hours={c.hours} />
      <MobileBar label={c.cta} />
      <RevealAll />
    </div>
  );
}
