import { getFaqGroups } from "@/services/content";
import { services } from "@/data/services";
import { faqJsonLd, pageMetadata } from "@/lib/seo";
import { FaqList, JsonLd, PageBanner } from "@/components/ui/primitives";
import { EnquirySection } from "@/components/enquiry/enquiry-section";

export const metadata = pageMetadata({
  title: "Frequently Asked Questions",
  description: "Answers to common questions about booking Tempo Travellers, tour packages, airport transfers and taxis in Dwarka.",
  path: "/faq",
});

export default async function FaqPage() {
  const faqs = await getFaqGroups();
  const groups = [
    { title: "General", faqs: faqs.general ?? [] },
    ...services.map((s) => ({ title: s.shortName, faqs: faqs[s.slug] ?? [] })),
  ].filter((g) => g.faqs.length);

  return (
    <>
      <PageBanner eyebrow="FAQ" title="Frequently asked questions" subtitle="Can't find your answer? Send us an enquiry or message us on WhatsApp." />
      <section className="section">
        <div className="container-read">
          <nav aria-label="FAQ topics" className="mb-10 flex flex-wrap gap-2">
            {groups.map((g) => (
              <a
                key={g.title}
                href={`#${g.title.toLowerCase().replace(/\s+/g, "-")}`}
                className="rounded-full border border-line px-4 py-2 text-sm font-medium text-kumkum transition hover:border-haldi hover:bg-haldi-soft"
              >
                {g.title}
              </a>
            ))}
          </nav>
          <div className="space-y-12">
            {groups.map((g) => (
              <div key={g.title} id={g.title.toLowerCase().replace(/\s+/g, "-")} className="scroll-mt-24">
                <h2 className="mb-5 text-2xl">{g.title}</h2>
                <FaqList faqs={g.faqs} />
              </div>
            ))}
          </div>
        </div>
      </section>
      <EnquirySection title="Still have a question?" />
      <JsonLd data={faqJsonLd(groups.flatMap((g) => g.faqs))} />
    </>
  );
}
