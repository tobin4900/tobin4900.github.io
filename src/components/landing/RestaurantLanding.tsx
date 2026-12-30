import { Marcellus, Karla } from "next/font/google";
import { BookingForm } from "./BookingForm";
import { CtaBand, Icon, MobileBar, Ribbon, SiteFooter, Wrap, themeStyle, PhotoBg } from "./kit";
import { RevealAll } from "./RevealAll";

const d = Marcellus({ subsets: ["latin"], weight: "400", display: "swap" });
const b = Karla({ subsets: ["latin"], display: "swap" });

const theme = themeStyle({
  bg: "#1d1411", ink: "#f3e6d0", muted: "#b9a78e", accent: "#c9973f", accentInk: "#1b1306",
  soft: "#2a1d18", line: "#4a372d", dark: "#120b09", darkInk: "#f3e6d0", r: "16px", field: "#2a1d18",
  fontD: d.style.fontFamily, fontB: b.style.fontFamily,
});

const menu: [string, [string, string, string][]][] = [
  ["Starters", [["Paneer Tikka", "Charred cottage cheese, mint chutney", "260"], ["Chicken 65", "Crisp, curry leaf, green chilli", "290"], ["Mutton Seekh Kebab", "Minced mutton, smoked over charcoal", "340"]]],
  ["Mains", [["Hyderabadi Dum Biryani", "Slow-cooked in a sealed pot, with raita", "340"], ["Butter Chicken", "Tomato and cream gravy, kasuri methi", "360"], ["Dal Makhani", "Black lentils simmered overnight", "240"], ["Malabar Fish Curry", "Kokum, coconut milk, curry leaf", "380"]]],
  ["Breads and sweets", [["Garlic Naan", "Baked in the tandoor", "60"], ["Malabar Parotta", "Flaky, layered, served hot", "50"], ["Gulab Jamun", "Two pieces, warm, with rabdi", "120"]]],
];

