import { Playfair_Display, Inter } from "next/font/google";
import { BookingForm } from "./BookingForm";
import { CtaBand, Icon, MobileBar, Ribbon, SiteFooter, Wrap, themeStyle, PhotoBg } from "./kit";
import { RevealAll } from "./RevealAll";

const d = Playfair_Display({ subsets: ["latin"], display: "swap" });
const b = Inter({ subsets: ["latin"], display: "swap" });

const theme = themeStyle({
  bg: "#1d1411", ink: "#f3e6d0", muted: "#b9a78e", accent: "#c9973f", accentInk: "#1b1306",
  soft: "#2a1d18", line: "#4a372d", dark: "#120b09", darkInk: "#f3e6d0", r: "2px", field: "#2a1d18",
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
      <header className="absolute inset-x-0 z-20">
        <Wrap className="flex h-20 items-center justify-between">
          <a href="#top" className="lp-display text-2xl tracking-wide">Spice Route</a>
          <nav className="hidden gap-8 text-sm uppercase tracking-widest md:flex" aria-label="Page"><a href="#menu">Menu</a><a href="#story">Our story</a><a href="#visit">Visit</a></nav>
          <a href="#reserve" className="lp-btn-ghost !px-5 !py-2.5 text-sm">Reserve</a>
        </Wrap>
      </header>

      <section id="top" className="relative isolate overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/photos/restaurant/a.jpg" alt="" aria-hidden className="absolute inset-0 -z-10 h-full w-full object-cover" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-[#140d0a]/72" />
        <div aria-hidden className="absolute inset-0 opacity-[0.07]" style={{ backgroundImage: "repeating-linear-gradient(45deg, #c9973f 0 1px, transparent 1px 22px)" }} />
        <Wrap className="relative py-36 text-center sm:py-48">
          <p className="lp-accent text-sm uppercase tracking-[0.3em]">Indian kitchen · Koramangala, Bengaluru</p>
          <h1 className="lp-display mx-auto mt-6 max-w-4xl text-5xl leading-[1.05] text-balance sm:text-8xl">Recipes from every corner of India.</h1>
          <p className="lp-muted mx-auto mt-6 max-w-xl text-lg">Slow-cooked gravies, charcoal grills and biryani sealed in the pot. Open for lunch and dinner, every day.</p>
          <div className="mt-10 flex flex-wrap justify-center gap-3"><a href="#reserve" className="lp-btn">Reserve a table</a><a href="#menu" className="lp-btn-ghost">See the menu</a></div>
        </Wrap>
      </section>

      <section aria-label="From our kitchen" className="py-4">
        <Wrap>
          <ul className="grid grid-cols-3 gap-3 sm:gap-4">
            {[["b", "Spicy chilli chicken served with momos"], ["c", "Rich curry served over rice"], ["d", "Biryani with boiled egg and steamed momos"]].map(([f, a]) => (
              <li key={f} className="overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/photos/restaurant/${f}.jpg`} alt={a} loading="lazy" className="aspect-square w-full object-cover sm:aspect-[4/3]" />
              </li>
            ))}
          </ul>
        </Wrap>
      </section>

      <section id="menu" className="lp-line border-y py-16 sm:py-24">
        <Wrap>
          <h2 className="lp-display text-center text-4xl sm:text-6xl">The Menu</h2>
          <p className="lp-muted mt-3 text-center">A short selection. Ask your server about today&apos;s specials.</p>
          <div className="mx-auto mt-14 grid max-w-5xl gap-14 md:grid-cols-2">
            {menu.map(([cat, items]) => (
              <div key={cat}>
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
          <figure className="relative isolate aspect-[5/4] overflow-hidden">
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
