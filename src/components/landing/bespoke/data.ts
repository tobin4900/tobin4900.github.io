import { Bodoni_Moda, Jost, Big_Shoulders, Chivo, Baloo_2, Instrument_Serif, Figtree, Italiana, Red_Hat_Text, Archivo, Newsreader, Atkinson_Hyperlegible, Gabarito } from "next/font/google";
import type { FormField } from "../BookingForm";
import { themeStyle, type IconName } from "../kit";

export type ServiceConfig = {
  name: string;
  logo: IconName;
  tag: string;
  headline: string;
  sub: string;
  cta: string;
  hero: "split" | "center" | "band";
  heroIcon: IconName;
  heroFact?: [string, string];
  phone: string;
  stats: [string, string][];
  highlights: string[];
  servicesTitle: string;
  services: [string, string, string?][];
  listingsTitle?: string;
  listings?: [string, string, string, string?][];
  why: [IconName, string, string][];
  peopleTitle?: string;
  people?: [string, string, string, string?][];
  stepsTitle?: string;
  steps?: [string, string][];
  quotes: [string, string][];
  faq: [string, string][];
  formTitle: string;
  formSub: string;
  formCta: string;
  success: string;
  fields: FormField[];
  address: string;
  hours: [string, string][];
  ctaTitle: string;
  blurb: string;
  footnote?: string;
  /** Use the body font for figures when the display font has unusual numerals. */
  bodyNumerals?: boolean;
  /** Uppercase condensed headline for the band hero (gym style). */
  upper?: boolean;
  navServices?: string;
  /** Photo folder under /photos and file names: first is the hero, the rest form a gallery strip. */
  photos?: { dir: string; files: string[]; alt: string[] };
};


const PHONE = "+91 98XXX XXXXX";
const nameField = { name: "name", label: "Your name" };
const phoneField = { name: "phone", label: "Mobile number", type: "tel" as const };

/* ------------------------------------------------------------------ Salon & spa */
const salonD = Bodoni_Moda({ subsets: ["latin"], display: "swap" });
const salonB = Jost({ subsets: ["latin"], display: "swap" });
export const salonTheme = themeStyle({
  bg: "#fbf3f1", ink: "#3a1f2b", muted: "#7a5a68", accent: "#b5476b", accentInk: "#ffffff",
  soft: "#f3e1e0", line: "#ecd3d3", dark: "#3a1f2b", darkInk: "#fbf3f1", r: "10px",
  fontD: salonD.style.fontFamily, fontB: salonB.style.fontFamily,
});
export const salon: ServiceConfig = {
  photos: { dir: "salon", files: ["a", "b", "c"], alt: ["Bright salon floor with illuminated mirrors and styling chairs", "Styling stations beside large windows", "Shampoo area at the salon"] },
  ctaTitle: "Treat yourself. You have earned it.", blurb: "A calm space for hair, skin and nails in the heart of Bandra.", highlights: ["Open Tuesday to Sunday, 10 AM to 8 PM", "Walk-ins welcome", "Bridal trial included"], heroFact: ["Next free slot", "Today, 5:30 PM"], name: "Aura Salon & Spa", logo: "scissors", tag: "Bandra West, Mumbai", hero: "split", heroIcon: "sparkle", phone: PHONE,
  headline: "Hair, skin and a little time for yourself.",
  sub: "Expert stylists, a calm space and products we trust. Walk in or book a slot that suits you, including evenings and Sundays.",
  cta: "Book appointment",
  stats: [["4.8", "Google rating"], ["9 yrs", "In Bandra"], ["15,000+", "Happy clients"]],
  servicesTitle: "Services and prices",
  services: [
    ["Haircut and styling", "Wash, cut and blow-dry with a senior stylist.", "₹600"],
    ["Hair colour", "Global colour, highlights and balayage.", "from ₹2,500"],
    ["Keratin smoothing", "Frizz-free hair for up to 4 months.", "from ₹5,500"],
    ["Signature facial", "Deep cleanse and glow treatment, 60 minutes.", "₹1,200"],
    ["Manicure and pedicure", "Classic or gel, with a relaxing massage.", "₹900"],
    ["Bridal makeup", "Trial included. Travel to venue available.", "from ₹15,000"],
  ],
  why: [["shield", "Hygiene first", "Sterilised tools and fresh towels for every client."], ["sparkle", "Premium products", "We use professional-grade brands, never diluted."], ["calendar", "Easy rescheduling", "Change your slot on a call or message, no fee."]],
  peopleTitle: "Your stylists", people: [["Neha Kapoor", "Creative director", "14 years in hair design and colour.", "/photos/people/neha.jpg"], ["Meera Joshi", "Colour specialist", "Trained in Mumbai and London.", "/photos/people/meera.jpg"], ["Riya D'Souza", "Skin therapist", "Certified in advanced facials.", "/photos/people/riya.jpg"]],
  quotes: [["The best haircut I have had in years. They really listen.", "Ananya S."], ["Calm, clean and always on time. My monthly ritual now.", "Pooja M."], ["Neha did my bridal look and I got compliments all night.", "Sneha R."]],
  faq: [["Do I need to book?", "Walk-ins are welcome, but booking guarantees your preferred stylist and time."], ["Do you do men's grooming?", "Yes. Haircuts, beard styling, facials and head massage."], ["Can I get a patch test before colouring?", "Yes, and we recommend it. It is free and takes a few minutes."]],
  formTitle: "Book your appointment", formSub: "Pick a service and a day. We will confirm your time on WhatsApp.", formCta: "Request appointment", success: "We will confirm your slot shortly.",
  fields: [nameField, phoneField, { name: "svc", label: "Service", type: "select", options: ["Haircut and styling", "Hair colour", "Keratin smoothing", "Signature facial", "Manicure and pedicure", "Bridal makeup"] }, { name: "date", label: "Preferred date", type: "date" }],
  address: "14, Linking Road, Bandra West, Mumbai 400050", hours: [["Tuesday to Sunday", "10 AM to 8 PM"], ["Monday", "Closed"]],
};

