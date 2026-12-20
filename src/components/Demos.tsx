import { demos } from "@/lib/demos";
import { Heading, Section } from "./section";

export function Demos() {
  return (
    <Section id="demos">
      <Heading
        title="See what yours could look like"
        lead="Six sample websites for different kinds of business. Each opens in its own tab as a complete landing page, so you can scroll through it exactly as your customers would."
      />
      <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {demos.map((d) => (
          <li key={d.slug}>
            <a href={`/demo/${d.slug}`} target="_blank" rel="noopener noreferrer" className="group block">
              <div
                className="relative aspect-[4/3] overflow-hidden rounded-md border border-border transition-transform duration-300 group-hover:-translate-y-1"
                style={{ background: d.bg, color: d.ink }}
              >
                <div className="flex items-center justify-between px-5 pt-4 text-[10px] uppercase tracking-widest opacity-60">
                  <span>{d.name}</span>
                  <span className="flex gap-3"><i className="not-italic">Menu</i><i className="not-italic">Contact</i></span>
                </div>
                <p className={`mt-9 max-w-[16ch] px-5 text-3xl leading-[1.05] sm:text-4xl ${d.serif ? "font-display" : "font-semibold tracking-tight"}`}>
                  {d.name}
                </p>
                <span className="absolute bottom-5 left-5 rounded-full px-4 py-1.5 text-xs font-semibold" style={{ background: d.accent, color: d.onAccent }}>
                  {d.type === "Car workshop" ? "Book a slot" : "Get in touch"}
                </span>
              </div>
              <div className="mt-4 flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-lg font-medium">{d.type}</h3>
                  <p className="mt-1 text-sm text-muted">{d.line}</p>
                </div>
                <span className="mt-1 text-sm font-medium whitespace-nowrap underline-offset-4 group-hover:underline">
                  Open demo<span aria-hidden> ↗</span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </span>
              </div>
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-12 max-w-xl text-muted">
        Do not see your type of business? Salons, gyms, tuition centres, hotels and clinics work the same way. Just ask.
      </p>
    </Section>
  );
}
