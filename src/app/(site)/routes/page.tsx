import { getPublishedRoutes } from "@/services/content";
import { pageMetadata } from "@/lib/seo";
import { PageBanner } from "@/components/ui/primitives";
import { RouteCard } from "@/components/cards";
import { EnquirySection } from "@/components/enquiry/enquiry-section";

export const metadata = pageMetadata({
  title: "Popular Routes from Dwarka",
  description: "Taxi and Tempo Traveller routes from Dwarka to Somnath, Jamnagar, Rajkot, Ahmedabad, Porbandar and more.",
  path: "/routes",
});

export default async function RoutesPage() {
  return (
    <>
      <PageBanner eyebrow="Routes" title="Popular routes from Dwarka" subtitle="One-way, round-trip and multi-city journeys. Choose a route to see vehicle options and request a quote." />
      <section className="section bg-chandan">
        <div className="container-page grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {(await getPublishedRoutes()).map((r) => (
            <RouteCard key={r.slug} route={r} />
          ))}
        </div>
      </section>
      <EnquirySection title="Don't see your route?" text="We travel to many more places. Tell us your pickup and destination and we will send a quotation." form={{ defaultService: "outstation-taxi" }} />
    </>
  );
}