/* ------------------------------------------------------------------------- Gym */
const gymD = Big_Shoulders({ subsets: ["latin"], display: "swap" });
const gymB = Chivo({ subsets: ["latin"], display: "swap" });
export const gymTheme = themeStyle({
  bg: "#0f1110", ink: "#f2f2ee", muted: "#9a9f98", accent: "#ff5a1f", accentInk: "#ffffff",
  soft: "#181b19", line: "#2b2f2c", dark: "#1b1f1c", darkInk: "#f2f2ee", r: "4px", field: "#181b19",
  fontD: gymD.style.fontFamily, fontB: gymB.style.fontFamily,
});
export const gym: ServiceConfig = {
  photos: { dir: "gym", files: ["a", "b", "c"], alt: ["Gym floor with strength machines", "Rows of benches and dumbbells", "Training floor with free weights"] },
  upper: true, ctaTitle: "Your first day is on us.", blurb: "Strength, cardio and classes in the heart of Koregaon Park.", highlights: ["Free trial day", "Open 5 AM to 11 PM", "Certified coaches on the floor"], navServices: "Plans", name: "IronCore Fitness", logo: "dumbbell", tag: "Koregaon Park, Pune", hero: "band", heroIcon: "dumbbell", phone: PHONE,
  headline: "Train hard. Get stronger. Stay consistent.",
  sub: "A fully equipped gym with certified coaches, group classes and a community that keeps you showing up. Your first day is free.",
  cta: "Book a free trial",
  stats: [["5 AM to 11 PM", "Open every day"], ["12+", "Group classes a week"], ["3,000 sq ft", "Training floor"]],
  servicesTitle: "Membership plans",
  services: [
    ["Monthly", "Full gym access and all group classes.", "₹1,800"],
    ["Quarterly", "Three months. Save ₹900.", "₹4,500"],
    ["Half-yearly", "Six months, includes a body assessment.", "₹7,800"],
    ["Annual", "Best value. Includes 2 free personal sessions.", "₹12,000"],
    ["Personal training", "One-to-one coaching with a custom plan.", "from ₹6,000 / mo"],
    ["Couples and family", "Join together and save on every plan.", "Ask us"],
  ],
  why: [["dumbbell", "Quality equipment", "Free weights, machines and a functional training zone."], ["user", "Certified coaches", "Trainers who correct your form and track your progress."], ["clock", "Open early and late", "Train before work or after, 5 AM to 11 PM."]],
  peopleTitle: "Your coaches", people: [["Coach Rahul Deshmukh", "Strength and conditioning", "Certified, 10 years of coaching.", "/photos/people/rahul.jpg"], ["Coach Harpreet Singh", "Weight loss and mobility", "Nutrition certified.", "/photos/people/harpreet.jpg"], ["Coach Vikram Rane", "Functional and HIIT", "Former state-level athlete.", "/photos/people/vikram.jpg"]],
  stepsTitle: "Your first week", steps: [["Free trial day", "Train with us, no payment and no pressure."], ["Fitness assessment", "We measure where you are and what you want to achieve."], ["Your custom plan", "A simple weekly plan you can follow, with a coach to guide you."]],
  quotes: [["I lost 11 kg in five months. The coaches never let me skip.", "Karan P."], ["Clean, never overcrowded and the classes are fun.", "Shruti N."], ["Best value gym in the area, and no hidden charges.", "Aditya J."]],
  faq: [["Is the free trial really free?", "Yes. One full day, all equipment and one class, with no card needed."], ["Can I freeze my membership?", "Yes, up to 30 days on quarterly plans and above."], ["Do you offer student discounts?", "Yes, 10% off with a valid college ID."]],
  formTitle: "Book your free trial", formSub: "Tell us when you want to come in. A coach will meet you at the front desk.", formCta: "Book free trial", success: "You are booked. See you at the gym.",
  fields: [nameField, phoneField, { name: "goal", label: "Your goal", type: "select", options: ["Lose weight", "Build muscle", "General fitness", "Strength for a sport"] }, { name: "date", label: "Preferred date", type: "date" }],
  address: "Lane 6, Koregaon Park, Pune 411001", hours: [["Monday to Saturday", "5 AM to 11 PM"], ["Sunday", "6 AM to 8 PM"]],
};

