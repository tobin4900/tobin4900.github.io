import type { CSSProperties, ReactNode } from "react";

/** Shared pieces for the sample landing pages. Each page supplies its own palette via CSS variables. */

export type Theme = {
  bg: string; ink: string; muted: string; accent: string; accentInk: string;
  soft: string; line: string; dark: string; darkInk: string; r: string; field?: string;
  fontD: string; fontB: string;
};

export const themeStyle = (t: Theme) =>
  ({
    "--bg": t.bg, "--ink": t.ink, "--muted": t.muted, "--accent": t.accent, "--accent-ink": t.accentInk,
    "--soft": t.soft, "--line": t.line, "--dark": t.dark, "--dark-ink": t.darkInk, "--r": t.r,
    "--field": t.field ?? "#fff", "--font-d": t.fontD, "--font-b": t.fontB,
  }) as CSSProperties;

export function Wrap({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>;
}

export function Ribbon() {
  return (
    <div className="bg-[#111] px-4 py-2 text-center text-xs text-white/80">
      <span>Sample website by Tobin Thomas<span className="hidden sm:inline">. The business and its details are fictional.</span></span>
      <a href="/#contact" className="ml-3 font-medium text-white underline underline-offset-2">Get one for yours</a>
      <a href="/" className="ml-3 hidden text-white/60 hover:text-white sm:inline">Back to portfolio</a>
    </div>
  );
}

const P: Record<string, ReactNode> = {
  phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />,
  pin: <><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" /><circle cx="12" cy="10" r="2.5" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  check: <path d="M5 12.5l4.5 4.5L19 7" />,
  star: <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" />,
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  shield: <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />,
  calendar: <><rect x="4" y="5" width="16" height="15" rx="2" /><path d="M4 10h16M9 3v4M15 3v4" /></>,
  wrench: <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9A6 6 0 0 1 17.9 2.4z" />,
  chat: <path d="M4 5h16v11H9l-5 4z" />,
  tooth: <path d="M7 4C5 4 3.5 5.7 3.5 8c0 2 1 3.500 1.500 5.500.5 2.500.7 6.500 2.500 6.500 1.800 0 1.500-4 3-4s1.200 4 3 4c1.800 0 2-4 2.500-6.500.5-2 1.500-3.500 1.500-5.500 0-2.300-1.500-4-3.500-4-1.500 0-2 .8-3.500.8S8.500 4 7 4z" />,
  device: <><rect x="7" y="3" width="10" height="18" rx="2" /><path d="M11 18h2" /></>,
  utensils: <path d="M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M17 3c-2 1.500-3 4-3 7h3v11" />,
  car: <path d="M5 16l1.500-5a2 2 0 0 1 2-1.500h7a2 2 0 0 1 2 1.500L19 16M4 16h16v3H4zM7 19v1.500M17 19v1.500" />,
  home: <path d="M3 11l9-7 9 7v9H3zM10 20v-6h4v6" />,
  bag: <path d="M5 8h14l-1 12H6zM9 8a3 3 0 0 1 6 0" />,
  truck: <path d="M3 6h11v10H3zM14 10h4l3 3v3h-7M7 19a1.500 1.500 0 1 0 0-.1M17 19a1.500 1.500 0 1 0 0-.1" />,
  leaf: <path d="M5 19c0-8 5-14 15-14 0 10-6 15-14 15M5 19c3-5 6-7 10-9" />,
  plus: <path d="M12 5v14M5 12h14" />,
  scissors: <path d="M6 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM20 4L8.100 15.900M14.500 14.500L20 20M8.100 8.100L12 12" />,
  dumbbell: <path d="M6 7v10M3 9v6M18 7v10M21 9v6M6 12h12" />,
  cap: <path d="M2 9l10-5 10 5-10 5zM6 11v5c0 1.500 3 3 6 3s6-1.500 6-3v-5" />,
  bed: <path d="M3 18V7M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5M7 11.500a1.500 1.500 0 1 0 0-.1" />,
  camera: <path d="M4 8h3l2-3h6l2 3h3v11H4zM12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" />,
  building: <path d="M5 21V4h9v17M14 9h5v12M8 8h3M8 12h3M8 16h3M3 21h18" />,
  heart: <path d="M12 20s-7-4.500-7-10a4 4 0 0 1 7-2.500A4 4 0 0 1 19 10c0 5.500-7 10-7 10z" />,
  sparkle: <path d="M12 3l1.800 5.200L19 10l-5.200 1.800L12 17l-1.800-5.200L5 10l5.200-1.800zM19 16l.800 2.200L22 19l-2.200.800L19 22l-.800-2.200L16 19l2.200-.800z" />,
  user: <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0" />,
  wifi: <path d="M2 9a15 15 0 0 1 20 0M5 12.500a10 10 0 0 1 14 0M8.500 16a5 5 0 0 1 7 0M12 19.500h.01" />,
  mail: <path d="M3 6h18v12H3zM3 7l9 7 9-7" />,
};

export type IconName = keyof typeof P;

export function Icon({ name, className = "h-5 w-5" }: { name: IconName; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      {P[name]}
    </svg>
  );
}

export function Stars({ n = 5 }: { n?: number }) {
  return (
    <span className="lp-accent inline-flex gap-0.5" aria-label={`${n} out of 5 stars`}>
      {Array.from({ length: n }).map((_, i) => (
        <svg key={i} viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" /></svg>
      ))}
    </span>
  );
}

export function Faq({ items }: { items: [string, string][] }) {
  return (
    <div className="lp-line divide-y divide-[color:var(--line)] border-y">
      {items.map(([q, a]) => (
        <details key={q} className="group py-5">
          <summary className="flex items-center justify-between gap-6 text-left text-lg font-medium">
            {q}
            <Icon name="plus" className="lp-plus h-5 w-5 shrink-0 transition-transform" />
          </summary>
          <p className="lp-muted mt-3 max-w-2xl leading-relaxed">{a}</p>
        </details>
      ))}
    </div>
  );
}

/** Sample sites never link to a real phone number, so this scrolls to the contact details instead. */
export function CallLinks({ phone }: { phone: string }) {
  return <a href="#book" className="lp-btn-ghost"><Icon name="phone" className="h-4 w-4" />Call {phone}</a>;
}

/** Sticky call and book bar for phones, as a real local-business site would have. */
export function MobileBar({ label = "Book now", href = "#book", callHref = "#visit" }: { label?: string; href?: string; callHref?: string }) {
  return (
    <div className="lp-line fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t bg-[var(--bg)] p-2.5 md:hidden">
      <a href={callHref} className="lp-btn-ghost !px-2 !py-3 text-sm"><Icon name="phone" className="h-4 w-4" />Call</a>
      <a href={href} className="lp-btn whitespace-nowrap !px-2 !py-3 text-sm">{label}</a>
    </div>
  );
}

/** Address, opening hours and a directions link. */
export function Visit({ address, hours, phone, id = "visit" }: { address: string; hours: [string, string][]; phone: string; id?: string }) {
  return (
    <div id={id} className="lp-line lp-r border p-6 sm:p-8">
      <h3 className="lp-display text-2xl">Visit us</h3>
      <p className="mt-4 flex gap-3"><Icon name="pin" className="lp-accent mt-0.5 h-5 w-5 shrink-0" />{address}</p>
      <p className="mt-3 flex gap-3"><Icon name="phone" className="lp-accent mt-0.5 h-5 w-5 shrink-0" />{phone}</p>
      <dl className="lp-line mt-5 divide-y divide-[color:var(--line)] border-y text-sm">
        {hours.map(([d, t]) => <div key={d} className="flex justify-between gap-4 py-2.5"><dt>{d}</dt><dd className="lp-muted text-right">{t}</dd></div>)}
      </dl>
      <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`} target="_blank" rel="noopener noreferrer" className="lp-btn-ghost mt-5 w-full">
        Get directions<span className="sr-only"> (opens in a new tab)</span>
      </a>
    </div>
  );
}

/** Closing call-to-action band. */
export function CtaBand({ title, sub, cta, href = "#book", phone, bg }: { title: string; sub: string; cta: string; href?: string; phone: string; bg?: string }) {
  return (
    <section className="lp-accent-bg relative isolate overflow-hidden py-14 sm:py-20">
      {bg && (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={bg} alt="" aria-hidden loading="lazy" className="absolute inset-0 -z-20 h-full w-full object-cover" />
          <div aria-hidden className="absolute inset-0 -z-10" style={{ background: "var(--accent)", opacity: 0.88 }} />
        </>
      )}
      <Wrap className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
        <div>
          <h2 className="lp-display max-w-xl text-balance text-3xl leading-tight sm:text-5xl">{title}</h2>
          <p className="mt-3 max-w-md opacity-85">{sub}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <a href={href} className="lp-r px-7 py-4 text-center font-semibold" style={{ background: "var(--accent-ink)", color: "var(--accent)" }}>{cta}</a>
          <span className="flex items-center gap-2 font-medium"><Icon name="phone" className="h-5 w-5" />{phone}</span>
        </div>
      </Wrap>
    </section>
  );
}

/** Full footer: about, contact and opening hours. */
export function SiteFooter({ name, blurb, address, phone, hours, soft = false }: { name: string; blurb: string; address: string; phone: string; hours: [string, string][]; soft?: boolean }) {
  return (
    <footer className={`${soft ? "lp-soft" : "lp-dark"} pb-24 pt-14 text-sm md:pb-10`}>
      <Wrap>
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div><p className="lp-display text-2xl">{name}</p><p className="mt-3 max-w-sm leading-relaxed opacity-70">{blurb}</p></div>
          <div><p className="font-semibold">Contact</p><ul className="mt-3 space-y-2 opacity-80"><li>{address}</li><li>{phone}</li></ul></div>
          <div><p className="font-semibold">Opening hours</p><ul className="mt-3 space-y-2 opacity-80">{hours.map(([d, t]) => <li key={d}>{d}: {t}</li>)}</ul></div>
        </div>
        <p className="mt-10 border-t border-current/20 pt-5 opacity-60">© {name}. This is a sample website.</p>
      </Wrap>
    </footer>
  );
}

/** Full-bleed photo behind a section, tinted with the page's dark colour so text stays readable. */
export function PhotoBg({ src, tint = "var(--dark)", opacity = 0.86 }: { src: string; tint?: string; opacity?: number }) {
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="" aria-hidden loading="lazy" className="absolute inset-0 -z-20 h-full w-full object-cover" />
      <div aria-hidden className="absolute inset-0 -z-10" style={{ background: tint, opacity }} />
    </>
  );
}
