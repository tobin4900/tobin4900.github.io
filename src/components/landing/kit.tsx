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
      <span>Sample website by Tobin Thomas. The business and its details are fictional.</span>
      <a href="/#contact" className="ml-3 font-medium text-white underline underline-offset-2">Get one for your business</a>
      <a href="/" className="ml-3 text-white/60 hover:text-white">Back to portfolio</a>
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
};

export function Icon({ name, className = "h-5 w-5" }: { name: keyof typeof P; className?: string }) {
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

export function CallLinks({ phone, wa }: { phone: string; wa?: boolean }) {
  return (
    <>
      <a href={`tel:${phone.replace(/\s/g, "")}`} className="lp-btn-ghost"><Icon name="phone" className="h-4 w-4" />Call {phone}</a>
      {wa && <a href="#book" className="lp-btn">Enquire</a>}
    </>
  );
}
