import type { TravelRoute } from "@/types/content";

/**
 * TODO(content): keep only routes the business really serves, and rewrite each
 * description in your own words. Add distanceKm / travelTime ONLY after
 * verifying them — they are deliberately left empty here.
 */
export const routes: TravelRoute[] = [
  {
    slug: "dwarka-to-somnath",
    from: "Dwarka",
    to: "Somnath",
    description: [
      "Travel between two of Gujarat's most important pilgrimage towns in a private vehicle. The coastal route passes through Porbandar, so you can add a stop at Kirti Mandir on the way.",
      "Choose a one-way drop or a round trip, and we will plan timing around your darshan.",
    ],
    serviceSlugs: ["outstation-taxi", "tempo-traveller", "tour-packages"],
    vehicleSlugs: ["toyota-glanza", "maruti-ertiga", "innova-crysta", "tempo-traveller-12-seater", "urbania-12-seater"],
    packageSlugs: ["dwarka-somnath-3-days"],
    faqs: [
      { question: "Can I stop at Porbandar on the way?", answer: "Yes. Mention the stop in your enquiry and we will include it in your quotation." },
      { question: "Is a one-way trip possible?", answer: "Yes. Choose one-way in the enquiry form." },
    ],
    price: { mode: "QUOTE" },
    published: true,
  },
  {
    slug: "dwarka-to-jamnagar",
    from: "Dwarka",
    to: "Jamnagar",
    description: [
      "Pickup and drop between Dwarka and Jamnagar — city, railway station or airport.",
      "Share your train or flight timing and we will plan pickup accordingly.",
    ],
    serviceSlugs: ["airport-transfer", "outstation-taxi"],
    vehicleSlugs: ["toyota-glanza", "maruti-ertiga", "innova-crysta", "tempo-traveller-12-seater", "urbania-12-seater"],
    packageSlugs: [],
    faqs: [{ question: "Do you pick up from Jamnagar airport?", answer: "Share your flight details in the enquiry form and we will confirm." }],
    price: { mode: "QUOTE" },
    published: true,
  },
  {
    slug: "dwarka-to-rajkot",
    from: "Dwarka",
    to: "Rajkot",
    description: [
      "Private taxi and Tempo Traveller service between Dwarka and Rajkot for families, groups and business travellers.",
    ],
    serviceSlugs: ["outstation-taxi", "airport-transfer", "corporate-travel"],
    vehicleSlugs: ["toyota-glanza", "maruti-ertiga", "innova-crysta", "tempo-traveller-17-seater", "tempo-traveller-20-seater", "tempo-traveller-25-seater"],
    packageSlugs: [],
    faqs: [{ question: "Can I book a round trip?", answer: "Yes. Choose round trip in the enquiry form and enter your return date." }],
    price: { mode: "QUOTE" },
    published: true,
  },
  {
    slug: "dwarka-to-ahmedabad",
    from: "Dwarka",
    to: "Ahmedabad",
    description: [
      "Long-distance travel between Dwarka and Ahmedabad in a comfortable vehicle with an experienced highway driver.",
    ],
    serviceSlugs: ["outstation-taxi", "tempo-traveller"],
    vehicleSlugs: ["toyota-glanza", "maruti-ertiga", "innova-crysta", "tempo-traveller-12-seater", "urbania-12-seater", "tempo-traveller-17-seater", "tempo-traveller-20-seater", "tempo-traveller-25-seater"],
    packageSlugs: [],
    faqs: [{ question: "Are tolls included?", answer: "Your quotation will state clearly whether tolls and parking are included." }],
    price: { mode: "QUOTE" },
    published: true,
  },
  {
    slug: "dwarka-to-porbandar",
    from: "Dwarka",
    to: "Porbandar",
    description: ["Coastal drive from Dwarka to Porbandar for sightseeing, railway connections or onward travel."],
    serviceSlugs: ["outstation-taxi", "airport-transfer"],
    vehicleSlugs: ["toyota-glanza", "maruti-ertiga", "innova-crysta"],
    packageSlugs: ["dwarka-somnath-3-days"],
    faqs: [],
    price: { mode: "QUOTE" },
    published: true,
  },
];

export const routeName = (r: TravelRoute) => `${r.from} to ${r.to}`;
export const publishedRoutes = () => routes.filter((r) => r.published);
export const getRoute = (slug: string) => routes.find((r) => r.slug === slug && r.published);
