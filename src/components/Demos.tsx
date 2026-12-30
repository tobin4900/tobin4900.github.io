import { demos } from "@/lib/demos";
import { Heading, Section } from "./section";

export function Demos() {
  return (
    <Section id="demos" className="!border-t-0 bg-fg text-bg">
      <Heading
        dark
        title="See what yours could look like"
        lead={`${demos.length} sample websites for different kinds of business. Each opens in its own tab as a complete landing page, with services, prices, reviews, a booking form, opening hours and directions, so you can scroll through it exactly as your customers would.`}
      />
      <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {demos.map((d) => (
          <li key={d.slug}>
            <a href={`/demo/${d.slug}/`} target="_blank" rel="noopener noreferrer" className="group block">
              <div className="relative pb-6 pr-6">
                <div className="overflow-hidden rounded-lg border border-white/15 bg-white shadow-[0_24px_50px_-20px_rgba(0,0,0,0.8)] transition-transform duration-300 group-hover:-translate-y-1">
                  <div className="flex items-center gap-1.5 border-b border-border bg-[#ece8de] px-3 py-2" aria-hidden>
                    <span className="h-2 w-2 rounded-full bg-[#d9d4c7]" />
                    <span className="h-2 w-2 rounded-full bg-[#d9d4c7]" />
                    <span className="h-2 w-2 rounded-full bg-[#d9d4c7]" />
                  </div>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`/previews/${d.slug}.jpg`}
                    alt={`${d.name} sample website on desktop`}
                    width={1280}
                    height={800}
                    loading="lazy"
                    className="aspect-[8/5] w-full object-cover object-top"
                  />
                </div>
                <div className="absolute bottom-0 right-0 w-[26%] overflow-hidden rounded-xl border-[3px] border-[#2b2823] bg-white shadow-[0_14px_30px_-12px_rgba(28,26,22,0.6)] transition-transform duration-300 group-hover:-translate-y-1.5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`/previews/${d.slug}-m.jpg`}
                    alt={`${d.name} sample website on a phone`}
                    width={750}
                    height={1560}
                    loading="lazy"
                    className="aspect-[375/780] w-full object-cover object-top"
                  />
                </div>
              </div>
              <div className="mt-3 flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-lg font-medium">{d.type}</h3>
                  <p className="mt-1 text-sm text-bg/60">{d.line}</p>
                </div>
                <span className="mt-1 whitespace-nowrap text-sm font-medium underline-offset-4 group-hover:underline">
                  Open demo<span aria-hidden> ↗</span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </span>
              </div>
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-14 max-w-xl text-bg/70">
        Do not see your type of business? Boutiques, lawyers, event planners, travel agents and more work the same way.
        Websites start as low as ₹5,000 and the price is negotiable.
      </p>
    </Section>
  );
}
