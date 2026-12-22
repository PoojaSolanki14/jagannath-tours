import { Compass, Eye, HeartHandshake, MapPin } from "lucide-react";
import { destinations } from "@/data/misc";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/config/site";
import { PageBanner, PhotoFrame, SectionHeading } from "@/components/ui/primitives";
import { EnquirySection } from "@/components/enquiry/enquiry-section";
import { paragraphs } from "@/components/rich-text";
import { getAboutPhoto, getPageContent } from "@/services/content";

export async function generateMetadata() {
  const c = await getPageContent("about.story");
  return pageMetadata({
    title: c?.seoTitle || "About Us",
    description:
      c?.seoDescription ||
      `About ${site.name} — a Dwarka-based travel service for Tempo Travellers, tours, airport transfers and outstation trips.`,
    path: "/about-us",
  });
}

/**
 * TODO(content): replace the story, mission and vision with the owner's own words.
 * Do not add years in business, fleet size or customer counts unless they are verified.
 */
export default async function AboutPage() {
  const c = (await getPageContent("about.story"))?.fields ?? {};
  const story = c.story ? paragraphs(c.story) : null;
  return (
    <>
      <PageBanner eyebrow="About us" title={`Who we are`} subtitle={site.tagline} />

      <section className="section">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Our story" title={`Welcome to ${site.name}`} className="mb-6" />
            <div className="space-y-4 text-muted">
              {story ? (
                story.map((para, i) => <p key={i}>{para}</p>)
              ) : (
                <>
              <p>
                {site.name} is a travel service based in Dwarka, Gujarat. We help families, pilgrims, groups and businesses
                travel comfortably — whether it is a temple circuit around Dwarka, an airport transfer or a long outstation
                journey.
              </p>
              <p>
                <span className="todo">TODO(content)</span> Add the business story here in the owner&apos;s own words: how it
                started, who runs it and what makes the service different.
              </p>
                </>
              )}
            </div>
          </div>
          <PhotoFrame src={getAboutPhoto()?.src} alt={getAboutPhoto()?.alt ?? "Our team and vehicles"} label="Team & fleet photo" className="aspect-[4/3] rounded-[12px]" />
        </div>
      </section>

      <section className="section bg-chandan">
        <div className="container-page grid gap-6 md:grid-cols-3">
          {[
            {
              icon: Compass,
              title: "Our mission",
              text: c.mission ?? "To make every journey safe, comfortable and stress-free, with honest quotations and courteous drivers.",
            },
            {
              icon: Eye,
              title: "Our vision",
              text: c.vision ?? "To be the travel partner families and pilgrims trust first when they visit Dwarka and Saurashtra.",
            },
            {
              icon: HeartHandshake,
              title: "Our commitment",
              text: c.commitment ?? "Your journey is our responsibility — from the first enquiry to the final drop.",
            },
          ].map(({ icon: I, title, text }) => (
            <div key={title} className="card p-7">
              <I className="h-8 w-8 text-haldi-dark" aria-hidden="true" />
              <h2 className="mt-4 text-2xl">{title}</h2>
              <p className="mt-2 text-muted">{text}</p>
            </div>
          ))}
        </div>
        {!(c.mission && c.vision && c.commitment) && (
          <p className="container-page mt-6 text-xs text-muted">
            <span className="todo">TODO(content)</span> Review mission, vision and commitment wording (Admin → Pages &amp; Content).
          </p>
        )}
      </section>

      <section className="section">
        <div className="container-page">
          <SectionHeading eyebrow="Where we serve" title="Dwarka and beyond" text="We are based in Dwarka and travel across Gujarat." />
          <ul className="flex flex-wrap gap-3">
            {destinations.map((d) => (
              <li key={d.name} className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-sm font-medium text-kumkum">
                <MapPin className="h-4 w-4 text-haldi-dark" aria-hidden="true" /> {d.name}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <EnquirySection />
    </>
  );
}
