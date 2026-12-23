import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, Check, Info, MapPin, Users, X } from "lucide-react";
import { getPackageBySlug, getPublishedPackages, getVehiclesBySlugs, slugParams } from "@/services/content";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { absoluteUrl, durationLabel, whatsappUrl } from "@/lib/utils";
import { buttonClass, ButtonLink } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/ui/icons";
import { AdvanceNote, JsonLd, PhotoCreditLine, PhotoFrame, PriceLabel } from "@/components/ui/primitives";
import { packageArt } from "@/data/art";
import { getBusiness } from "@/services/settings";
import { EnquirySection } from "@/components/enquiry/enquiry-section";

export async function generateStaticParams() {
  return slugParams(await getPublishedPackages());
}

export async function generateMetadata({ params }: PageProps<"/packages/[slug]">) {
  const p = await getPackageBySlug((await params).slug);
  if (!p) return {};
  return pageMetadata({ title: p.seoTitle || p.name, description: p.seoDescription || p.summary, path: `/packages/${p.slug}`, image: p.image ? { url: p.image.src, alt: p.image.alt } : undefined });
}

export default async function PackagePage({ params }: PageProps<"/packages/[slug]">) {
  const [pkg, biz] = await Promise.all([getPackageBySlug((await params).slug), getBusiness()]);
  if (!pkg) notFound();
  const vehicles = await getVehiclesBySlugs(pkg.vehicleSlugs);
  const duration = durationLabel(pkg.durationDays, pkg.durationNights);
  const waMsg = `Hello, I am interested in the "${pkg.name}" package.`;

  return (
    <>
      {/* hero */}
      <section className="px-2.5 md:px-5">
        <div className="mx-auto max-w-[1400px] rounded-md bg-navy">
        <div className="container-page relative py-8 md:py-12">
          <Link href="/packages" className="inline-flex items-center gap-2 text-sm text-white/70 hover:text-gold">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> All packages
          </Link>
          <div className="mt-6 grid items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <p className="eyebrow inline-flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" /> {pkg.destination} · {duration}
              </p>
              <h1 className="mt-4 text-[34px] leading-tight text-white md:text-5xl">{pkg.name}</h1>
              <p className="mt-5 max-w-xl text-white/75 md:text-lg">{pkg.summary}</p>
            </div>
            <div>
              <PhotoFrame src={pkg.image?.src} alt={pkg.image?.alt ?? pkg.name} art={packageArt(pkg)} priority className="rounded-md ring-1 ring-white/10" />
              {pkg.image && pkg.credit && <PhotoCreditLine credit={pkg.credit} className="mt-2 text-white/70" />}
            </div>
          </div>
        </div>
        </div>
      </section>

      <section className="section">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_340px]">
          <div className="min-w-0 space-y-14">
            {/* places */}
            <div>
              <h2 className="text-2xl md:text-3xl">Places covered</h2>
              <ul className="mt-5 flex flex-wrap gap-2.5">
                {pkg.places.map((p) => (
                  <li key={p} className="inline-flex items-center gap-2 rounded-full border border-line bg-mist px-4 py-2 text-sm font-medium text-navy">
                    <MapPin className="h-4 w-4 text-navy" aria-hidden="true" /> {p}
                  </li>
                ))}
              </ul>
            </div>

            {/* itinerary */}
            <div>
              <h2 className="text-2xl md:text-3xl">Day-wise itinerary</h2>
              <ol className="relative mt-6 space-y-8 before:absolute before:left-[21px] before:top-2 before:bottom-2 before:w-0.5 before:bg-line">
                {pkg.itinerary.map((d) => (
                  <li key={d.day} className="relative flex gap-5">
                    <span className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-navy text-lg font-bold text-white ring-4 ring-white">
                      {d.day}
                    </span>
                    <div className="pt-1.5">
                      <h3 className="mt-0.5 text-xl">{d.title}</h3>
                      <p className="mt-2 text-muted">{d.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            {/* inclusions / exclusions */}
            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-md border border-emerald-200 bg-emerald-50/50 p-6">
                <h2 className="text-xl">Inclusions</h2>
                <ul className="mt-4 space-y-2.5">
                  {pkg.inclusions.map((i) => (
                    <li key={i} className="flex gap-3 text-sm">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" /> {i}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-md border border-red-200 bg-red-50/50 p-6">
                <h2 className="text-xl">Exclusions</h2>
                <ul className="mt-4 space-y-2.5">
                  {pkg.exclusions.map((i) => (
                    <li key={i} className="flex gap-3 text-sm">
                      <X className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" /> {i}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* important info */}
            <div className="rounded-md border border-line bg-mist p-6">
              <h2 className="flex items-center gap-2 text-xl">
                <Info className="h-5 w-5 text-brand" aria-hidden="true" /> Important information
              </h2>
              <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm text-ink/80">
                {pkg.importantInfo.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </div>

            {/* vehicle options */}
            {vehicles.length > 0 && (
              <div>
                <h2 className="text-2xl md:text-3xl">Vehicle options</h2>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {vehicles.map((v) => (
                    <li key={v.slug}>
                      <Link href={`/vehicles/${v.slug}`} className="card flex items-center justify-between gap-3 p-4">
                        <span>
                          <span className="block font-semibold text-navy">{v.name}</span>
                          <span className="mt-0.5 flex items-center gap-1.5 text-xs text-muted">
                            <Users className="h-3.5 w-3.5" aria-hidden="true" /> {v.seats} seats · {v.ac ? "AC" : "Non-AC"}
                          </span>
                        </span>
                        <PriceLabel price={v.price} />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* facts panel */}
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="overflow-hidden rounded-md border border-line shadow-[var(--shadow-soft)]">
              <div className="bg-navy p-5">
                <PriceLabel price={pkg.price} light className="[&_span:last-child]:text-xl" />
              </div>
              <dl className="divide-y divide-line text-sm">
                {[
                  ["Duration", duration, CalendarDays],
                  ["Destination", pkg.destination, MapPin],
                  ["Places", `${pkg.places.length} places`, Check],
                ].map(([k, v, I]) => {
                  const Ico = I as typeof MapPin;
                  return (
                    <div key={k as string} className="flex items-center justify-between gap-3 px-5 py-3.5">
                      <dt className="flex items-center gap-2 text-muted">
                        <Ico className="h-4 w-4 text-navy" aria-hidden="true" /> {k as string}
                      </dt>
                      <dd className="font-semibold text-navy">{v as string}</dd>
                    </div>
                  );
                })}
              </dl>
              <div className="space-y-3 p-5 pt-2">
                <AdvanceNote className="mb-4" />
                <ButtonLink href="#enquire" size="lg" className="w-full">
                  Enquire about this tour
                </ButtonLink>
                <a href={whatsappUrl(biz.whatsapp, waMsg)} target="_blank" rel="noopener noreferrer" className={buttonClass("whatsapp", "lg", "w-full")}>
                  <WhatsAppIcon className="h-5 w-5" /> Ask on WhatsApp
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <EnquirySection
        title={`Book the ${pkg.name}`}
        whatsappMessage={waMsg}
        form={{ defaultService: "tour-packages", lockService: true, packageSlug: pkg.slug, defaultDestination: pkg.destination }}
      />
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Tour Packages", path: "/packages" },
            { name: pkg.name, path: `/packages/${pkg.slug}` },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "TouristTrip",
            name: pkg.name,
            description: pkg.summary,
            url: absoluteUrl(`/packages/${pkg.slug}`),
            itinerary: {
              "@type": "ItemList",
              itemListElement: pkg.places.map((p, i) => ({ "@type": "ListItem", position: i + 1, item: { "@type": "TouristAttraction", name: p } })),
            },
            provider: { "@id": absoluteUrl("/#business") },
          },
        ]}
      />
    </>
  );
}
