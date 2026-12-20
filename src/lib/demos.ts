/** Sample (fictional) businesses. Each opens as a standalone landing page at /demo/[slug]. */
export type Demo = {
  slug: string;
  type: string;
  name: string;
  line: string;
  bg: string;
  ink: string;
  accent: string;
  onAccent: string;
  /** CSS font-family hint for the thumbnail title only. */
  serif: boolean;
};

export const demos: Demo[] = [
  { slug: "smilecare-dental", type: "Dental clinic", name: "SmileCare Dental", line: "Appointments, treatments, doctors and reviews.", bg: "#e8f3f1", ink: "#0d2b2a", accent: "#0f6b66", onAccent: "#ffffff", serif: true },
  { slug: "spice-route-restaurant", type: "Restaurant", name: "Spice Route", line: "Menu, table reservations and opening hours.", bg: "#1d1411", ink: "#f3e6d0", accent: "#c9973f", onAccent: "#1b1306", serif: true },
  { slug: "quickfix-mobile-repair", type: "Mobile repair shop", name: "QuickFix Mobiles", line: "Price checker, warranty and walk-in booking.", bg: "#ffffff", ink: "#0b1220", accent: "#1d4ed8", onAccent: "#ffffff", serif: false },
  { slug: "urban-nest-interiors", type: "Interior designer", name: "Urban Nest Interiors", line: "Portfolio, packages and consultation requests.", bg: "#efe7da", ink: "#2a211a", accent: "#a64b2a", onAccent: "#ffffff", serif: true },
  { slug: "metro-auto-workshop", type: "Car workshop", name: "Metro Auto Workshop", line: "Service packages, checklist and slot booking.", bg: "#17171a", ink: "#f4f4f0", accent: "#f5b800", onAccent: "#1b1306", serif: false },
  { slug: "fresh-basket-store", type: "Grocery store", name: "Fresh Basket", line: "Categories, offers and ordering on WhatsApp.", bg: "#f3f6e9", ink: "#17361f", accent: "#2f7d32", onAccent: "#ffffff", serif: false },
];
