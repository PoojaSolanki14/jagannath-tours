# Jagannath Tours & Travels: setup

1. Install Node.js 20 or newer (`node -v`).
2. In the project folder run `npm install`.
3. Copy `.env.example` to `.env` and fill in the real phone, WhatsApp number (digits only, starting with 91) and email.
   You can also type them straight into `src/config/site.ts`.
4. Run `npm run dev` and open http://localhost:3000.
5. Test it: fill in an enquiry form and press **Send on WhatsApp**. WhatsApp should open with a message to your number.

## Deploy (Vercel)
1. Push the project to GitHub and import it at vercel.com.
2. Under Settings → Environment Variables, add the four `NEXT_PUBLIC_*` values from `.env`.
   Set `NEXT_PUBLIC_SITE_URL` to your real domain, e.g. `https://yourdomain.in`.
3. Deploy. No database or other services are needed.
