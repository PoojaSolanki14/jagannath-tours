import { Compass, Eye, HeartHandshake, MapPin, Phone } from "lucide-react";
import { destinations } from "@/data/misc";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/config/site";
import { telLink } from "@/lib/utils";
import { getBusiness } from "@/services/settings";
import { buttonClass } from "@/components/ui/button";
import { PageBanner, PhotoFrame, SectionHeading } from "@/components/ui/primitives";
import { EnquirySection } from "@/components/enquiry/enquiry-section";
import { paragraphs } from "@/components/rich-text";
import { heroArt } from "@/data/art";
import { heroPhoto } from "@/data/photos";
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
  const { owners } = await getBusiness();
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
                </>
              )}
            </div>
          </div>
          <PhotoFrame src={getAboutPhoto()?.src ?? heroPhoto ?? undefined} art={heroArt} alt={getAboutPhoto()?.alt ?? "Jagannath Tours Tempo Traveller at Dwarka"} className={`rounded-md ${getAboutPhoto() ? "aspect-[4/3]" : "aspect-[1.95/1]"}`} sizes="(min-width: 1024px) 620px, 100vw" />
        </div>
      </section>

      <section className="pb-16 md:pb-24">
        <div className="container-page">
          <SectionHeading eyebrow="Owners" title="Talk to us directly" className="mb-8" />
          <ul className="grid gap-5 md:grid-cols-2">
            {owners.map((o) => (
              <li key={o.phone} className="flex flex-wrap items-center justify-between gap-4 rounded-md border border-line p-6">
                <span>
                  <span className="block text-2xl font-bold text-navy">{o.name}</span>
                  <span className="text-muted">Owner, {site.name}</span>
                </span>
                <a href={telLink(o.phone)} className={buttonClass("navy", "lg")}>
                  <Phone className="h-5 w-5" aria-hidden="true" /> {o.phone}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section bg-mist">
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
              <I className="h-8 w-8 text-navy" aria-hidden="true" />
              <h2 className="mt-4 text-2xl">{title}</h2>
              <p className="mt-2 text-muted">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container-page">
          <SectionHeading eyebrow="Where we serve" title="Dwarka and beyond" text="We are based in Dwarka and travel across Gujarat." />
          <ul className="flex flex-wrap gap-3">
            {destinations.map((d) => (
              <li key={d.name} className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-sm font-medium text-navy">
                <MapPin className="h-4 w-4 text-navy" aria-hidden="true" /> {d.name}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <EnquirySection />
    </>
  );
}
