/**
 * Public address of the site, used in the sitemap, robots.txt and share links.
 * NEXT_PUBLIC_SITE_URL wins; without it, Vercel's own production address is
 * used, and localhost only on a laptop.
 */
const vercelHost = process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL;
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (vercelHost ? `https://${vercelHost}` : "http://localhost:3000");

/**
 * Business details used across the whole site. Change the phone, WhatsApp
 * number, email, address, hours, map and social links here (or set the
 * NEXT_PUBLIC_* variables in .env). Enquiry forms send their message to the
 * WhatsApp number below.
 */
export const site = {
  name: "Jagannath Tours & Travels",
  shortName: "Jagannath Tours",
  tagline: "Your Journey, Our Responsibility",
  description:
    "Tempo Traveller hire, Dwarka tour packages, airport pickup & drop, outstation taxi and corporate travel from Dwarka, Gujarat.",
  url: siteUrl,
  locale: "en_IN",

  // contact details — the main number is also the WhatsApp number
  phone: process.env.NEXT_PUBLIC_PHONE || "+91 70160 90496",
  /** owners, shown next to their numbers: phoneName goes with phone, phone2Name with phone2 */
  phoneName: "Ashishbhai Pandya",
  phone2Name: "Jay Pandya",
  /** second number (leave "" to hide it) */
  phone2: process.env.NEXT_PUBLIC_PHONE_2 ?? "+91 92270 78679",
  /** digits only, with country code, no plus sign — used for wa.me links */
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP || "917016090496",
  email: process.env.NEXT_PUBLIC_EMAIL || "jagannathtoursandtravels8829@gmail.com",
  address: {
    street: "Opp. ICICI Bank, Bhadrakali Road",
    city: "Dwarka",
    region: "Gujarat",
    postalCode: "361335",
    country: "IN",
  },
  /** advance needed to confirm a booking, in percent; shown across the site */
  advancePercent: 50,
  /** how many days before the trip a customer must ask to change the date */
  dateChangeDays: 2,
  hours: "24x7 support — open all days",
  /** Google Maps embed URL for the contact page — replace with the exact office pin */
  mapEmbed:
    "https://www.google.com/maps?q=ICICI+Bank,+Bhadrakali+Road,+Dwarka,+Gujarat+361335&output=embed",
  social: {
    instagram: "", // TODO(content)
    facebook: "", // TODO(content)
  },
} as const;


export type NavItem = { label: string; href: string; children?: NavItem[] };

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "Tempo Traveller", href: "/services/tempo-traveller" },
      { label: "Tour Packages", href: "/services/tour-packages" },
      { label: "Airport Pickup & Drop", href: "/services/airport-transfer" },
      { label: "Outstation Taxi", href: "/services/outstation-taxi" },
      { label: "Corporate Travel", href: "/services/corporate-travel" },
    ],
  },
  { label: "Tour Packages", href: "/packages" },
  { label: "Vehicles", href: "/vehicles" },
  { label: "Routes", href: "/routes" },
  { label: "Contact", href: "/contact-us" },
];

export const footerLinks = {
  quick: [
    { label: "About Us", href: "/about-us" },
    { label: "Vehicles", href: "/vehicles" },
    { label: "Tour Packages", href: "/packages" },
    { label: "Routes", href: "/routes" },
    { label: "Gallery", href: "/gallery" },
    { label: "Testimonials", href: "/testimonials" },
    { label: "FAQ", href: "/faq" },
    { label: "Contact Us", href: "/contact-us" },
  ],
  policies: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Conditions", href: "/terms-and-conditions" },
    { label: "Cancellation Policy", href: "/cancellation-policy" },
  ],
};
