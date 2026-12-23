import type { Service, ServiceSlug } from "@/types/content";
import { site } from "@/config/site";
import { publish } from "@/lib/publish";

/**
 * The five services. Copy is written to be generally true for any Dwarka-based
 * operator — TODO(content): review and adjust to match how the business really works.
 */
export const services: Service[] = publish<Service[]>([
  {
    slug: "tempo-traveller",
    name: "Tempo Traveller Hire",
    shortName: "Tempo Traveller",
    icon: "bus",
    summary:
      "Comfortable Tempo Travellers for family trips, pilgrim groups and weddings, with an experienced driver.",
    overview: [
      "Travelling with family or a group? A Tempo Traveller keeps everyone together in one vehicle, with room for luggage and a driver who knows the roads around Dwarka and Saurashtra.",
      "Book it for a temple circuit, a wedding, a group tour or a long outstation trip. Tell us your dates and group size and we will suggest the right vehicle and send you a quotation.",
    ],
    benefits: [
      { title: "Travel together", text: "One vehicle for the whole group — no splitting into several cars.", icon: "users" },
      { title: "Experienced drivers", text: "Drivers familiar with local temples, routes and road conditions.", icon: "shield" },
      { title: "Flexible plans", text: "Local sightseeing, outstation trips or multi-day tours.", icon: "route" },
      { title: "Clear quotations", text: "You receive a written quotation before you confirm.", icon: "wallet" },
    ],
    steps: [
      { title: "Send an enquiry", text: "Share your dates, pickup point, destination and group size." },
      { title: "Get a quotation", text: "Our team calls or messages you with vehicle options and price." },
      { title: "Confirm your booking", text: `Confirm the plan and pay ${site.advancePercent}% in advance.` },
      { title: "Enjoy the journey", text: "Your driver arrives at the pickup point on time." },
    ],
    pricingNote:
      "Pricing depends on the vehicle, distance, number of days and season. Tolls, parking and state permits are usually charged as applicable — your quotation will list everything clearly.",
    faqs: [
      {
        question: "How many people can travel in a Tempo Traveller?",
        answer: "It depends on the vehicle. See our Vehicles page for the seating of each vehicle, or tell us your group size and we will suggest one.",
      },
      {
        question: "Can I book a Tempo Traveller for an outstation trip?",
        answer: "Yes. Share your route and dates in the enquiry form and we will send a quotation.",
      },
      {
        question: "Is the driver's allowance included?",
        answer: "Your quotation will state clearly what is included, such as driver allowance, tolls and parking.",
      },
    ],
    seoTitle: "Tempo Traveller on Rent in Dwarka",
    seoDescription:
      "Hire a Tempo Traveller in Dwarka for family trips, pilgrim groups and outstation tours. Send an enquiry and get a quotation quickly.",
  },
  {
    slug: "tour-packages",
    name: "Dwarka Tour Packages",
    shortName: "Tour Packages",
    icon: "map",
    summary:
      "Planned tours covering Dwarkadhish Temple, Bet Dwarka, Nageshwar and more — with transport arranged for you.",
    overview: [
      "Our tour packages take care of the planning so you can focus on darshan and sightseeing. Each package lists the places covered, a day-wise plan and what is included.",
      "Every package can be adjusted. Tell us your dates, group size and any places you want to add, and we will tailor the plan.",
    ],
    benefits: [
      { title: "Day-wise plans", text: "Know exactly what each day looks like before you travel.", icon: "calendar" },
      { title: "Local knowledge", text: "Timed around temple darshan and local conditions.", icon: "sparkles" },
      { title: "Customisable", text: "Add or remove places, days or hotel nights.", icon: "route" },
      { title: "One point of contact", text: "A single team handles your whole trip.", icon: "headset" },
    ],
    steps: [
      { title: "Choose a package", text: "Browse our packages or tell us what you want to see." },
      { title: "Share your details", text: "Dates, number of travellers and pickup point." },
      { title: "Receive your plan", text: "We send the final itinerary and quotation." },
      { title: "Travel stress-free", text: "Your vehicle and driver are ready on the day." },
    ],
    pricingNote:
      "Package prices depend on the number of travellers, the vehicle, hotel choice and season. Some packages show a starting price; others are quoted on request.",
    faqs: [
      {
        question: "Can I customise a tour package?",
        answer: "Yes. Every package can be adjusted to your dates, group size and interests.",
      },
      {
        question: "Are hotels included?",
        answer: "Each package lists its inclusions and exclusions. If you need hotels, mention it in your enquiry.",
      },
    ],
    seoTitle: "Dwarka Tour Packages",
    seoDescription:
      "Dwarka tour packages covering Dwarkadhish Temple, Bet Dwarka, Nageshwar Jyotirlinga and more. Day-wise itineraries, customisable plans.",
  },
  {
    slug: "airport-transfer",
    name: "Airport Pickup & Drop",
    shortName: "Airport Transfer",
    icon: "plane",
    summary:
      "Reliable pickup and drop between Dwarka and nearby airports, planned around your flight time.",
    overview: [
      "Arriving for a pilgrimage or flying home after your trip? We arrange pickup and drop between Dwarka and the airports in the region, planned around your flight time.",
      "Share your flight details in the enquiry and our team will confirm the vehicle, pickup time and fare.",
    ],
    benefits: [
      { title: "Planned around your flight", text: "Share your flight number and timing so we can plan pickup.", icon: "clock" },
      { title: "Room for luggage", text: "Choose a vehicle that fits your bags as well as your group.", icon: "briefcase" },
      { title: "Door-to-door", text: "From the terminal to your hotel or home in Dwarka.", icon: "car" },
      { title: "Confirmed in advance", text: "You get the vehicle and driver details before travel.", icon: "check" },
    ],
    steps: [
      { title: "Share flight details", text: "Airport, date, time and flight number (optional)." },
      { title: "Get your fare", text: "We confirm the vehicle and fare." },
      { title: "Receive driver details", text: "Driver name and contact before your journey." },
      { title: "Ride to your destination", text: "Straight to your hotel, home or the airport." },
    ],
    pricingNote:
      "Airport transfer fares depend on the airport, vehicle type and time of travel. Tolls and parking are charged as applicable.",
    faqs: [
      {
        question: "Which airports do you serve?",
        answer: "Tell us your airport in the enquiry form. TODO(content): list the airports you actually serve.",
      },
      {
        question: "What if my flight is delayed?",
        answer: "Share your flight number so we can keep track. TODO(content): state your waiting-time policy.",
      },
    ],
    seoTitle: "Airport Pickup & Drop from Dwarka",
    seoDescription:
      "Airport pickup and drop to and from Dwarka, planned around your flight. Send your flight details and get a fare quickly.",
  },
  {
    slug: "outstation-taxi",
    name: "Outstation Taxi",
    shortName: "Outstation Taxi",
    icon: "car",
    summary:
      "One-way, round-trip and multi-city taxis from Dwarka to destinations across Gujarat and beyond.",
    overview: [
      "Need to travel from Dwarka to another city? Book a one-way drop, a round trip or a multi-city journey with a vehicle that fits your group.",
      "Tell us your route and dates and we will send you a clear quotation.",
    ],
    benefits: [
      { title: "One-way or round trip", text: "Pay for the journey you actually need.", icon: "route" },
      { title: "Choice of vehicles", text: "Kia, Innova Crysta, Urbania or Tempo Traveller, depending on group size.", icon: "car" },
      { title: "Experienced drivers", text: "Comfortable with long-distance highway driving.", icon: "shield" },
      { title: "Transparent pricing", text: "Tolls, permits and allowances explained upfront.", icon: "wallet" },
    ],
    steps: [
      { title: "Enter your route", text: "Pickup, destination and trip type." },
      { title: "Get a quotation", text: "We share vehicle options and the fare." },
      { title: "Confirm", text: "Confirm the booking with our team." },
      { title: "Travel", text: "Your driver picks you up on time." },
    ],
    pricingNote:
      "Outstation fares depend on distance, vehicle, trip type and number of days. Tolls, state permits and parking are charged as applicable.",
    faqs: [
      {
        question: "Do you offer one-way trips?",
        answer: "Share your route in the enquiry form and we will confirm availability and the fare.",
      },
      {
        question: "Can I add stops on the way?",
        answer: "Yes. Choose the multi-city option and list your stops.",
      },
    ],
    seoTitle: "Outstation Taxi from Dwarka",
    seoDescription:
      "Book an outstation taxi from Dwarka — one-way, round trip or multi-city. Kia, Innova Crysta, Urbania and Tempo Traveller.",
  },
  {
    slug: "corporate-travel",
    name: "Corporate Travel",
    shortName: "Corporate Travel",
    icon: "briefcase",
    summary:
      "Employee transport, guest pickups and event travel for companies, with a single point of contact.",
    overview: [
      "We support businesses with transport for employees, visiting guests, events and offsites. Tell us what you need and how often, and we will propose a plan.",
      "Corporate enquiries are handled by our team as separate business leads, so you get a dedicated response.",
    ],
    benefits: [
      { title: "Dedicated contact", text: "One person to coordinate your company's travel.", icon: "headset" },
      { title: "Regular or one-off", text: "Daily, weekly, monthly or single events.", icon: "calendar" },
      { title: "Guest pickups", text: "Airport and station pickups for visiting clients.", icon: "plane" },
      { title: "Invoicing", text: "TODO(content): describe your billing and GST invoicing policy.", icon: "wallet" },
    ],
    steps: [
      { title: "Tell us your needs", text: "Company, frequency, passengers and routes." },
      { title: "Get a proposal", text: "We share vehicle options and pricing." },
      { title: "Agree terms", text: "Finalise schedule and billing." },
      { title: "We take it from there", text: "Reliable transport on every trip." },
    ],
    pricingNote: "Corporate pricing depends on frequency, routes and vehicles. We will send a proposal after understanding your requirements.",
    faqs: [
      {
        question: "Do you provide GST invoices?",
        answer: "TODO(content): confirm your invoicing policy.",
      },
      {
        question: "Can you handle event transport?",
        answer: "Yes. Share the event date, number of guests and locations in the enquiry form.",
      },
    ],
    seoTitle: "Corporate Travel Services in Dwarka",
    seoDescription:
      "Corporate transport in Dwarka — employee travel, guest pickups and event transport with a dedicated point of contact.",
  },
]);

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}

export const serviceOptions: { value: ServiceSlug; label: string }[] = services.map((s) => ({
  value: s.slug,
  label: s.shortName,
}));
