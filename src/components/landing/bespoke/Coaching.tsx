import { Caveat } from "next/font/google";
import { BookingForm } from "../BookingForm";
import { Faq, Icon, MobileBar, Ribbon, SiteFooter, Visit, Wrap } from "../kit";
import { RevealAll } from "../RevealAll";
import { coach as c, coachTheme } from "./data";

const P = (f: string) => `/photos/coaching/${f}.jpg`;
const A = c.photos!.alt;
const hand = Caveat({ subsets: ["latin"], display: "swap" });
const meta: [string, string, string][] = [["Class 8 to 10", "Mon to Fri · 5 to 7 PM", "Most students start here"], ["Class 11 and 12", "Mon to Sat · 6 to 8 AM", "Physics, chem, maths, bio"], ["Class 10 and 12", "60 days · daily", "Starts every January"], ["All ages", "Tue, Thu, Sat · 4 PM", "Speak, don't just write"], ["Ages 9 to 14", "Sat and Sun · 10 AM", "Build a real game"], ["Class 6 to 10", "Sunday · 9 AM", "Think, not memorise"]];

/** BrightPath: friendly and colourful, built for parents. Rounded shapes, pastel course cards, a parent-first story. */
export function Coaching() {
  return (
    <div className="lp min-h-screen pb-16 md:pb-0" style={coachTheme}>
      <Ribbon />
      <div className="bg-[#ffc93c] py-2 text-center text-sm font-semibold text-[#14183a]">Admissions open for the new batch. Free demo class this week.</div>
      <header className="sticky top-0 z-30 bg-[var(--bg)]/95 backdrop-blur">
        <Wrap className="flex h-[72px] items-center justify-between">
          <a href="#top" className="flex items-center gap-2.5 text-xl font-bold"><span className="lp-accent-bg grid h-10 w-10 place-items-center rounded-2xl"><Icon name="cap" className="h-5 w-5" /></span>BrightPath</a>
          <nav className="hidden items-center gap-1 rounded-full bg-white p-1.5 text-sm font-medium shadow-sm md:flex" aria-label="Page">
            {[["#courses", "Courses"], ["#method", "Our method"], ["#faculty", "Faculty"], ["#reviews", "Parents"]].map(([h, l]) => <a key={h} href={h} className="rounded-full px-4 py-2 hover:bg-[var(--soft)]">{l}</a>)}
          </nav>
          <a href="#book" className="lp-btn !rounded-full !px-5 !py-2.5 text-sm">Free demo class</a>
        </Wrap>
      </header>

      <section id="top" className="overflow-hidden pb-16 pt-10 sm:pt-16">
        <Wrap className="grid items-center gap-12 lg:grid-cols-[1.05fr_1fr]">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-sm font-medium shadow-sm"><span className="h-2 w-2 rounded-full bg-emerald-500" />{c.tag} · Classes 8 to 12</p>
            <h1 className="mt-6 text-balance text-[2.6rem] font-extrabold leading-[1.05] tracking-tight sm:text-6xl">Small batches. <span className="lp-accent">Strong basics.</span> Better marks.</h1>
            <p className="lp-muted mt-5 max-w-lg text-lg leading-relaxed">{c.sub}</p>
            <div className="mt-8 flex flex-wrap gap-3"><a href="#book" className="lp-btn !rounded-full !px-7 !py-4">{c.cta}</a><a href="#courses" className="lp-btn-ghost !rounded-full !px-7 !py-4">See courses</a></div>
            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4">{c.stats.map(([v, l]) => <div key={l}><p className="text-3xl font-extrabold">{v}</p><p className="lp-muted text-sm">{l}</p></div>)}</div>
          </div>
          <div className="relative mx-auto w-full max-w-lg">
            <span aria-hidden className="absolute -right-6 -top-6 h-40 w-40 rounded-full bg-[#ffc93c]" />
            <span aria-hidden className="absolute -bottom-6 -left-6 h-32 w-32 rounded-full bg-[var(--accent)] opacity-20" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={P("a")} alt={A[0]} className="relative aspect-[4/5] w-full rounded-[2.5rem] object-cover" />
            <div className="absolute -left-3 bottom-10 flex items-center gap-3 rounded-2xl bg-white p-4 shadow-xl sm:-left-8"><span className="grid h-11 w-11 place-items-center rounded-xl bg-[#dff5e8] text-emerald-700"><Icon name="check" /></span><div><p className="font-bold">Weekly tests</p><p className="lp-muted text-xs">Shared with parents</p></div></div>
            <div className="absolute -right-3 top-12 rounded-2xl bg-white p-4 shadow-xl sm:-right-6"><p className="lp-accent text-3xl font-extrabold">15</p><p className="lp-muted text-xs">students max per batch</p></div>
          </div>
        </Wrap>
      </section>

      <section id="courses" className="lp-soft py-20 sm:py-24">
        <Wrap className="grid gap-10 lg:grid-cols-[0.8fr_1.4fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 className="text-balance text-3xl font-extrabold tracking-tight sm:text-5xl">Courses and fees</h2>
            <p className="lp-muted mt-4 max-w-sm text-lg leading-relaxed">Fees are the same for everyone, with no registration charge. Your child&apos;s first class is free.</p>
            <p className={`${hand.className} mt-8 -rotate-2 text-3xl text-[color:var(--accent)]`}>Not sure which batch? Call us, we&apos;ll help you pick.</p>
          </div>
          <ol className="relative rounded-2xl bg-white shadow-[0_18px_40px_-26px_rgba(20,24,58,0.45)] before:absolute before:inset-y-0 before:left-[3.25rem] before:w-px before:bg-[#f0a0a0] sm:before:left-[4.25rem]">
            {c.services.map(([n, d, p], i) => (
              <li key={n} className="rv grid min-h-[7rem] grid-cols-[2.5rem_1fr_auto] items-center gap-3 border-b border-[#e3e7f5] py-4 pr-4 last:border-0 sm:grid-cols-[3.5rem_1fr_auto] sm:gap-5 sm:pr-8">
                <span className={`${hand.className} text-center text-3xl text-[color:var(--accent)]`}>{i + 1}.</span>
                <div className="min-w-0 pl-3 sm:pl-5">
                  <h3 className="text-base font-bold leading-snug sm:text-xl">{n}</h3>
                  <p className="lp-muted mt-0.5 text-[13px] leading-snug sm:text-sm">{d}</p>
                  <p className="mt-1 text-xs font-medium text-[color:var(--accent)]">{meta[i][0]} · {meta[i][1]}</p>
                </div>
                <p className="whitespace-nowrap text-right text-lg font-extrabold sm:text-2xl">{p}</p>
              </li>
            ))}
          </ol>
        </Wrap>
      </section>

      <section id="method" className="relative isolate overflow-hidden py-20 text-white sm:py-28">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={P("b")} alt="" aria-hidden className="absolute inset-0 -z-20 h-full w-full object-cover" />
        <div aria-hidden className="lp-dark absolute inset-0 -z-10 opacity-90" />
        <Wrap>
          <h2 className="max-w-xl text-balance text-3xl font-extrabold tracking-tight sm:text-5xl">Why parents choose BrightPath</h2>
          <div className="relative mt-12 grid gap-8 md:grid-cols-3">
            <span aria-hidden className="absolute left-0 right-0 top-6 hidden border-t border-dashed border-white/30 md:block" />
            {c.why.map(([, t, d], i) => <div key={t} className="relative"><span className="relative grid h-12 w-12 place-items-center rounded-full bg-[#ffc93c] text-lg font-extrabold text-[#14183a]">{i + 1}</span><h3 className="mt-5 text-xl font-bold">{t}</h3><p className="mt-2 leading-relaxed text-white/75">{d}</p></div>)}
          </div>
        </Wrap>
      </section>

      <section id="faculty" className="py-20 sm:py-28">
        <Wrap>
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-5xl">Meet the faculty</h2>
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {c.people!.map(([n, r, d, img]) => (
              <div key={n} className="rv flex items-center gap-5 rounded-3xl bg-white p-5 shadow-sm">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img} alt={n} className="h-24 w-24 shrink-0 rounded-2xl object-cover object-top" />
                <div><p className="text-lg font-bold">{n}</p><p className="lp-accent text-sm font-semibold">{r}</p><p className="lp-muted mt-1 text-sm">{d}</p></div>
              </div>
            ))}
          </div>
          <div className="mt-10 grid gap-3 sm:grid-cols-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={P("c")} alt={A[2]} className="aspect-[16/10] w-full rounded-3xl object-cover" />
            <div className="lp-accent-bg flex flex-col justify-center rounded-3xl p-8 sm:p-10"><p className="text-5xl font-extrabold">10 years</p><p className="mt-2 text-lg opacity-90">of helping Chennai students turn doubts into confidence.</p></div>
          </div>
        </Wrap>
      </section>

      <section id="reviews" className="lp-soft py-20 sm:py-24">
        <Wrap>
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-5xl">What parents say</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {c.quotes.map(([q, n], i) => (
              <figure key={n} className="relative">
                <blockquote className={`rounded-3xl p-6 text-[17px] leading-relaxed shadow-sm ${i === 1 ? "lp-accent-bg" : "bg-white"} rounded-bl-md`}>“{q}”</blockquote>
                <figcaption className="lp-muted mt-3 pl-4 text-sm font-medium">{n}</figcaption>
              </figure>
            ))}
          </div>
        </Wrap>
      </section>

      <section id="book" className="py-20 sm:py-28">
        <Wrap className="grid gap-10 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <h2 className="text-balance text-3xl font-extrabold tracking-tight sm:text-5xl">{c.ctaTitle}</h2>
            <p className="lp-muted mt-4 text-lg">{c.formSub}</p>
            <ul className="mt-6 space-y-3">{c.highlights.map((h) => <li key={h} className="flex items-center gap-3 font-medium"><span className="lp-accent-bg grid h-6 w-6 place-items-center rounded-full"><Icon name="check" className="h-3.5 w-3.5" /></span>{h}</li>)}</ul>
            <div className="mt-8"><Visit address={c.address} hours={c.hours} phone={c.phone} /></div>
          </div>
          <BookingForm fields={c.fields} cta={c.formCta} success={c.success} />
        </Wrap>
      </section>

      <section className="pb-20"><Wrap className="max-w-3xl"><h2 className="mb-6 text-2xl font-extrabold">Questions parents ask</h2><Faq items={c.faq} /></Wrap></section>
      <SiteFooter name={c.name} blurb={c.blurb} address={c.address} phone={c.phone} hours={c.hours} />
      <MobileBar label="Free demo class" />
      <RevealAll />
    </div>
  );
}
