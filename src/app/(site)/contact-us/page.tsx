import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/config/site";
import { addressLine, getBusiness } from "@/services/settings";
import { pageMetadata } from "@/lib/seo";
import { telLink, whatsappUrl } from "@/lib/utils";
import { WhatsAppIcon } from "@/components/ui/icons";
import { AdvanceNote, PageBanner } from "@/components/ui/primitives";
import { EnquiryForm } from "@/components/enquiry/enquiry-form";

export const metadata = pageMetadata({
  title: "Contact Us",
  description: `Contact ${site.name} in Dwarka — call, WhatsApp, email or send an enquiry for a quotation.`,
  path: "/contact-us",
});

export default async function ContactPage() {
  const b = await getBusiness();
  const a = b.address;
  const cards: { icon: typeof Phone; title: string; value: string; href?: string }[] = [
    ...b.owners.map((o) => ({ icon: Phone, title: `${o.name}, Owner`, value: o.phone, href: telLink(o.phone) })),
    ...(b.email ? [{ icon: Mail, title: "Email", value: b.email, href: `mailto:${b.email}` }] : []),
    { icon: MapPin, title: "Visit us", value: addressLine(a) },
    { icon: Clock, title: "Support", value: b.hours },
  ];

  return (
    <>
      <PageBanner eyebrow="Contact" title="We'd love to plan your journey" subtitle="Call, message us on WhatsApp or send an enquiry and we will reply with a quotation." />

      <section className="section">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.25fr]">
          <div className="space-y-4">
            <a
              href={whatsappUrl(b.whatsapp, `Hello ${site.name}, I would like to enquire about a trip.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-md bg-[#178044] p-5 text-white transition hover:bg-[#126a38]"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/15">
                <WhatsAppIcon className="h-6 w-6" />
              </span>
              <span>
                <span className="block text-lg font-semibold">Chat on WhatsApp</span>
                <span className="text-sm text-white/85">Fastest way to get a quotation</span>
              </span>
            </a>
            {cards.map(({ icon: I, title, value, href }) => {
              const body = (
                <>
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-mist text-navy">
                    <I className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm text-muted">{title}</span>
                    <span className="block text-lg font-semibold text-navy wrap-anywhere">{value}</span>
                  </span>
                </>
              );
              return href ? (
                <a key={title} href={href} className="card flex items-center gap-4 p-5">
                  {body}
                </a>
              ) : (
                <div key={title} className="card flex items-center gap-4 p-5">
                  {body}
                </div>
              );
            })}
          </div>

          <div className="rounded-md border border-line bg-white p-5 shadow-[var(--shadow-soft)] md:p-8">
            <h2 className="mb-6 text-2xl md:text-3xl">Send an enquiry</h2>
            <AdvanceNote className="mb-6" />
            <EnquiryForm />
          </div>
        </div>
      </section>

      <section className="bg-mist">
        <div className="container-page py-12 md:py-16">
          <div className="overflow-hidden rounded-md border border-line shadow-[var(--shadow-soft)]">
            <iframe
              title={`Map showing ${site.name} in Dwarka`}
              src={b.mapEmbed}
              className="h-[360px] w-full md:h-[440px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`ICICI Bank, ${addressLine(a).replace(/^Opp\. ICICI Bank, /, "")}`)}`} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-sm font-semibold text-navy underline decoration-brand underline-offset-4">
            Open in Google Maps
          </a>
        </div>
      </section>
    </>
  );
}