/* ---------------------------------------------------------------- Coaching centre */
const coachD = Baloo_2({ subsets: ["latin"], display: "swap" });
export const coachTheme = themeStyle({
  bg: "#f6f7fb", ink: "#14183a", muted: "#55597a", accent: "#3f51d6", accentInk: "#ffffff",
  soft: "#e8ebfa", line: "#d9ddf3", dark: "#14183a", darkInk: "#f6f7fb", r: "12px",
  fontD: coachD.style.fontFamily, fontB: coachD.style.fontFamily,
});
export const coach: ServiceConfig = {
  photos: { dir: "coaching", files: ["a", "b", "c"], alt: ["Teacher at the board during a class", "Students attending a coaching class", "Students writing in a classroom"] },
  ctaTitle: "Give your child a stronger start.", blurb: "Small-batch coaching for Classes 8 to 12 in Anna Nagar.", highlights: ["Free demo class", "Maximum 15 students per batch", "Classroom and online"], navServices: "Courses", name: "BrightPath Academy", logo: "cap", tag: "Anna Nagar, Chennai", hero: "center", heroIcon: "cap", phone: PHONE,
  headline: "Small batches. Strong basics. Better marks.",
  sub: "Coaching for Classes 8 to 12 with experienced teachers, weekly tests and doubt-clearing sessions. Attend a free demo class before you decide.",
  cta: "Book a free demo class",
  stats: [["1,200+", "Students taught"], ["15", "Maximum per batch"], ["10 yrs", "Of results"]],
  servicesTitle: "Courses and fees",
  services: [
    ["Class 8 to 10 foundation", "Maths, science and English, CBSE and state board.", "₹2,500 / mo"],
    ["Class 11 and 12 science", "Physics, chemistry, maths and biology.", "₹6,500 / mo"],
    ["Board exam crash course", "60-day revision with mock papers.", "₹8,000"],
    ["Spoken English", "Fluency, grammar and confidence.", "₹1,800 / mo"],
    ["Coding for kids", "Scratch and Python for ages 9 to 14.", "₹2,200 / mo"],
    ["Maths Olympiad", "Problem-solving for competitive exams.", "₹3,000 / mo"],
  ],
  why: [["user", "Maximum 15 per batch", "Every student gets attention and every doubt gets answered."], ["check", "Weekly tests", "Regular tests with feedback, shared with parents."], ["chat", "Parent updates", "Monthly progress reports and a WhatsApp group for each batch."]],
  peopleTitle: "Meet the faculty", people: [["Mr. Suresh Babu", "Mathematics", "M.Sc., 18 years of teaching.", "/photos/people/suresh.jpg"], ["Ms. Lakshmi Iyer", "Physics and chemistry", "M.Sc. B.Ed., 12 years.", "/photos/people/lakshmi.jpg"], ["Mr. Arun Prakash", "English and spoken skills", "MA English, 9 years.", "/photos/people/arun.jpg"]],
  quotes: [["My son's maths marks went from 54 to 88 in one year.", "Parent of a Class 10 student"], ["The weekly tests kept my daughter on track for her boards.", "Parent of a Class 12 student"], ["Teachers are patient and always available for doubts.", "Karthik, Class 11"]],
  faq: [["Is there a demo class?", "Yes, your first class is free. Come and see if it suits your child."], ["What boards do you cover?", "CBSE, ICSE and Tamil Nadu state board."], ["Do you have online classes?", "Yes, live online batches are available for all courses."]],
  formTitle: "Book a free demo class", formSub: "Share your child's class and we will suggest the right batch.", formCta: "Book demo class", success: "We will call you to confirm the demo class.",
  fields: [{ name: "name", label: "Student's name" }, phoneField, { name: "cls", label: "Class", type: "select", options: ["Class 8", "Class 9", "Class 10", "Class 11", "Class 12"] }, { name: "mode", label: "Mode", type: "select", options: ["Classroom", "Online"] }],
  address: "23, 2nd Avenue, Anna Nagar, Chennai 600040", hours: [["Monday to Saturday", "8 AM to 8 PM"], ["Sunday", "Doubt clearing, 9 AM to 1 PM"]],
};

