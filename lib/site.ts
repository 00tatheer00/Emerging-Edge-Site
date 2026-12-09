/**
 * All site copy and company data lives here, so the team can update the
 * website without touching layout code.
 *
 * Anything marked `TODO(content)` needs a real value before launch.
 */

/** Prefix a public/ asset path with the deploy base path (empty in production). */
export const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;

export const site = {
  name: "Emerging Edge",
  legalName: "Emerging Edge",
  /**
   * The address this build is served from. On Vercel it follows the production
   * domain automatically, so link previews (WhatsApp, LinkedIn...) always work.
   */
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "https://emergingedge.tech"),
  tagline: "Software studio for web, mobile and SaaS",
  description:
    "Emerging Edge is a software studio in Peshawar, Pakistan, designing and building websites, mobile apps and SaaS products for startups and growing businesses worldwide.",
  // TODO(content): switch to a domain inbox, e.g. hello@emergingedge.tech
  email: "emergingedgetech@gmail.com",
  phone: "+92 332 1992222",
  phoneHref: "tel:+923321992222",
  whatsappHref: "https://wa.me/923321992222",
  address: {
    street: "Office 322 A, Sami Tower, Ring Road, Achini Payan",
    city: "Peshawar",
    postalCode: "25000",
    country: "Pakistan",
    countryCode: "PK",
  },
  hours: "Monday – Friday, 9:00 AM – 5:00 PM (PKT)",
  responseTime: "We reply within one business day.",
  mapEmbed:
    "https://maps.google.com/maps?hl=en&q=Sami%20Tower%20Ring%20Road%20Achini%20Payan%20Peshawar&t=&z=16&ie=UTF8&iwloc=B&output=embed",
  mapLink: "https://maps.google.com/?q=Sami+Tower+Ring+Road+Achini+Payan+Peshawar",
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/company/emergingedgetech/" },
    // TODO(content): add Facebook / Instagram / X once real profiles exist.
  ],
  /** EmailJS public credentials (safe to expose; restrict allowed domains in the EmailJS dashboard). */
  emailjs: {
    serviceId: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID ?? "service_lzdel8x",
    templateId: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID ?? "template_flpsyn2",
    publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY ?? "HOLqL9TIFvmo-Q9oT",
  },
} as const;

export const nav = [
  { label: "Services", href: "/services/" },
  { label: "Process", href: "/process/" },
  { label: "About", href: "/about/" },
  { label: "Contact", href: "/contact/" },
] as const;

export type ServiceSlug =
  | "web-development"
  | "mobile-apps"
  | "ui-ux-design"
  | "saas-development"
  | "digital-marketing"
  | "consulting-support";

export type Service = {
  slug: ServiceSlug;
  name: string;
  short: string;
  kicker: string;
  headline: string;
  intro: string;
  outcomes: string[];
  deliverables: { title: string; body: string }[];
  stack: string[];
  idealFor: string[];
  faqs: { q: string; a: string }[];
};

