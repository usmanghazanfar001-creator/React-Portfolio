# Usman Ghazanfar — Portfolio v2

Stack: React 19 · Vite · Tailwind CSS v4 · Motion · Lucide · self-hosted variable fonts (Manrope, JetBrains Mono).

    npm install
    npm run dev      # local dev
    npm run build    # production build -> dist/

All content (profile, skills, projects, education, experience) lives in `src/data/content.js`. Edit it there.

### Content model (`src/data/content.js`)

- **Skills** (`SKILL_GROUPS`): each group has `items` (skills already used in shipped projects) and `learning` (shown with a dashed "Currently learning" style). When you have used a technology in real work, move it from `learning` to `items`. Only `items` feed the JSON-LD `knowsAbout` list.
- **Projects** (`PROJECTS`): `tier` is `featured`, `supporting` or `other` (earlier work); `featured` is the sort order; `demo` and `github` hold the links. Add a `github` URL only when the repository exists.
- **Planned projects** (`PLANNED_PROJECTS`): placeholders marked "Planned". They are deliberately not in `PROJECTS`, the JSON-LD list or `/portfolio`. When one is built, move it into `PROJECTS` with real details.
- **Education / experience**: `TIMELINE` entries of type `education` or `experience` feed the two sections.
- `SERVICES` and `WHY_WORK` are no longer shown on the home page but are still exported because the service pages (`/services/...`) use them.

## Design system

Tokens (navy `#0a1020`, electric blue `#3d8bff`, white) are in `src/index.css` under `@theme`; the rules behind them are in `design-system/usman-ghazanfar-portfolio/MASTER.md`.
Project screenshots: drop `<project-key>.webp` into `src/assets/projects/` (see the README there) and they appear on the cards.
Contact form: set `VITE_CONTACT_ENDPOINT` (for example a Formspree form URL) to send messages from the page; without it the form opens the visitor's email app.

## SEO architecture

Service pages live under `/services/<name>` (hub: `/services`). Old addresses redirect permanently via `vercel.json`. Page copy: `site/data/services.js`, `global-services.js`, `services-new.js`. Keyword plan: `KEYWORD-MAP.md`.

The home page is the React app (`src/`). Every other page is **statically generated HTML** from plain JS templates in `site/`
(no client JavaScript except the small contact-form helper), so crawlers and visitors get fast, complete pages.

| Path | What it is | Edit here |
| --- | --- | --- |
| `/` | React SPA + build-time crawlable fallback + JSON-LD | `src/`, `index.html`, `seo-plugin.js`, `src/data/content.js` |
| `/services/web-design-sharjah`, `/services/ecommerce-website-development-uae`, `/services/wordpress-development-dubai`, `/services/website-redesign-uae` | UAE service landing pages (Service + FAQPage schema) | `site/data/services.js` |
| `/services/ai-automation`, `/services/ai-agent-development`, `/services/n8n-automation`, `/services/shopify-automation`, `/services/react-nextjs-development`, `/services/portfolio-website-design` | Worldwide service landing pages | `site/data/global-services.js` |
| `/blog`, `/blog/<slug>` | Blog (BlogPosting schema) | `site/data/posts.js` |
| `/portfolio`, `/about`, `/contact` | Trust pages | `site/pages/trust.js`, `site/data/trust.js` |
| `/sitemap.xml`, `/robots.txt`, `/404` | Generated on every build | `seo-plugin.js` |

- `npm run build` runs Vite, then `seo-plugin.js` writes every page, the sitemap and robots.txt into `dist/`.
- `npm run seo:check` validates all generated pages (title/description length, one H1, canonical, JSON-LD, alt text, links, word counts).
- Add a page: create it in `site/pages/`, register it in `site/registry.js`. It is automatically added to the sitemap.
- Restart `npm run dev` after editing files in `site/`.

Open items that need your real information are listed in [`SEO-TODO.md`](./SEO-TODO.md).