/* ---------------------------------------------------------------------- Homestay */
const stayD = Instrument_Serif({ subsets: ["latin"], weight: "400", display: "swap" });
const stayB = Figtree({ subsets: ["latin"], display: "swap" });
export const stayTheme = themeStyle({
  bg: "#f7f3ea", ink: "#14343f", muted: "#5d7078", accent: "#0b6e8a", accentInk: "#ffffff",
  soft: "#e8e3d3", line: "#d8d1bd", dark: "#14343f", darkInk: "#f7f3ea", r: "8px",
  fontD: stayD.style.fontFamily, fontB: stayB.style.fontFamily,
});
export const stay: ServiceConfig = {
  photos: { dir: "homestay", files: ["a", "b", "c", "d"], alt: ["Sea-view room with a cane sofa and ocean beyond the balcony", "Sunny terrace with loungers, palms and the sea beyond", "Coconut palms leaning over the Kerala backwaters", "Room balcony with sheer curtains and a view of the sea"] },
  ctaTitle: "Your sea-view room is waiting.", blurb: "A family-run homestay two minutes from Varkala beach.", highlights: ["Breakfast included", "Free parking", "Free cancellation up to 5 days before"], heroFact: ["Rooms from", "₹2,800 / night"], navServices: "Rooms", name: "Coastline Homestay", logo: "bed", tag: "Varkala, Kerala", hero: "split", heroIcon: "bed", phone: PHONE,
  headline: "Wake up two minutes from the beach.",
  sub: "A family-run homestay with sea-view rooms, home-cooked Kerala breakfast and hosts who help you plan your stay. Book direct for the best rate.",
  cta: "Check availability",
  stats: [["4.9", "Guest rating"], ["8", "Rooms"], ["2 min", "Walk to the beach"]],
  servicesTitle: "Rooms and rates",
  services: [
    ["Garden room", "Queen bed, AC, private balcony. Sleeps 2.", "₹2,800 / night"],
    ["Sea-view room", "Queen bed, AC, balcony facing the sea. Sleeps 2.", "₹3,800 / night"],
    ["Kerala cottage", "Standalone cottage with sit-out. Sleeps 3.", "₹4,500 / night"],
    ["Family suite", "Two bedrooms, kitchenette. Sleeps 5.", "₹5,500 / night"],
  ],
  why: [["leaf", "Home-cooked breakfast", "Appam, puttu and fresh fruit, included with every stay."], ["truck", "Pickup and drop", "From Varkala station or Trivandrum airport, on request."], ["chat", "Local help", "We arrange cabs, yoga classes, boat rides and day trips."]],
  quotes: [["Felt like staying with family. Breakfast was the highlight.", "Meera and Arun, Bengaluru"], ["Spotless room, sea view and the hosts were wonderful.", "Daniel, Germany"], ["Easy booking and they even arranged our airport pickup.", "Fatima K., Dubai"]],
  faq: [["What are the check-in and check-out times?", "Check-in is from 12 noon and check-out is by 11 AM. Early check-in is possible if the room is free."], ["Is breakfast included?", "Yes, a Kerala breakfast is included for all guests."], ["What is your cancellation policy?", "Free cancellation up to 5 days before arrival."], ["Is parking available?", "Yes, free parking for cars and bikes."]],
  formTitle: "Check availability", formSub: "Send your dates and we will reply with availability and the best rate.", formCta: "Request dates", success: "We will reply with availability shortly.",
  fields: [nameField, phoneField, { name: "date", label: "Check-in date", type: "date" }, { name: "guests", label: "Guests", type: "select", options: ["1 to 2", "3", "4 to 5"] }],
  address: "Cliff Road, Varkala, Kerala 695141", hours: [["Reception", "7 AM to 10 PM"], ["Check-in", "From 12 noon"], ["Check-out", "By 11 AM"]],
};

