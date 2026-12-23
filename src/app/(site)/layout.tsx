import { MapPin, Phone } from "lucide-react";
import { telLink } from "@/lib/utils";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { StickyWhatsApp } from "@/components/layout/sticky-whatsapp";
import { JsonLd } from "@/components/ui/primitives";
import { businessJsonLd } from "@/lib/seo";
import { getBusiness } from "@/services/settings";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const b = await getBusiness();
  return (
    <>
      <div className="bg-navy text-sm text-white/90">
        <div className="mx-auto flex min-h-9 w-full max-w-[1400px] items-center justify-between gap-4 px-5 py-1.5 md:px-8">
          <p className="hidden items-center gap-2 md:flex">
            <MapPin className="h-4 w-4" aria-hidden="true" /> Dwarka, Gujarat
          </p>
          <ul className="flex w-full flex-col gap-y-1 md:w-auto md:flex-row md:gap-x-6">
            {b.owners.map((o) => (
              <li key={o.phone}>
                <a href={telLink(o.phone)} className="flex items-center justify-between gap-2 hover:underline md:justify-start">
                  <span className="flex items-center gap-2">
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" /> {o.name}
                  </span>
                  <span className="font-semibold text-white">{o.phone}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <Header phone={b.phone} whatsapp={b.whatsapp} />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer />
      <StickyWhatsApp whatsapp={b.whatsapp} />
      <JsonLd data={businessJsonLd(b)} />
    </>
  );
}
