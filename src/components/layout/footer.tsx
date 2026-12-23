import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { footerLinks, site } from "@/config/site";
import { services } from "@/data/services";
import { telLink, whatsappUrl } from "@/lib/utils";
import { addressLine, getBusiness } from "@/services/settings";
import { WhatsAppIcon } from "@/components/ui/icons";
import { Logo } from "./header";

export async function Footer() {
  const b = await getBusiness();
  return (
    <footer className="border-t border-line bg-mist text-muted">
      <div className="container-page grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.5fr_0.8fr_1fr_auto] lg:py-16">
        <div>
          <Logo />
          <p className="mt-5 text-[15px] leading-relaxed">
            Travel services from Dwarka, Gujarat — Tempo Travellers, tour packages, airport transfers, outstation taxis and
            corporate travel.
          </p>
          <p className="mt-4 font-semibold text-navy">{site.tagline}</p>
        </div>

        <FooterCol title="Quick Links" links={footerLinks.quick} />
        <FooterCol
          title="Our Services"
          links={services.map((s) => ({ label: s.shortName, href: `/services/${s.slug}` }))}
        />

        <div>
          <h2 className="mb-4 text-lg font-semibold tracking-normal text-navy">Contact</h2>
          <ul className="space-y-3 text-[15px]">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-navy" aria-hidden="true" />
              <span className="min-w-0 lg:max-w-64">{addressLine(b.address)}</span>
            </li>
            {b.owners.map((o) => (
              <li key={o.phone}>
                <a href={telLink(o.phone)} className="flex gap-3 hover:text-brand">
                  <Phone className="mt-1 h-4 w-4 shrink-0 text-navy" aria-hidden="true" />
                  <span className="leading-snug">
                    <span className="block font-semibold text-navy">{o.name}</span>
                    {o.phone}
                  </span>
                </a>
              </li>
            ))}
            <li>
              <a href={whatsappUrl(b.whatsapp)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-brand">
                <WhatsAppIcon className="h-4 w-4 text-navy" /> WhatsApp us
              </a>
            </li>
            {b.email && (
              <li>
                <a href={`mailto:${b.email}`} className="flex items-center gap-3 hover:text-brand">
                  <Mail className="h-4 w-4 shrink-0 text-navy" aria-hidden="true" />
                  <span className="whitespace-nowrap text-[13px] min-[360px]:text-[15px]">{b.email}</span>
                </a>
              </li>
            )}
            <li className="flex gap-3">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-navy" aria-hidden="true" /> {b.hours}
            </li>
            {(b.social.instagram || b.social.facebook) && (
              <li className="flex gap-4 pt-1">
                {b.social.instagram && (
                  <a href={b.social.instagram} target="_blank" rel="noopener noreferrer" className="font-medium text-navy hover:text-brand">
                    Instagram
                  </a>
                )}
                {b.social.facebook && (
                  <a href={b.social.facebook} target="_blank" rel="noopener noreferrer" className="font-medium text-navy hover:text-brand">
                    Facebook
                  </a>
                )}
              </li>
            )}
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="container-page flex flex-col gap-3 py-6 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <Year /> {site.name}. All rights reserved.
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {footerLinks.policies.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-brand">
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
      <h2 className="mb-4 text-lg font-semibold tracking-normal text-navy">{title}</h2>
      <ul className="space-y-2.5 text-[15px]">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="transition hover:text-brand">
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
