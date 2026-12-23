import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, MapPin, Quote, Star } from "lucide-react";
import { services } from "@/data/services";
import { destinationArt, heroArt } from "@/data/art";
import { heroPhoto } from "@/data/photos";
import { getAboutPhoto, getDestinations, getFaqGroups, getPageContent, getPublishedPackages, getPublishedVehicles, getTestimonials } from "@/services/content";
import { faqJsonLd, pageMetadata } from "@/lib/seo";
import { whyChooseUs } from "@/data/misc";
import { site } from "@/config/site";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icons";
import { AdvanceNote, FaqList, JsonLd, PhotoFrame, SectionHeading } from "@/components/ui/primitives";
import { TripFinder } from "@/components/trip-finder";
import { YatraPlanner } from "@/components/yatra-planner";
import { PackageCard, VehicleCard } from "@/components/cards";
import { EnquirySection } from "@/components/enquiry/enquiry-section";
import type { IconName } from "@/types/content";

const promises: { icon: IconName; text: string }[] = [
  { icon: "map", text: "Local to Dwarka" },
  { icon: "sparkles", text: "Clean AC vehicles" },
  { icon: "shield", text: "Experienced drivers" },
  { icon: "headset", text: "24x7 support" },
];

export async function generateMetadata() {
  const c = await getPageContent("home.hero");
  return {
    ...pageMetadata({
      title: c?.seoTitle || `${site.name} — Tempo Traveller, Tours & Taxi in Dwarka`,
      description: c?.seoDescription || site.description,
      path: "/",
    }),
    title: { absolute: c?.seoTitle || `${site.name} — Tempo Traveller, Tours & Taxi in Dwarka` },
  };
}

