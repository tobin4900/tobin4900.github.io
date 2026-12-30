import { Fraunces, Albert_Sans } from "next/font/google";
import { BookingForm } from "./BookingForm";
import { CallLinks, CtaBand, Faq, Icon, MobileBar, Ribbon, SiteFooter, Stars, Wrap, themeStyle, PhotoBg } from "./kit";
import { RevealAll } from "./RevealAll";

const d = Fraunces({ subsets: ["latin"], display: "swap" });
const b = Albert_Sans({ subsets: ["latin"], display: "swap" });

const theme = themeStyle({
  bg: "#ffffff", ink: "#0d2b2a", muted: "#4d6462", accent: "#0f6b66", accentInk: "#ffffff",
  soft: "#eaf4f2", line: "#d5e4e1", dark: "#0d2b2a", darkInk: "#e8f3f1", r: "14px",
  fontD: d.style.fontFamily, fontB: b.style.fontFamily,
});

const PHONE = "+91 98XXX XXXXX";
const services = [
  ["Check-up and cleaning", "Thorough exam, scaling and polish.", "₹500"],
  ["Teeth whitening", "Up to 8 shades brighter in one visit.", "₹4,500"],
  ["Root canal treatment", "Gentle, usually finished in one or two sittings.", "₹6,000"],
  ["Braces and aligners", "Metal, ceramic and clear options.", "₹30,000"],
  ["Dental implants", "Permanent replacement for missing teeth.", "₹25,000"],
  ["Kids dentistry", "A friendly first visit for little ones.", "₹400"],
];
const doctors = [
  ["Dr. Anita Rao", "Orthodontist", "MDS, 12 years", "sheela"],
  ["Dr. Vikram Shah", "Endodontist", "MDS, 9 years", "arjun"],
  ["Dr. Karan Nair", "Family dentist", "BDS, 7 years", "rajesh"],
];
const quotes = [
  ["I was dreading my root canal. Dr. Shah explained everything and I felt nothing.", "Rohan M."],
  ["They are great with kids. My daughter now asks when her next visit is.", "Priya S."],
  ["Clean clinic, no waiting, and clear pricing before treatment began.", "Arjun P."],
];

