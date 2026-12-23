import type { TourPackage, Vehicle } from "@/types/content";
import { slugify } from "./photos";

/**
 * Drawings in public/images/art/, shown until a real photo is uploaded
 * (see PHOTOS-GUIDE.md). A real photo always takes their place.
 */
const art = (name: string) => `/images/art/${name}.svg`;

const byCategory: Record<Vehicle["category"], string> = {
  "Tempo Traveller": "tempo-traveller-12-seater",
  "Mini Bus": "mini-bus",
  SUV: "suv-7-seater",
  Sedan: "sedan-4-seater",
  Luxury: "sedan-4-seater",
};
const drawnVehicles = [...Object.values(byCategory), "tempo-traveller-17-seater"];
const drawnPlaces = ["dwarkadhish-temple", "bet-dwarka", "nageshwar-jyotirlinga", "shivrajpur-beach", "somnath", "porbandar"];

const packageScenes: Record<string, string> = {
  "dwarka-somnath-3-days": "somnath",
  "dwarka-shivrajpur-2-days": "shivrajpur-beach",
  "saurashtra-pilgrimage-5-days": "nageshwar-jyotirlinga",
};

export const heroArt = art("hero");
export const vehicleArt = (v: Pick<Vehicle, "slug" | "category">) => art(drawnVehicles.includes(v.slug) ? v.slug : byCategory[v.category]);
export const destinationArt = (name: string) => {
  const slug = slugify(name);
  return art(drawnPlaces.includes(slug) ? slug : "dwarkadhish-temple");
};
export const packageArt = (p: Pick<TourPackage, "slug">) => art(packageScenes[p.slug] ?? "dwarkadhish-temple");
