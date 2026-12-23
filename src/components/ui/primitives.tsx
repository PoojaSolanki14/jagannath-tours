import Image from "next/image";
import { IndianRupee, Plus } from "lucide-react";
import { site } from "@/config/site";
import type { Faq, Price, PhotoCredit } from "@/types/content";
import { cn, priceText } from "@/lib/utils";

/* ---------- Page banner: inset navy block, same shape as the homepage hero ---------- */
export function PageBanner({
  title,
  subtitle,
  eyebrow,
  children,
}: {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="px-2.5 md:px-5">
      <div className="mx-auto max-w-[1400px] rounded-md bg-navy">
        <div className="container-page py-14 md:py-20">
          {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
          <h1 className="max-w-3xl text-[36px] leading-[1.08] text-white md:text-[54px]">{title}</h1>
          {subtitle && <p className="mt-5 max-w-2xl text-base text-white/80 md:text-lg">{subtitle}</p>}
          {children}
        </div>
      </div>
    </section>
  );
}

/* ---------- Section heading ---------- */
export function SectionHeading({
  eyebrow,
  title,
  text,
  align = "left",
  light = false,
  className,
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  align?: "left" | "center";
  light?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("mb-10 max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && <p className={cn(light ? "eyebrow" : "eyebrow-dark", "mb-3.5")}>{eyebrow}</p>}
      <h2 className={cn("text-[32px] leading-[1.1] md:text-[44px]", light && "text-white")}>{title}</h2>
      {text && <p className={cn("mt-4", light ? "text-white/80" : "text-muted")}>{text}</p>}
    </div>
  );
}

/* ---------- Price label ---------- */
export function PriceLabel({ price, className, light }: { price: Price; className?: string; light?: boolean }) {
  const quote = price.mode !== "FIXED" || typeof price.amountPaise !== "number";
  return (
    <p className={cn("leading-tight", className)}>
      {!quote && <span className={cn("block text-[13px]", light ? "text-white/60" : "text-muted")}>Starting from</span>}
      <span className={cn("font-semibold", light ? "text-gold" : "text-navy", quote ? "text-sm" : "text-lg")}>
        {priceText(price)}
      </span>
    </p>
  );
}

/* ---------- Highlighted advance payment rule (percentage is set in src/config/site.ts) ---------- */
export function AdvanceNote({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-4 rounded-md border-2 border-gold bg-[#fff7e3] p-4 text-left", className)}>
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand text-white">
        <IndianRupee className="h-5 w-5" aria-hidden="true" />
      </span>
      <p className="leading-snug">
        <strong className="block text-lg font-bold text-navy">{site.advancePercent}% advance payment</strong>
        <span className="text-[15px] text-ink">Pay {site.advancePercent}% of the total fare first to confirm your booking and the balance at pickup, by UPI or cash. No refund if you cancel, but you can postpone or extend your date if you tell us at least {site.dateChangeDays} days before.</span>
      </p>
    </div>
  );
}

/* ---------- Photo frame: the real photo, or a drawing until one is uploaded ---------- */
export function PhotoFrame({
  src,
  art,
  alt,
  className,
  priority,
  sizes = "(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw",
}: {
  src?: string;
  /** drawing from src/data/art.ts */
  art?: string;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  const image = src ?? art;
  return (
    <div className={cn("relative aspect-video overflow-hidden bg-mist", className)}>
      {image && <Image src={image} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />}
    </div>
  );
}

/* ---------- Photo credit required by some free licences ---------- */
export function PhotoCreditLine({ credit, className }: { credit: PhotoCredit; className?: string }) {
  const link = "underline underline-offset-2 hover:no-underline";
  return (
    <p className={cn("text-xs text-muted", className)}>
      Photo:{" "}
      <a href={credit.source} target="_blank" rel="noopener noreferrer" className={link}>
        {credit.text}
      </a>
      ,{" "}
      <a href={credit.licenceUrl} target="_blank" rel="noopener noreferrer" className={link}>
        {credit.licence}
      </a>
    </p>
  );
}

/* ---------- FAQ accordion (native details/summary: accessible, no JS) ---------- */
export function FaqList({ faqs, className }: { faqs: Faq[]; className?: string }) {
  if (!faqs.length) return null;
  return (
    <div className={cn("divide-y divide-line overflow-hidden rounded-md border border-line bg-white", className)}>
      {faqs.map((f) => (
        <details key={f.question} className="group">
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-semibold text-navy hover:bg-mist [&::-webkit-details-marker]:hidden">
            {f.question}
            <Plus className="h-5 w-5 shrink-0 text-brand transition group-open:rotate-45" aria-hidden="true" />
          </summary>
          <p className="px-5 pb-5 text-muted">{f.answer}</p>
        </details>
      ))}
    </div>
  );
}

/* ---------- JSON-LD structured data ---------- */
export function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