/* -------------------------------------------------------------------- Photographer */
const photoD = Italiana({ subsets: ["latin"], weight: "400", display: "swap" });
const photoB = Red_Hat_Text({ subsets: ["latin"], display: "swap" });
export const photoTheme = themeStyle({
  bg: "#f2efea", ink: "#141414", muted: "#6a655e", accent: "#8a6d3b", accentInk: "#ffffff",
  soft: "#e7e2da", line: "#d6cfc4", dark: "#141414", darkInk: "#f2efea", r: "16px", field: "#faf8f5",
  fontD: photoD.style.fontFamily, fontB: photoB.style.fontFamily,
});
export const photo: ServiceConfig = {
  photos: { dir: "photographer", files: ["a", "b", "c", "d"], alt: ["Bride and groom in traditional wedding wear at dusk", "Couple portrait in warm light", "Bride in a candle-lit evening setting", "Close-up wedding portrait with flowers"] },
  bodyNumerals: true, ctaTitle: "Let us tell your story.", blurb: "Wedding and portrait photography across India.", highlights: ["Private online gallery", "Edited photos in 3 weeks", "We travel across India"], navServices: "Packages", name: "Lightframe Studio", logo: "camera", tag: "Weddings and portraits · Jaipur", hero: "center", heroIcon: "camera", phone: PHONE,
  headline: "Photographs you will want to look at for years.",
  sub: "Candid wedding stories, relaxed portraits and honest family sessions. We travel across India.",
  cta: "Check my date",
  stats: [["400+", "Weddings shot"], ["8 yrs", "Experience"], ["3 weeks", "Delivery"]],
  servicesTitle: "Packages",
  services: [
    ["Pre-wedding shoot", "Half-day, one location, 40 edited photos.", "₹25,000"],
    ["Wedding, one day", "Two photographers, one videographer, album.", "₹75,000"],
    ["Wedding, two days", "Full coverage of two events, film and album.", "₹1,25,000"],
    ["Portrait or family", "One-hour session, 20 edited photos.", "₹6,000"],
    ["Maternity and newborn", "Studio or at home, props included.", "₹12,000"],
    ["Product photography", "Clean shots for your shop or catalogue.", "from ₹8,000"],
  ],
  why: [["camera", "Candid, not stiff", "We guide gently, then step back and capture real moments."], ["clock", "Delivered on time", "Edited photos in 3 weeks, with a private online gallery."], ["shield", "Backed up twice", "Every shoot is stored on two drives until delivery."]],
  stepsTitle: "How it works", steps: [["Share your date", "Tell us the date, venue and what you have in mind."], ["Confirm with a booking amount", "We lock your date and plan the shoot together."], ["Receive your story", "A private gallery, prints and an album you will treasure."]],
  quotes: [["They captured moments we did not even know happened.", "Aarti and Nikhil"], ["Calm, professional and so easy to be around.", "Priyanka D."], ["Our family portraits are on every wall in our house now.", "The Mehta family"]],
  faq: [["How do I book my date?", "A 30% booking amount confirms your date. The rest is due before the event."], ["Do you travel?", "Yes, across India. Travel and stay are charged at actuals."], ["Can I see a full wedding gallery?", "Yes. We share complete galleries on request."]],
  formTitle: "Check if your date is free", formSub: "Tell us about your event and we will reply within a day.", formCta: "Send enquiry", success: "Thank you. We will reply within a day.",
  fields: [nameField, phoneField, { name: "event", label: "Event", type: "select", options: ["Wedding", "Pre-wedding", "Portrait or family", "Maternity or newborn", "Product shoot"] }, { name: "date", label: "Event date", type: "date" }],
  address: "Studio 3, C-Scheme, Jaipur 302001", hours: [["Studio visits", "By appointment"], ["Phone and WhatsApp", "10 AM to 8 PM"]],
};

