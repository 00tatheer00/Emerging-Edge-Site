# Emerging Edge: website

The marketing site for [emergingedge.tech](https://emergingedge.tech), built with **Next.js 16 + Tailwind CSS 4** and exported as a fast, fully static site.

**Live preview:** https://00tatheer00.github.io/Emerging-Edge-Site/ (rebuilt automatically on every push to `main`)

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site written to /out
```

## Editing content

Almost everything (services, team, process, FAQs, contact details) lives in **`lib/site.ts`**. Search it for `TODO(content)` to find what still needs real information before launch:

- **Testimonials:** the section stays hidden until real, attributable quotes are added.
- **Email:** switch to a domain inbox (e.g. `hello@emergingedge.tech`).
- **Socials:** add Facebook / Instagram only once real profiles exist.
- **About → Our story:** founding year and milestones.
- **Privacy / Terms:** have them reviewed.

Team photos: drop originals in `assets-src/team/` and run `npm run images` to regenerate optimised WebP files in `public/images/team/`.

Social share image: `NODE_PATH=$(npm root -g) node scripts/make-og.mjs` regenerates `public/og.png` (needs Playwright).

## Contact form

The form sends through **EmailJS** (works on static hosting, no server needed), with a honeypot and timing check against spam. Keys default to the current EmailJS account and can be overridden with `NEXT_PUBLIC_EMAILJS_SERVICE_ID`, `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID` and `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`.

In the EmailJS dashboard, **restrict allowed origins to `emergingedge.tech`**, and add `{{reply_to}}` as the template's Reply-To so you can answer leads directly.

## Deploying to Hostinger

1. `npm run build`
2. Upload the **contents** of `/out` (including the hidden `.htaccess`) to `public_html/`, replacing the old site.
3. The `.htaccess` handles HTTPS + non-www redirects, the real 404 page, caching and security headers.
4. Submit `https://emergingedge.tech/sitemap.xml` in Google Search Console.

(Alternatively, connect the repo to Vercel or Netlify for automatic deploys on every push.)

## Structure

```
app/                 pages (home, services, services/[slug], process, about, contact, privacy, terms, 404)
components/          Header, Footer, ContactForm, illustrations (visuals.tsx), shared UI
lib/site.ts          all copy and company data
public/              images, og.png, .htaccess
docs/site-audit.md   audit of the previous site
```
