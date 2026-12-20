import { Cormorant_Garamond, Manrope } from "next/font/google";
import { BookingForm } from "./BookingForm";
import { Faq, Ribbon, Wrap, themeStyle } from "./kit";

const d = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "600"], display: "swap" });
const b = Manrope({ subsets: ["latin"], display: "swap" });

const theme = themeStyle({
  bg: "#efe7da", ink: "#2a211a", muted: "#6b5d50", accent: "#a64b2a", accentInk: "#ffffff",
  soft: "#e4d9c8", line: "#cfc2ad", dark: "#2a211a", darkInk: "#efe7da", r: "0px", field: "#f7f2e9",
  fontD: d.style.fontFamily, fontB: b.style.fontFamily,
});

type Palette = { wall: string; floor: string; sofa: string; accent: string };

/** Flat room elevation drawn in SVG, so the page works before real project photos exist. */
function Room({ wall, floor, sofa, accent }: Palette) {
  return (
    <svg viewBox="0 0 400 300" className="h-full w-full" role="img" aria-label="Illustration of a styled living room">
      <rect width="400" height="300" fill={wall} />
      <rect y="215" width="400" height="85" fill={floor} />
      <rect x="260" y="40" width="90" height="110" fill="#fff" opacity=".55" />
      <path d="M305 40v110M260 95h90" stroke={wall} strokeWidth="4" />
      <rect x="50" y="150" width="190" height="70" rx="10" fill={sofa} />
      <rect x="40" y="170" width="30" height="50" rx="10" fill={sofa} />
      <rect x="220" y="170" width="30" height="50" rx="10" fill={sofa} />
      <rect x="70" y="135" width="150" height="40" rx="10" fill={sofa} opacity=".85" />
      <rect x="90" y="150" width="34" height="28" rx="6" fill={accent} />
      <rect x="55" y="220" width="8" height="14" fill="#1a1410" />
      <rect x="228" y="220" width="8" height="14" fill="#1a1410" />
      <ellipse cx="150" cy="250" rx="85" ry="14" fill={accent} opacity=".35" />
      <path d="M330 215V120" stroke="#1a1410" strokeWidth="3" />
      <path d="M312 120h36l-8-26h-20z" fill={accent} />
      <rect x="95" y="60" width="90" height="55" fill={accent} opacity=".85" />
      <rect x="101" y="66" width="78" height="43" fill={wall} />
    </svg>
  );
}

const projects: [string, string, Palette][] = [
  ["Skyline 3BHK", "Modern · Bengaluru · 1,450 sq ft", { wall: "#d9dfe3", floor: "#b7a58f", sofa: "#47525e", accent: "#c98a4b" }],
  ["Zen Studio", "Minimal · Pune · 620 sq ft", { wall: "#ece9e2", floor: "#cbbfae", sofa: "#a6a094", accent: "#7a8a6b" }],
  ["Heritage Villa", "Traditional · Kochi · 3,200 sq ft", { wall: "#e7d3ae", floor: "#7a4b2a", sofa: "#7d2f26", accent: "#c0932f" }],
  ["Marble Penthouse", "Luxury · Mumbai · 2,800 sq ft", { wall: "#e9e4dc", floor: "#bdb4a6", sofa: "#1f2a3a", accent: "#b8924a" }],
];

const packages: [string, string, string[]][] = [
  ["Essential", "₹1,100 / sq ft", ["Modular kitchen and wardrobes", "Basic lighting plan", "Project manager"]],
  ["Premium", "₹1,700 / sq ft", ["Everything in Essential", "False ceiling and wall finishes", "Custom furniture"]],
  ["Luxe", "₹2,600 / sq ft", ["Everything in Premium", "Imported materials", "Smart-home wiring"]],
];

