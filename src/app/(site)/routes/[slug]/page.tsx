import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Clock, Gauge } from "lucide-react";
import { routeName } from "@/data/routes";
import { getPackagesBySlugs, getPublishedRoutes, getRouteBySlug, getVehiclesBySlugs, slugParams } from "@/services/content";
import { getService } from "@/data/services";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";
import { Icon } from "@/components/ui/icons";
import { FaqList, JsonLd, PageBanner, PriceLabel, SectionHeading } from "@/components/ui/primitives";
import { PackageCard, VehicleCard } from "@/components/cards";
import { EnquirySection } from "@/components/enquiry/enquiry-section";

export async function generateStaticParams() {
  return slugParams(await getPublishedRoutes());
}

export async function generateMetadata({ params }: PageProps<"/routes/[slug]">) {
  const r = await getRouteBySlug((await params).slug);
  if (!r) return {};
  return pageMetadata({
    title: `${routeName(r)} Taxi & Tempo Traveller`,
    description: `${routeName(r)} by taxi or Tempo Traveller. ${r.description[0]}`.slice(0, 160),
    path: `/routes/${r.slug}`,
  });
}

export default async function RoutePage({ params }: PageProps<"/routes/[slug]">) {
  const route = await getRouteBySlug((await params).slug);
  if (!route) notFound();
  const name = routeName(route);
  const services = route.serviceSlugs.map(getService).filter((s) => s !== undefined);
  const [vehicles, pkgs] = await Promise.all([
    getVehiclesBySlugs(route.vehicleSlugs).then((v) => v.slice(0, 3)),
    getPackagesBySlugs(route.packageSlugs),
  ]);

  return (
    <>
      <PageBanner eyebrow="Route" title={name} subtitle={`Private taxi and Tempo Traveller from ${route.from} to ${route.to}.`}>
        <div className="mt-8 flex flex-wrap gap-3">
          {route.distanceKm && (
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-white">
              <Gauge className="h-4 w-4 text-haldi" aria-hidden="true" /> About {route.distanceKm} km
            </span>
          )}
          {route.travelTime && (
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-white">
              <Clock className="h-4 w-4 text-haldi" aria-hidden="true" /> {route.travelTime}
            </span>
          )}
          <span className="inline-flex items-center rounded-full bg-white px-4 py-2">
            <PriceLabel price={route.price} />
          </span>
        </div>
      </PageBanner>

      <section className="section">
        <div className="container-page grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <SectionHeading eyebrow="About this route" title={`Travel ${name}`} className="mb-6" />
            <div className="space-y-4 text-muted">
              {route.description.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
          </div>
          <div>
            <h2 className="font-sans text-sm font-semibold tracking-[0.18em] text-muted uppercase">Related services</h2>
            <ul className="mt-4 space-y-3">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="card group flex items-center gap-4 p-4">
                    <span className="flex h-10 w-10 items-center justify-center rounded-[8px] bg-kumkum text-haldi">
                      <Icon name={s.icon} className="h-5 w-5" />
                    </span>
                    <span className="flex-1 font-semibold text-kumkum">{s.shortName}</span>
                    <ArrowRight className="h-4 w-4 text-haldi-dark transition group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {vehicles.length > 0 && (
        <section className="section bg-chandan">
          <div className="container-page">
            <SectionHeading eyebrow="Vehicles" title={`Vehicles for ${name}`} />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {vehicles.map((v) => (
                <VehicleCard key={v.slug} vehicle={v} />
              ))}
            </div>
          </div>
        </section>
      )}

      {pkgs.length > 0 && (
        <section className="section">
          <div className="container-page">
            <SectionHeading eyebrow="Packages" title="Tour packages on this route" />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {pkgs.map((p) => (
                <PackageCard key={p.slug} pkg={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      {route.faqs.length > 0 && (
        <section className="section border-t border-line">
          <div className="container-read">
            <SectionHeading eyebrow="FAQ" title={`${name} — questions`} />
            <FaqList faqs={route.faqs} />
          </div>
        </section>
      )}

      <EnquirySection
        title={`Get a quote for ${name}`}
        whatsappMessage={`Hello, I would like a quotation for ${name}.`}
        form={{ defaultService: "outstation-taxi", routeSlug: route.slug, defaultPickup: route.from, defaultDestination: route.to }}
      />
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Routes", path: "/routes" },
            { name, path: `/routes/${route.slug}` },
          ]),
          ...(route.faqs.length ? [faqJsonLd(route.faqs)] : []),
        ]}
      />
    </>
  );
}
