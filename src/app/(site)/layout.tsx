import { Hanken_Grotesk, Young_Serif } from "next/font/google";
import { profileLinks, site } from "@/lib/site";

const body = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const display = Young_Serif({ subsets: ["latin"], weight: "400", variable: "--font-display", display: "swap" });

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": `${site.url}/#website`, url: site.url, name: `${site.name}, ${site.role}`, inLanguage: "en-IN" },
    {
      "@type": "ProfessionalService",
      "@id": `${site.url}/#service`,
      name: `${site.name}, ${site.role}`,
      description: site.description,
      email: site.email,
      telephone: "+919961698747",
      url: site.url,
      areaServed: { "@type": "Country", name: "India" },
      priceRange: "₹5,000+",
      currenciesAccepted: "INR",
      knowsAbout: ["Landing page design", "Small business websites", "Local SEO"],
      makesOffer: {
        "@type": "Offer",
        name: "Landing page website for a local business",
        priceCurrency: "INR",
        price: "5000",
        priceSpecification: { "@type": "PriceSpecification", priceCurrency: "INR", minPrice: 5000 },
        description: "Starting price. Negotiable based on your needs.",
      },
      ...(profileLinks.length ? { sameAs: profileLinks.map((p) => p.href) } : {}),
    },
  ],
};

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${body.variable} ${display.variable} min-h-screen bg-bg font-sans text-fg`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {children}
    </div>
  );
}