/* ---------------------------------------------------------------------- Real estate */
const realD = Archivo({ subsets: ["latin"], display: "swap" });
const realB = Archivo({ subsets: ["latin"], display: "swap" });
export const realTheme = themeStyle({
  bg: "#ffffff", ink: "#14213d", muted: "#566178", accent: "#b4233c", accentInk: "#ffffff",
  soft: "#f1f3f8", line: "#dde1ec", dark: "#14213d", darkInk: "#ffffff", r: "6px",
  fontD: realD.style.fontFamily, fontB: realB.style.fontFamily,
});
export const real: ServiceConfig = {
  photos: { dir: "realty", files: ["a", "c"], alt: ["Apartment blocks under a blue sky", "Residential apartment complex surrounded by trees"] },
  ctaTitle: "Find the right home with the right people.", blurb: "Verified properties and honest advice in Gurugram.", highlights: ["Verified listings only", "No hidden brokerage", "Site visits on any day"], navServices: "Services", name: "Keystone Realty", logo: "building", tag: "Sector 56, Gurugram", hero: "band", heroIcon: "building", phone: PHONE,
  headline: "Buy, sell or rent with people you can trust.",
  sub: "Verified listings, clear paperwork and honest advice. We handle site visits, negotiation and registration from start to finish.",
  cta: "Talk to an advisor",
  stats: [["600+", "Families settled"], ["12 yrs", "In Gurugram"], ["0", "Hidden charges"]],
  servicesTitle: "How we help",
  services: [["Buy a home", "Shortlisted, verified properties that match your budget."], ["Sell your property", "Right pricing, wide reach and genuine buyers only."], ["Rent and lease", "Quality tenants, rent agreements and police verification."], ["Home loan help", "We work with leading banks to get you the best rate."], ["Legal and registration", "Title checks and documentation handled end to end."], ["NRI services", "Buy, manage or sell from anywhere in the world."]],
  listingsTitle: "Featured properties",
  listings: [["3 BHK apartment, Sector 56", "1,650 sq ft · Ready to move · Gated society", "₹1.45 Cr", "/photos/realty/l1.jpg"], ["2 BHK apartment, Sector 82", "1,150 sq ft · Under construction · Possession 2027", "₹82 Lakh", "/photos/realty/l2.jpg"], ["4 BHK villa, Sohna Road", "3,200 sq ft · Private garden · Gated community", "₹3.2 Cr", "/photos/realty/l3.jpg"]],
  why: [["shield", "Verified listings", "Every property is checked for title and approvals before we list it."], ["check", "Transparent fees", "A clear brokerage agreed upfront, with no hidden charges."], ["user", "One advisor for you", "A single point of contact from first visit to registration."]],
  quotes: [["They found us a flat within our budget in two weeks.", "Rohit and Divya"], ["The paperwork was handled perfectly. No stress at all.", "Mr. Kapoor"], ["Rented my flat to a great tenant within a week.", "Anita V., NRI owner"]],
  faq: [["What is your brokerage?", "It is agreed in writing before you see any property. There are no hidden charges."], ["Can you help with a home loan?", "Yes. We assist with documentation and compare offers from major banks."], ["Do you help NRIs?", "Yes. We handle visits, documents and property management on your behalf."]],
  formTitle: "Talk to an advisor", formSub: "Tell us what you are looking for and we will call you back the same day.", formCta: "Request a call back", success: "An advisor will call you today.",
  fields: [nameField, phoneField, { name: "need", label: "I want to", type: "select", options: ["Buy a property", "Sell a property", "Rent a property", "Get a home loan"] }, { name: "budget", label: "Budget", type: "select", options: ["Under ₹50 Lakh", "₹50 Lakh to ₹1 Cr", "₹1 Cr to ₹2 Cr", "Above ₹2 Cr"] }],
  address: "Office 12, Golf Course Road, Sector 56, Gurugram 122011", hours: [["Monday to Saturday", "10 AM to 7 PM"], ["Sunday", "By appointment"]],
};

