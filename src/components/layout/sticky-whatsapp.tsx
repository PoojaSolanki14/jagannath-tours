import { site } from "@/config/site";
import { whatsappUrl } from "@/lib/utils";
import { WhatsAppIcon } from "@/components/ui/icons";

/** Floating WhatsApp button (Master Plan: optional sticky WhatsApp on mobile). */
export function StickyWhatsApp({ whatsapp }: { whatsapp: string }) {
  return (
    <a
      href={whatsappUrl(whatsapp, `Hello ${site.name}, I would like to enquire about a trip.`)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="ping-ring no-print fixed right-4 bottom-4 z-40 isolate flex h-14 w-14 items-center justify-center rounded-full bg-[#1fa855] text-white shadow-[0_8px_24px_-6px_rgba(31,168,85,0.6)] transition hover:scale-105 md:right-6 md:bottom-6"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
