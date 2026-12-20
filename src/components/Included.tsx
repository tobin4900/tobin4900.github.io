import { included } from "@/lib/content";
import { Heading, Section } from "./section";

export function Included() {
  return (
    <Section id="included">
      <Heading title="What every website includes" />
      <dl className="grid gap-x-12 sm:grid-cols-2">
        {included.map(([t, d]) => (
          <div key={t} className="border-t border-border py-6">
            <dt className="text-lg font-medium">{t}</dt>
            <dd className="mt-1.5 text-muted">{d}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
