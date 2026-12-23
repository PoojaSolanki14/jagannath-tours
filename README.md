# Jagannath Tours & Travels

Simple, mobile-first travel website for Jagannath Tours & Travels, Dwarka, Gujarat.
Tagline: *Your Journey, Our Responsibility*.

- Pages: services, vehicles, tour packages, routes, gallery, reviews, FAQs, contact and policies.
- **Enquiries go straight to WhatsApp.** The visitor fills in the form and presses the button. WhatsApp opens
  with all their details written into a message to the company's number, and they press send.
- No admin panel, no database, no login. All content lives in code files.

## Change the content

**Photos:** just upload them to the right folder in `public/images/` and they appear automatically. Step-by-step guide for the owner: **[PHOTOS-GUIDE.md](PHOTOS-GUIDE.md)**.


| What | Where |
|---|---|
| Phone, **WhatsApp number**, email, address, hours, map | `src/config/site.ts` (or `NEXT_PUBLIC_*` in `.env`, see `.env.example`) |
| Vehicles | `src/data/vehicles.ts` |
| Tour packages | `src/data/packages.ts` |
| Routes | `src/data/routes.ts` |
| Services | `src/data/services.ts` |
| Gallery, reviews, FAQs, destinations | `src/data/misc.ts` |
| Places in the "Build your own yatra" planner | `STOPS` in `src/components/yatra-planner.tsx` |
| Colours and fonts | `src/app/globals.css` |
| Drawings shown until photos are uploaded | `public/images/art/` and `src/data/art.ts` |

Text marked `TODO(content):` or `[placeholder]` in these files is hidden from visitors until you replace it.

The WhatsApp number must be digits only with the country code, e.g. `919876543210`.

## Commands

| Command | What it does |
|---|---|
| `npm install` | Install everything (first time) |
| `npm run dev` | Start the site at http://localhost:3000 |
| `npm run build` then `npm start` | Production build |
| `npm run lint` | Check the code |

Built with Next.js 16, TypeScript, Tailwind CSS 4, React Hook Form and Zod.