export function DentalLanding() {
  return (
    <div className="lp min-h-screen pb-16 md:pb-0" style={theme}>
      <Ribbon />
      <header className="lp-line sticky top-0 z-30 border-b bg-white/95 backdrop-blur">
        <Wrap className="flex h-16 items-center justify-between">
          <a href="#top" className="flex items-center gap-2 text-lg font-semibold"><span className="lp-accent-bg grid h-8 w-8 place-items-center rounded-lg"><Icon name="tooth" className="h-5 w-5" /></span>SmileCare</a>
          <nav className="hidden gap-8 text-sm md:flex" aria-label="Page"><a href="#services">Treatments</a><a href="#doctors">Doctors</a><a href="#reviews">Reviews</a><a href="#faq">FAQ</a></nav>
          <a href="#book" className="lp-btn !px-4 !py-2.5 text-sm">Book appointment</a>
        </Wrap>
      </header>

      <section id="top" className="relative isolate overflow-hidden">
        <PhotoBg src="/photos/dental/c.jpg" tint="var(--bg)" opacity={0.8} />
        <Wrap className="grid items-center gap-12 py-14 lg:grid-cols-[1.1fr_1fr] lg:py-24">
          <div>
            <p className="lp-accent flex items-center gap-2 text-sm font-semibold"><Icon name="pin" className="h-4 w-4" />Indiranagar, Bengaluru</p>
            <h1 className="lp-display mt-4 text-5xl leading-[1.05] tracking-tight text-balance sm:text-6xl">Gentle dental care for the whole family.</h1>
            <p className="lp-muted mt-5 max-w-lg text-lg leading-relaxed">Modern treatment, clear prices and doctors who take the time to explain. Same-week appointments, including Saturdays.</p>
            <div className="mt-8 flex flex-wrap gap-3"><a href="#book" className="lp-btn">Book appointment</a><CallLinks phone={PHONE} /></div>
            <dl className="lp-line mt-12 grid max-w-md grid-cols-3 gap-4 border-t pt-6">
              {[["4.9", "Google rating"], ["2,300+", "Happy patients"], ["12 yrs", "In practice"]].map(([v, l]) => (
                <div key={l}><dt className="sr-only">{l}</dt><dd><span className="lp-display block text-3xl">{v}</span><span className="lp-muted text-xs">{l}</span></dd></div>
              ))}
            </dl>
          </div>
          <div className="relative mx-auto w-full max-w-md">
            <div className="lp-soft lp-grain relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-[28px]">
              <span aria-hidden className="absolute -right-16 top-28 h-56 w-56 rounded-full border border-[color:var(--accent)] opacity-25" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/photos/dental/a.jpg" alt="Modern, bright treatment room with a dental chair" className="absolute inset-x-[8%] bottom-0 top-[6%] h-[94%] w-[84%] rounded-t-[999px] object-cover" />
            </div>
            <div className="lp-line absolute -left-3 bottom-10 rounded-xl border bg-white p-4 shadow-lg sm:-left-8"><p className="lp-muted text-xs">Next free slot</p><p className="mt-0.5 font-semibold">Today, 4:30 PM</p></div>
            <div className="lp-line absolute -right-2 top-16 rounded-xl border bg-white p-4 shadow-lg sm:-right-6"><Stars /><p className="mt-1 text-xs font-medium">Rated by 640 patients</p></div>
          </div>
        </Wrap>
      </section>

      <section aria-label="The clinic" className="pt-4 sm:pt-10">
        <Wrap>
          <ul className="grid grid-cols-2 gap-3 sm:gap-4">
            {[["b", "Dentist showing a patient a dental model"], ["c", "Dentist chatting with a relaxed patient in the chair"]].map(([f, a]) => (
              <li key={f} className="overflow-hidden rounded-2xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/photos/dental/${f}.jpg`} alt={a} loading="lazy" className="aspect-[4/3] w-full object-cover sm:aspect-[3/2]" />
              </li>
            ))}
          </ul>
        </Wrap>
      </section>

      <section id="services" className="lp-soft py-16 sm:py-24">
        <Wrap>
          <h2 className="lp-display max-w-xl text-4xl leading-tight sm:text-5xl">Treatments with prices you can see.</h2>
          <ul className="mt-12 grid gap-x-12 sm:grid-cols-2">
            {services.map(([t, dsc, p]) => (
              <li key={t} className="lp-line flex items-start justify-between gap-6 border-t py-6">
                <div><h3 className="text-lg font-semibold">{t}</h3><p className="lp-muted mt-1 text-sm">{dsc}</p></div>
                <p className="shrink-0 text-right text-sm"><span className="lp-muted block text-xs">from</span><span className="lp-display text-2xl">{p}</span></p>
              </li>
            ))}
          </ul>
        </Wrap>
      </section>

      <section id="doctors" className="py-16 sm:py-24">
        <Wrap>
          <h2 className="lp-display max-w-xl text-4xl leading-tight sm:text-5xl">Meet your dentists.</h2>
          <ul className="mt-12 grid gap-6 md:grid-cols-3">
            {doctors.map(([n, s, e, img]) => (
              <li key={n} className="lp-line lp-r flex items-center gap-4 border p-5 md:flex-col md:items-start md:gap-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/photos/people/${img}.jpg`} alt={n} loading="lazy" className="h-20 w-20 shrink-0 rounded-full object-cover object-top md:h-28 md:w-28" />
                <div className="md:mt-4"><h3 className="text-lg font-semibold">{n}</h3><p className="lp-muted text-sm">{s} · {e}</p></div>
              </li>
            ))}
          </ul>
        </Wrap>
      </section>

      <section className="lp-dark py-16 sm:py-20 relative isolate overflow-hidden">
        <PhotoBg src="/photos/dental/c.jpg" />
        <Wrap className="grid gap-10 md:grid-cols-3">
          {([["shield", "Sterilised, every time", "Hospital-grade sterilisation and single-use items for every patient."], ["clock", "No long waits", "Appointments run on time. Walk-ins are seen when a slot opens."], ["calendar", "Reminders on WhatsApp", "We remind you before each visit so you never miss one."]] as const).map(([i, t, x]) => (
            <div key={t}><Icon name={i} className="h-7 w-7 opacity-80" /><h3 className="mt-4 text-xl font-semibold">{t}</h3><p className="mt-2 opacity-75">{x}</p></div>
          ))}
        </Wrap>
      </section>

      <section id="reviews" className="py-16 sm:py-24">
        <Wrap>
          <h2 className="lp-display max-w-xl text-4xl leading-tight sm:text-5xl">What patients say.</h2>
          <ul className="mt-12 grid gap-6 md:grid-cols-3">
            {quotes.map(([q, n]) => (
              <li key={n} className="lp-line lp-r border p-6"><Stars /><p className="mt-4 text-lg leading-relaxed">“{q}”</p><p className="lp-muted mt-4 text-sm">{n}</p></li>
            ))}
          </ul>
        </Wrap>
      </section>

      <section id="book" className="lp-soft py-16 sm:py-24">
        <Wrap className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="lp-display text-4xl leading-tight sm:text-5xl">Book your visit.</h2>
            <p className="lp-muted mt-4 max-w-md text-lg">Leave your details and we will confirm your slot on WhatsApp within the hour.</p>
            <ul className="mt-8 space-y-4">
              <li className="flex gap-3"><Icon name="clock" className="lp-accent mt-0.5 h-5 w-5" /><span>Mon to Sat, 10 AM to 7 PM<br /><span className="lp-muted text-sm">Closed on Sundays</span></span></li>
              <li className="flex gap-3"><Icon name="pin" className="lp-accent mt-0.5 h-5 w-5" /><span>12, 100 Feet Road, Indiranagar, Bengaluru</span></li>
              <li className="flex gap-3"><Icon name="phone" className="lp-accent mt-0.5 h-5 w-5" /><span>{PHONE}</span></li>
            </ul>
          </div>
          <BookingForm
            cta="Request appointment"
            success="We will confirm your appointment on WhatsApp shortly."
            fields={[
              { name: "name", label: "Your name" },
              { name: "phone", label: "Mobile number", type: "tel" },
              { name: "treat", label: "Treatment", type: "select", options: services.map((s) => s[0]) },
              { name: "date", label: "Preferred date", type: "date" },
            ]}
          />
        </Wrap>
      </section>

      <section id="faq" className="py-16 sm:py-24">
        <Wrap className="grid gap-10 lg:grid-cols-[1fr_1.5fr]">
          <h2 className="lp-display text-4xl leading-tight sm:text-5xl">Common questions.</h2>
          <Faq items={[
            ["Is the treatment painful?", "We use modern anaesthesia and gentle techniques. Most patients tell us it was easier than they expected."],
            ["Do you accept insurance?", "Yes, we work with most major insurers and can help with the paperwork."],
            ["Can I get an emergency appointment?", "Call us and we will fit you in the same day wherever possible."],
            ["How much will it cost?", "You get a clear estimate before any treatment begins. No surprises."],
          ]} />
        </Wrap>
      </section>

      <CtaBand title="Your healthiest smile starts with one visit." sub="Book a check-up this week. Clear prices and no waiting." cta="Book appointment" href="#book" phone="+91 98XXX XXXXX" bg="/photos/dental/a.jpg" />
      <SiteFooter name="SmileCare Dental Clinic" blurb="Gentle, modern dentistry for the whole family in Indiranagar, Bengaluru." address="12, 100 Feet Road, Indiranagar, Bengaluru 560038" phone="+91 98XXX XXXXX" hours={[["Monday to Saturday", "10 AM to 7 PM"], ["Sunday", "Closed"]]} />
      <RevealAll />
      <MobileBar label="Book appointment" href="#book" callHref="#book" />
    </div>
  );
}
