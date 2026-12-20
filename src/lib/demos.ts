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
  { slug: "aura-salon-spa", type: "Salon and spa", name: "Aura Salon & Spa", line: "Services, stylists and appointment requests.", bg: "#fbf3f1", ink: "#3a1f2b", accent: "#b5476b", onAccent: "#ffffff", serif: true },
  { slug: "ironcore-fitness-gym", type: "Gym and fitness", name: "IronCore Fitness", line: "Membership plans, coaches and free trial booking.", bg: "#0f1110", ink: "#f2f2ee", accent: "#ff5a1f", onAccent: "#ffffff", serif: false },
  { slug: "brightpath-coaching", type: "Coaching and tuition", name: "BrightPath Academy", line: "Courses, fees, faculty and demo class booking.", bg: "#f6f7fb", ink: "#14183a", accent: "#3f51d6", onAccent: "#ffffff", serif: false },
  { slug: "coastline-homestay", type: "Hotel or homestay", name: "Coastline Homestay", line: "Rooms, rates and availability requests.", bg: "#f7f3ea", ink: "#14343f", accent: "#0b6e8a", onAccent: "#ffffff", serif: true },
  { slug: "lightframe-photography", type: "Photographer", name: "Lightframe Studio", line: "Packages, process and date enquiries.", bg: "#f2efea", ink: "#141414", accent: "#8a6d3b", onAccent: "#ffffff", serif: true },
  { slug: "keystone-realty", type: "Real estate", name: "Keystone Realty", line: "Listings, services and advisor call-backs.", bg: "#ffffff", ink: "#14213d", accent: "#b4233c", onAccent: "#ffffff", serif: false },
  { slug: "carewell-family-clinic", type: "Doctor or clinic", name: "CareWell Family Clinic", line: "Services, doctors and consultation booking.", bg: "#f6f5fb", ink: "#1f1b3a", accent: "#5b4bb7", onAccent: "#ffffff", serif: true },
  { slug: "nest-pg-hostel", type: "PG and hostel", name: "Nest PG & Hostel", line: "Room types, rent, house rules and visit booking.", bg: "#fffbf2", ink: "#2a2218", accent: "#b45309", onAccent: "#ffffff", serif: false },
];