export const services: Service[] = [
  {
    slug: "web-development",
    name: "Web Development",
    short: "Fast, secure websites and web apps that turn visitors into customers.",
    kicker: "Websites & web apps",
    headline: "Websites that load fast, rank well and sell for you.",
    intro:
      "From a sharp marketing site to a complex web application, we build on a modern stack that's fast on every device, easy for your team to update and solid enough to grow with you.",
    outcomes: [
      "Fast load times and strong Core Web Vitals",
      "Built-in SEO foundations: metadata, sitemaps, structured data",
      "A CMS your team can actually use",
      "Secure, maintainable codebase you fully own",
    ],
    deliverables: [
      { title: "Marketing websites", body: "Company sites and landing pages designed to convert, with analytics wired in from day one." },
      { title: "Web applications", body: "Dashboards, portals and internal tools with authentication, roles and real-time data." },
      { title: "E-commerce", body: "Storefronts with secure checkout, payment gateways and inventory that stays in sync." },
      { title: "APIs & integrations", body: "Clean REST/GraphQL APIs and integrations with the tools you already use." },
    ],
    stack: ["Next.js", "React", "TypeScript", "Node.js", "Express", "MongoDB", "PostgreSQL", "Tailwind CSS"],
    idealFor: ["Startups launching an MVP", "Businesses replacing an outdated site", "Teams that need a custom internal tool"],
    faqs: [
      { q: "Will I be able to edit the content myself?", a: "Yes. We set up an editing workflow or headless CMS that fits your team, and walk you through it before handover." },
      { q: "Who owns the code?", a: "You do. The full source code and accounts are handed over at the end of the project." },
    ],
  },
  {
    slug: "mobile-apps",
    name: "Mobile App Development",
    short: "Android and iOS apps people enjoy using, built to be maintained for years.",
    kicker: "iOS & Android",
    headline: "Mobile apps that feel native and ship on time.",
    intro:
      "We design and build cross-platform apps for iOS and Android from a single codebase, so you launch faster and maintain less, without compromising on the experience.",
    outcomes: [
      "One codebase for iOS and Android",
      "Smooth, native-feeling performance",
      "App Store and Google Play submission handled",
      "Analytics, crash reporting and push notifications built in",
    ],
    deliverables: [
      { title: "Consumer apps", body: "Polished apps with onboarding, payments and engagement features your users expect." },
      { title: "Business apps", body: "Field-service, booking and operations apps that connect to your existing systems." },
      { title: "MVPs", body: "A focused first version to validate your idea with real users, fast." },
      { title: "App rescue", body: "We audit, stabilise and modernise existing apps that have become hard to maintain." },
    ],
    stack: ["React Native", "Flutter", "TypeScript", "Firebase", "Node.js", "Expo"],
    idealFor: ["Founders validating a product idea", "Businesses extending a web product to mobile", "Teams with an app that needs rescuing"],
    faqs: [
      { q: "Native or cross-platform?", a: "For most products cross-platform gives the best speed-to-market and cost. If your app needs deep native features, we'll tell you upfront." },
      { q: "Do you publish the app to the stores?", a: "Yes. We prepare listings and handle the submission and review process for both stores." },
    ],
  },
  {
    slug: "ui-ux-design",
    name: "UI/UX Design",
    short: "Clear user journeys and interfaces that make products intuitive from day one.",
    kicker: "Product design",
    headline: "Design that makes complex products feel simple.",
    intro:
      "We map how your users think, then design interfaces that guide them effortlessly. Every screen is prototyped and tested before a line of code is written.",
    outcomes: [
      "User flows grounded in research, not guesswork",
      "Clickable prototypes to validate early",
      "A reusable design system for consistency",
      "Developer-ready handoff in Figma",
    ],
    deliverables: [
      { title: "UX research & flows", body: "User interviews, journey mapping and information architecture." },
      { title: "Wireframes & prototypes", body: "Low- to high-fidelity prototypes you can click through and test." },
      { title: "Visual & UI design", body: "Polished, on-brand interfaces for web and mobile." },
      { title: "Design systems", body: "Components, tokens and guidelines that keep every future screen consistent." },
    ],
    stack: ["Figma", "FigJam", "Prototyping", "Design systems", "Usability testing"],
    idealFor: ["Products with low activation or high churn", "Teams starting a new product", "Companies needing a consistent design language"],
    faqs: [
      { q: "Can you redesign an existing product?", a: "Yes. We start with a UX audit to find the biggest friction points, then redesign in priority order." },
      { q: "Do you only design, or build too?", a: "Both. Design can be a standalone engagement, or flow straight into development with our engineers." },
    ],
  },
  {
    slug: "saas-development",
    name: "SaaS Development",
    short: "Scalable SaaS platforms with subscriptions, multi-tenancy and solid security.",
    kicker: "SaaS products",
    headline: "SaaS platforms engineered to scale from day one.",
    intro:
      "We take SaaS products from idea to paying customers, with the multi-tenant architecture, billing and security foundations that let you grow without a rewrite.",
    outcomes: [
      "Subscription billing and plans ready to sell",
      "Multi-tenant architecture with role-based access",
      "Admin dashboards and usage analytics",
      "Cloud infrastructure that scales with demand",
    ],
    deliverables: [
      { title: "MVP to launch", body: "A lean, production-ready first version to start signing customers." },
      { title: "Billing & subscriptions", body: "Plans, trials, invoices and payment gateway integration." },
      { title: "Admin & analytics", body: "Internal dashboards to manage customers, usage and revenue." },
      { title: "Scaling & DevOps", body: "CI/CD, monitoring and cloud setup that keeps you online as you grow." },
    ],
    stack: ["Next.js", "Node.js", "PostgreSQL", "MongoDB", "Stripe", "AWS", "Docker"],
    idealFor: ["Founders building a SaaS business", "Companies productising an internal tool", "SaaS teams that need extra engineering capacity"],
    faqs: [
      { q: "Can you work with our existing codebase?", a: "Yes. We start with a technical review, then plug into your workflow and roadmap." },
      { q: "Which payment providers do you support?", a: "We integrate the provider that fits your market, including Stripe and local gateways." },
    ],
  },
  {
    slug: "digital-marketing",
    name: "Digital Marketing",
    short: "Data-led campaigns that bring qualified traffic and measurable growth.",
    kicker: "Growth & leads",
    headline: "Marketing that's measured in leads, not likes.",
    intro:
      "We plan and run campaigns across search, social and outreach, all tracked end-to-end so you can see exactly what's driving qualified leads and revenue.",
    outcomes: [
      "Clear tracking from first click to closed deal",
      "Search visibility for the terms your buyers use",
      "Targeted outbound and lead-generation campaigns",
      "Monthly reporting in plain language",
    ],
    deliverables: [
      { title: "SEO", body: "Technical SEO, on-page optimisation and content that ranks." },
      { title: "Paid campaigns", body: "Google and social ads with disciplined testing and budgets." },
      { title: "Lead generation", body: "Outbound and LinkedIn campaigns that fill your pipeline with the right prospects." },
      { title: "Analytics & CRO", body: "Tracking setup and conversion optimisation for your site and funnels." },
    ],
    stack: ["Google Analytics 4", "Google Ads", "Meta Ads", "LinkedIn", "Search Console", "HubSpot"],
    idealFor: ["B2B companies that need a steady pipeline", "New products that need visibility", "Teams with traffic but few conversions"],
    faqs: [
      { q: "How soon will we see results?", a: "Paid campaigns can produce leads within weeks; SEO compounds over months. We set realistic targets before we start." },
      { q: "Do we need a long contract?", a: "No. We work in monthly cycles with clear reporting so you can judge the value yourself." },
    ],
  },
  {
    slug: "consulting-support",
    name: "Consulting & Support",
    short: "Technical guidance, maintenance and a dependable team on call.",
    kicker: "Ongoing partnership",
    headline: "A technical partner who stays after launch.",
    intro:
      "Launch is the beginning. We keep your product secure, fast and evolving, and give you senior technical advice whenever you need to make a big decision.",
    outcomes: [
      "Proactive updates, monitoring and backups",
      "Fast, prioritised fixes when issues come up",
      "Architecture and technology advice",
      "A roadmap for continuous improvement",
    ],
    deliverables: [
      { title: "Maintenance plans", body: "Security patches, dependency updates, uptime monitoring and backups." },
      { title: "Technical audits", body: "Code, performance and security reviews with a prioritised action plan." },
      { title: "Technology consulting", body: "Stack choices, architecture and build-vs-buy decisions." },
      { title: "Team extension", body: "Our developers working inside your team, on your roadmap." },
    ],
    stack: ["Code review", "Performance", "Security", "Cloud", "Monitoring"],
    idealFor: ["Businesses without an in-house tech team", "Products that need ongoing care", "Teams facing a big technical decision"],
    faqs: [
      { q: "Can you support a product you didn't build?", a: "Yes. We start with an audit so we understand the codebase before we take responsibility for it." },
      { q: "How do support requests work?", a: "You get a direct channel to the team, agreed response times and a monthly summary of the work done." },
    ],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);

export const steps = [
  { step: "01", title: "Discover", body: "We dig into your goals, users and constraints, and agree what success looks like.", detail: "Workshops · Requirements · Success metrics" },
  { step: "02", title: "Plan", body: "A clear scope, roadmap and estimate, so you know what you're getting and when.", detail: "Scope · Timeline · Technical approach" },
  { step: "03", title: "Design", body: "User flows and clickable prototypes, validated with you before development starts.", detail: "Wireframes · UI design · Prototype" },
  { step: "04", title: "Build", body: "Development in short sprints with weekly demos, so you see progress as it happens.", detail: "Sprints · Weekly demos · Code reviews" },
  { step: "05", title: "Test", body: "Quality checks across devices and browsers, plus performance and security testing.", detail: "QA · Performance · Security" },
  { step: "06", title: "Launch & grow", body: "A smooth, low-risk launch, followed by support, analytics and continuous improvement.", detail: "Deployment · Monitoring · Iteration" },
];

export const values = [
  { title: "Business outcomes first", body: "We start with what moves your business, whether that's leads, sales, retention or efficiency, and build towards it." },
  { title: "One accountable team", body: "Strategy, design, engineering and growth under one roof. No hand-offs between agencies, no finger-pointing." },
  { title: "Radical transparency", body: "Weekly updates, demos and a shared board. You always know what's done, what's next and why." },
  { title: "You own everything", body: "Code, designs, accounts and data are yours. No lock-in, ever." },
];

export const engagement = [
  { title: "Fixed-scope project", body: "A defined scope, timeline and price. Ideal for websites, MVPs and redesigns.", points: ["Clear deliverables", "Milestone payments", "Fixed timeline"] },
  { title: "Dedicated team", body: "A dedicated squad working on your roadmap month to month. Ideal for growing products.", points: ["Flexible scope", "Scale up or down", "Monthly billing"] },
  { title: "Support retainer", body: "Ongoing maintenance, improvements and advice for products already live.", points: ["Priority response", "Monthly hours", "Proactive upkeep"] },
];

export const stack = [
  "React", "Next.js", "TypeScript", "Node.js", "Express", "MongoDB", "PostgreSQL",
  "React Native", "Flutter", "Firebase", "Tailwind CSS", "Figma", "AWS", "Docker", "Stripe",
];

export type TeamMember = {
  name: string;
  role: string;
  bio: string;
  photo: string;
  linkedin?: string;
  github?: string;
};

export const team: TeamMember[] = [
  { name: "Shaheen Shah", role: "Chief Executive Officer", bio: "Leads company direction, operations and growth across every team.", photo: "/images/team/shaheen.webp" },
  { name: "Syed Tatheer Hussain", role: "Business Partner", bio: "Guides strategy, partnerships and long-term delivery alignment.", photo: "/images/team/tatheer.webp", linkedin: "https://www.linkedin.com/in/tatheer-hussain/", github: "https://github.com/00tatheer00" },
  { name: "Muhammad Ali", role: "MERN Stack Developer", bio: "Builds full-stack features with reliable APIs and clean interfaces.", photo: "/images/team/ali.webp", linkedin: "https://www.linkedin.com/in/muhammadali-dev5/", github: "https://github.com/mali14655" },
  { name: "Faras Khursheed", role: "Mobile App Developer", bio: "Crafts responsive mobile experiences focused on performance and usability.", photo: "/images/team/faras.webp", linkedin: "https://www.linkedin.com/in/faras-khursheed-b19b23270/", github: "https://github.com/Faras-khursheed99" },
  { name: "Muhammad Haneef Iqbal", role: "Lead Generation Specialist", bio: "Drives qualified leads through targeted campaigns and outreach.", photo: "/images/team/haneef.webp", linkedin: "https://www.linkedin.com/in/muhammad-haneef-iqbal-smm" },
];

/**
 * Real client testimonials only. The section is hidden while this list is empty.
 * TODO(content): add quotes with the client's permission.
 */
export const testimonials: { quote: string; name: string; role: string; company: string }[] = [];

export const faqs = [
  { q: "How much does a project cost?", a: "It depends on scope. After a short discovery call we send a clear, itemised estimate, with no surprises later. We also offer fixed-scope and monthly team models to fit your budget." },
  { q: "How long does it take?", a: "Timelines depend on scope. You'll get a realistic timeline with milestones in our proposal, and see progress every week through demos." },
  { q: "Do you work with clients outside Pakistan?", a: "Yes. We work remotely with clients worldwide and overlap working hours with your team for calls and reviews." },
  { q: "What happens after launch?", a: "We offer ongoing support and maintenance, from security updates and monitoring to new features as your product grows." },
  { q: "Will I own the code and designs?", a: "Yes. Everything we create for you, including source code, design files and accounts, is yours." },
];

export const projectTypes = ["Website", "Web app", "Mobile app", "SaaS product", "UI/UX design", "Digital marketing", "Support / maintenance", "Not sure yet"];
export const budgets = ["Under $2,500", "$2,500 – $10,000", "$10,000 – $25,000", "$25,000+", "Not sure yet"];
export const timelines = ["ASAP", "1 – 3 months", "3 – 6 months", "Flexible"];