export default async function HomePage() {
  const [vehicles, packages, testimonials, faqGroups, hero, destinations] = await Promise.all([
    getPublishedVehicles(),
    getPublishedPackages(),
    getTestimonials(),
    getFaqGroups(),
    getPageContent("home.hero"),
    getDestinations(),
  ]);
  const heroText = hero?.fields ?? {};
  const generalFaqs = faqGroups.general ?? [];
  const homeVehicles = [...vehicles].sort((a, b) => Number(b.featured) - Number(a.featured)).slice(0, 4);
  const aboutPhoto = getAboutPhoto();

  return (
    <>
      {/* ---------------- Hero ---------------- */}
      <section className="px-2.5 md:px-5">
        <div className="relative isolate mx-auto flex max-w-[1400px] overflow-hidden rounded-t-md bg-navy-dark md:rounded-md xl:min-h-[580px]">
          {/* phones: the picture sits under the text; wide screens: it fills the whole block */}
          <div className="absolute inset-x-0 bottom-0 -z-10 h-[330px] md:h-[400px] xl:left-[18%] xl:h-full">
            <Image
              src={heroPhoto ?? heroArt}
              alt="Jagannath Tours Tempo Traveller at Dwarka"
              fill
              priority
              sizes="(min-width: 1400px) 1400px, 100vw"
              className="object-cover object-[100%_100%]"
            />
            <div
              className="absolute inset-0 bg-gradient-to-b from-navy-dark to-transparent to-60% xl:bg-gradient-to-r xl:via-navy-dark/60 xl:via-25% xl:to-55%"
              aria-hidden="true"
            />
          </div>
          <div className="container-page pt-10 pb-[300px] md:pt-16 md:pb-[340px] xl:self-center xl:py-16">
            <p className="text-lg font-semibold text-gold" lang="gu">
              ॥ શ્રી દ્વારકાધીશ ॥
            </p>
            <h1 className="mt-4 max-w-[620px] text-[42px] leading-[1.04] text-white sm:text-[56px] xl:text-[68px]">
              {heroText.heading ?? "Your Dwarka yatra, planned by locals."}
            </h1>
            <p className="mt-5 max-w-[500px] text-[17px] text-white/85 md:text-lg">
              {heroText.text ?? "Tempo Travellers, temple darshan packages, airport pickups and outstation taxis for the whole parivaar."}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <ButtonLink href="#enquire" size="lg">
                Plan my yatra <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href="/vehicles" size="lg" variant="outline-gold">
                See vehicles
              </ButtonLink>
            </div>
          </div>
        </div>
        <div className="mx-auto max-w-[1240px] xl:px-0">
          <TripFinder destinations={destinations.map((d) => d.name)} whatsapp={site.whatsapp} />
          <AdvanceNote className="mt-5" />
          <ul className="grid grid-cols-2 gap-x-4 gap-y-3 border-b border-line px-2 py-7 text-[15px] text-muted lg:flex lg:justify-between">
            {promises.map((p) => (
              <li key={p.text} className="flex items-center gap-2.5">
                <Icon name={p.icon} className="h-5 w-5 shrink-0 text-navy" /> {p.text}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------------- Vehicles ---------------- */}
      <section className="section">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <SectionHeading eyebrow="Our vehicles" title="A seat for everyone in the family" text="From a compact car to a 25 seater Tempo Traveller." className="mb-0" />
            <MoreLink href="/vehicles">View all vehicles</MoreLink>
          </div>
          <ul className="mt-8 flex flex-wrap gap-2.5" aria-label="Browse by service">
            {services.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/services/${s.slug}`}
                  className="flex h-11 items-center gap-2.5 rounded-md border border-line px-4 text-[15px] font-medium text-navy transition hover:border-navy hover:bg-mist"
                >
                  <Icon name={s.icon} className="h-[18px] w-[18px]" /> {s.shortName}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {homeVehicles.map((v) => (
              <VehicleCard key={v.slug} vehicle={v} />
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- Packages ---------------- */}
      <section className="section bg-mist">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Tour packages"
              title="Dwarka, Somnath and the coast between"
              text="Day-wise plans you can change to suit your dates and group."
              className="mb-0"
            />
            <MoreLink href="/packages">View all packages</MoreLink>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {packages.slice(0, 3).map((p) => (
              <PackageCard key={p.slug} pkg={p} />
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- Two ways to travel ---------------- */}
      <section className="section pb-0 md:pb-0">
        <div className="container-page grid gap-5 lg:grid-cols-2">
          <div className="flex flex-col items-start rounded-md bg-navy p-7 text-white md:p-11">
            <h2 className="text-[30px] leading-[1.1] text-white md:text-[40px]">Your own route, your own pace.</h2>
            <p className="mt-4 max-w-md text-white/80">Choose the temples and stops you want. We suggest the right vehicle and send you a quotation.</p>
            <Ticks light items={["Pick stops in any order", "Send the plan on WhatsApp"]} />
            <ButtonLink href="#plan" size="lg" className="mt-8">
              Build my yatra <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </ButtonLink>
          </div>
          <div className="flex flex-col items-start rounded-md border border-line bg-mist p-7 md:p-11">
            <h2 className="text-[30px] leading-[1.1] md:text-[40px]">Flight to catch? Long drive ahead?</h2>
            <p className="mt-4 max-w-md text-muted">Airport pickup and drop planned around your flight, and taxis to cities across Gujarat.</p>
            <Ticks items={["Door-to-door pickup", "One-way, round trip or multi-city"]} />
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/services/airport-transfer" size="lg" variant="navy">
                Airport transfer
              </ButtonLink>
              <ButtonLink href="/routes" size="lg" variant="outline-navy">
                See routes
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- Build your own yatra ---------------- */}
      <section id="plan" className="section scroll-mt-20">
        <div className="container-page">
          <SectionHeading title="Build your own yatra" text="Tap the places you want to visit, tell us how many are coming, and send us the plan." />
          <YatraPlanner vehicles={vehicles.map((v) => ({ name: v.name, seats: v.seats }))} whatsapp={site.whatsapp} />
        </div>
      </section>

      {/* ---------------- About ---------------- */}
      <section className="section bg-mist">
        <div className="container-page grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          {aboutPhoto ? (
            <PhotoFrame src={aboutPhoto.src} alt={aboutPhoto.alt} className="aspect-[4/3] rounded-md" sizes="(min-width: 1024px) 620px, 100vw" />
          ) : (
            <Image
              src="/images/banner.jpg"
              alt={`Welcome to ${site.name}`}
              width={1600}
              height={582}
              sizes="(min-width: 1024px) 620px, 100vw"
              className="h-auto w-full rounded-md"
            />
          )}
          <div>
            <SectionHeading eyebrow="About us" title={site.tagline} className="mb-7" />
            <dl className="divide-y divide-line border-y border-line">
              {whyChooseUs.slice(0, 4).map((w) => (
                <div key={w.title} className="grid gap-1 py-4 sm:grid-cols-[200px_1fr] sm:gap-5">
                  <dt className="font-semibold text-navy">{w.title}</dt>
                  <dd className="text-[15px] text-muted">{w.text}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-7">
              <MoreLink href="/about-us">More about us</MoreLink>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- Destinations ---------------- */}
      <section className="section">
        <div className="container-page">
          <SectionHeading eyebrow="Where we go" title="Places we drive to" text="Temples and coastal towns around Dwarka and Saurashtra." />
          <div className="grid gap-x-5 gap-y-9 sm:grid-cols-2 lg:grid-cols-6">
            {destinations.map((d) => (
              <article key={d.name} className="sm:max-lg:first:col-span-2 lg:col-span-2 lg:nth-[-n+2]:col-span-3">
                <PhotoFrame src={d.image} art={destinationArt(d.name)} alt={d.name} className="aspect-[16/9] rounded-md" sizes="(min-width: 640px) 50vw, 100vw" />
                <h3 className="mt-4 flex items-center gap-2 text-xl">
                  <MapPin className="h-5 w-5 text-brand" aria-hidden="true" /> {d.name}
                </h3>
                <p className="mt-1 text-[15px] text-muted">{d.text}</p>
                {d.image && d.credit && (
                  <p className="mt-1 text-xs text-muted">
                    Photo:{" "}
                    <a href={d.credit.source} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-navy">
                      {d.credit.text}
                    </a>
                    ,{" "}
                    <a href={d.credit.licenceUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-navy">
                      {d.credit.licence}
                    </a>
                  </p>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- Reviews: only shown when genuine testimonials exist ---------------- */}
      {testimonials.length > 0 && (
        <section className="section bg-mist">
          <div className="container-page">
            <SectionHeading eyebrow="Reviews" title="What Our Travellers Say" />
            <div className="grid gap-6 md:grid-cols-3">
              {testimonials.slice(0, 3).map((t) => (
                <figure key={t.name + t.text.slice(0, 10)} className="card p-6">
                  <Quote className="h-8 w-8 text-gold" aria-hidden="true" />
                  {t.rating && (
                    <div className="mt-3 flex gap-0.5" aria-label={`${t.rating} out of 5 stars`}>
                      {Array.from({ length: t.rating }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-gold text-gold" aria-hidden="true" />
                      ))}
                    </div>
                  )}
                  <blockquote className="mt-3 text-muted">{t.text}</blockquote>
                  <figcaption className="mt-4 font-semibold text-navy">
                    {t.name}
                    {t.location && <span className="font-normal text-muted"> · {t.location}</span>}
                  </figcaption>
                </figure>
              ))}
            </div>
            <div className="mt-8">
              <Link href="/testimonials" className="font-semibold text-navy underline decoration-brand underline-offset-4">
                Read all reviews
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* ---------------- FAQ ---------------- */}
      <section className="section border-t border-line">
        <div className="container-page grid gap-8 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
          <div>
            <SectionHeading title="Questions before you book" className="mb-6" />
            <MoreLink href="/faq">See all FAQs</MoreLink>
          </div>
          <FaqList faqs={generalFaqs.slice(0, 5)} />
        </div>
      </section>

      <EnquirySection />
      <JsonLd data={faqJsonLd(generalFaqs)} />
    </>
  );
}

function MoreLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="group inline-flex min-h-11 shrink-0 items-center gap-2 font-semibold text-navy hover:text-brand">
      {children} <ArrowRight className="h-5 w-5 text-brand transition group-hover:translate-x-1" aria-hidden="true" />
    </Link>
  );
}

function Ticks({ items, light }: { items: string[]; light?: boolean }) {
  return (
    <ul className="mt-6 space-y-2.5">
      {items.map((t) => (
        <li key={t} className="flex items-center gap-2.5">
          <Check className={light ? "h-5 w-5 text-gold" : "h-5 w-5 text-brand"} aria-hidden="true" /> {t}
        </li>
      ))}
    </ul>
  );
}
