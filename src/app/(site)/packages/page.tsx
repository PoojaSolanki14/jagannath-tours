import { getPublishedPackages } from "@/services/content";
import { pageMetadata } from "@/lib/seo";
import { PageBanner } from "@/components/ui/primitives";
import { PackageBrowser } from "@/components/filters";
import { EnquirySection } from "@/components/enquiry/enquiry-section";

export const metadata = pageMetadata({
  title: "Tour Packages",
  description: "Dwarka, Bet Dwarka, Nageshwar, Somnath and Saurashtra tour packages with day-wise itineraries. Customisable for your group.",
  path: "/packages",
});

export default async function PackagesPage() {
  return (
    <>
      <PageBanner
        eyebrow="Tour packages"
        title="Tours around Dwarka & Saurashtra"
        subtitle="Day-wise plans with transport arranged. Every package can be customised to your dates and group."
      />
      <section className="section bg-chandan">
        <div className="container-page">
          <PackageBrowser packages={await getPublishedPackages()} />
        </div>
      </section>
      <EnquirySection title="Want a custom tour?" form={{ defaultService: "tour-packages" }} />
    </>
  );
}
