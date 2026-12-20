/** Central site configuration. Update values here; nothing else needs to change. */
export const site = {
  name: "Tobin Thomas",
  role: "Websites for local businesses",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com",
  description:
    "Landing page websites for dental clinics, restaurants, repair shops, interior designers, workshops and stores across India. Starting as low as ₹5,000, and negotiable.",
  email: "tobin4900@gmail.com",
  /** International format, digits only (used for wa.me and tel: links). */
  whatsappNumber: "919961698747",
  whatsappDisplay: "+91 99616 98747",
  startingPrice: "₹5,000",
  /** Add a URL to show the profile in the footer and contact section. */
  profiles: { upwork: "", fiverr: "", freelancer: "", linkedin: "", github: "" },
};

const profileLabels: Record<keyof typeof site.profiles, string> = {
  upwork: "Upwork",
  fiverr: "Fiverr",
  freelancer: "Freelancer",
  linkedin: "LinkedIn",
  github: "GitHub",
};

export const profileLinks = (Object.keys(site.profiles) as (keyof typeof site.profiles)[])
  .filter((k) => site.profiles[k])
  .map((k) => ({ key: k, label: profileLabels[k], href: site.profiles[k] }));

export const whatsappUrl = (message?: string) =>
  `https://wa.me/${site.whatsappNumber}${message ? `?text=${encodeURIComponent(message)}` : ""}`;

export const telUrl = `tel:+${site.whatsappNumber}`;

export const mailtoUrl = (subject = "Website enquiry") =>
  `mailto:${site.email}?subject=${encodeURIComponent(subject)}`;
