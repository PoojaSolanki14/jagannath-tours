/**
 * Content types. These mirror the database tables planned in the Master Plan
 * (section 9) so moving from src/data/*.ts to Prisma in step 13 is a swap of
 * the data source, not a rewrite of the pages.
 */

export type PriceMode = "QUOTE" | "FIXED";

export type Price = {
  mode: PriceMode;
  /** integer paise — never floating point. Only used when mode is FIXED. */
  amountPaise?: number;
  /** e.g. "per day", "per person", "per trip" */
  unit?: string;
};

export type ServiceSlug =
  | "tempo-traveller"
  | "tour-packages"
  | "airport-transfer"
  | "outstation-taxi"
  | "corporate-travel";

export type IconName =
  | "bus"
  | "map"
  | "plane"
  | "car"
  | "briefcase"
  | "shield"
  | "clock"
  | "users"
  | "wallet"
  | "headset"
  | "sparkles"
  | "route"
  | "calendar"
  | "check";

export type Faq = { question: string; answer: string };

export type Service = {
  slug: ServiceSlug;
  name: string;
  shortName: string;
  icon: IconName;
  summary: string;
  overview: string[];
  benefits: { title: string; text: string; icon: IconName }[];
  steps: { title: string; text: string }[];
  pricingNote: string;
  faqs: Faq[];
  seoTitle: string;
  seoDescription: string;
};

export type VehicleCategory = "Van" | "Tempo Traveller" | "Car";

export type Vehicle = {
  slug: string;
  name: string;
  category: VehicleCategory;
  seats: number;
  ac: boolean;
  luggage: string;
  facilities: string[];
  description: string;
  price: Price;
  images: { src: string; alt: string }[];
  featured: boolean;
  published: boolean;
};

export type ItineraryDay = { day: number; title: string; description: string };

export type TourPackage = {
  slug: string;
  name: string;
  destination: string;
  durationDays: number;
  durationNights: number;
  places: string[];
  summary: string;
  itinerary: ItineraryDay[];
  inclusions: string[];
  exclusions: string[];
  importantInfo: string[];
  vehicleSlugs: string[];
  price: Price;
  image?: { src: string; alt: string };
  credit?: PhotoCredit;
  featured: boolean;
  published: boolean;
  seoTitle?: string;
  seoDescription?: string;
};

export type TravelRoute = {
  slug: string;
  from: string;
  to: string;
  description: string[];
  /** only fill in after verifying — never guess distances or times */
  distanceKm?: number;
  travelTime?: string;
  serviceSlugs: ServiceSlug[];
  vehicleSlugs: string[];
  packageSlugs: string[];
  faqs: Faq[];
  price: Price;
  published: boolean;
};

export type Testimonial = {
  name: string;
  location?: string;
  text: string;
  rating?: number;
  service?: string;
};

export type GalleryItem = { src: string; alt: string; category: "Fleet" | "Destinations" | "Team" | "Trips" };

/** Shown with a photo when its licence asks for a credit. Remove it if you replace the photo. */
export type PhotoCredit = { text: string; source: string; licence: string; licenceUrl: string };

export type Destination = {
  name: string;
  text: string;
  image?: string;
  credit?: PhotoCredit;
};
