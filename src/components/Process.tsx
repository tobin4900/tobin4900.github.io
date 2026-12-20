import { steps } from "@/lib/content";
import { Heading, Section } from "./section";

export function Process() {
  return (
    <Section id="process">
      <Heading title="How it works" lead="No jargon and no long meetings. You stay in control at every step." />
      <ol className="grid gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-4">
        {steps.map(([t, d], i) => (
          <li key={t} className="border-t border-fg pt-5">
            <span className="font-display text-4xl text-accent">{i + 1}</span>
            <h3 className="mt-3 text-lg font-medium">{t}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{d}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
