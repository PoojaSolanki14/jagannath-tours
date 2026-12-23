import photos from "./photos.generated.json";

/**
 * Photos found in public/images/ by scripts/photos.mjs (runs before every build).
 * Upload a photo to the right folder and it appears — see PHOTOS-GUIDE.md.
 */
type Img = { src: string; alt: string };
const data = photos as {
  vehicles: Record<string, Img[]>;
  packages: Record<string, Img[]>;
  destinations: Record<string, string>;
  gallery: { src: string; alt: string; category: "Fleet" | "Destinations" | "Team" | "Trips" }[];
  about: Img | null;
  hero: string | null;
};

export const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export const vehiclePhotos = (slug: string, name: string): Img[] =>
  (data.vehicles[slug] ?? []).map((p) => ({ src: p.src, alt: p.alt === "Photo" ? name : `${name} — ${p.alt}` }));

export const packagePhoto = (slug: string, name: string): Img | undefined => {
  const p = data.packages[slug]?.[0];
  return p && { src: p.src, alt: name };
};

export const destinationPhoto = (name: string): string | undefined => data.destinations[slugify(name)];

export const galleryPhotos = data.gallery;

export const aboutPhoto = data.about;

export const heroPhoto = data.hero;
