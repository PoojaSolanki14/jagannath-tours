import { MessageSquareQuote, Quote, Star } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import { whatsappUrl } from "@/lib/utils";
import { buttonClass } from "@/components/ui/button";
import { PageBanner } from "@/components/ui/primitives";
import { getBusiness } from "@/services/settings";
import { getTestimonials } from "@/services/content";
import { EnquirySection } from "@/components/enquiry/enquiry-section";

export const metadata = pageMetadata({
  title: "Testimonials",
  description: "What travellers say about their journeys with Jagannath Tours & Travels.",
  path: "/testimonials",
});

export default async function TestimonialsPage() {
  const [biz, testimonials] = await Promise.all([getBusiness(), getTestimonials()]);
  return (
    <>
      <PageBanner eyebrow="Testimonials" title="What our travellers say" subtitle="Genuine reviews from customers, shared with their permission." />
      <section className="section">
        <div className="container-page">
          {testimonials.length ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {testimonials.map((t) => (
                <figure key={t.name + t.text.slice(0, 10)} className="card flex flex-col p-6">
                  <Quote className="h-8 w-8 text-haldi" aria-hidden="true" />
                  {t.rating && (
                    <div className="mt-3 flex gap-0.5" aria-label={`${t.rating} out of 5 stars`}>
                      {Array.from({ length: t.rating }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-haldi text-haldi" aria-hidden="true" />
                      ))}
                    </div>
                  )}
                  <blockquote className="mt-3 flex-1 text-muted">{t.text}</blockquote>
                  <figcaption className="mt-5 border-t border-line pt-4">
                    <span className="font-semibold text-kumkum">{t.name}</span>
                    {t.location && <span className="text-sm text-muted"> · {t.location}</span>}
                    {t.service && <span className="badge mt-1 block">{t.service}</span>}
                  </figcaption>
                </figure>
              ))}
            </div>
          ) : (
            <div className="rounded-[12px] border border-dashed border-line bg-chandan px-6 py-20 text-center">
              <MessageSquareQuote className="mx-auto h-10 w-10 text-haldi-dark" aria-hidden="true" />
              <p className="mt-4 font-serif text-2xl text-kumkum">Travelled with us?</p>
              <p className="mx-auto mt-2 max-w-md text-sm text-muted">
                We would love to hear about your journey. Share your feedback on WhatsApp and, with your permission, we will add it here.
              </p>
              <a href={whatsappUrl(biz.whatsapp, "Hello, I would like to share feedback about my trip.")} target="_blank" rel="noopener noreferrer" className={buttonClass("kumkum", "md", "mt-6")}>
                Share your feedback
              </a>
            </div>
          )}
        </div>
      </section>
      <EnquirySection />
    </>
  );
}
