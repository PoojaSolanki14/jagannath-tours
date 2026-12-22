import type { MetadataRoute } from "next";
import { services } from "@/data/services";
import { getPublishedPackages, getPublishedRoutes, getPublishedVehicles } from "@/services/content";
import { absoluteUrl } from "@/lib/utils";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [vehicles, packages, routes] = await Promise.all([getPublishedVehicles(), getPublishedPackages(), getPublishedRoutes()]);
  const staticPaths: [string, number][] = [
    ["/", 1],
    ["/about-us", 0.7],
    ["/services", 0.9],
    ["/vehicles", 0.9],
    ["/packages", 0.9],
    ["/routes", 0.8],
    ["/gallery", 0.5],
    ["/testimonials", 0.5],
    ["/faq", 0.6],
    ["/contact-us", 0.8],
    ["/privacy-policy", 0.2],
    ["/terms-and-conditions", 0.2],
    ["/cancellation-policy", 0.2],
  ];
  return [
    ...staticPaths.map(([p, priority]) => ({ url: absoluteUrl(p), priority })),
    ...services.map((s) => ({ url: absoluteUrl(`/services/${s.slug}`), priority: 0.8 })),
    ...vehicles.map((v) => ({ url: absoluteUrl(`/vehicles/${v.slug}`), priority: 0.7 })),
    ...packages.map((p) => ({ url: absoluteUrl(`/packages/${p.slug}`), priority: 0.8 })),
    ...routes.map((r) => ({ url: absoluteUrl(`/routes/${r.slug}`), priority: 0.7 })),
  ];
}
