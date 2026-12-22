import { site } from "@/config/site";

/** Business details shown on the website. Edit them in src/config/site.ts (or the NEXT_PUBLIC_* env variables). */
export type Business = {
  name: string;
  tagline: string;
  phone: string;
  /** optional second number ("" hides it) */
  phone2: string;
  whatsapp: string;
  email: string;
  address: { street: string; city: string; region: string; postalCode: string; country: string };
  hours: string;
  mapEmbed: string;
  social: { instagram: string; facebook: string };
};

export const defaultBusiness: Business = {
  name: site.name,
  tagline: site.tagline,
  phone: site.phone,
  phone2: site.phone2,
  whatsapp: site.whatsapp,
  email: site.email,
  address: { ...site.address },
  hours: site.hours,
  mapEmbed: site.mapEmbed,
  social: { ...site.social },
};

export async function getBusiness(): Promise<Business> {
  return defaultBusiness;
}
