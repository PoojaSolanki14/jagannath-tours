import type { Metadata } from "next";
import type { Faq } from "@/types/content";
import { site } from "@/config/site";
import { absoluteUrl } from "@/lib/utils";
import type { Business } from "@/services/settings";

export function pageMetadata({
  title,
  description,
  path,
  noindex,
  image,
}: {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
  /** share image (e.g. a package cover photo); defaults to the generated brand image */
  image?: { url: string; alt: string };
}): Metadata {
  const ogTitle = title.includes(site.name) ? title : `${title} | ${site.name}`;
  const img = image ?? { url: "/opengraph-image", alt: `${site.name} — ${site.tagline}`, width: 1200, height: 630 };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title: ogTitle, description, url: path, type: "website", siteName: site.name, locale: site.locale, images: [img] },
    twitter: { card: "summary_large_image", title: ogTitle, description, images: [img.url] },
    robots: noindex ? { index: false, follow: false } : undefined,
  };
}

export function businessJsonLd(b: Business) {
  const a = b.address;
  return {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    "@id": absoluteUrl("/#business"),
    name: site.name,
    slogan: site.tagline,
    description: site.description,
    url: absoluteUrl("/"),
    telephone: b.phone,
    email: b.email || undefined,
    // open 24x7
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "00:00",
      closes: "23:59",
    },
    founder: b.owners.map((o) => ({ "@type": "Person", name: o.name })),
    contactPoint: b.owners.map((o) => ({ "@type": "ContactPoint", name: o.name, telephone: o.phone, contactType: "customer service", hoursAvailable: "Mo-Su 00:00-23:59" })),
    address: {
      "@type": "PostalAddress",
      streetAddress: a.street || undefined,
      addressLocality: a.city,
      addressRegion: a.region,
      postalCode: a.postalCode,
      addressCountry: a.country,
    },
    sameAs: [b.social.instagram, b.social.facebook].filter(Boolean),
    areaServed: ["Dwarka", "Gujarat"],
    currenciesAccepted: "INR",
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: absoluteUrl(it.path),
    })),
  };
}

export function faqJsonLd(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs
      .filter((f) => !f.answer.includes("TODO"))
      .map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
  };
}
