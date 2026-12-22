import { services } from "@/data/services";
import { pageMetadata } from "@/lib/seo";
import { PageBanner, SectionHeading } from "@/components/ui/primitives";
import { ServiceCard } from "@/components/cards";
import { EnquirySection } from "@/components/enquiry/enquiry-section";

export const metadata = pageMetadata({
  title: "Our Services",
  description:
    "Tempo Traveller hire, tour packages, airport pickup & drop, outstation taxi and corporate travel from Dwarka, Gujarat.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageBanner
        eyebrow="Services"
        title="Travel services from Dwarka"
        subtitle="Five ways we can help you travel — each with a clear quotation before you confirm."
      />
      <section className="section">
        <div className="container-page">
          <SectionHeading title="Choose a service" text="Select a service to see how it works, the vehicles available and what to expect." />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <ServiceCard key={s.slug} service={s} />
            ))}
          </div>
        </div>
      </section>
      <EnquirySection />
    </>
  );
}
