import { Section } from "./section";

export function About() {
  return (
    <Section id="about">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <h2 className="font-display text-4xl leading-[1.05] tracking-tight text-balance sm:text-5xl">
          You deal directly with the person building your site.
        </h2>
        <div className="space-y-5 text-base leading-relaxed text-muted sm:text-lg">
          <p>
            I am Tobin, a software engineer. By day I build backend systems and AI tools for enterprise clients at
            GapBlue Software Labs. On the side, I make websites for small businesses that need a proper online presence
            without agency prices.
          </p>
          <p>
            There is no account manager in between. You message me, I reply, and I make the changes myself. I work with
            clients across India and keep things simple: clear scope, a fair price and a site you are proud to share.
          </p>
          <p className="text-sm text-subtle">B.Tech in Computer Science and Engineering, 2021 to 2025.</p>
        </div>
      </div>
    </Section>
  );
}
