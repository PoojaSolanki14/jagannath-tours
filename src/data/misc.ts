import { site } from "@/config/site";
import type { Destination, Faq, GalleryItem, Testimonial } from "@/types/content";

/** General FAQs used on the homepage and /faq. TODO(content): review every answer. */
export const generalFaqs: Faq[] = [
  {
    question: "How do I book a vehicle or tour?",
    answer:
      "Fill in the enquiry form on any page and press the WhatsApp button. WhatsApp opens with your trip details ready to send to us, and our team replies there with a quotation.",
  },
  {
    question: "Do you show prices online?",
    answer:
      "Some vehicles and packages show a fixed price. Others are quoted on request, because the final price depends on dates, distance, group size and season.",
  },
  {
    question: "Which areas do you serve?",
    answer:
      "We are based in Dwarka, Gujarat and serve local sightseeing, airport transfers and outstation trips. See our Routes page for common journeys.",
  },
  {
    question: "Is an advance payment required?",
    answer: `Yes. You pay ${site.advancePercent}% of the total fare in advance to confirm your booking.`,
  },
  {
    question: "When do I pay the balance, and how?",
    answer: "You pay the balance at pickup. We accept UPI and cash.",
  },
  {
    question: "Can I get a refund if I cancel?",
    answer: `No. There is no refund if you cancel, but you can postpone or extend your travel date. Tell us at least ${site.dateChangeDays} days before your trip. New dates depend on vehicle availability.`,
  },
  {
    question: "Can I customise a tour package?",
    answer: "Yes. Every package can be adjusted to your dates, group size and the places you want to visit.",
  },
];

/**
 * Only genuine testimonials, shared with the customer's permission.
 * The homepage section and /testimonials stay hidden/empty until this has entries.
 */
export const testimonials: Testimonial[] = [];

/** TODO(content): add real fleet and destination photos under /public/images/gallery/. */
export const gallery: GalleryItem[] = [];

/** Places near Dwarka. TODO(content): keep only the places you actually serve. */
export const destinations: Destination[] = [
  { name: "Bet Dwarka", text: "Island temple reached by road over the Sudarshan Setu bridge." },
  {
    name: "Nageshwar Jyotirlinga",
    text: "One of the twelve Jyotirlingas of Lord Shiva.",
    credit: {
      text: "TeshTesh (cropped)",
      source: "https://commons.wikimedia.org/wiki/File:Nageshvara_temple_and_colossal_Shiva_statue_Gujarat_India.jpg",
      licence: "CC BY-SA 4.0",
      licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    },
  },
  { name: "Shivrajpur Beach", text: "A clean Blue Flag beach a short drive from Dwarka." },
  { name: "Somnath", text: "The first of the twelve Jyotirlingas, on the Saurashtra coast." },
  {
    name: "Porbandar",
    text: "Birthplace of Mahatma Gandhi and home of Kirti Mandir.",
    // credit for public/images/destinations/porbandar.jpg — remove it if you replace that photo
    credit: {
      text: "Basavaraj M (cropped)",
      source: "https://commons.wikimedia.org/wiki/File:Kirti_Mandir_4.jpg",
      licence: "CC BY-SA 4.0",
      licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    },
  },
];

export const whyChooseUs = [
  { title: "Local to Dwarka", text: "Based in Dwarka, we know the temples, timings and roads." },
  { title: "Clean, comfortable vehicles", text: "Well-maintained cars and Tempo Travellers for every group size." },
  { title: "Experienced drivers", text: "Courteous drivers comfortable on local and highway routes." },
  { title: "Clear quotations", text: "Every quotation lists what is included — no surprises." },
  { title: "Quick response", text: "Send an enquiry and continue on WhatsApp straight away." },
];
