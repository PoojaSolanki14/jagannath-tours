import type { Vehicle } from "@/types/content";

/**
 * The company's fleet. All prices are "Request a Quote" until real prices are added.
 * Photos: upload them to public/images/vehicles/<slug>/ (see PHOTOS-GUIDE.md); a drawing shows until then.
 */
export const vehicles: Vehicle[] = [
  {
    slug: "urbania-12-seater",
    name: "Force Urbania (12 Seater)",
    category: "Van",
    seats: 12,
    ac: true,
    luggage: "[placeholder] luggage space",
    facilities: ["Air conditioning", "Driver included"],
    description: "A modern, comfortable van for families and small groups visiting Dwarka, Bet Dwarka, Nageshwar and Somnath.",
    price: { mode: "QUOTE" },
    images: [],
    featured: true,
    published: true,
  },
  {
    slug: "kia-7-seater",
    name: "Kia (7 Seater)",
    category: "Car",
    seats: 7,
    ac: true,
    luggage: "[placeholder] luggage space",
    facilities: ["Air conditioning", "Driver included"],
    description: "A family car for local sightseeing, airport transfers and outstation trips.",
    price: { mode: "QUOTE" },
    images: [],
    featured: true,
    published: true,
  },
  {
    slug: "tempo-traveller-20-seater",
    name: "Tempo Traveller (20 Seater)",
    category: "Tempo Traveller",
    seats: 20,
    ac: true,
    luggage: "[placeholder] luggage space",
    facilities: ["Air conditioning", "Driver included"],
    description: "Keeps larger families, pilgrim groups and wedding parties together in one vehicle.",
    price: { mode: "QUOTE" },
    images: [],
    featured: true,
    published: true,
  },
  {
    slug: "innova-crysta",
    name: "Toyota Innova Crysta",
    category: "Car",
    seats: 7,
    ac: true,
    luggage: "[placeholder] luggage space",
    facilities: ["Air conditioning", "Driver included"],
    description: "A roomy, comfortable car for families on longer outstation journeys.",
    price: { mode: "QUOTE" },
    images: [],
    featured: true,
    published: true,
  },
];

export const publishedVehicles = () => vehicles.filter((v) => v.published);
export const getVehicle = (slug: string) => vehicles.find((v) => v.slug === slug && v.published);
export const getVehicles = (slugs: string[]) =>
  slugs.map((s) => getVehicle(s)).filter((v): v is Vehicle => Boolean(v));
