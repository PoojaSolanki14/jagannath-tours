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
      <div className="bg-kumkum-dark text-[13px] text-white/80">
        <div className="container-page flex h-9 items-center justify-between gap-4">
          <p>
            <span lang="gu" className="font-semibold text-haldi">
              ॥ જય દ્વારકાધીશ ॥
            </span>
            <span className="ml-2 hidden sm:inline">Jai Dwarkadhish — welcome to the land of Shri Krishna</span>
          </p>
          <p className="hidden md:block">
            <span className="font-semibold text-haldi">24x7</span> support · {b.phone}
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
