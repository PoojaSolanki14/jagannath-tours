import Link from "next/link";
import { ArrowRight, CalendarDays, Luggage, MapPin, Snowflake, Users } from "lucide-react";
import type { Service, TourPackage, TravelRoute, Vehicle } from "@/types/content";
import { durationLabel } from "@/lib/utils";
import { routeName } from "@/data/routes";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icons";
import { PhotoFrame, PriceLabel } from "@/components/ui/primitives";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className="card reveal group flex h-full flex-col p-6 hover:-translate-y-1 hover:shadow-[var(--shadow-lift)]"
    >
      <span className="arch flex h-16 w-12 items-end justify-center bg-kumkum pb-3 text-haldi transition group-hover:bg-haldi group-hover:text-kumkum">
        <Icon name={service.icon} className="h-6 w-6" />
      </span>
      <h3 className="mt-5 text-xl">{service.shortName}</h3>
      <p className="mt-2 flex-1 text-sm text-muted">{service.summary}</p>
      <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-kumkum">
        Read more <ArrowRight className="h-4 w-4 text-haldi-dark transition group-hover:translate-x-1" aria-hidden="true" />
      </span>
    </Link>
  );
}

export function VehicleCard({ vehicle }: { vehicle: Vehicle }) {
  const img = vehicle.images[0];
  return (
    <article className="card reveal group flex h-full flex-col overflow-hidden">
      <Link href={`/vehicles/${vehicle.slug}`} className="block overflow-hidden" tabIndex={-1} aria-hidden="true">
        <PhotoFrame src={img?.src} alt={img?.alt ?? vehicle.name} label={vehicle.name} className="transition duration-500 group-hover:scale-[1.03]" />
      </Link>
      <div className="truck-band" aria-hidden="true" />
      <div className="flex flex-1 flex-col p-5">
        <p className="badge">{vehicle.category}</p>
        <h3 className="mt-1.5 text-xl">
          <Link href={`/vehicles/${vehicle.slug}`} className="hover:text-haldi-dark">
            {vehicle.name}
          </Link>
        </h3>
        <ul className="mt-4 grid grid-cols-3 gap-2 text-xs text-muted">
          <li className="flex flex-col items-center gap-1 rounded-[6px] border border-dashed border-line bg-paper py-2.5">
            <Users className="h-4 w-4 text-haldi-dark" aria-hidden="true" />
            {vehicle.seats} seats
          </li>
          <li className="flex flex-col items-center gap-1 rounded-[6px] border border-dashed border-line bg-paper py-2.5">
            <Snowflake className="h-4 w-4 text-haldi-dark" aria-hidden="true" />
            {vehicle.ac ? "AC" : "Non-AC"}
          </li>
          <li className="flex flex-col items-center gap-1 rounded-[6px] border border-dashed border-line bg-paper py-2.5 text-center">
            <Luggage className="h-4 w-4 text-haldi-dark" aria-hidden="true" />
            Luggage
          </li>
        </ul>
        <div className="mt-5 flex flex-1 items-end justify-between gap-3 border-t border-line pt-4">
          <PriceLabel price={vehicle.price} />
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2">
          <ButtonLink href={`/vehicles/${vehicle.slug}`} variant="outline-kumkum" size="sm">
            View Details
          </ButtonLink>
          <ButtonLink href={`/vehicles/${vehicle.slug}#enquire`} size="sm">
            Enquire Now
          </ButtonLink>
        </div>
      </div>
    </article>
  );
}

export function PackageCard({ pkg }: { pkg: TourPackage }) {
  return (
    <article className="reveal group flex h-full flex-col transition duration-300 [filter:drop-shadow(0_10px_14px_rgba(79,20,20,0.16))] hover:-translate-y-1">
      <Link href={`/packages/${pkg.slug}`} className="ticket-top relative block overflow-hidden rounded-t-[14px]" tabIndex={-1} aria-hidden="true">
        <PhotoFrame src={pkg.image?.src} alt={pkg.image?.alt ?? pkg.name} label={pkg.destination} className="transition duration-500 group-hover:scale-[1.04]" />
        <span className="stamp stamp-in absolute right-4 top-4 h-[74px] w-[74px] border-haldi bg-kumkum-dark/80 text-center text-[13px] whitespace-pre-line text-haldi">
          {durationLabel(pkg.durationDays, pkg.durationNights).replace(" / ", "\n")}
        </span>
        {pkg.featured && (
          <span className="absolute left-0 top-4 bg-haldi py-1 pr-4 pl-3 text-[11px] font-bold tracking-wider text-kumkum-dark uppercase [clip-path:polygon(0_0,100%_0,88%_50%,100%_100%,0_100%)]">
            Popular
          </span>
        )}
      </Link>
      <div className="ticket-bottom flex flex-1 flex-col rounded-b-[14px] border-t-2 border-dashed border-line bg-white p-5">
        <p className="flex items-center gap-2 text-xs font-semibold tracking-wider text-muted uppercase">
          <span>Dwarka</span>
          <span className="h-px flex-1 border-t border-dashed border-haldi-dark" aria-hidden="true" />
          <MapPin className="h-3.5 w-3.5 text-kumkum" aria-hidden="true" />
          <span>{pkg.destination === "Dwarka" ? "Local darshan" : pkg.destination}</span>
        </p>
        <h3 className="mt-3 text-xl">
          <Link href={`/packages/${pkg.slug}`} className="hover:text-haldi-dark">
            {pkg.name}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-2 text-sm text-muted">{pkg.places.join(" · ")}</p>
        <div className="mt-5 flex flex-1 items-end justify-between gap-3">
          <PriceLabel price={pkg.price} />
          <ButtonLink href={`/packages/${pkg.slug}`} size="sm" variant="kumkum">
            View Yatra
          </ButtonLink>
        </div>
      </div>
    </article>
  );
}

export function RouteCard({ route }: { route: TravelRoute }) {
  return (
    <Link href={`/routes/${route.slug}`} className="card reveal group flex h-full flex-col p-5 hover:shadow-[var(--shadow-lift)]">
      <div className="flex items-center gap-3">
        <span className="arch flex h-12 w-10 items-end justify-center bg-haldi-soft pb-2 text-kumkum">
          <Icon name="route" className="h-5 w-5" />
        </span>
        <div>
          <p className="badge">Route</p>
          <h3 className="text-lg leading-snug">{routeName(route)}</h3>
        </div>
      </div>
      <p className="mt-4 line-clamp-2 flex-1 text-sm text-muted">{route.description[0]}</p>
      <div className="mt-4 flex items-center justify-between border-t border-line pt-4">
        <PriceLabel price={route.price} />
        <span className="inline-flex items-center gap-1 text-sm font-semibold text-kumkum">
          Details <ArrowRight className="h-4 w-4 text-haldi-dark transition group-hover:translate-x-1" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}

export function DurationBadge({ days, nights }: { days: number; nights: number }) {
  return (
    <span className="badge">
      <CalendarDays className="h-3 w-3" aria-hidden="true" /> {durationLabel(days, nights)}
    </span>
  );
}