export function InteriorLanding() {
  return (
    <div className="lp min-h-screen" style={theme}>
      <Ribbon />
      <header className="lp-line border-b">
        <Wrap className="flex h-20 items-center justify-between">
          <a href="#top" className="lp-display text-3xl font-semibold tracking-wide">Urban Nest</a>
          <nav className="hidden gap-8 text-sm md:flex" aria-label="Page"><a href="#work">Projects</a><a href="#packages">Packages</a><a href="#process">Process</a><a href="#faq">FAQ</a></nav>
          <a href="#consult" className="lp-btn !px-5 !py-2.5 text-sm">Free consultation</a>
        </Wrap>
      </header>

      <section id="top" className="py-16 sm:py-24">
        <Wrap className="grid items-end gap-12 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <h1 className="lp-display text-6xl font-medium leading-[0.95] tracking-tight text-balance sm:text-8xl">Homes that feel like you.</h1>
            <p className="lp-muted mt-7 max-w-md text-lg leading-relaxed">Interior design for apartments and villas across India. From first sketch to final handover, with one team and one fixed quote.</p>
            <div className="mt-9 flex flex-wrap gap-3"><a href="#consult" className="lp-btn">Book a free consultation</a><a href="#work" className="lp-btn-ghost">View projects</a></div>
          </div>
          <div className="lp-line aspect-[4/3] overflow-hidden border"><Room {...projects[0][2]} /></div>
        </Wrap>
        <Wrap>
          <dl className="lp-line mt-16 grid grid-cols-2 gap-6 border-t pt-8 md:grid-cols-4">
            {[["150+", "Homes delivered"], ["10 yrs", "Of experience"], ["45 days", "Typical 2BHK handover"], ["2 yrs", "Warranty on work"]].map(([v, l]) => <div key={l}><dd className="lp-display text-5xl">{v}</dd><dt className="lp-muted text-sm">{l}</dt></div>)}
          </dl>
        </Wrap>
      </section>

      <section id="work" className="lp-soft py-16 sm:py-24">
        <Wrap>
          <h2 className="lp-display text-5xl font-medium sm:text-6xl">Recent projects</h2>
          <ul className="mt-12 grid gap-x-8 gap-y-12 md:grid-cols-2">
            {projects.map(([n, m, c]) => (
              <li key={n}><div className="aspect-[4/3] overflow-hidden"><Room {...c} /></div><h3 className="lp-display mt-4 text-3xl font-medium">{n}</h3><p className="lp-muted text-sm">{m}</p></li>
            ))}
          </ul>
        </Wrap>
      </section>

      <section id="packages" className="py-16 sm:py-24">
        <Wrap>
          <h2 className="lp-display text-5xl font-medium sm:text-6xl">Clear packages. No hidden costs.</h2>
          <ul className="lp-line mt-12 grid border-y md:grid-cols-3 md:divide-x md:divide-[color:var(--line)]">
            {packages.map(([n, p, f], i) => (
              <li key={n} className={`p-8 ${i === 1 ? "lp-dark" : ""}`}>
                <h3 className="lp-display text-3xl font-medium">{n}</h3>
                <p className="mt-1 text-lg">{p}</p>
                <ul className="mt-6 space-y-2 text-sm opacity-80">{f.map((x) => <li key={x}>{x}</li>)}</ul>
              </li>
            ))}
          </ul>
        </Wrap>
      </section>

      <section id="process" className="lp-dark py-16 sm:py-24">
        <Wrap>
          <h2 className="lp-display text-5xl font-medium sm:text-6xl">How we work</h2>
          <ol className="mt-12 grid gap-8 md:grid-cols-4">
            {[["Consult", "We visit, listen and measure."], ["Design", "3D views and a fixed quote."], ["Build", "Our own carpenters and site team."], ["Handover", "A final walkthrough and warranty."]].map(([t, x], i) => (
              <li key={t} className="border-t border-white/30 pt-5"><span className="lp-display text-4xl opacity-60">0{i + 1}</span><h3 className="lp-display mt-2 text-2xl">{t}</h3><p className="mt-1 opacity-75">{x}</p></li>
            ))}
          </ol>
        </Wrap>
      </section>

      <section id="consult" className="py-16 sm:py-24">
        <Wrap className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="lp-display text-5xl font-medium leading-none sm:text-6xl">Start with a free consultation.</h2>
            <p className="lp-muted mt-5 max-w-md text-lg">Tell us about your home. A designer will call you within a day to talk through ideas and a rough budget.</p>
          </div>
          <BookingForm cta="Request consultation" success="A designer will call you within 24 hours." fields={[
            { name: "name", label: "Your name" },
            { name: "phone", label: "Mobile number", type: "tel" },
            { name: "home", label: "Type of home", type: "select", options: ["1 BHK", "2 BHK", "3 BHK", "Villa", "Office or shop"] },
            { name: "city", label: "City" },
          ]} />
        </Wrap>
      </section>

      <section id="faq" className="lp-soft py-16 sm:py-24">
        <Wrap className="grid gap-10 lg:grid-cols-[1fr_1.5fr]">
          <h2 className="lp-display text-5xl font-medium">Questions</h2>
          <Faq items={[
            ["How much will my home cost?", "Most 2BHK homes fall between ₹12 and ₹30 lakh depending on the package. You get a fixed quote before we begin."],
            ["Can I make changes during the project?", "Yes, up to the design sign-off. After that, changes are priced clearly."],
            ["Do you handle everything?", "Design, civil, carpentry, electrical and painting, all under one project manager."],
          ]} />
        </Wrap>
      </section>
      <footer className="lp-dark py-8 text-sm"><Wrap className="flex justify-between"><p>© Urban Nest Interiors</p><p className="opacity-60">Bengaluru · Pune · Kochi</p></Wrap></footer>
    </div>
  );
}
