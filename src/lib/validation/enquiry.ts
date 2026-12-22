import { z } from "zod";

/**
 * Enquiry form rules. The form is checked in the browser, then sent to the
 * tour company as a WhatsApp message.
 */
export const ENQUIRY_SERVICES = [
  "tempo-traveller",
  "tour-packages",
  "airport-transfer",
  "outstation-taxi",
  "corporate-travel",
  "general",
] as const;

export type EnquiryService = (typeof ENQUIRY_SERVICES)[number];

export const SERVICE_LABELS: Record<EnquiryService, string> = {
  "tempo-traveller": "Tempo Traveller",
  "tour-packages": "Tour Package",
  "airport-transfer": "Airport Pickup & Drop",
  "outstation-taxi": "Outstation Taxi",
  "corporate-travel": "Corporate Travel",
  general: "General Enquiry",
};

const optionalText = (max = 200) => z.string().trim().max(max, `Keep this under ${max} characters`).optional().or(z.literal(""));

const phone = z
  .string()
  .trim()
  .transform((v) => v.replace(/[\s-]/g, ""))
  .pipe(z.string().regex(/^(\+?91)?[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number"));

const isoDate = /^\d{4}-\d{2}-\d{2}$/;

export const enquirySchema = z
  .object({
    service: z.enum(ENQUIRY_SERVICES, { error: "Choose a service" }),
    name: z.string().trim().min(2, "Enter your name").max(80),
    phone,
    email: z.email("Enter a valid email").optional().or(z.literal("")),
    pickup: optionalText(120),
    destination: optionalText(120),
    journeyDate: z.string().regex(isoDate, "Choose a date").optional().or(z.literal("")),
    returnDate: z.string().regex(isoDate, "Choose a date").optional().or(z.literal("")),
    passengers: z
      .string()
      .regex(/^\d{1,3}$/, "Enter a number")
      .refine((v) => Number(v) >= 1 && Number(v) <= 500, "Enter between 1 and 500")
      .optional()
      .or(z.literal("")),
    message: optionalText(1000),

    // airport
    transferType: z.enum(["pickup", "drop"]).optional().or(z.literal("")),
    airport: optionalText(120),
    flightNumber: optionalText(20),
    flightTime: optionalText(10),
    luggage: optionalText(60),

    // outstation
    tripType: z.enum(["one-way", "round-trip", "multi-city"]).optional().or(z.literal("")),

    // corporate
    company: optionalText(120),
    frequency: z.enum(["one-time", "daily", "weekly", "monthly"]).optional().or(z.literal("")),

    // context of the page the form was sent from
    vehicleSlug: optionalText(80),
    packageSlug: optionalText(80),
    routeSlug: optionalText(80),
  })
  .superRefine((v, ctx) => {
    const need = (field: keyof typeof v, message: string) => {
      if (!v[field]) ctx.addIssue({ code: "custom", path: [field], message });
    };
    if (v.service === "corporate-travel") {
      need("company", "Enter your company name");
    } else if (v.service !== "general") {
      need("journeyDate", "Choose your journey date");
    }
    if (v.service === "airport-transfer") {
      need("transferType", "Choose pickup or drop");
      need("airport", "Enter the airport");
    }
    if (v.service === "outstation-taxi") {
      need("tripType", "Choose a trip type");
      need("destination", "Enter your destination");
    }
    if (v.journeyDate && v.returnDate && v.returnDate < v.journeyDate) {
      ctx.addIssue({ code: "custom", path: ["returnDate"], message: "Return date must be after the journey date" });
    }
  });

export type EnquiryInput = z.input<typeof enquirySchema>;
export type EnquiryData = z.output<typeof enquirySchema>;
