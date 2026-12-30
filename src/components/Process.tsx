import { steps } from "@/lib/content";
import { Heading, Section } from "./section";

export function Process() {
  return (
    <Section id="process">
      <Heading title="How it works" lead="A short meeting to understand your business, then simple steps. You stay in control throughout." />
      <ol className="relative grid gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-4">
        <span aria-hidden className="absolute left-5 right-5 top-5 hidden border-t border-dashed border-border-strong lg:block" />
        {steps.map(([t, d], i) => (
          <li key={t} className="relative">
            <span className="relative grid h-10 w-10 place-items-center rounded-full bg-fg font-display text-lg text-bg">{i + 1}</span>
            <h3 className="mt-5 text-lg font-medium">{t}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{d}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
