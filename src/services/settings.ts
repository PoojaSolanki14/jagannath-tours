import { site } from "@/config/site";
import { publish } from "@/lib/publish";

/** Business details shown on the website. Edit them in src/config/site.ts (or the NEXT_PUBLIC_* env variables). */
export type Business = {
  name: string;
  tagline: string;
  phone: string;
  /** optional second number ("" hides it) */
  phone2: string;
  /** owners with their numbers, in display order */
  owners: { name: string; phone: string }[];
  whatsapp: string;
  /** "" until a real address is set, which hides it */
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
  owners: [
    { name: site.phoneName, phone: site.phone },
    { name: site.phone2Name, phone: site.phone2 },
  ].filter((o) => o.phone),
  whatsapp: site.whatsapp,
  email: site.email.endsWith("@example.com") ? "" : site.email,
  address: publish({ ...site.address }),
  hours: site.hours,
  mapEmbed: site.mapEmbed,
  social: { ...site.social },
};

/** Address on one line, leaving out parts that are not filled in yet. */
export const addressLine = (a: Business["address"]) => [a.street, a.city, `${a.region} ${a.postalCode}`].filter(Boolean).join(", ");

export async function getBusiness(): Promise<Business> {
  return defaultBusiness;
}
