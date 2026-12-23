import { MapPin } from "lucide-react";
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
        <div className="mx-auto flex h-9 w-full max-w-[1400px] items-center justify-between gap-4 px-5 md:px-8">
          <p className="flex items-center gap-2">
            <MapPin className="h-4 w-4" aria-hidden="true" /> Dwarka, Gujarat
          </p>
          <p>
            <span className="hidden sm:inline">24x7 support: </span>
            <a href={telLink(b.phone)} className="font-semibold text-white hover:underline">
              {b.phone}
            </a>
          </p>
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
