import Image from "next/image";
import { Camera } from "lucide-react";
import { getGallery } from "@/services/content";
import { pageMetadata } from "@/lib/seo";
import { PageBanner } from "@/components/ui/primitives";
import { EnquirySection } from "@/components/enquiry/enquiry-section";

export const metadata = pageMetadata({
  title: "Gallery",
  description: "Photos of our vehicles and the destinations we travel to around Dwarka and Gujarat.",
  path: "/gallery",
});

export default async function GalleryPage() {
  const gallery = await getGallery();
  return (
    <>
      <PageBanner eyebrow="Gallery" title="Our fleet & journeys" subtitle="Our vehicles and the places we travel to." />
      <section className="section">
        <div className="container-page">
          {gallery.length ? (
            <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
              {gallery.map((g) => (
                <figure key={g.src} className="group relative mb-4 break-inside-avoid overflow-hidden rounded-md">
                  <Image src={g.src} alt={g.alt} width={800} height={600} className="h-auto w-full transition duration-500 group-hover:scale-105" />
                  <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-dark/90 to-transparent p-4 pt-10 text-sm text-white opacity-0 transition group-hover:opacity-100">
                    {g.alt}
                  </figcaption>
                </figure>
              ))}
            </div>
          ) : (
            <div className="rounded-md border border-line bg-mist px-6 py-20 text-center">
              <Camera className="mx-auto h-10 w-10 text-navy" aria-hidden="true" />
              <p className="mt-4 text-2xl font-semibold text-navy">Photos coming soon</p>
              <p className="mx-auto mt-2 max-w-md text-sm text-muted">
                We are adding real photos of our fleet and trips. Until then, message us on WhatsApp and we will gladly share vehicle photos.
              </p>
            </div>
          )}
        </div>
      </section>
      <EnquirySection />
    </>
  );
}
