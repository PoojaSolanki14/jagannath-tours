import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Info } from "lucide-react";
import { getService, services } from "@/data/services";
import { getFaqGroups, getPublishedPackages, getPublishedVehicles } from "@/services/content";
import { absoluteUrl } from "@/lib/utils";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icons";
import { FaqList, JsonLd, PageBanner, SectionHeading } from "@/components/ui/primitives";
import { PackageCard, VehicleCard } from "@/components/cards";
import { EnquirySection } from "@/components/enquiry/enquiry-section";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return pageMetadata({ title: s.seoTitle, description: s.seoDescription, path: `/services/${s.slug}` });
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();
  const faqs = (await getFaqGroups())[service.slug] ?? [];

  const showVehicles = service.slug !== "tour-packages";
  const vehicles = (await getPublishedVehicles())
    .filter((v) => (service.slug === "tempo-traveller" ? v.category === "Tempo Traveller" || v.category === "Mini Bus" : true))
    .slice(0, 3);
  const pkgs = service.slug === "tour-packages" ? (await getPublishedPackages()).slice(0, 3) : [];

  return (
    <>
      <PageBanner eyebrow="Our services" title={service.name} subtitle={service.summary}>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="#enquire" size="lg">
            Get a Quote
          </ButtonLink>
          <ButtonLink href={service.slug === "tour-packages" ? "/packages" : "/vehicles"} size="lg" variant="outline-haldi">
            {service.slug === "tour-packages" ? "Browse Packages" : "View Vehicles"}
          </ButtonLink>
        </div>
      </PageBanner>

      {/* overview + benefits */}
      <section className="section">
        <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <SectionHeading eyebrow="Overview" title={`About our ${service.shortName.toLowerCase()} service`} className="mb-6" />
            <div className="space-y-4 text-muted">
              {service.overview.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {service.benefits.map((b) => (
              <li key={b.title} className="card p-5">
                <span className="flex h-11 w-11 items-center justify-center rounded-[10px] bg-haldi-soft text-haldi-text">
                  <Icon name={b.icon} className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-lg">{b.title}</h3>
                <p className="mt-1.5 text-sm text-muted">{b.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* how it works (kumkum) */}
      <section className="section bg-kumkum-pattern">
        <div className="container-page">
          <SectionHeading eyebrow="How it works" title="Four simple steps" light align="center" />
          <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {service.steps.map((step, i) => (
              <li key={step.title} className="relative text-center">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border-2 border-haldi font-serif text-xl font-bold text-haldi">
                  {i + 1}
                </span>
                <h3 className="mt-4 text-lg text-white">{step.title}</h3>
                <p className="mt-1.5 text-sm text-white/65">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* vehicles or packages */}
      <section className="section bg-chandan">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <SectionHeading
              eyebrow={showVehicles ? "Available vehicles" : "Packages"}
              title={showVehicles ? "Vehicles for this service" : "Popular tour packages"}
              className="mb-0"
            />
            <ButtonLink href={showVehicles ? "/vehicles" : "/packages"} variant="outline-kumkum" className="self-start">
              See all <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {showVehicles
              ? vehicles.map((v) => <VehicleCard key={v.slug} vehicle={v} />)
              : pkgs.map((p) => <PackageCard key={p.slug} pkg={p} />)}
          </div>
        </div>
      </section>

      {/* pricing + FAQs */}
      <section className="section">
        <div className="container-read">
          <div className="flex gap-4 rounded-[12px] border border-haldi/40 bg-haldi-soft p-5 md:p-6">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-haldi-text" aria-hidden="true" />
            <div>
              <h2 className="font-sans text-base font-semibold text-kumkum">About pricing</h2>
              <p className="mt-1 text-sm text-ink/80">{service.pricingNote}</p>
            </div>
          </div>
          {faqs.length > 0 && (
            <div className="mt-14">
              <SectionHeading eyebrow="FAQ" title={`${service.shortName} — questions`} />
              <FaqList faqs={faqs} />
            </div>
          )}
          <p className="mt-8 text-sm text-muted">
            Looking for something else? See <Link href="/services" className="font-semibold text-kumkum underline decoration-haldi underline-offset-4">all services</Link>.
          </p>
        </div>
      </section>

      <EnquirySection
        title={`Enquire about ${service.shortName}`}
        whatsappMessage={`Hello, I would like a quotation for ${service.name}.`}
        form={{ defaultService: service.slug, lockService: true }}
      />

      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Services", path: "/services" },
            { name: service.name, path: `/services/${service.slug}` },
          ]),
          faqJsonLd(faqs),
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: service.name,
            description: service.summary,
            areaServed: "Dwarka, Gujarat",
            provider: { "@id": absoluteUrl("/#business") },
          },
        ]}
      />
    </>
  );
}
