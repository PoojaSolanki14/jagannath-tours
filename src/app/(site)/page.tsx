import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Quote, Star } from "lucide-react";
import { services } from "@/data/services";
import { getDestinations, getFaqGroups, getPageContent, getPublishedPackages, getPublishedVehicles, getTestimonials } from "@/services/content";
import { pageMetadata } from "@/lib/seo";
import { whyChooseUs } from "@/data/misc";
import { site } from "@/config/site";
import { faqJsonLd } from "@/lib/seo";
import { ButtonLink } from "@/components/ui/button";
import { FaqList, JsonLd, PhotoFrame, SectionHeading } from "@/components/ui/primitives";
import { Shikhara, Waves } from "@/components/ui/motifs";
import { DestinationBoard } from "@/components/destination-board";
import { YatraPlanner } from "@/components/yatra-planner";
import { PackageCard, ServiceCard, VehicleCard } from "@/components/cards";
import { EnquiryForm } from "@/components/enquiry/enquiry-form";
import { EnquirySection } from "@/components/enquiry/enquiry-section";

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
  const featured = vehicles.filter((v) => v.featured);
  const featuredVehicles = (featured.length ? featured : vehicles).slice(0, 3);
  const popularPackages = packages.slice(0, 3);

  return (
    <>
      {/* ---------------- Hero + Yatra slip ---------------- */}
      <section className="relative overflow-hidden bg-chandan">
        <div className="mandala pointer-events-none absolute -left-40 -top-24 h-[520px] w-[520px] rounded-full opacity-[2.5]" aria-hidden="true" />
        {/* welcome banner */}
        <div className="container-page relative z-10 pt-10 md:pt-12">
          <div className="rise overflow-hidden rounded-[14px] border-4 border-haldi bg-kumkum shadow-[6px_6px_0_var(--color-kumkum)] md:rounded-[20px]">
            <Image
              src="/images/banner.jpg"
              alt={`Welcome to ${site.name} — Dwarka temple tours and Tempo Traveller hire`}
              width={1600}
              height={582}
              priority
              sizes="(min-width: 1200px) 1136px, 100vw"
              className="h-auto w-full"
            />
          </div>
        </div>
        <div className="container-page relative grid grid-cols-1 items-center gap-12 pt-12 pb-20 md:pt-16 lg:grid-cols-[1.15fr_1fr] lg:gap-10 lg:pb-28">
          <div className="relative z-10 min-w-0">
            <p className="rise flex flex-wrap items-center gap-x-3 gap-y-1">
              <span lang="gu" className="text-lg font-semibold text-kumkum">
                ॥ શ્રી દ્વારકાધીશ ॥
              </span>
              <span className="eyebrow-dark inline-flex items-center gap-1">
                <MapPin className="h-4 w-4" aria-hidden="true" /> from Dwarka, Gujarat
              </span>
            </p>
            <h1 style={{ "--d": 1 } as React.CSSProperties} className="rise mt-5 text-[38px] leading-[1.05] min-[400px]:text-[44px] sm:text-6xl lg:text-[72px]">
              {heroText.heading ?? (
                <>
                  Your <span className="brush">Dwarka yatra</span>, planned by locals.
                </>
              )}
            </h1>
            <p style={{ "--d": 2 } as React.CSSProperties} className="rise mt-6 max-w-xl text-lg text-muted">
              {heroText.text ?? (
                <>
                  Tempo Travellers for the whole parivaar, temple darshan packages, airport pickups and outstation taxis — from
                  people who live a few streets from the Gomti ghat.
                </>
              )}
            </p>
            <div style={{ "--d": 3 } as React.CSSProperties} className="rise mt-8 flex flex-col gap-4 sm:flex-row">
              <ButtonLink href="#quick-enquiry" size="lg">
                Plan My Yatra <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href="#plan" size="lg" variant="outline-kumkum">
                Build My Own Yatra
              </ButtonLink>
            </div>
            <ul style={{ "--d": 4 } as React.CSSProperties} className="rise mt-10 flex flex-wrap gap-2.5 text-sm">
              {["Local drivers who know the temple timings", "Clean AC vehicles", "24x7 support"].map((t, i) => (
                <li
                  key={t}
                  className={
                    "rounded-full border border-dashed border-kumkum/40 bg-paper px-3.5 py-1.5 text-ink " +
                    (i === 1 ? "rotate-1" : i === 2 ? "-rotate-1" : "")
                  }
                >
                  <span className="mr-1.5 text-haldi-dark" aria-hidden="true">✦</span>
                  {t}
                </li>
              ))}
            </ul>
          </div>

          {/* Yatra slip — the quick enquiry, styled like a hand-filled travel ticket */}
          <div id="quick-enquiry" className="relative min-w-0 scroll-mt-28">
            <Shikhara className="pointer-events-none absolute -top-40 -right-4 hidden h-72 text-kumkum/15 lg:block" />
            <div style={{ "--d": 3 } as React.CSSProperties} className="rise relative rotate-[0.6deg] [filter:drop-shadow(0_24px_30px_rgba(79,20,20,0.28))]">
              <div className="ticket-top bg-kumkum-pattern rounded-t-[16px] px-6 pt-6 pb-7 text-white md:px-8">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="eyebrow">Yatra slip</p>
                    <h2 className="mt-2 text-3xl text-white md:text-4xl">Where shall we take you?</h2>
                  </div>
                  <span className="stamp h-20 w-20 shrink-0 border-haldi text-center text-base text-haldi">
                    Free{"\n"}quote
                  </span>
                </div>
              </div>
              <div className="ticket-bottom rounded-b-[16px] border-t-2 border-dashed border-kumkum/30 bg-white px-6 pt-6 pb-6 md:px-8">
                <EnquiryForm compact defaultService="tempo-traveller" submitLabel="Send on WhatsApp" />
              </div>
            </div>
          </div>
        </div>
        <Waves className="absolute inset-x-0 bottom-3" />
      </section>

      <DestinationBoard />

      {/* ---------------- Services ---------------- */}
      <section className="section">
        <div className="container-page">
          <SectionHeading
            eyebrow="What we do"
            title="Our Services"
            text="From a single airport drop to a week-long pilgrimage for the whole family — choose the service you need."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <ServiceCard key={s.slug} service={s} />
            ))}
            <div className="bg-kumkum-pattern arch relative flex flex-col justify-end overflow-hidden p-7 pt-24 text-white">
              <p className="eyebrow">Not sure what you need?</p>
              <p className="mt-3 font-display text-2xl leading-snug">Tell us your plan and we&apos;ll suggest the best option.</p>
              <ButtonLink href="#enquire" className="mt-6 self-start">
                Ask Our Team
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- Featured vehicles ---------------- */}
      <section className="section bg-chandan">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="flex items-end gap-6">
              <SectionHeading eyebrow="Our gaadis" title="Featured Vehicles" text="Comfortable vehicles for every group size." className="mb-0" />
              <span className="mb-2 hidden -rotate-6 overflow-hidden rounded-[6px] border-2 border-kumkum bg-haldi text-center shadow-[3px_3px_0_var(--color-kumkum)] lg:block" aria-hidden="true">
                <span className="truck-band block" />
                <span className="block px-4 py-1.5 font-hand text-lg leading-tight font-bold text-kumkum-dark">Horn OK Please</span>
                <span className="truck-band block rotate-180" />
              </span>
            </div>
            <ButtonLink href="/vehicles" variant="outline-kumkum" className="self-start md:self-auto">
              View All Vehicles <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredVehicles.map((v) => (
              <VehicleCard key={v.slug} vehicle={v} />
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- Popular packages ---------------- */}
      <section className="section">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Tour packages"
              title="Popular Packages"
              text="Day-wise plans around Dwarka's temples and the Saurashtra coast — all customisable."
              className="mb-0"
            />
            <ButtonLink href="/packages" variant="outline-kumkum" className="self-start md:self-auto">
              All Packages <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {popularPackages.map((p) => (
              <PackageCard key={p.slug} pkg={p} />
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- Build your own yatra ---------------- */}
      <section id="plan" className="section scroll-mt-24 bg-chandan">
        <div className="container-page">
          <SectionHeading
            eyebrow="Something different"
            title="Build your own yatra"
            text="Choose your temples and stops, tell us how many are coming — we suggest the right vehicle, and you send the plan to us on WhatsApp in one tap."
          />
          <div className="reveal">
            <YatraPlanner vehicles={vehicles.map((v) => ({ name: v.name, seats: v.seats }))} whatsapp={site.whatsapp} />
          </div>
        </div>
      </section>

      {/* ---------------- Why choose us: Indian highway milestones ---------------- */}
      <section className="section bg-kumkum-pattern relative overflow-hidden">
        <div className="container-page relative">
          <SectionHeading eyebrow="Why travel with us" title="Five promises along the way" align="center" light />
          <ol className="relative grid grid-cols-2 gap-4 pb-6 sm:gap-6 lg:grid-cols-5 lg:items-end lg:gap-5">
            {/* the road the milestones stand beside */}
            <li aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-3 rounded-full bg-kumkum-dark lg:block">
              <span className="absolute inset-x-4 top-1/2 border-t-2 border-dashed border-haldi/70" />
            </li>
            {whyChooseUs.map((w, i) => (
              <li
                key={w.title}
                style={{ "--i": i } as React.CSSProperties}
                className={
                  "reveal relative overflow-hidden rounded-t-[60px] rounded-b-[6px] bg-paper text-center last:col-span-2 lg:last:col-span-1 shadow-[0_14px_24px_-14px_rgba(0,0,0,0.6)] transition hover:-translate-y-1 " +
                  ["lg:min-h-[260px]", "lg:min-h-[300px]", "lg:min-h-[280px]", "lg:min-h-[310px]", "lg:min-h-[270px]"][i % 5]
                }
              >
                <div className="bg-haldi px-4 pt-6 pb-3">
                  <span lang="gu" className="block font-sans text-4xl leading-none font-bold text-kumkum-dark">
                    {["૧", "૨", "૩", "૪", "૫", "૬", "૭"][i] ?? i + 1}
                  </span>
                </div>
                <div className="px-3 pt-4 pb-5 sm:px-5 sm:pb-6">
                  <h3 className="text-base leading-snug sm:text-lg">{w.title}</h3>
                  <p className="mt-2 text-sm text-muted">{w.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------------- Destinations: postcards ---------------- */}
      <section className="section">
        <div className="container-page">
          <SectionHeading eyebrow="Where we go" title="Postcards from Saurashtra" text="Sacred sites and coastal towns we drive to every week." />
          <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {destinations.map((d, i) => (
              <article key={d.name} style={{ "--i": i % 3 } as React.CSSProperties} className={"postcard reveal " + ["-rotate-2", "rotate-1", "-rotate-1", "rotate-2", "-rotate-[1.5deg]", "rotate-[1.5deg]"][i % 6]}>
                <div className="relative">
                  <PhotoFrame src={d.image} alt={d.name} label={d.name} className="aspect-[4/3]" />
                  <span className="stamp stamp-in absolute -right-2 -bottom-4 h-16 w-16 border-kumkum bg-paper text-center text-[11px] text-kumkum">
                    Dwarka{"\n"}yatra
                  </span>
                </div>
                <h3 className="mt-4 px-1 font-hand text-2xl font-bold text-kumkum">{d.name}</h3>
                <p className="mt-1 px-1 text-sm text-muted">{d.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- Reviews: only shown when genuine testimonials exist ---------------- */}
      {testimonials.length > 0 && (
        <section className="section">
          <div className="container-page">
            <SectionHeading eyebrow="Reviews" title="What Our Travellers Say" align="center" />
            <div className="grid gap-6 md:grid-cols-3">
              {testimonials.slice(0, 3).map((t) => (
                <figure key={t.name + t.text.slice(0, 10)} className="card p-6">
                  <Quote className="h-8 w-8 text-haldi" aria-hidden="true" />
                  {t.rating && (
                    <div className="mt-3 flex gap-0.5" aria-label={`${t.rating} out of 5 stars`}>
                      {Array.from({ length: t.rating }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-haldi text-haldi" aria-hidden="true" />
                      ))}
                    </div>
                  )}
                  <blockquote className="mt-3 text-muted">{t.text}</blockquote>
                  <figcaption className="mt-4 font-semibold text-kumkum">
                    {t.name}
                    {t.location && <span className="font-normal text-muted"> · {t.location}</span>}
                  </figcaption>
                </figure>
              ))}
            </div>
            <div className="mt-8 text-center">
              <Link href="/testimonials" className="font-semibold text-kumkum underline decoration-haldi underline-offset-4">
                Read all reviews
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* ---------------- FAQ ---------------- */}
      <section className={testimonials.length > 0 ? "section border-t border-line" : "section"}>
        <div className="container-read">
          <SectionHeading eyebrow="FAQ" title="Frequently Asked Questions" align="center" />
          <FaqList faqs={generalFaqs.slice(0, 5)} />
          <p className="mt-6 text-center text-sm text-muted">
            More questions? See all <Link href="/faq" className="font-semibold text-kumkum underline decoration-haldi underline-offset-4">FAQs</Link>.
          </p>
        </div>
      </section>

      <EnquirySection />
      <JsonLd data={faqJsonLd(generalFaqs)} />
    </>
  );
}
