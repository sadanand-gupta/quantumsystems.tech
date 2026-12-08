# Quantum Systems website

Website for **Quantum Systems**, a laptop and computer sales, service and rentals business in Chennai (Ashok Nagar head office and Pattabiram branch). Built by Speedolive.

- Stack: Next.js 16 (App Router), TypeScript, Tailwind CSS v4, Lucide icons. No database.
- Pages are statically generated, except `/contact` (reads `?service=`) and `/api/enquiry`.
- Target domain: `quantumsystems.store` on Vercel.

## Run it

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # production build (type-checks and pre-renders every page)
npm start            # serve the production build
npm run images       # re-generate WebP images from _source/original-images
```

Copy `.env.example` to `.env.local` and fill in what you need. The site works without any variables; the enquiry form then offers WhatsApp instead.

## Where things live

| What | File |
|------|------|
| Name, phones, email, WhatsApp, hours | `src/data/business.ts` |
| Branches (address, map, FAQs) | `src/data/locations.ts` |
| Service-area pages (Avadi, Hindu College, Nemilichery, Thiruninravur) | `src/data/areas.ts` |
| Service pages | `src/data/services.ts` |
| Refurbished catalogue (currently empty) | `src/data/products.ts` |
| Rentals, FAQs, testimonials, process, strengths | `src/data/content.ts` |
| Metadata and JSON-LD builders | `src/lib/seo.ts` |
| WhatsApp / tel links | `src/lib/whatsapp.ts` |
| Conversion events (GA4) | `src/lib/track.ts` |
| Brand colours | `@theme` block in `src/app/globals.css` |
| SEO rules for future edits | `CLAUDE-SEO.md` |

Change the data files and every page, the sitemap and the structured data update together.

### Adding a refurbished laptop
Add an object to `products` in `src/data/products.ts` (a commented example is at the top of the file). Put photos in `public/images/products/`. The catalogue filters, the detail page `/refurbished-laptops/<slug>`, the sitemap entry and the Product schema are all generated automatically. Only add real stock with client-approved prices and warranty.

### Adding branch 3 and branch 4
Add an entry to `branches` in `src/data/locations.ts` with `published: false`, fill it from the verified Google Business Profile, then set `published: true`.

## Enquiry form

`POST /api/enquiry` validates the input, checks a honeypot field, applies a simple rate limit, and emails the enquiry (with "Call customer" and "WhatsApp customer" buttons). Open `GET /api/enquiry` in a browser to see which provider is active.

Providers (first one configured wins):
1. **Resend** (recommended, sends from the domain): see "Enquiry email setup" below.
2. **Web3Forms**: set `WEB3FORMS_ACCESS_KEY`.
3. **Any webhook**: set `ENQUIRY_WEBHOOK_URL` (Google Apps Script → Sheet, Zapier, Make, n8n).

### Enquiry email setup (Resend)
1. Sign up at resend.com → **API Keys** → create a key (Sending access).
2. In Vercel → Settings → Environment Variables, add `RESEND_API_KEY` = the key, `ENQUIRY_TO` = `contact@quantumsystems.store,quantumsystemsch@gmail.com`, `ENQUIRY_FROM` = `Quantum Systems <onboarding@resend.dev>` (for now). Redeploy.
   *Until the domain is verified, Resend only delivers to the email address you signed up with, so sign up with one of the two addresses above.*
3. Resend → **Domains** → add `quantumsystems.store` and add the DNS records it shows (SPF/DKIM TXT and MX on a `send` subdomain) at the domain registrar. They don't affect the `contact@` mailbox.
4. Once verified, change `ENQUIRY_FROM` to `Quantum Systems Website <website@quantumsystems.store>` and redeploy.
5. Check: open `/api/enquiry` (should say `"provider":"resend"`), then submit the contact form and confirm the email arrives (check spam the first time).

With neither set, the API returns 503 and the form shows an honest error with a pre-filled WhatsApp link. It never pretends to have sent.

## Deploy to Vercel

1. Push this folder to a GitHub repository (the `_source/` and `_shots/` folders can be excluded).
2. In Vercel: **Add New → Project →** import the repo. Framework: Next.js (auto-detected). No build settings to change.
3. **Settings → Environment Variables**: `NEXT_PUBLIC_SITE_URL=https://quantumsystems.store`, plus `WEB3FORMS_ACCESS_KEY` (or `ENQUIRY_WEBHOOK_URL`), `NEXT_PUBLIC_GA_ID` and `NEXT_PUBLIC_GSC_VERIFICATION` once you have them. Redeploy after adding them.

### Domain (quantumsystems.store)
1. Vercel → Project → **Settings → Domains** → add `quantumsystems.store` and `www.quantumsystems.store`. Set the apex domain as primary and redirect `www` to it.
2. At the domain registrar, create the DNS records Vercel shows. Usually that's `A @ 76.76.21.21` and `CNAME www cname.vercel-dns.com` (use the exact values Vercel displays). HTTPS is issued automatically.
3. **Old site**: if `quantumsystems.tech` is later pointed at Vercel as well, add it as a domain that redirects to `quantumsystems.store`. `next.config.ts` already 301-redirects its old paths (`/Source code/sales.html` etc.).

## Google Search Console

1. search.google.com/search-console → **Add property**. Use the **Domain** property `quantumsystems.store` (verify by DNS TXT at the registrar), *or* the URL-prefix property with the HTML tag: copy the `content` value into `NEXT_PUBLIC_GSC_VERIFICATION` and redeploy.
2. **Sitemaps** → submit `https://quantumsystems.store/sitemap.xml`.
3. **URL Inspection** → request indexing for `/`, `/locations/pattabiram`, `/locations/ashok-nagar` and the four `/service-areas/*` pages.
4. Link Search Console to GA4 (Admin → Product links).

## Google Analytics 4
Create a GA4 property and web stream. Set `NEXT_PUBLIC_GA_ID=G-XXXXXXX`. The site sends `click_call`, `click_whatsapp`, `click_directions` and `generate_lead`. Mark them as **Key events** in GA4 → Admin → Events.

## Docs
- `docs/RESEARCH-AUDIT.md`: what was found on the old site and the agreement, and what's missing
- `docs/ASSET-MANIFEST.md`: every image, its source and where it's used
- `docs/UNVERIFIED.md`: details the client must confirm before launch
- `CLAUDE-SEO.md`: local SEO playbook (target areas, keyword map, rules, GBP tasks)

## Bing / IndexNow
`public/591f080f6f32b78792b66094e7651969.txt` is the IndexNow key. It's public by design; don't delete it.
After each deploy, notify Bing (and Yandex/Seznam/Naver) about the pages:
```bash
npm run indexnow                                  # all URLs in the live sitemap
npm run indexnow -- /services/data-recovery       # only specific pages
```
Google doesn't use IndexNow. For Google, use the sitemap and URL Inspection in Search Console.
