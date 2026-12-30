export const nav = [
  { label: "Demos", href: "#demos" },
  { label: "Pricing", href: "#pricing" },
  { label: "How it works", href: "#process" },
  { label: "About", href: "#about" },
] as const;

export const businessTypes = [
  "Dental clinic",
  "Restaurant or cafe",
  "Mobile repair shop",
  "Interior designer",
  "Workshop or garage",
  "Shop or store",
  "Salon or spa",
  "Gym or fitness studio",
  "Coaching or tuition",
  "Hotel or homestay",
  "Photographer",
  "Real estate",
  "PG or hostel",
  "Doctor or clinic",
];
export const OTHER = "Other (write your own)";

export const included = [
  ["Looks right on every phone", "Most of your visitors will be on mobile, so the page is designed for that first."],
  ["Call, WhatsApp and map buttons", "One tap to call, message or get directions. This is what actually brings customers in."],
  ["Enquiry or booking form", "Enquiries reach you by email or WhatsApp, so nothing is missed."],
  ["Findable on Google", "Proper titles, descriptions and local business details so people nearby can find you."],
  ["Fast to load", "Light pages that open quickly even on slow mobile data."],
  ["Your logo, colours and photos", "Built around your brand and your content, not a generic template."],
] as const;

export const steps = [
  ["Meet and share your details", "We talk for 20 to 30 minutes, on a phone call, a video meeting or in person if you are nearby. Tell me about your business, your customers, your services and prices. Then send your logo, photos and any other info on WhatsApp or email."],
  ["See the design", "I build your page with your content in place and send it to you for review."],
  ["Ask for changes", "Tell me what to adjust, as many times as needed, until you are happy with it."],
  ["Go live", "I help with the domain and hosting and publish the site. You can reach me afterwards if anything needs changing."],
] as const;