/* ------------------------------------------------------------------------- Clinic */
const clinicD = Newsreader({ subsets: ["latin"], display: "swap" });
const clinicB = Atkinson_Hyperlegible({ subsets: ["latin"], weight: ["400", "700"], display: "swap" });
export const clinicTheme = themeStyle({
  bg: "#f6f5fb", ink: "#1f1b3a", muted: "#5c5878", accent: "#5b4bb7", accentInk: "#ffffff",
  soft: "#e9e6f6", line: "#dad6ec", dark: "#1f1b3a", darkInk: "#f6f5fb", r: "10px",
  fontD: clinicD.style.fontFamily, fontB: clinicB.style.fontFamily,
});
export const clinic: ServiceConfig = {
  photos: { dir: "clinic", files: ["a", "b", "c"], alt: ["Doctor examining a young patient", "Doctor consulting with a family", "Doctor listening to a child with a stethoscope"] },
  ctaTitle: "Your family's health, in good hands.", blurb: "Trusted family healthcare in Pattom, Thiruvananthapuram.", highlights: ["Same-day appointments", "Cashless insurance accepted", "Lab tests on site"], heroFact: ["Next available", "Today, 6:00 PM"], name: "CareWell Family Clinic", logo: "heart", tag: "Pattom, Thiruvananthapuram", hero: "split", heroIcon: "heart", phone: PHONE,
  headline: "Caring doctors for every member of your family.",
  sub: "General medicine, child care, women's health and diabetes care under one roof. Short waits, clear explanations and fair fees.",
  cta: "Book consultation",
  stats: [["20,000+", "Patients treated"], ["15 yrs", "Of care"], ["Same day", "Appointments"]],
  servicesTitle: "Our services",
  services: [["General consultation", "Fever, infections and everyday health concerns.", "₹400"], ["Full health check-up", "Blood tests, ECG and doctor review.", "₹1,500"], ["Diabetes and BP care", "Regular monitoring and long-term management.", "₹600"], ["Child care and vaccination", "Growth checks and the complete vaccine schedule.", "from ₹300"], ["Women's health", "Consultation, antenatal care and screening.", "₹600"], ["Lab tests at the clinic", "Blood and urine tests with reports the same day.", "From ₹150"]],
  why: [["clock", "Short waiting times", "Book a slot and be seen on time, not after a long queue."], ["shield", "Clear explanations", "Your doctor explains the diagnosis and treatment in plain language."], ["calendar", "Reminders and records", "Follow-up reminders and your reports kept safe for easy access."]],
  peopleTitle: "Our doctors", people: [["Dr. Rajesh Menon", "General physician", "MBBS, MD, 18 years of practice.", "/photos/people/rajesh.jpg"], ["Dr. Arjun Nair", "Paediatrician", "MBBS, DCH, 12 years of practice.", "/photos/people/arjun.jpg"], ["Dr. Sheela Thomas", "Gynaecologist", "MBBS, MS, 15 years of practice.", "/photos/people/sheela.jpg"]],
  quotes: [["Dr. Menon listened to everything and explained my reports clearly.", "Suresh K."], ["Very patient with my toddler. The whole clinic is child-friendly.", "Divya R."], ["No long waits and the staff are polite and helpful.", "Mrs. Joseph"]],
  faq: [["Do I need an appointment?", "Appointments are recommended, but we also see walk-in patients."], ["Do you accept health insurance?", "Yes, we are empanelled with major insurers for cashless claims."], ["What if it is an emergency?", "Please call 108 or go to the nearest hospital. We are a clinic, not an emergency centre."]],
  formTitle: "Book a consultation", formSub: "Choose a doctor and a day. We will confirm your time slot by call or message.", formCta: "Request appointment", success: "We will confirm your appointment shortly.",
  fields: [nameField, phoneField, { name: "doc", label: "Doctor", type: "select", options: ["General physician", "Paediatrician", "Gynaecologist", "Not sure"] }, { name: "date", label: "Preferred date", type: "date" }],
  address: "TC 14/221, Pattom, Thiruvananthapuram 695004", hours: [["Monday to Saturday", "9 AM to 1 PM, 4 PM to 8 PM"], ["Sunday", "10 AM to 1 PM"]],
  footnote: "For emergencies, call 108.",
};

