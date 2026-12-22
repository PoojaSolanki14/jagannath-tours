import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { footerLinks, site } from "@/config/site";
import { services } from "@/data/services";
import { telLink, whatsappUrl } from "@/lib/utils";
import { getBusiness } from "@/services/settings";
import { WhatsAppIcon } from "@/components/ui/icons";
import { Logo } from "./header";
import { Diya } from "@/components/ui/motifs";

export async function Footer() {
  const b = await getBusiness();
  const a = b.address;
  return (
    <footer className="bg-kumkum-pattern relative text-white/80">
      <div className="toran absolute inset-x-0 top-0" aria-hidden="true" />
      {/* parting blessing */}
      <div className="container-page relative pt-16 text-center">
        <Diya className="mx-auto mb-2 h-12 w-16" />
        <p lang="gu" className="font-sans text-5xl font-bold text-haldi md:text-6xl">
          શુભ યાત્રા
        </p>
        <p className="mt-2 font-hand text-xl text-white/85">Shubh Yatra — may your journey be blessed.</p>
        <div className="ornament mx-auto mt-5" />
      </div>
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:py-16">
        <div>
          <Logo />
          <p className="mt-5 text-sm leading-relaxed">
            Travel services from Dwarka, Gujarat — Tempo Travellers, tour packages, airport transfers, outstation taxis and
            corporate travel.
          </p>
          <p className="mt-4 font-hand text-lg text-haldi">“{site.tagline}”</p>
        </div>

        <FooterCol title="Quick Links" links={footerLinks.quick} />
        <FooterCol
          title="Our Services"
          links={services.map((s) => ({ label: s.shortName, href: `/services/${s.slug}` }))}
        />

        <div>
          <h2 className="mb-5 font-serif text-xl font-semibold tracking-normal text-haldi">Contact</h2>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-haldi" aria-hidden="true" />
              <span>
                {a.street}, {a.city}, {a.region} {a.postalCode}
              </span>
            </li>
            <li>
              <a href={telLink(b.phone)} className="flex items-center gap-3 hover:text-haldi">
                <Phone className="h-4 w-4 text-haldi" aria-hidden="true" /> {b.phone}
              </a>
            </li>
            {b.phone2 && (
              <li>
                <a href={telLink(b.phone2)} className="flex items-center gap-3 hover:text-haldi">
                  <Phone className="h-4 w-4 text-haldi" aria-hidden="true" /> {b.phone2}
                </a>
              </li>
            )}
            <li>
              <a href={whatsappUrl(b.whatsapp)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-haldi">
                <WhatsAppIcon className="h-4 w-4 text-haldi" /> WhatsApp us
              </a>
            </li>
            <li>
              <a href={`mailto:${b.email}`} className="flex items-center gap-3 hover:text-haldi">
                <Mail className="h-4 w-4 text-haldi" aria-hidden="true" /> {b.email}
              </a>
            </li>
            <li className="flex gap-3">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-haldi" aria-hidden="true" /> {b.hours}
            </li>
            {(b.social.instagram || b.social.facebook) && (
              <li className="flex gap-4 pt-1">
                {b.social.instagram && (
                  <a href={b.social.instagram} target="_blank" rel="noopener noreferrer" className="font-medium text-haldi hover:text-white">
                    Instagram
                  </a>
                )}
                {b.social.facebook && (
                  <a href={b.social.facebook} target="_blank" rel="noopener noreferrer" className="font-medium text-haldi hover:text-white">
                    Facebook
                  </a>
                )}
              </li>
            )}
          </ul>
        </div>
      </div>
      <div className="border-t border-dashed border-white/20 bg-kumkum-dark/60">
        <div className="container-page flex flex-col gap-3 py-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <Year /> {site.name}. All rights reserved.
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {footerLinks.policies.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-haldi">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h2 className="mb-5 font-serif text-xl font-semibold tracking-normal text-haldi">{title}</h2>
      <ul className="space-y-2.5 text-sm">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="transition hover:pl-1 hover:text-haldi">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

async function Year() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}
