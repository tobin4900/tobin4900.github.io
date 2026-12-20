import { Plus_Jakarta_Sans } from "next/font/google";
import { CtaBand, Faq, Icon, MobileBar, Ribbon, SiteFooter, Wrap, themeStyle, PhotoBg } from "./kit";
import { RevealAll } from "./RevealAll";

const f = Plus_Jakarta_Sans({ subsets: ["latin"], display: "swap" });

const theme = themeStyle({
  bg: "#f3f6e9", ink: "#17361f", muted: "#4f6a54", accent: "#2f7d32", accentInk: "#ffffff",
  soft: "#e3ebcf", line: "#cfdab6", dark: "#17361f", darkInk: "#f3f6e9", r: "16px",
  fontD: f.style.fontFamily, fontB: f.style.fontFamily,
});

const WA = "#how";
const cats = [["Vegetables", "Daily from the farm market", "veg", "Fresh carrots and greens in a shopping basket"], ["Fruits", "Seasonal and imported", "fruit", "Oranges and bananas in a wicker basket"], ["Dairy and eggs", "Milk, paneer, curd", "dairy", "A glass of milk with two brown eggs"], ["Staples", "Rice, dal, oil, atta", "staples", "Bowls of rice, lentils and pulses"]];
const prods = [["Tomatoes", "1 kg", "40", "veg"], ["Bananas", "1 dozen", "60", "fruit"], ["Full cream milk", "500 ml", "34", "dairy"], ["Basmati rice", "5 kg", "520", "staples"], ["Paneer", "200 g", "95", "dairy"], ["Toor dal", "1 kg", "165", "staples"]];
const steps: ["chat" | "bag" | "truck", string, string][] = [
  ["chat", "Send your list", "Message what you need on WhatsApp. Text or voice note is fine."],
  ["bag", "We pack it fresh", "We confirm the total and pack your order within minutes."],
  ["truck", "Delivered in 45 minutes", "Pay on delivery by UPI, card or cash."],
];