export function RestaurantLanding() {
  return (
    <div className="lp min-h-screen pb-16 md:pb-0" style={theme}>
      <Ribbon />
      <header className="sticky top-0 z-30 px-3 pt-3">
        <Wrap className="lp-line flex h-14 items-center justify-between rounded-full border bg-[#1d1411]/85 !px-5 backdrop-blur sm:h-16">
          <a href="#top" className="lp-display text-xl tracking-wide sm:text-2xl">Spice Route</a>
          <nav className="hidden gap-8 text-sm md:flex" aria-label="Page"><a href="#signature">Signature dishes</a><a href="#menu">Menu</a><a href="#story">Our story</a><a href="#visit">Visit</a></nav>
          <a href="#reserve" className="lp-btn !rounded-full !px-5 !py-2 text-sm">Reserve</a>
        </Wrap>
      </header>

      <section id="top" className="relative isolate overflow-hidden">
        <span aria-hidden className="absolute -right-40 -top-40 -z-10 h-[34rem] w-[34rem] rounded-full bg-[#c9973f]/10 blur-3xl" />
        <Wrap className="grid items-center gap-12 py-12 sm:py-20 lg:grid-cols-[1.05fr_1fr]">
          <div>
            <p className="lp-accent inline-flex items-center gap-2 rounded-full border border-[color:var(--line)] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em]"><span className="h-1.5 w-1.5 rounded-full bg-[color:var(--accent)]" />Koramangala, Bengaluru</p>
            <h1 className="lp-display mt-6 text-balance text-[2.8rem] leading-[1.02] sm:text-7xl">Recipes from every corner of India.</h1>
            <p className="lp-muted mt-6 max-w-md text-lg leading-relaxed">Slow-cooked gravies, charcoal grills and biryani sealed in the pot. Open for lunch and dinner, every day.</p>
            <div className="mt-9 flex flex-wrap gap-3"><a href="#reserve" className="lp-btn !rounded-full !px-7 !py-4">Reserve a table</a><a href="#menu" className="lp-btn-ghost !rounded-full !px-7 !py-4">See the menu</a></div>
            <dl className="mt-12 flex gap-10">{[["4.7", "Google rating"], ["40+", "Dishes"], ["8 yrs", "In Bengaluru"]].map(([v, l]) => <div key={l}><dd className="lp-display text-3xl">{v}</dd><dt className="lp-muted text-xs">{l}</dt></div>)}</dl>
          </div>
          <div className="grid grid-cols-[1.15fr_0.85fr] grid-rows-[auto_auto] gap-3 sm:gap-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/photos/restaurant/a.jpg" alt="Butter chicken, fried rice and naan on a wooden table" className="row-span-2 h-full min-h-[22rem] w-full rounded-[1.75rem] object-cover sm:min-h-[30rem]" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/photos/restaurant/c.jpg" alt="Rich curry served over rice" className="aspect-square w-full rounded-[1.75rem] object-cover" />
            <div className="lp-accent-bg flex flex-col justify-end rounded-[1.75rem] p-5"><p className="lp-display text-3xl leading-none">Open daily</p><p className="mt-2 text-sm opacity-80">Lunch 12 to 3:30 PM<br />Dinner 7 to 11 PM</p></div>
          </div>
        </Wrap>
      </section>

      <section id="signature" className="py-16 sm:py-24">
        <Wrap>
          <p className="lp-accent text-sm uppercase tracking-[0.25em]">From our kitchen</p>
          <h2 className="lp-display mt-3 max-w-xl text-4xl leading-tight sm:text-6xl">The dishes people come back for.</h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-3 sm:gap-5">
            {[["b", "Chilli chicken with momos", "Wok-tossed, spicy and crisp, served with steamed momos.", "290", "Spicy chilli chicken served with momos", ""], ["c", "Butter chicken", "Tomato and cream gravy, kasuri methi, over steamed rice.", "360", "Rich curry served over rice", "sm:mt-12"], ["d", "Hyderabadi dum biryani", "Slow-cooked in a sealed pot, with boiled egg and raita.", "340", "Biryani with boiled egg and steamed momos", "sm:mt-24"]].map(([f, n, ds, p, alt, off]) => (
              <article key={f} className={`rv group ${off}`}>
                <div className="overflow-hidden rounded-[1.75rem]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/photos/restaurant/${f}.jpg`} alt={alt} loading="lazy" className="aspect-[4/5] w-full object-cover transition duration-700 group-hover:scale-105" />
                </div>
                <div className="mt-4 flex items-baseline justify-between gap-4"><h3 className="lp-display text-2xl">{n}</h3><span className="lp-accent text-lg">₹{p}</span></div>
                <p className="lp-muted mt-1 text-sm leading-relaxed">{ds}</p>
              </article>
            ))}
          </div>
        </Wrap>
      </section>

      <section id="menu" className="lp-soft py-16 sm:py-24">
        <Wrap>
          <h2 className="lp-display text-center text-4xl sm:text-6xl">The menu</h2>
          <p className="lp-muted mt-3 text-center">A short selection. Ask your server about today&apos;s specials.</p>
          <div className="mx-auto mt-14 grid max-w-5xl gap-6 md:grid-cols-2">
            {menu.map(([cat, items]) => (
              <div key={cat} className="lp-line rounded-3xl border bg-[color:var(--bg)] p-7 sm:p-9">
                <h3 className="lp-accent text-sm uppercase tracking-[0.25em]">{cat}</h3>
                <ul className="mt-5 space-y-6">
                  {items.map(([n, ds, p]) => (
                    <li key={n}>
                      <p className="flex items-baseline gap-3"><span className="lp-display text-xl">{n}</span><span className="lp-line flex-1 border-b border-dotted" /><span className="text-lg">₹{p}</span></p>
                      <p className="lp-muted mt-1 text-sm">{ds}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Wrap>
      </section>

      <section id="story" className="py-16 sm:py-24">
        <Wrap className="grid items-center gap-12 lg:grid-cols-2">
          <figure className="relative isolate aspect-[5/4] overflow-hidden rounded-[1.75rem]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/photos/restaurant/a.jpg" alt="Butter chicken, fried rice and naan on a wooden table" loading="lazy" className="absolute inset-0 -z-20 h-full w-full object-cover" />
            <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-black/70 to-transparent" />
            <figcaption className="lp-display absolute bottom-0 p-6 text-3xl leading-tight text-white sm:p-8 sm:text-4xl">Cooked slowly. Served warm.</figcaption>
          </figure>
          <div>
            <h2 className="lp-display text-4xl leading-tight sm:text-5xl">A kitchen built on family recipes.</h2>
            <p className="lp-muted mt-5 text-lg leading-relaxed">Chef Ravi Menon learned to cook in his grandmother&apos;s kitchen in Kerala. Spice Route brings those recipes, and the ones he gathered travelling across India, to one table. Spices are ground in-house every morning.</p>
            <dl className="lp-line mt-8 grid grid-cols-3 gap-6 border-t pt-6">
              {[["8 yrs", "Serving Bengaluru"], ["40+", "Dishes from 9 states"], ["4.7", "Google rating"]].map(([v, l]) => <div key={l}><dd className="lp-display text-3xl">{v}</dd><dt className="lp-muted text-xs">{l}</dt></div>)}
            </dl>
          </div>
        </Wrap>
      </section>

      <section id="reserve" className="lp-soft py-16 sm:py-24 relative isolate overflow-hidden">
        <PhotoBg src="/photos/restaurant/b.jpg" tint="var(--bg)" opacity={0.93} />
        <Wrap className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="lp-display text-4xl leading-tight sm:text-5xl">Reserve a table.</h2>
            <p className="lp-muted mt-4 max-w-md text-lg">Tell us when you are coming. For parties of ten or more, please call us.</p>
          </div>
          <BookingForm cta="Request reservation" success="We will confirm your table on WhatsApp shortly." fields={[
            { name: "name", label: "Your name" },
            { name: "phone", label: "Mobile number", type: "tel" },
            { name: "guests", label: "Guests", type: "select", options: ["1 to 2", "3 to 4", "5 to 6", "7 to 9"] },
            { name: "date", label: "Date", type: "date" },
          ]} />
        </Wrap>
      </section>

      <section id="visit" className="py-16 sm:py-20">
        <Wrap className="grid gap-10 md:grid-cols-3">
          {([["pin", "Find us", "21, 5th Block, Koramangala, Bengaluru 560095"], ["clock", "Open daily", "Lunch 12 to 3:30 PM · Dinner 7 to 11 PM"], ["phone", "Call", "+91 98XXX XXXXX"]] as const).map(([i, t, x]) => (
            <div key={t}><Icon name={i} className="lp-accent h-6 w-6" /><h3 className="lp-display mt-3 text-2xl">{t}</h3><p className="lp-muted mt-1">{x}</p></div>
          ))}
        </Wrap>
      </section>
      <CtaBand title="Come hungry. Leave happy." sub="Reserve your table for lunch or dinner, any day of the week." cta="Reserve a table" href="#reserve" phone="+91 98XXX XXXXX" bg="/photos/restaurant/c.jpg" />
      <SiteFooter name="Spice Route" blurb="Recipes from every corner of India, slow-cooked and served warm." address="21, 5th Block, Koramangala, Bengaluru 560095" phone="+91 98XXX XXXXX" hours={[["Lunch", "12 to 3:30 PM"], ["Dinner", "7 to 11 PM"]]} />
      <RevealAll />
      <MobileBar label="Reserve a table" href="#reserve" callHref="#visit" />
    </div>
  );
}
