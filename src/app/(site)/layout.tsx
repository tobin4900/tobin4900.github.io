import { Geist, Instrument_Serif } from "next/font/google";
import { profileLinks, site } from "@/lib/site";

const body = Geist({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const display = Instrument_Serif({ subsets: ["latin"], weight: "400", variable: "--font-display", display: "swap" });

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.name,
  description: site.description,
  email: site.email,
  telephone: site.whatsappDisplay,
  areaServed: "IN",
  url: site.url,
  ...(profileLinks.length ? { sameAs: profileLinks.map((p) => p.href) } : {}),
};

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${body.variable} ${display.variable} min-h-screen bg-bg font-sans text-fg`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {children}
    </div>
  );
}
