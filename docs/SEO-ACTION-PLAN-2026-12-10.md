# Action plan: quantumsystems.store (from the 10-Dec-2026 claude-seo audit)

Health score 76/100 on-site; Local SEO 42/100. Most of what's left needs the owner's Google, Bing and directory logins.

Surface key: **Code** = website repo (Speedolive), **Owner** = off-site accounts the client controls, **Hosting** = Vercel / DNS.

## Quick wins (days 1–7)

| # | Task | Priority | Surface | Effort | Depends on | Verify / falsify | Leading indicator |
|---|---|---|---|---|---|---|---|
| 1 | Deploy today's repo fixes: phone menu, contact page static, Directions button, MacBook text, title trims, Tamil removed, reviews link, About/profile changes | High | Code | Low | – | On a phone, open the menu and tap every link; `/contact` response shows a cache HIT | Menu works on 375 px; `/contact` TTFB < 300 ms |
| 2 | Google Search Console: Domain property (DNS TXT), submit `/sitemap.xml`, request indexing for `/`, both branch pages and the 4 Pattabiram-side area pages | Critical | Owner + Hosting | Low | DNS access | GSC Pages report shows indexed URLs | First impressions for branch-name queries |
| 3 | Bing Webmaster Tools: import from GSC; run `scripts/indexnow.mjs` after the deploy | High | Owner + Code | Low | #2 | Bing URL inspection shows indexed | Site appears for the brand query on Bing |
| 4 | Pattabiram Google Business Profile: confirm it exists or create it at No. 478, CTH Road, and get it owner-verified. Then add `geo` and `gbpUrl` in `src/data/locations.ts` | Critical | Owner, then Code | Medium | Owner login, postcard/video verification | Profile shows "Verified"; Rich Results Test on `/locations/pattabiram` shows geo | Map-pack views in GBP Insights |
| 5 | Ashok Nagar Google Business Profile: correct the address to **83/2** (the map card shows 83/1); add photos, services and the website link with UTM | High | Owner | Low | – | Map card shows 83/2 | GBP calls / direction requests |
| 6 | Set `NEXT_PUBLIC_GA_ID` on Vercel and mark `click_call`, `click_whatsapp`, `click_directions`, `generate_lead` as key events | High | Hosting | Low | GA4 property | GA4 Realtime shows a test call click | Weekly key-event count |
| 7 | Send one test enquiry on the live form | Medium | Owner | Low | Deploy | Email arrives at contact@quantumsystems.store | – |

## Strategic investments (weeks 2–8)

| # | Task | Priority | Surface | Effort | Depends on | Verify / falsify | Leading indicator |
|---|---|---|---|---|---|---|---|
| 8 | Citations with identical name, address and phone: Justdial, IndiaMART, Sulekha, Bing Places, Apple Business Connect, Facebook. Track them in `docs/CITATIONS.md` | High | Owner | Medium | #4 for Pattabiram | Each listing matches `locations.ts` | Brand query shows our listings |
| 9 | Review QR codes at both counters; ask every customer, reply to every review. No incentives, no screening | High | Owner | Low | #4, #5 | Review count per branch | New reviews per week |
| 10 | Real photos: both storefronts with signboard, interior, technician at the bench, chip-level work. Replace the stock hero / share image; upload the same photos to both profiles | High | Owner, then Code | Medium | – | No stock images on branch pages | GBP photo views |
| 11 | Hero image licence: the original is named "wmremove-transformed". Confirm it's licensed or replace it (#10) | High | Owner | Low | – | Owner confirms, or file replaced | – |
| 12 | Refurbished laptops: real stock with photos. Add Product markup only once real price and availability exist | Medium | Owner + Code | Medium | Stock list from owner | Page shows real items | Clicks on "second hand laptop Pattabiram" in GSC |
| 13 | Local detail on the Thiruninravur, Nemilichery and Hindu College pages (landmarks, routes, typical jobs), replacing the shared paragraph | Medium | Code | Medium | Owner input | Shared text on area pages < 50% | Impressions per area page |
| 14 | "Repair or replace?" and "what affects the cost" sections on laptop-repair and branch pages. No prices | Medium | Code | Low | – | Sections live | – |
| 15 | Pick one primary page for "MacBook repair Chennai" (`/services/mac-repair` vs `/brands/macbook-repair`) and re-angle the other | Low | Code | Low | – | Keyword map updated in CLAUDE-SEO.md | – |
| 16 | Decide on the old quantumsystems.tech: keep it, or redirect page by page to quantumsystems.store (its sales page still shows 83/1) | Medium | Owner + Hosting | Low | Owner decision | Old URLs return 301 | Brand query shows only one site |
| 17 | Security headers: CSP and Permissions-Policy; HSTS `includeSubDomains` once all subdomains are HTTPS | Low | Code | Medium | – | securityheaders.com grade | – |

## Owner decisions still open

- Home page title: keep "Laptop Service Centre Pattabiram & Ashok Nagar" (chosen 9-Dec for the target areas) or switch to "Laptop Repair & Service Centre in Chennai" as the audit suggests.
- Tamil: confirm staff assist in Tamil, then put `"ta"` back in the schema.
- Pickup & drop / on-site support: which areas, and free or charged.
- Testimonials: confirm both are genuine and approved, including the "30% less than the authorized dealer" line.

## 30-day recheck: 9-Jan-2027

1. Re-run the 6 grounding queries from the report (section 6). Success: the site or its GBP appears for at least the two brand queries.
2. GSC: at least 30 of 42 sitemap URLs indexed; impressions for the Pattabiram and Ashok Nagar branch pages.
3. PageSpeed Insights (mobile) on `/` and `/locations/pattabiram`. Success: LCP ≤ 2.5 s, CLS ≤ 0.1.
4. Rich Results Test on `/locations/pattabiram` and one service page: no errors, Pattabiram has geo.
5. Both GBPs verified, with photos, and at least one new review each.
6. Re-run `/seo audit https://quantumsystems.store` and compare with this report.
