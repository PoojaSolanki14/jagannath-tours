import { getPublishedVehicles } from "@/services/content";
import { pageMetadata } from "@/lib/seo";
import { PageBanner } from "@/components/ui/primitives";
import { VehicleBrowser } from "@/components/filters";
import { EnquirySection } from "@/components/enquiry/enquiry-section";

export const metadata = pageMetadata({
  title: "Our Vehicles",
  description: "12 to 25 seater Tempo Travellers, Force Urbania, Innova Crysta, Ertiga, Kia and Glanza for hire in Dwarka. Compare seating, then enquire.",
  path: "/vehicles",
});

export default async function VehiclesPage() {
  return (
    <>
      <PageBanner
        eyebrow="Our fleet"
        title="Vehicles for every group"
        subtitle="Compare seating and AC, then send an enquiry for a quotation."
      />
      <section className="section">
        <div className="container-page">
          <VehicleBrowser vehicles={await getPublishedVehicles()} />
        </div>
      </section>
      <EnquirySection title="Need help choosing a vehicle?" form={{ defaultService: "tempo-traveller" }} />
    </>
  );
}
