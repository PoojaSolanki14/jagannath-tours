import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { Price } from "@/types/content";
import { site } from "@/config/site";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

/** Format integer paise as rupees, e.g. 250000 -> "₹2,500". */
export function formatPaise(paise: number) {
  return inr.format(Math.round(paise) / 100);
}

export function priceText(price: Price) {
  if (price.mode === "FIXED" && typeof price.amountPaise === "number") {
    return `${formatPaise(price.amountPaise)}${price.unit ? ` ${price.unit}` : ""}`;
  }
  return "Request a Quote";
}

/** wa.me link; `number` is digits with country code (from the business settings). */
export function whatsappUrl(number: string, message?: string) {
  const base = `https://wa.me/${number}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function telLink(phone: string) {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

export function absoluteUrl(path = "/") {
  return new URL(path, site.url).toString();
}

export function durationLabel(days: number, nights: number) {
  const d = `${days} Day${days === 1 ? "" : "s"}`;
  return nights > 0 ? `${nights} Night${nights === 1 ? "" : "s"} / ${d}` : d;
}
