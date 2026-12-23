import { Clock, Mail, Phone } from "lucide-react";
import { site } from "@/config/site";
import { telLink, whatsappUrl } from "@/lib/utils";
import { getBusiness } from "@/services/settings";
import { buttonClass } from "@/components/ui/button";
import { AdvanceNote } from "@/components/ui/primitives";
import { WhatsAppIcon } from "@/components/ui/icons";
import { EnquiryForm } from "./enquiry-form";
import type { ComponentProps } from "react";

/**
 * The block every public page ends with: an enquiry form plus a WhatsApp option
 * (Master Plan, UI prompt B: "Every page ends with an enquiry form and a WhatsApp option").
 */
export async function EnquirySection({
  title = "Plan your journey with us",
  text = "Tell us where and when you want to travel. Fill in the form and press the button — WhatsApp opens with your details ready to send to us.",
  whatsappMessage,
  form,
  id = "enquire",
}: {
  title?: string;
  text?: string;
  whatsappMessage?: string;
  form?: ComponentProps<typeof EnquiryForm>;
  id?: string;
}) {
  const b = await getBusiness();
  return (
    <section id={id} className="section scroll-mt-20 bg-mist">
      <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.35fr] lg:gap-14">
        <div>
          <p className="eyebrow-dark mb-3.5">Enquire now</p>
          <h2 className="text-[32px] leading-[1.1] md:text-[44px]">{title}</h2>
          <p className="mt-5 text-muted">{text}</p>
          <AdvanceNote className="mt-6" />

          <div className="mt-8 space-y-3">
            <a
              href={whatsappUrl(b.whatsapp, whatsappMessage ?? `Hello ${site.name}, I would like a quotation.`)}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClass("whatsapp", "lg", "w-full sm:w-auto")}
            >
              <WhatsAppIcon className="h-5 w-5" /> Chat on WhatsApp
            </a>
            <ul className="space-y-3 pt-4 text-base text-muted">
              <li>
                <a href={telLink(b.phone)} className="inline-flex items-center gap-3 hover:text-navy">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-navy">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </span>
                  {b.phone}
                </a>
              </li>
              {b.phone2 && (
                <li>
                  <a href={telLink(b.phone2)} className="inline-flex items-center gap-3 hover:text-navy">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-navy">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                    </span>
                    {b.phone2}
                  </a>
                </li>
              )}
              {b.email && (
                <li>
                  <a href={`mailto:${b.email}`} className="inline-flex items-center gap-3 hover:text-navy">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-navy">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </span>
                    {b.email}
                  </a>
                </li>
              )}
              <li className="inline-flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-navy">
                  <Clock className="h-4 w-4" aria-hidden="true" />
                </span>
                {b.hours}
              </li>
            </ul>
          </div>
        </div>

        <div className="rounded-md border border-line bg-white p-5 shadow-[var(--shadow-soft)] md:p-8">
          <EnquiryForm {...form} />
        </div>
      </div>
    </section>
  );
}