export function ShopLanding() {
  return (
    <div className="lp min-h-screen pb-16 md:pb-0" style={theme}>
      <Ribbon />
      <header className="lp-line sticky top-0 z-30 border-b bg-[#f3f6e9]/95 backdrop-blur">
        <Wrap className="flex h-16 items-center justify-between">
          <a href="#top" className="flex items-center gap-2 text-xl font-extrabold"><Icon name="leaf" className="lp-accent h-6 w-6" />Fresh Basket</a>
          <nav className="hidden gap-8 text-sm font-semibold md:flex" aria-label="Page"><a href="#shop">Shop</a><a href="#how">How to order</a><a href="#area">Delivery</a></nav>
          <a href={WA} className="lp-btn !px-4 !py-2.5 text-sm">Order on WhatsApp</a>
        </Wrap>
      </header>

      <section id="top" className="relative isolate overflow-hidden">
        <PhotoBg src="/photos/shop/veg.jpg" tint="var(--bg)" opacity={0.8} />
        <Wrap className="grid items-center gap-10 py-14 lg:grid-cols-[1.2fr_1fr] lg:py-24">
          <div>
            <p className="lp-accent-bg inline-block rounded-full px-3.5 py-1 text-xs font-bold">Free delivery above ₹300</p>
            <h1 className="mt-5 text-5xl font-extrabold leading-[1.02] tracking-tight text-balance sm:text-7xl">Fresh groceries at your door in 45 minutes.</h1>
            <p className="lp-muted mt-5 max-w-lg text-lg">Your neighbourhood store in Jayanagar, now just a WhatsApp message away. Same prices as the shop, no app to install.</p>
            <div className="mt-8 flex flex-wrap gap-3"><a href={WA} className="lp-btn">Order on WhatsApp</a><a href="#shop" className="lp-btn-ghost">Browse products</a></div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/photos/shop/a.jpg" alt="Basket of fresh tomatoes, squash, cucumber and cabbage" className="lp-r col-span-2 aspect-[16/9] w-full object-cover" />
            {cats.map(([n, s, f, a]) => (
              <div key={n} className="lp-r relative isolate flex aspect-[3/2] flex-col justify-end overflow-hidden p-4 text-white">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/photos/shop/${f}.jpg`} alt={a} loading="lazy" className="absolute inset-0 -z-20 h-full w-full object-cover" />
                <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                <h2 className="text-xl font-bold">{n}</h2><p className="text-xs text-white/80">{s}</p>
              </div>
            ))}
          </div>
        </Wrap>
      </section>

      <section className="lp-accent-bg py-4"><Wrap className="flex flex-wrap justify-center gap-x-10 gap-y-1 text-sm font-semibold"><span>Use code FRESH10 for 10% off your first order</span><span>Open 7 AM to 10 PM, every day</span></Wrap></section>

      <section id="shop" className="py-16 sm:py-24">
        <Wrap>
          <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Everyday essentials</h2>
          <ul className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3">
            {prods.map(([n, u, p, f]) => (
              <li key={n} className="lp-line lp-r flex items-center justify-between gap-3 border bg-white p-3 sm:p-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/photos/shop/${f}.jpg`} alt="" aria-hidden loading="lazy" className="lp-r h-14 w-14 shrink-0 object-cover sm:h-16 sm:w-16" />
                <div className="mr-auto min-w-0"><h3 className="font-bold">{n}</h3><p className="lp-muted text-sm">{u}</p></div>
                <p className="text-xl font-extrabold">₹{p}</p>
              </li>
            ))}
          </ul>
          <p className="lp-muted mt-5 text-sm">Hundreds more in store. Message us for anything you do not see here.</p>
        </Wrap>
      </section>

      <section id="how" className="lp-dark py-16 sm:py-24 relative isolate overflow-hidden">
        <PhotoBg src="/photos/shop/a.jpg" opacity={0.88} />
        <Wrap>
          <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Order in three steps</h2>
          <ol className="mt-12 grid gap-8 md:grid-cols-3">
            {steps.map(([i, t, x]) => (
              <li key={t}><span className="lp-accent-bg grid h-12 w-12 place-items-center rounded-full"><Icon name={i} className="h-6 w-6" /></span><h3 className="mt-5 text-xl font-bold">{t}</h3><p className="mt-2 opacity-75">{x}</p></li>
            ))}
          </ol>
        </Wrap>
      </section>

      <section id="area" className="py-16 sm:py-24">
        <Wrap className="grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl">We deliver within 5 km.</h2>
            <p className="lp-muted mt-4 text-lg">Jayanagar, JP Nagar, BTM Layout, Basavanagudi and Banashankari.</p>
            <ul className="mt-8 space-y-3 font-medium"><li className="flex gap-3"><Icon name="pin" className="lp-accent h-5 w-5" />42, 4th Block, Jayanagar, Bengaluru</li><li className="flex gap-3"><Icon name="phone" className="lp-accent h-5 w-5" />+91 98XXX XXXXX</li></ul>
            <a href={WA} className="lp-btn mt-8">Start an order</a>
          </div>
          <Faq items={[["What is the minimum order?", "There is no minimum. Orders above ₹300 get free delivery, otherwise it is ₹30."], ["Can I pay on delivery?", "Yes. UPI, card and cash are all accepted."], ["What if something is not fresh?", "Tell us and we will replace it or refund it, no questions asked."]]} />
        </Wrap>
      </section>
      <CtaBand title="Fresh groceries, one message away." sub="Free delivery on orders above ₹300." cta="Order now" href="#how" phone="+91 98XXX XXXXX" bg="/photos/shop/fruit.jpg" />
      <SiteFooter name="Fresh Basket" blurb="Your neighbourhood grocery store, delivered in 45 minutes." address="42, 4th Block, Jayanagar, Bengaluru" phone="+91 98XXX XXXXX" hours={[["Every day", "7 AM to 10 PM"]]} />
      <RevealAll />
      <MobileBar label="Order" href="#how" callHref="#area" />
    </div>
  );
}
