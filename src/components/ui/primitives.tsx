import Image from "next/image";
import { ChevronDown, ImageIcon } from "lucide-react";
import type { Faq, Price } from "@/types/content";
import { cn, priceText } from "@/lib/utils";
import { Shikhara } from "./motifs";

/* ---------- Page banner: bandhani-red block with a toran and a scalloped edge ---------- */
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
    <section className="bg-kumkum-pattern scallop-bottom relative">
      <div className="toran absolute inset-x-0 top-0 opacity-90" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <Shikhara className="absolute -right-10 bottom-0 h-[85%] text-kumkum-dark/60 md:right-10" />
      </div>
      <div className="container-page relative pt-16 pb-14 md:pt-24 md:pb-20">
        {eyebrow && <p className="eyebrow rise mb-3">{eyebrow}</p>}
        <h1 style={{ "--d": 1 } as React.CSSProperties} className="rise max-w-3xl text-[38px] leading-[1.1] text-white md:text-[56px]">{title}</h1>
        <div className="ornament mt-5" />
        {subtitle && <p style={{ "--d": 2 } as React.CSSProperties} className="rise mt-5 max-w-2xl text-base text-white/80 md:text-lg">{subtitle}</p>}
        {children}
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
    <div className={cn("reveal mb-10 max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && <p className={cn(light ? "eyebrow" : "eyebrow-dark", "mb-3")}>{eyebrow}</p>}
      <h2 className={cn("text-[32px] leading-[1.15] md:text-[44px]", light && "text-white")}>{title}</h2>
      <div className={cn("ornament mt-4", align === "center" && "mx-auto")} />
      {text && <p className={cn("mt-4", light ? "text-white/75" : "text-muted")}>{text}</p>}
    </div>
  );
}

/* ---------- Price label ---------- */
export function PriceLabel({ price, className, light }: { price: Price; className?: string; light?: boolean }) {
  const quote = price.mode !== "FIXED" || typeof price.amountPaise !== "number";
  return (
    <p className={cn("leading-tight", className)}>
      {!quote && <span className={cn("block text-[11px] uppercase tracking-wider", light ? "text-white/60" : "text-muted")}>Starting from</span>}
      <span className={cn("font-semibold", light ? "text-haldi" : "text-haldi-text", quote ? "text-sm" : "text-lg")}>
        {priceText(price)}
      </span>
    </p>
  );
}

/* ---------- Photo frame (real image or a styled placeholder) ---------- */
export function PhotoFrame({
  src,
  alt,
  label,
  className,
  priority,
  sizes = "(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw",
}: {
  src?: string;
  alt: string;
  label?: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  return (
    <div className={cn("relative aspect-video overflow-hidden bg-kumkum", className)}>
      {src ? (
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
      ) : (
        <div className="bg-kumkum-pattern flex h-full w-full flex-col items-center justify-center gap-2 text-center" role="img" aria-label={alt}>
          <div className="mandala absolute inset-0 opacity-70" aria-hidden="true" />
          <Shikhara className="absolute bottom-0 left-1/2 h-[70%] -translate-x-1/2 text-kumkum-dark/70" />
          <span className="relative px-4 font-display text-2xl text-white">{label ?? alt}</span>
          <span className="relative inline-flex items-center gap-1.5 font-hand text-sm text-haldi">
            <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" /> photo coming soon
          </span>
        </div>
      )}
    </div>
  );
}

/* ---------- FAQ accordion (native details/summary: accessible, no JS) ---------- */
export function FaqList({ faqs, className }: { faqs: Faq[]; className?: string }) {
  if (!faqs.length) return null;
  return (
    <div className={cn("divide-y divide-dashed divide-line overflow-hidden rounded-[14px] border border-line bg-white", className)}>
      {faqs.map((f) => (
        <details key={f.question} className="group">
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-medium text-kumkum hover:bg-chandan/60 [&::-webkit-details-marker]:hidden">
            {f.question}
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-haldi-soft text-kumkum transition group-open:rotate-180 group-open:bg-kumkum group-open:text-haldi">
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            </span>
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
