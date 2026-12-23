import Link from "next/link";
import { ArrowRight, ArrowUpRight, CalendarDays, Snowflake, Users } from "lucide-react";
import type { Service, TourPackage, TravelRoute, Vehicle } from "@/types/content";
import { durationLabel } from "@/lib/utils";
import { packageArt, vehicleArt } from "@/data/art";
import { routeName } from "@/data/routes";
import { Icon } from "@/components/ui/icons";
import { PhotoFrame, PriceLabel } from "@/components/ui/primitives";

/* Vehicle and package cards are clickable as a whole: the title link covers the card. */
const cover = "after:absolute after:inset-0";
const goButton =
  "flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-line text-navy transition group-hover:border-brand group-hover:bg-brand group-hover:text-white";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <Link href={`/services/${service.slug}`} className="card group flex h-full flex-col p-6">
      <span className="flex h-12 w-12 items-center justify-center rounded-md bg-navy text-white">
        <Icon name={service.icon} className="h-6 w-6" />
      </span>
      <h3 className="mt-5 text-xl">{service.shortName}</h3>
      <p className="mt-2 flex-1 text-[15px] text-muted">{service.summary}</p>
      <span className="mt-5 inline-flex items-center gap-1.5 text-[15px] font-semibold text-navy">
        View service <ArrowRight className="h-4 w-4 text-brand transition group-hover:translate-x-1" aria-hidden="true" />
      </span>
    </Link>
  );
}

export function VehicleCard({ vehicle }: { vehicle: Vehicle }) {
  const img = vehicle.images[0];
  return (
    <article className="card group relative flex h-full flex-col overflow-hidden">
      <PhotoFrame src={img?.src} art={vehicleArt(vehicle)} alt={img?.alt ?? vehicle.name} className="aspect-[16/10]" />
      <div className="flex flex-1 flex-col p-5">
        <p className="badge">{vehicle.category}</p>
        <h3 className="mt-1 text-xl leading-snug">
          <Link href={`/vehicles/${vehicle.slug}`} className={cover}>
            {vehicle.name}
          </Link>
        </h3>
        <ul className="mt-3 mb-5 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted">
          <li className="flex items-center gap-1.5">
            <Users className="h-4 w-4 text-navy" aria-hidden="true" /> {vehicle.seats} seats
          </li>
          <li className="flex items-center gap-1.5">
            <Snowflake className="h-4 w-4 text-navy" aria-hidden="true" /> {vehicle.ac ? "AC" : "Non-AC"}
          </li>
        </ul>
        <div className="mt-auto flex items-center justify-between gap-3 border-t border-line pt-4">
          <PriceLabel price={vehicle.price} />
          <span className={goButton} aria-hidden="true">
            <ArrowUpRight className="h-5 w-5" />
          </span>
        </div>
      </div>
    </article>
  );
}

export function PackageCard({ pkg }: { pkg: TourPackage }) {
  return (
    <article className="card group relative flex h-full flex-col overflow-hidden">
      <PhotoFrame src={pkg.image?.src} art={packageArt(pkg)} alt={pkg.image?.alt ?? pkg.name} className="aspect-[16/10]" />
      <div className="flex flex-1 flex-col p-5">
        <p className="badge">
          <CalendarDays className="h-4 w-4 text-navy" aria-hidden="true" /> {durationLabel(pkg.durationDays, pkg.durationNights)}
        </p>
        <h3 className="mt-1.5 text-xl leading-snug">
          <Link href={`/packages/${pkg.slug}`} className={cover}>
            {pkg.name}
          </Link>
        </h3>
        <p className="mt-2 mb-5 line-clamp-2 text-[15px] text-muted">{pkg.places.join(", ")}</p>
        <div className="mt-auto flex items-center justify-between gap-3 border-t border-line pt-4">
          <PriceLabel price={pkg.price} />
          <span className={goButton} aria-hidden="true">
            <ArrowUpRight className="h-5 w-5" />
          </span>
        </div>
      </div>
    </article>
  );
}

export function RouteCard({ route }: { route: TravelRoute }) {
  return (
    <Link href={`/routes/${route.slug}`} className="card group flex h-full flex-col p-5 ">
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-mist text-navy">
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
        <span className="inline-flex items-center gap-1 text-sm font-semibold text-navy">
          Details <ArrowRight className="h-4 w-4 text-navy transition group-hover:translate-x-1" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
