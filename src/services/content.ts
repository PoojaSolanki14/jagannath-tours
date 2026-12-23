import type { Faq, Testimonial, TourPackage, TravelRoute, Vehicle, GalleryItem } from "@/types/content";
import * as files from "@/data/vehicles";
import * as pkgFiles from "@/data/packages";
import * as routeFiles from "@/data/routes";
import * as misc from "@/data/misc";
import { services } from "@/data/services";
import { aboutPhoto, destinationPhoto, galleryPhotos, packagePhoto, vehiclePhotos } from "@/data/photos";
import type { PageContent, PageKey } from "@/lib/page-blocks";
import { publish } from "@/lib/publish";

/**
 * Public website content. Everything comes from the files in src/data/*.ts —
 * edit those files to change vehicles, packages, routes, gallery, reviews and FAQs.
 */

/* ---------------- vehicles ---------------- */
export async function getPublishedVehicles(): Promise<Vehicle[]> {
  // photos typed into src/data/vehicles.ts come first, then any uploaded to public/images/vehicles/<slug>/
  return publish(files.publishedVehicles()).map((v) => ({ ...v, images: [...v.images, ...vehiclePhotos(v.slug, v.name)] }));
}

export async function getVehicleBySlug(slug: string) {
  return (await getPublishedVehicles()).find((v) => v.slug === slug);
}

export async function getVehiclesBySlugs(slugs: string[]) {
  const all = await getPublishedVehicles();
  return slugs.map((s) => all.find((v) => v.slug === s)).filter((v): v is Vehicle => Boolean(v));
}

/* ---------------- packages ---------------- */
export async function getPublishedPackages(): Promise<TourPackage[]> {
  return publish(pkgFiles.publishedPackages()).map((p) => ({ ...p, image: p.image ?? packagePhoto(p.slug, p.name) }));
}

export async function getPackageBySlug(slug: string) {
  return (await getPublishedPackages()).find((p) => p.slug === slug);
}

export async function getPackagesBySlugs(slugs: string[]) {
  const all = await getPublishedPackages();
  return slugs.map((s) => all.find((p) => p.slug === s)).filter((p): p is TourPackage => Boolean(p));
}

/* ---------------- routes ---------------- */
export async function getPublishedRoutes(): Promise<TravelRoute[]> {
  return routeFiles.publishedRoutes();
}

export async function getRouteBySlug(slug: string) {
  return (await getPublishedRoutes()).find((r) => r.slug === slug);
}

/* ---------------- gallery ---------------- */
export async function getGallery(): Promise<GalleryItem[]> {
  return [...misc.gallery, ...galleryPhotos];
}

/* ---------------- destinations & about photo ---------------- */
export async function getDestinations() {
  return misc.destinations.map((d) => ({ ...d, image: d.image ?? destinationPhoto(d.name) }));
}

export function getAboutPhoto() {
  return aboutPhoto;
}

/* ---------------- testimonials ---------------- */
export async function getTestimonials(): Promise<Testimonial[]> {
  return misc.testimonials;
}

/* ---------------- FAQs ---------------- */
/** FAQs grouped by "general" or a service slug. */
export async function getFaqGroups(): Promise<Record<string, Faq[]>> {
  return { general: publish(misc.generalFaqs), ...Object.fromEntries(services.map((s) => [s.slug, s.faqs])) };
}

/* ---------------- page text ---------------- */
/** Custom text for a page block. Pages use their built-in text, so this is always null. */
export async function getPageContent(key: PageKey): Promise<PageContent | null> {
  void key;
  return null;
}

/**
 * generateStaticParams helper: Cache Components refuses an empty list, so
 * return a placeholder (the page answers it with notFound()).
 */
export function slugParams(items: { slug: string }[]) {
  return items.length ? items.map((i) => ({ slug: i.slug })) : [{ slug: "_" }];
}
