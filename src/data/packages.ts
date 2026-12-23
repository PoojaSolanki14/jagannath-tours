import type { TourPackage } from "@/types/content";

/**
 * TODO(content): these are SAMPLE packages built around well-known places near
 * Dwarka so the pages can be reviewed. Replace names, day plans, inclusions,
 * exclusions and price modes with the business's real packages before launch.
 */
export const packages: TourPackage[] = [
  {
    slug: "dwarka-darshan-1-day",
    credit: {
      text: "Soulful sunshine (cropped)",
      source: "https://commons.wikimedia.org/wiki/File:Samudra_Narayan_Temple_in_Dwarka,_Gomti_Sangam_Ghat.jpg",
      licence: "CC BY-SA 4.0",
      licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    },
    name: "Dwarka Darshan — 1 Day",
    destination: "Dwarka",
    durationDays: 1,
    durationNights: 0,
    places: ["Gomti Ghat", "Rukmini Devi Temple", "Nageshwar Jyotirlinga", "Bet Dwarka"],
    summary:
      "A one-day circuit of Dwarka's most visited temples, timed around darshan, with a comfortable vehicle and driver.",
    itinerary: [
      {
        day: 1,
        title: "Dwarka temple circuit",
        description:
          "Morning visit to Gomti Ghat. Continue to Nageshwar Jyotirlinga and Bet Dwarka (by vehicle over the Sudarshan Setu bridge), then Rukmini Devi Temple on the way back. Drop at your hotel.",
      },
    ],
    inclusions: ["Vehicle with driver for the day", "Fuel, tolls and parking", "Pickup and drop within Dwarka"],
    exclusions: ["Hotel stay", "Entry fees and donations", "Meals", "Anything not listed in inclusions"],
    importantInfo: [
      "Temple timings can change on festival days — plan is adjusted accordingly.",
      "Dress modestly for temple visits.",
      "TODO(content): add your own terms for this package.",
    ],
    vehicleSlugs: ["toyota-glanza", "maruti-ertiga", "innova-crysta", "tempo-traveller-12-seater", "urbania-12-seater"],
    price: { mode: "QUOTE" },
    featured: true,
    published: true,
  },
  {
    slug: "dwarka-somnath-3-days",
    name: "Dwarka & Somnath — 3 Days",
    destination: "Dwarka & Somnath",
    durationDays: 3,
    durationNights: 2,
    places: ["Bet Dwarka", "Nageshwar Jyotirlinga", "Porbandar (Kirti Mandir)", "Somnath Temple"],
    summary:
      "Two Jyotirlingas and the land of Krishna — Dwarka, Bet Dwarka, Nageshwar, Porbandar and Somnath in three days.",
    itinerary: [
      {
        day: 1,
        title: "Arrival and Dwarka darshan",
        description: "Pickup and check-in. Evening aarti at Gomti Ghat.",
      },
      {
        day: 2,
        title: "Nageshwar and Bet Dwarka",
        description:
          "Visit Nageshwar Jyotirlinga, Rukmini Devi Temple and Bet Dwarka. Return to Dwarka for the night.",
      },
      {
        day: 3,
        title: "Porbandar and Somnath",
        description:
          "Drive along the coast via Porbandar (Kirti Mandir) to Somnath. Darshan at Somnath Temple, then drop as planned.",
      },
    ],
    inclusions: ["Vehicle with driver for 3 days", "Fuel, tolls and parking", "Driver allowance"],
    exclusions: ["Hotel stay (can be arranged on request)", "Meals", "Entry tickets", "Personal expenses"],
    importantInfo: [
      "Hotels are not included in the package price, but can be arranged on request.",
      "TODO(content): add your own terms for this package.",
    ],
    vehicleSlugs: ["innova-crysta", "tempo-traveller-12-seater", "urbania-12-seater", "tempo-traveller-17-seater", "tempo-traveller-20-seater", "tempo-traveller-25-seater"],
    price: { mode: "QUOTE" },
    featured: true,
    published: true,
  },
  {
    slug: "dwarka-shivrajpur-2-days",
    name: "Dwarka & Shivrajpur Beach — 2 Days",
    destination: "Dwarka",
    durationDays: 2,
    durationNights: 1,
    places: ["Shivrajpur Beach", "Bet Dwarka", "Nageshwar Jyotirlinga", "Sunset Point"],
    summary: "Temple darshan plus time at Shivrajpur's Blue Flag beach — an easy two-day plan for families.",
    itinerary: [
      {
        day: 1,
        title: "Dwarka and Shivrajpur",
        description:
          "Morning at Gomti Ghat, then an afternoon at Shivrajpur Beach. Sunset point in the evening.",
      },
      {
        day: 2,
        title: "Nageshwar and Bet Dwarka",
        description: "Nageshwar Jyotirlinga and Bet Dwarka, then drop at your hotel, station or onward point.",
      },
    ],
    inclusions: ["Vehicle with driver for 2 days", "Fuel, tolls and parking", "Driver allowance"],
    exclusions: ["Hotel stay", "Meals", "Water-sport and entry tickets", "Personal expenses"],
    importantInfo: ["Beach activities depend on weather and sea conditions.", "TODO(content): add your own terms."],
    vehicleSlugs: ["toyota-glanza", "maruti-ertiga", "innova-crysta", "tempo-traveller-12-seater", "urbania-12-seater"],
    price: { mode: "QUOTE" },
    featured: true,
    published: true,
  },
  {
    slug: "saurashtra-pilgrimage-5-days",
    credit: {
      text: "VasuVR (cropped)",
      source: "https://commons.wikimedia.org/wiki/File:Guj21_Girnar_Ropeway_view_Jain_temples_Bhavnath.jpg",
      licence: "CC BY-SA 4.0",
      licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    },
    name: "Saurashtra Pilgrimage — 5 Days",
    destination: "Saurashtra",
    durationDays: 5,
    durationNights: 4,
    places: ["Dwarka", "Bet Dwarka", "Nageshwar", "Porbandar", "Somnath", "Junagadh"],
    summary:
      "A longer circuit through Saurashtra's major pilgrimage towns at a relaxed pace. TODO(content): confirm route and days.",
    itinerary: [
      { day: 1, title: "Arrive in Dwarka", description: "Pickup, check-in and evening aarti at Gomti Ghat." },
      { day: 2, title: "Dwarka circuit", description: "Nageshwar, Rukmini Devi Temple and Bet Dwarka." },
      { day: 3, title: "Porbandar to Somnath", description: "Kirti Mandir in Porbandar, then on to Somnath." },
      { day: 4, title: "Somnath", description: "Morning darshan, Triveni Sangam and Bhalka Tirth." },
      { day: 5, title: "Junagadh and departure", description: "Visit Junagadh, then drop as planned." },
    ],
    inclusions: ["Vehicle with driver for 5 days", "Fuel, tolls and parking", "Driver allowance"],
    exclusions: ["Hotel stay", "Meals", "Entry tickets", "Personal expenses"],
    importantInfo: ["Plan can be shortened or extended.", "TODO(content): add your own terms."],
    vehicleSlugs: ["innova-crysta", "tempo-traveller-12-seater", "urbania-12-seater", "tempo-traveller-17-seater", "tempo-traveller-20-seater", "tempo-traveller-25-seater"],
    price: { mode: "QUOTE" },
    featured: false,
    published: true,
  },
];

export const publishedPackages = () =>
  packages.filter((p) => p.published).sort((a, b) => Number(b.featured) - Number(a.featured));
export const getPackage = (slug: string) => packages.find((p) => p.slug === slug && p.published);
export const getPackages = (slugs: string[]) =>
  slugs.map((s) => getPackage(s)).filter((p): p is TourPackage => Boolean(p));