/* ------------------------------------------------------------------ PG and hostel */
const pgD = Gabarito({ subsets: ["latin"], display: "swap" });
export const pgTheme = themeStyle({
  bg: "#fffbf2", ink: "#2a2218", muted: "#6e6454", accent: "#b45309", accentInk: "#ffffff",
  soft: "#f6ead3", line: "#ecdcbd", dark: "#2a2218", darkInk: "#fffbf2", r: "12px",
  fontD: pgD.style.fontFamily, fontB: pgD.style.fontFamily,
});
export const pg: ServiceConfig = {
  photos: { dir: "pg", files: ["a", "b"], alt: ["Bright shared room with wooden bunk beds", "Guest arriving at a hostel room with bunk beds"] },
  navServices: "Rooms", name: "Nest PG & Hostel", logo: "home", tag: "Koramangala, Bengaluru", hero: "split", heroIcon: "home", heroFact: ["Beds available", "6 this week"], phone: PHONE,
  headline: "A safe, comfortable home away from home.",
  sub: "Fully furnished rooms with meals, WiFi and housekeeping, close to tech parks and colleges. Pay monthly with a simple, refundable deposit.",
  cta: "Book a visit",
  highlights: ["Meals, WiFi and laundry included", "Separate wings for men and women", "Flexible monthly stay"],
  ctaTitle: "Find your place in the city.", blurb: "Comfortable PG accommodation in the heart of Koramangala.",
  stats: [["250+", "Residents"], ["24/7", "Security"], ["5 min", "To the main road"]],
  servicesTitle: "Rooms and rent",
  services: [
    ["Single occupancy", "Private room with attached bathroom and a study desk.", "₹14,000 / month"],
    ["Double sharing", "Two beds, wardrobes and study tables.", "₹9,000 / month"],
    ["Triple sharing", "Spacious room and the best value for money.", "₹7,000 / month"],
    ["Ladies wing", "Biometric entry and a lady warden on every floor.", "from ₹8,000 / month"],
    ["Short stay", "Weekly or fortnightly, fully furnished.", "₹700 / night"],
    ["Everything included", "Breakfast, dinner, WiFi, laundry and housekeeping.", "Included"],
  ],
  why: [["shield", "Safe and secure", "CCTV, biometric entry and a resident warden round the clock."], ["leaf", "Home-style food", "Veg and non-veg menus, cooked fresh every day."], ["clock", "Move in the same day", "Visit in the morning and move in by the evening."]],
  stepsTitle: "How to move in", steps: [["Visit or video tour", "See the rooms in person or on a video call."], ["Choose your bed", "Pay one month's rent as booking amount and deposit."], ["Move in", "Sign a simple agreement and get your keys the same day."]],
  quotes: [["Clean rooms, good food and I feel safe coming home late.", "Ananya, software engineer"], ["Best PG I have stayed in. The warden actually listens.", "Rohit, MBA student"], ["Great value and a short walk from my office.", "Sana, designer"]],
  faq: [["What is the deposit?", "One month's rent, fully refundable when you leave."], ["Are visitors allowed?", "Visitors are welcome in the common area until 8 PM."], ["What are the food timings?", "Breakfast 7 to 9:30 AM and dinner 8 to 10 PM. Tiffin can be packed on request."], ["Is there a lock-in period?", "No. We only ask for 15 days' notice before you leave."]],
  formTitle: "Book a visit", formSub: "Tell us when you would like to visit. We will confirm the time and show you around.", formCta: "Request visit", success: "We will confirm your visit shortly.",
  fields: [nameField, phoneField, { name: "room", label: "Room type", type: "select", options: ["Single occupancy", "Double sharing", "Triple sharing", "Ladies wing", "Short stay"] }, { name: "date", label: "Preferred visit date", type: "date" }],
  address: "27, 5th Cross, Koramangala 4th Block, Bengaluru 560034", hours: [["Visits", "Every day, 9 AM to 8 PM"], ["Reception", "24 hours"]],
};
