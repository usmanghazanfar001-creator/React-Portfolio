# SEO — things only you can do

## NOVIQO Technologies: branding and SEO launch checklist
1. **Get a brand domain.** `usmanghazanfar.vercel.app` carries your personal name, which weakens the NOVIQO brand in search. Register a domain (for example noviqo.com or noviqo.tech, whichever is free), add it in Vercel, then set the environment variable `SITE_URL=https://yourdomain` and redeploy. Canonicals, the sitemap, robots.txt, Open Graph tags and structured data all follow `SITE_URL`.
2. **Keep the old address working.** After the move, add a permanent redirect from the old `.vercel.app` URLs to the new domain (Vercel project settings), then use Search Console's change-of-address / re-verification and submit the new sitemap.
3. **Search Console and Bing Webmaster Tools.** Verify the new domain, submit `/sitemap.xml`, and request indexing for `/`, `/services`, `/portfolio`, `/about` and `/contact`.
4. **LinkedIn Company Page** named exactly "NOVIQO Technologies", with the logo, tagline and website. Then add its URL to `extraSameAs` in `site/config.js` so it appears in the structured data.
5. **Google Business Profile** only if you have a real, verifiable business address and phone. Never publish an address you do not have.
6. **Consistent name, logo and description** on GitHub, Fiverr, LinkedIn and any directory: "NOVIQO Technologies — Innovate · Automate · Grow".
7. **Check the name.** Search for existing businesses and trademarks called NOVIQO in your market and confirm the domain and social handles are free before investing further.
8. **Add proof as it becomes real:** client names with permission, testimonials, a founding year, team size or registration details. The site states none of these today, on purpose.
9. **Pages for Cloud Solutions, Data Solutions and IT Consulting.** Write them only from work you have actually delivered or can honestly offer, then add them to `COMPANY_SERVICES[].links` and `site/data`.


## After deploying the /services/ restructure (important)
- All service pages now live under `/services/...` and the old addresses permanently redirect (see `vercel.json`).
- In Search Console: **submit the sitemap again** and use URL Inspection → *Request indexing* for `/services` and the new service pages.
- Expect a short wobble while Google swaps the old URLs for the new ones (days to a few weeks). Do not change the new URLs again.
- Check that the old addresses redirect: open `https://usmanghazanfar.vercel.app/ai-automation-services` and confirm it lands on `/services/ai-automation`.
- Shopify **store setup** has no matching case study yet. The page says so honestly; add a real store-setup project when you have one.
- Fill in the **Volume / Difficulty** columns of `KEYWORD-MAP.md` from Keyword Planner, Semrush or Ahrefs.

Search the code for `TODO(owner)` to find every placeholder.

## Before you publish
1. **Decide your positioning.** Meta titles/descriptions, the new pages and the schema now target *web design in Sharjah / the UAE*.
   The home hero (`src/data/content.js` → `PROFILE.title`, `tagline`, `location`; hero text in `src/App.jsx`) still says
   *"AI & Web Developer, Faisalabad, Pakistan"*. A title that doesn't match the page's visible headline can hurt rankings and trust — align them.
2. **Review the copy for claims that must be true.** `site/data/services.js` and `site/data/trust.js`:
   - WordPress is **not** in your skills/projects list; the WordPress page assumes you offer it.
   - Process/timeline statements ("I reply personally", milestone payments, maintenance) are generic — edit to match how you really work.
   - Titles use "company" as you requested; you present as an individual. Change if you prefer "web designer".
3. **Address / phone / UAE presence.** Schema uses your published Faisalabad address and +92 number. If you have a real UAE address,
   office or UAE number, update `site/schema.js` (`businessNode`) and `src/data/content.js`. Never publish a Sharjah address you don't have.
4. **Add real AED price ranges** to `/blog/how-much-does-a-website-cost-in-sharjah` (marked TODO in `site/data/posts.js`). "How much" queries reward concrete numbers.
5. **Testimonials.** Put real, permissioned quotes in `site/data/trust.js` and remove `placeholder: true`. Placeholders are never published.
6. **Portfolio screenshots.** Export WebP screenshots (with real width/height + descriptive alt) and register them in `PROJECT_IMAGES` (`site/data/trust.js`).
7. **Contact form.** It opens a pre-filled email / WhatsApp message. For real submissions, connect Formspree / Web3Forms / a Vercel function (`site/pages/trust.js`).
8. **Logo.** Schema `logo` uses `/icon-512.png`; supply a proper logo file and update `site/schema.js`.
9. **Social profiles.** Add any other real profiles to `SITE.extraSameAs` in `site/config.js`.

## After deploying
- Run `npm install && npm run build && npm run seo:check` locally (the sandbox used for this work could not run the Windows-built `node_modules`).
- Open each new URL on the live site (clean URLs: `/about`, `/blog/...`) and check the 404 page.
- Test: Google Rich Results Test, PageSpeed Insights (mobile), Search Console → Sitemaps → submit `https://usmanghazanfar.vercel.app/sitemap.xml`, then URL Inspection → *Request indexing* for the new pages. Do the same in Bing Webmaster Tools.
- Build a Google Business Profile **only if you qualify** (physical location or service-area business with a real address) and earn real reviews.
- Pin `"latest"` dependencies in `package.json` (`vite`, `motion`, `lucide-react`, `tailwindcss`, …) so builds stay reproducible.

## Known limitation
The home page is still a client-rendered React app (with a crawlable HTML fallback). Its Largest Contentful Paint depends on the JS bundle.
The new pages are static HTML and fast. If home-page LCP in PageSpeed is poor, pre-render the home page or migrate it to Next.js/Astro.
