import type { TourPackage, Vehicle } from "@/types/content";
import { slugify } from "./photos";

/**
 * Drawings in public/images/art/, shown until a real photo is uploaded
 * (see PHOTOS-GUIDE.md). A real photo always takes their place.
 */
const art = (name: string) => `/images/art/${name}.svg`;

const byCategory: Record<Vehicle["category"], string> = {
  Van: "urbania-12-seater",
  "Tempo Traveller": "tempo-traveller-20-seater",
  Car: "innova-crysta",
};
const drawnVehicles = [...Object.values(byCategory), "kia-7-seater"];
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
