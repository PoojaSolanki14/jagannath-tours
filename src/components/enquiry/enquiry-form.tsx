"use client";

import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ENQUIRY_SERVICES,
  SERVICE_LABELS,
  enquirySchema,
  type EnquiryData,
  type EnquiryInput,
  type EnquiryService,
} from "@/lib/validation/enquiry";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/ui/icons";
import { cn, whatsappUrl } from "@/lib/utils";
import { site } from "@/config/site";
import { Field, Input, Select, Textarea } from "./fields";

type Props = {
  defaultService?: EnquiryService;
  /** hide the service selector (service pages) */
  lockService?: boolean;
  /** compact layout for the homepage Quick Enquiry card */
  compact?: boolean;
  vehicleSlug?: string;
  packageSlug?: string;
  routeSlug?: string;
  defaultPickup?: string;
  defaultDestination?: string;
  defaultMessage?: string;
  submitLabel?: string;
  className?: string;
};

/** Block past dates. Set on focus so server and browser render the same HTML. */
function setMinToday(e: React.FocusEvent<HTMLInputElement>) {
  const d = new Date();
  e.currentTarget.min = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

const pretty = (slug: string) => slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
const dmy = (iso: string) => (iso ? iso.split("-").reverse().join("/") : "");

/** Turn the form into a readable WhatsApp message for the tour company. */
function buildMessage(d: EnquiryData) {
  const lines: [string, string | undefined][] = [
    ["Service", SERVICE_LABELS[d.service]],
    ["Name", d.name],
    ["Mobile", d.phone],
    ["Email", d.email],
    ["Company", d.company],
    ["Transfer", d.transferType ? (d.transferType === "pickup" ? "Airport pickup" : "Airport drop") : ""],
    ["Airport", d.airport],
    ["Trip type", d.tripType ? pretty(d.tripType) : ""],
    ["Pickup", d.pickup],
    ["Destination", d.destination],
    ["Journey date", dmy(d.journeyDate ?? "")],
    ["Return date", dmy(d.returnDate ?? "")],
    ["Flight", [d.flightNumber, d.flightTime].filter(Boolean).join(" at ")],
    ["Luggage", d.luggage],
    ["Frequency", d.frequency ? pretty(d.frequency) : ""],
    ["Passengers", d.passengers],
    ["Vehicle", d.vehicleSlug ? pretty(d.vehicleSlug) : ""],
    ["Package", d.packageSlug ? pretty(d.packageSlug) : ""],
    ["Route", d.routeSlug ? pretty(d.routeSlug) : ""],
    ["Message", d.message],
  ];
  return [
    `Hello ${site.name}, I would like a quotation.`,
    "",
    ...lines.filter(([, v]) => v && String(v).trim()).map(([k, v]) => `*${k}:* ${v}`),
  ].join("\n");
}

export function EnquiryForm({
  defaultService = "general",
  lockService = false,
  compact = false,
  vehicleSlug,
  packageSlug,
  routeSlug,
  defaultPickup,
  defaultDestination,
  defaultMessage,
  submitLabel = "Send on WhatsApp",
  className,
}: Props) {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<EnquiryInput, unknown, EnquiryData>({
    resolver: zodResolver(enquirySchema),
    mode: "onTouched",
    defaultValues: {
      service: defaultService,
      name: "",
      phone: "",
      email: "",
      pickup: defaultPickup ?? "",
      destination: defaultDestination ?? "",
      journeyDate: "",
      returnDate: "",
      passengers: "",
      message: defaultMessage ?? "",
      transferType: "",
      airport: "",
      flightNumber: "",
      flightTime: "",
      luggage: "",
      tripType: "",
      company: "",
      frequency: "",
      vehicleSlug: vehicleSlug ?? "",
      packageSlug: packageSlug ?? "",
      routeSlug: routeSlug ?? "",
    },
  });

  const service = useWatch({ control, name: "service" }) as EnquiryService;
  const tripType = useWatch({ control, name: "tripType" });

  const onSubmit = (data: EnquiryData) => {
    window.open(whatsappUrl(site.whatsapp, buildMessage(data)), "_blank", "noopener,noreferrer");
  };

  const e = (k: keyof EnquiryInput) => errors[k]?.message as string | undefined;
  const aria = (k: keyof EnquiryInput) => ({
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `${k}-error` : undefined,
  });

  const isCorporate = service === "corporate-travel";
  const isAirport = service === "airport-transfer";
  const isOutstation = service === "outstation-taxi";
  const isGeneral = service === "general";
  const grid = compact ? "grid gap-4 sm:grid-cols-2 lg:grid-cols-2" : "grid gap-4 sm:grid-cols-2";

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className={cn("relative", className)} aria-label="Enquiry form">
      <div className={grid}>
        {!lockService && (
          <Field id="service" label="Service" error={e("service")} className="sm:col-span-2">
            <Select id="service" {...register("service")} {...aria("service")}>
              {ENQUIRY_SERVICES.map((s) => (
                <option key={s} value={s}>
                  {SERVICE_LABELS[s]}
                </option>
              ))}
            </Select>
          </Field>
        )}

        {isCorporate && (
          <Field id="company" label="Company name" error={e("company")} className="sm:col-span-2">
            <Input id="company" autoComplete="organization" {...register("company")} {...aria("company")} />
          </Field>
        )}

        {isAirport && (
          <>
            <Field id="transferType" label="Transfer type" error={e("transferType")}>
              <Select id="transferType" {...register("transferType")} {...aria("transferType")}>
                <option value="">Select…</option>
                <option value="pickup">Airport pickup</option>
                <option value="drop">Airport drop</option>
              </Select>
            </Field>
            <Field id="airport" label="Airport" error={e("airport")}>
              <Input id="airport" placeholder="e.g. Jamnagar Airport" {...register("airport")} {...aria("airport")} />
            </Field>
          </>
        )}

        {isOutstation && (
          <Field id="tripType" label="Trip type" error={e("tripType")} className="sm:col-span-2">
            <div className="grid grid-cols-3 gap-2" role="radiogroup" aria-label="Trip type">
              {[
                ["one-way", "One-way"],
                ["round-trip", "Round trip"],
                ["multi-city", "Multi-city"],
              ].map(([v, l]) => (
                <label
                  key={v}
                  className="flex h-11 cursor-pointer items-center justify-center rounded-[6px] border border-slate-300 text-sm font-medium text-ink transition has-[:checked]:border-kumkum has-[:checked]:bg-kumkum has-[:checked]:text-white has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-haldi"
                >
                  <input type="radio" value={v} className="sr-only" {...register("tripType")} />
                  {l}
                </label>
              ))}
            </div>
          </Field>
        )}

        {!isGeneral && (
          <>
            <Field
              id="pickup"
              label={isAirport ? "Pickup / drop address" : isCorporate ? "Route (from)" : "Pickup location"}
              error={e("pickup")}
              optional={isCorporate}
            >
              <Input id="pickup" placeholder={isAirport ? "Hotel or home address" : "e.g. Dwarka"} {...register("pickup")} {...aria("pickup")} />
            </Field>
            {!isAirport && (
              <Field id="destination" label={isCorporate ? "Route (to)" : "Destination"} error={e("destination")} optional={!isOutstation}>
                <Input
                  id="destination"
                  placeholder={isOutstation && tripType === "multi-city" ? "List cities, separated by commas" : "e.g. Somnath"}
                  {...register("destination")}
                  {...aria("destination")}
                />
              </Field>
            )}
            {!isCorporate && (
              <Field id="journeyDate" label={isAirport ? "Flight date" : "Journey date"} error={e("journeyDate")}>
                <Input id="journeyDate" type="date" onFocus={setMinToday} {...register("journeyDate")} {...aria("journeyDate")} />
              </Field>
            )}
            {isAirport ? (
              <Field id="flightTime" label="Flight time" error={e("flightTime")} optional>
                <Input id="flightTime" type="time" {...register("flightTime")} />
              </Field>
            ) : (
              !isCorporate &&
              (!isOutstation || tripType !== "one-way") && (
                <Field id="returnDate" label="Return date" error={e("returnDate")} optional>
                  <Input id="returnDate" type="date" onFocus={setMinToday} {...register("returnDate")} {...aria("returnDate")} />
                </Field>
              )
            )}
            {isAirport && (
              <>
                <Field id="flightNumber" label="Flight number" error={e("flightNumber")} optional>
                  <Input id="flightNumber" placeholder="e.g. AI 123" {...register("flightNumber")} />
                </Field>
                <Field id="luggage" label="Luggage" error={e("luggage")} optional>
                  <Input id="luggage" placeholder="e.g. 3 bags" {...register("luggage")} />
                </Field>
              </>
            )}
            {isCorporate && (
              <Field id="frequency" label="Frequency" error={e("frequency")} optional>
                <Select id="frequency" {...register("frequency")}>
                  <option value="">Select…</option>
                  <option value="one-time">One-time / event</option>
                  <option value="daily">Daily</option>
                  <option value="weekly">Weekly</option>
                  <option value="monthly">Monthly</option>
                </Select>
              </Field>
            )}
            <Field id="passengers" label="Passengers" error={e("passengers")} optional>
              <Input id="passengers" type="number" inputMode="numeric" min={1} max={500} placeholder="e.g. 6" {...register("passengers")} {...aria("passengers")} />
            </Field>
          </>
        )}

        <Field id="name" label={isCorporate ? "Contact person" : "Your name"} error={e("name")}>
          <Input id="name" autoComplete="name" {...register("name")} {...aria("name")} />
        </Field>
        <Field id="phone" label="Mobile number" error={e("phone")}>
          <Input id="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="10-digit mobile" {...register("phone")} {...aria("phone")} />
        </Field>

        {!compact && (
          <>
            <Field id="email" label="Email" error={e("email")} optional={!isCorporate} className="sm:col-span-2">
              <Input id="email" type="email" autoComplete="email" {...register("email")} {...aria("email")} />
            </Field>
            <Field id="message" label={isGeneral ? "How can we help?" : "Anything else we should know?"} error={e("message")} optional className="sm:col-span-2">
              <Textarea id="message" rows={3} {...register("message")} {...aria("message")} />
            </Field>
          </>
        )}
      </div>

      <Button type="submit" variant="whatsapp" size="lg" className="mt-5 w-full">
        <WhatsAppIcon className="h-5 w-5" />
        {submitLabel}
      </Button>
      <p className="mt-3 text-center text-xs text-muted">
        WhatsApp opens with your details filled in — just press send.
      </p>
    </form>
  );
}
