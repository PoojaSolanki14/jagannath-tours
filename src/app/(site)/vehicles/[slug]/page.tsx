import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { getPublishedVehicles, getVehicleBySlug, slugParams } from "@/services/content";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { priceText, whatsappUrl } from "@/lib/utils";
import { buttonClass, ButtonLink } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/ui/icons";
import { AdvanceNote, JsonLd, PhotoFrame, PriceLabel, SectionHeading } from "@/components/ui/primitives";
import { vehicleArt } from "@/data/art";
import { VehicleCard } from "@/components/cards";
import { getBusiness } from "@/services/settings";
import { EnquirySection } from "@/components/enquiry/enquiry-section";

export async function generateStaticParams() {
  return slugParams(await getPublishedVehicles());
}

export async function generateMetadata({ params }: PageProps<"/vehicles/[slug]">) {
  const v = await getVehicleBySlug((await params).slug);
  if (!v) return {};
  return pageMetadata({
    title: `${v.name} on Rent in Dwarka`,
    description: `${v.name} — ${v.seats} seats, ${v.ac ? "AC" : "non-AC"}. ${v.description}`,
    path: `/vehicles/${v.slug}`,
    image: v.images[0] ? { url: v.images[0].src, alt: v.images[0].alt } : undefined,
  });
}

export default async function VehiclePage({ params }: PageProps<"/vehicles/[slug]">) {
  const [vehicle, biz] = await Promise.all([getVehicleBySlug((await params).slug), getBusiness()]);
  if (!vehicle) notFound();

  const [main, ...rest] = vehicle.images;
  const others = (await getPublishedVehicles()).filter((v) => v.slug !== vehicle.slug).slice(0, 3);
  const specs: [string, string][] = [
    ["Category", vehicle.category],
    ["Seating", `${vehicle.seats} passengers`],
    ["Air conditioning", vehicle.ac ? "AC" : "Non-AC"],
    ...(vehicle.luggage ? ([["Luggage", vehicle.luggage]] as [string, string][]) : []),
    ["Price", priceText(vehicle.price)],
  ];

  return (
    <>
      <section className="border-b border-line bg-mist">
        <div className="container-page py-4">
          <Link href="/vehicles" className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-navy">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> All vehicles
          </Link>
        </div>
      </section>

      <section className="section pt-10">
        <div className="container-page grid gap-10 lg:grid-cols-[1.3fr_1fr]">
          {/* gallery */}
          <div>
            <PhotoFrame src={main?.src} alt={main?.alt ?? vehicle.name} art={vehicleArt(vehicle)} priority className="aspect-[3/2] rounded-md" sizes="(min-width:1024px) 680px, 100vw" />
            {rest.length > 0 && (
              <div className="mt-3 grid grid-cols-4 gap-3">
                {rest.slice(0, 4).map((img) => (
                  <PhotoFrame key={img.src} src={img.src} alt={img.alt} className="rounded-md" sizes="160px" />
                ))}
              </div>
            )}
          </div>

          {/* summary */}
          <div>
            <p className="badge">{vehicle.category}</p>
            <h1 className="mt-2 text-[34px] leading-tight md:text-5xl">{vehicle.name}</h1>
            <p className="mt-5 text-muted">{vehicle.description}</p>
            <div className="mt-6 rounded-md border border-line p-5">
              <PriceLabel price={vehicle.price} className="text-xl" />
              <p className="mt-1 text-xs text-muted">Final fare depends on route, dates and duration.</p>
              <AdvanceNote className="mt-4" />
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <ButtonLink href="#enquire" size="lg">
                  Enquire Now
                </ButtonLink>
                <a
                  href={whatsappUrl(biz.whatsapp, `Hello, I would like a quotation for the ${vehicle.name}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonClass("whatsapp", "lg")}
                >
                  <WhatsAppIcon className="h-5 w-5" /> WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="container-page mt-14 grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl">Specifications</h2>
            <table className="mt-5 w-full overflow-hidden rounded-md border border-line text-sm">
              <tbody>
                {specs.map(([k, v], i) => (
                  <tr key={k} className={i % 2 ? "bg-white" : "bg-mist"}>
                    <th scope="row" className="w-2/5 px-4 py-3 text-left font-medium text-muted">
                      {k}
                    </th>
                    <td className="px-4 py-3 font-medium text-navy">{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div>
            <h2 className="text-2xl">Facilities</h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {vehicle.facilities.map((f) => (
                <li key={f} className="flex items-center gap-3 rounded-md border border-line px-4 py-3 text-sm">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" /> {f}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {others.length > 0 && (
        <section className="section border-t border-line">
          <div className="container-page">
            <SectionHeading eyebrow="More options" title="Other vehicles" />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((v) => (
                <VehicleCard key={v.slug} vehicle={v} />
              ))}
            </div>
          </div>
        </section>
      )}

      <EnquirySection
        title={`Enquire about the ${vehicle.name}`}
        whatsappMessage={`Hello, I would like a quotation for the ${vehicle.name}.`}
        form={{ defaultService: vehicle.category !== "Car" ? "tempo-traveller" : "outstation-taxi", vehicleSlug: vehicle.slug }}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Vehicles", path: "/vehicles" },
          { name: vehicle.name, path: `/vehicles/${vehicle.slug}` },
        ])}
      />
    </>
  );
}
