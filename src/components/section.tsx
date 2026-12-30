import type { ReactNode } from "react";

export function Section({ id, children, className = "" }: { id?: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} className={`border-t border-border py-16 sm:py-24 ${className}`}>
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">{children}</div>
    </section>
  );
}

export function Heading({ title, lead, dark = false }: { title: string; lead?: string; dark?: boolean }) {
  return (
    <div className="mb-10 max-w-2xl sm:mb-14">
      <h2 className="font-display text-4xl leading-[1.05] tracking-tight text-balance sm:text-5xl">{title}</h2>
      {lead && <p className={`mt-4 text-pretty text-base leading-relaxed sm:text-lg ${dark ? "text-bg/70" : "text-muted"}`}>{lead}</p>}
    </div>
  );
}
