"use client";

import { useState } from "react";
import { Route } from "lucide-react";
import { site } from "@/config/site";
import { whatsappUrl } from "@/lib/utils";
import { ENQUIRY_SERVICES, SERVICE_LABELS } from "@/lib/validation/enquiry";
import { buttonClass } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/ui/icons";

const box = "block rounded-md border border-line bg-white px-3.5 pt-2 pb-1.5 transition focus-within:border-navy focus-within:ring-2 focus-within:ring-navy/10";
const label = "block text-[13px] leading-tight text-muted";
const control = "mt-0.5 h-7 w-full bg-transparent text-base font-medium text-ink outline-none placeholder:font-normal placeholder:text-slate-500";

/** Quick quote bar under the homepage hero. Opens WhatsApp with the trip written out. */
export function TripFinder({ destinations, whatsapp }: { destinations: string[]; whatsapp: string }) {
  const [service, setService] = useState<string>("tempo-traveller");
  const [destination, setDestination] = useState("");
  const [people, setPeople] = useState("");

  const message = [
    `Hello ${site.name}, I would like a quotation.`,
    "",
    `*Service:* ${SERVICE_LABELS[service as keyof typeof SERVICE_LABELS]}`,
    ...(destination.trim() ? [`*Destination:* ${destination.trim()}`] : []),
    ...(people ? [`*Passengers:* ${people}`] : []),
  ].join("\n");

  return (
    <div className="rounded-b-md border border-t-0 border-line bg-white p-4 shadow-[var(--shadow-soft)] md:p-6">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[auto_1fr_1fr_0.7fr_auto] lg:items-center lg:gap-4">
        <div className="flex items-center gap-3.5 sm:col-span-2 lg:col-span-1 lg:pr-4">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-mist text-navy">
            <Route className="h-5 w-5" aria-hidden="true" />
          </span>
          <p className="leading-tight">
            <span className="block text-lg font-semibold text-navy">Plan your trip</span>
            <span className="text-sm text-muted">Get a quote on WhatsApp</span>
          </p>
        </div>
        <label className={box}>
          <span className={label}>Service</span>
          <select value={service} onChange={(e) => setService(e.target.value)} className={control + " -ml-1"}>
            {ENQUIRY_SERVICES.filter((s) => s !== "general").map((s) => (
              <option key={s} value={s}>
                {SERVICE_LABELS[s]}
              </option>
            ))}
          </select>
        </label>
        <label className={box}>
          <span className={label}>Destination</span>
          <input
            list="trip-destinations"
            value={destination}
            maxLength={120}
            onChange={(e) => setDestination(e.target.value)}
            placeholder="Where to?"
            className={control}
          />
          <datalist id="trip-destinations">
            {destinations.map((d) => (
              <option key={d} value={d} />
            ))}
          </datalist>
        </label>
        <label className={box}>
          <span className={label}>Passengers</span>
          <input
            type="number"
            inputMode="numeric"
            min={1}
            max={500}
            value={people}
            onChange={(e) => setPeople(e.target.value)}
            placeholder="How many?"
            className={control}
          />
        </label>
        <a href={whatsappUrl(whatsapp, message)} target="_blank" rel="noopener noreferrer" className={buttonClass("navy", "lg", "h-14 w-full")}>
          <WhatsAppIcon className="h-5 w-5" /> Get a quote
        </a>
      </div>
    </div>
  );
}
