# emergingedge.tech: Full Site Audit (pre-redesign)

Audited 9 Dec 2026, live site, desktop (1440px) and mobile (390px), headless Chromium.

## 1. What exists today

| | |
|---|---|
| **Stack** | Vite + React SPA (single 315 KB JS bundle, 93 KB gzipped), React Router, lucide icons, EmailJS. Hosted on Hostinger (`server: hcdn`). |
| **Rendering** | Client-side only. The HTML shell is empty (`<div id="root">`), so all content depends on JS. |
| **Routes** | `/` · `/services` · `/team` · `/contact` · `*` (404). Nothing else. |
| **Fonts / theme** | System font stack (SF Pro / Inter fallback). Orange accent on light grey (`#f3f4f6`). Light/dark toggle. |
| **Contact** | Office 322 A, Sami Tower, Ring Road, Achini Payan, Peshawar 25000 · emergingedgetech@gmail.com · +92 332 1992222 · Mon–Fri 9–5 |

### Page map

**Home `/`**: Hero ("Software, apps, and digital products built to perform." + *Let's Talk*) → 6 service cards → 7-step process → "Why choose us" (3 points) → 3 testimonials → team (5 people) + *Explore whole team* → footer.

**Services `/services`**: Intro ("Solutions designed for growth and reliability.") + **the same 6 cards as home, word for word**. Nothing else.

**Team `/team`**: The same 5 cards as the home page. Nothing else.

**Contact `/contact`**: Office details, Google Maps embed, form (Name, Email, Project Details).

**Services offered**: Web Development · Mobile Development · UI/UX Design · Digital Marketing · SaaS Solutions · Consulting & Support.

**Team**: Shaheen Shah (CEO) · Syed Tatheer Hussain (Business Partner) · Muhammad Ali (MERN Stack Developer) · Faras Khursheed (Mobile App Developer) · Muhammad Haneef Iqbal (Lead Generation Specialist).

---

## 2. Issues, by severity

### 🔴 Critical: credibility and lead loss

1. **Testimonials look fabricated.** "Amit Verma / CEO / Fintech Startup", "Sara Khan / Founder / D2C Brand" and "Rahul Mehta / Product Head / Enterprise Client" use **Unsplash stock photos** and no real company names. Anyone who reverse-image-searches them will see they're stock. Replace them with real, attributable quotes, or remove the section.
2. **No portfolio, case studies or proof of work anywhere.** There are no projects, clients, logos, numbers or screenshots. For a dev agency this is the single biggest gap. "Chosen by startups, SMBs, and enterprise teams" has nothing behind it.
3. **All six "Learn more ↗" buttons go to `/contact`.** The ↗ arrow implies a detail page, but there are no service detail pages at all.
4. **Contact form calls a backend that doesn't exist.** On submit it sends via EmailJS (works) *and* `POST /api/contact`. On Hostinger static hosting `/api/contact` returns the SPA HTML, so that call fails silently every time (only a `console.warn`). Leads are only stored in a Gmail inbox. There's also **no spam protection** (no captcha or honeypot), and the EmailJS public key and service/template IDs sit in the bundle, so anyone can script submissions unless EmailJS domain restrictions are enabled.
5. **Footer "About" points to a page that doesn't exist.** It scrolls the home page instead, and `/about` is a 404. There is no About / company story page at all.

### 🟠 High: SEO and discoverability (currently close to invisible to Google)

6. **Every page has the same `<title>`, "Emerging Edge".** There is no meta description, no Open Graph/Twitter tags (link previews on WhatsApp and LinkedIn are blank) and no canonical tag.
7. **No `robots.txt` and no `sitemap.xml`.** Both URLs return the SPA HTML with a 200 status.
8. **The 404 page returns HTTP 200** (a soft 404), because the host rewrites everything to `index.html`.
9. **Client-side rendering only.** Crawlers and social scrapers see an empty page. The redesign should use SSG/SSR (Next.js, Astro, or Vite with prerender).
10. **No structured data** (`Organization`, `LocalBusiness` with the Peshawar address, or `Service`).
11. **No blog or insights content**, so there's nothing to rank for beyond the brand name.
12. **`www` and apex both serve 200** with no redirect, which splits duplicate content.

### 🟡 Medium: content and UX

13. **Heavy duplication.** `/services` and `/team` are copies of home-page sections with no extra depth. Each page should earn its existence.
14. **Generic copy.** "Built to perform", "ready to scale", "business-first execution" and "transparent communication" could describe any agency. Nothing says *why Emerging Edge* (location/timezone advantage, cost, stack expertise, industries, team background).
15. **No tech stack shown.** The team lists MERN and mobile, but the site never says React, Node, Flutter/React Native, etc.
16. **No pricing or engagement model.** Fixed bid, hourly, dedicated team and retainer are never mentioned. Buyers can't tell whether you're in their range.
17. **The process section is long (7 steps) and generic.** It takes a lot of vertical space and says little. Compress it to 4–5 steps with real deliverables and timelines.
18. **Team roles are inconsistent.** There's a "CEO" plus a "Business Partner", but no designer, PM or QA, while the site sells UI/UX design and QA. Either show those roles or say how they're covered. The "Explore whole team" button implies more people, but `/team` shows the same five.
19. **Social links are dead.** Facebook and Instagram are `href="#"`. The LinkedIn company URL points at `/posts/?feedView=all` instead of the profile root.
20. **Contact details look informal.** A Gmail address on a business site hurts trust (use `hello@emergingedge.tech`). There's no WhatsApp link, which is important for PK/GCC clients. The form doesn't ask for budget, timeline or service, so leads come in unqualified.
21. **Weak CTAs.** "Let's Talk" and "Let's Connect" are two labels for the same thing. There's no secondary CTA (e.g. "See our work" or "Book a call"), and no scheduling link (Calendly/Cal.com).
22. **The dark-mode preference isn't saved.** It resets to light on every reload. The toggle's accessible name ("Light mode enabled") describes state, not action.
23. **Privacy claim with no privacy page.** "Your information is secure…" appears under the form, but there's no Privacy Policy or Terms.

### 🔵 Low: technical, performance and accessibility

24. **Navigation uses `<button>`s, not links** (0 anchors in the nav). Users can't open pages in a new tab or middle-click, and crawlers can't follow internal links.
25. **Six decorative service images have empty `alt`** (fine if decorative), but they're hot-linked from **Unsplash** (`images.unsplash.com`), as is the hero. That's a third-party dependency, it's stock, and the files aren't optimised for your layout.
26. **`faras-….png` is 1.33 MB** for a ~250px card. Convert all photos to WebP/AVIF at the right size (≈30–60 KB each).
27. **The favicon is the 640×640 JPEG logo** (16 KB). Use SVG/PNG favicons with proper sizes and a transparent background. The logo itself is a JPEG with no transparency, so it shows a white disc in dark mode.
28. **Headings are hidden until scroll** (`reveal-init { opacity:0 }`). Section titles are invisible without JS or in prints and screenshots, and they hurt CLS/LCP perception. Respect `prefers-reduced-motion`.
29. **Security headers are minimal.** Only `upgrade-insecure-requests` is set. Add HSTS, `X-Content-Type-Options`, `Referrer-Policy`, `frame-ancestors`.
30. **No analytics or conversion tracking** were detected (GA4 / Plausible / Meta Pixel), so there's no way to measure the redesign.
31. **The footer's Services list shows 4 of the 6 services** (Digital Marketing and Consulting are missing). "Process" in the footer only works as a scroll-to on home.

### ✅ What works and should be kept
- Clean, readable layout with a consistent orange accent and good spacing.
- Mobile layout holds up: no horizontal overflow, and there's a working hamburger menu.
- Real, professional team photos (a strong trust asset: use them more).
- The form has proper labels, required-field validation and success/error toasts.
- The Google Maps embed and full office address are good for local trust.

---

## 3. Redesign recommendations

**Proposed sitemap**
```
/                     Home
/services             Services overview
/services/web-development   /services/mobile-apps   /services/ui-ux-design
/services/saas-development  /services/digital-marketing   /services/consulting
/work                 Portfolio / case studies   (+ /work/[slug])
/about                Story, mission, values, team, office
/process              (optional; or keep it as a home section)
/careers              (optional, small)
/blog                 Insights for SEO (+ /blog/[slug])
/contact              Qualified inquiry form + Calendly + WhatsApp
/privacy  /terms
```

**Home page flow:** Hero with a specific value prop and two CTAs → client logos or key numbers → services (linking to detail pages) → 2–3 featured case studies → why us (concrete differentiators) → short process → real testimonials → team preview → final CTA band → footer.

**Technical baseline:** SSG framework (Next.js or Astro), per-page titles/descriptions/OG images, sitemap and robots, proper 404 status, JSON-LD, self-hosted optimised images, real `<a>` links, a form backend with spam protection (e.g. a serverless function, Resend, or Formspree), analytics, persisted theme, `prefers-reduced-motion`, and the security headers above.

**Content you'll need to gather (this is what blocks the redesign):**
- [ ] 3–6 real projects: client/industry, problem, what you built, stack, results, screenshots
- [ ] Real testimonials with name, role and company (and permission)
- [ ] Client logos (with permission)
- [ ] Key numbers: years active, projects shipped, clients, countries
- [ ] Company story / founding / mission for the About page
- [ ] Tech stack list
- [ ] Engagement models and rough starting prices (optional, but they convert)
- [ ] A domain email (`hello@emergingedge.tech`), a WhatsApp business number, a Calendly link
- [ ] Real Facebook/Instagram URLs, or remove them
- [ ] Logo in SVG (or transparent PNG)
- [ ] Brand direction: keep orange? Any colour or typography preferences?
