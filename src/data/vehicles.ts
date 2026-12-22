import type { Vehicle } from "@/types/content";

/**
 * TODO(content): replace with the real fleet list (name, category, seats, AC,
 * luggage, facilities, price mode and photos). The entries below are common
 * vehicle types used as a starting point; all are "Request a Quote" until real
 * prices are confirmed. Add photos under /public/images/vehicles/ and list them
 * in `images` — cards show a styled placeholder frame until then.
 */
export const vehicles: Vehicle[] = [
  {
    slug: "tempo-traveller-12-seater",
    name: "Tempo Traveller (12 Seater)",
    category: "Tempo Traveller",
    seats: 12,
    ac: true,
    luggage: "[placeholder] Roof carrier / rear space",
    facilities: ["Push-back seats", "Air conditioning", "Music system", "Charging points"],
    description:
      "A popular choice for families and small groups visiting Dwarka, Bet Dwarka, Nageshwar and Somnath.",
    price: { mode: "QUOTE" },
    images: [],
    featured: true,
    published: true,
  },
  {
    slug: "tempo-traveller-17-seater",
    name: "Tempo Traveller (17 Seater)",
    category: "Tempo Traveller",
    seats: 17,
    ac: true,
    luggage: "[placeholder] Roof carrier / rear space",
    facilities: ["Push-back seats", "Air conditioning", "Music system", "Charging points"],
    description: "Extra seating for larger families, pilgrim groups and wedding parties.",
    price: { mode: "QUOTE" },
    images: [],
    featured: true,
    published: true,
  },
  {
    slug: "suv-7-seater",
    name: "SUV (6–7 Seater)",
    category: "SUV",
    seats: 7,
    ac: true,
    luggage: "[placeholder] 3–4 medium bags",
    facilities: ["Air conditioning", "Music system", "Charging point"],
    description: "Comfortable for small families on local sightseeing and outstation trips.",
    price: { mode: "QUOTE" },
    images: [],
    featured: true,
    published: true,
  },
  {
    slug: "sedan-4-seater",
    name: "Sedan (4 Seater)",
    category: "Sedan",
    seats: 4,
    ac: true,
    luggage: "[placeholder] 2 medium bags",
    facilities: ["Air conditioning", "Music system"],
    description: "Ideal for couples and small groups, airport transfers and one-way drops.",
    price: { mode: "QUOTE" },
    images: [],
    featured: false,
    published: true,
  },
  {
    slug: "mini-bus",
    name: "Mini Bus",
    category: "Mini Bus",
    seats: 26,
    ac: true,
    luggage: "[placeholder] Luggage compartment",
    facilities: ["Air conditioning", "Push-back seats", "Music system"],
    description: "For large groups, events and corporate outings. TODO(content): confirm seating.",
    price: { mode: "QUOTE" },
    images: [],
    featured: false,
    published: true,
  },
];

export const publishedVehicles = () => vehicles.filter((v) => v.published);
export const getVehicle = (slug: string) => vehicles.find((v) => v.slug === slug && v.published);
export const getVehicles = (slugs: string[]) =>
  slugs.map((s) => getVehicle(s)).filter((v): v is Vehicle => Boolean(v));
