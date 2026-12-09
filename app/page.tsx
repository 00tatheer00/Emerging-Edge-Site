import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, CalendarCheck, Eye, KeyRound, Users } from "lucide-react";
import { HeroVisual, ServiceVisual, serviceIcons } from "@/components/visuals";
import { ArrowLink, SectionHeading, delay, JsonLd } from "@/components/ui";
import { LinkedInIcon, WhatsAppIcon } from "@/components/icons";
import { asset, engagement, faqs, steps, services, site, stack, team, testimonials, values } from "@/lib/site";

export default function Home() {
  return (
    <>
      <Hero />
      <StackMarquee />
      <Services />
      <WhyUs />
      <Process />
      <Engagement />
      <Team />
      {testimonials.length > 0 && <Testimonials />}
      <Faq />
    </>
  );
}

/* ───────────────────────── Hero ───────────────────────── */
function Hero() {
  return (
    <section className="dark-section noise relative overflow-hidden bg-ink-950 pt-32 sm:pt-40">
      <div className="bg-grid absolute inset-0" />
      <div className="glow-ember pointer-events-none absolute -top-40 right-[-5%] h-[640px] w-[760px] opacity-80" />
      <div className="glow-violet pointer-events-none absolute bottom-0 left-[-15%] h-[520px] w-[640px]" />

      <div className="container-x relative grid items-center gap-16 pb-20 lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:pb-28">
        <div>
          <Link
            href="/about/"
            data-reveal
            className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] py-1.5 pl-2 pr-4 text-sm text-ink-300 backdrop-blur transition hover:border-white/25"
          >
            <span className="flex items-center gap-1.5 rounded-full bg-ember-500/15 px-2.5 py-0.5 text-xs font-semibold text-ember-400">
              <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-ember-500" /> Taking new projects
            </span>
            <span className="hidden sm:inline">Software studio · Peshawar → Worldwide</span>
            <span className="sm:hidden">Peshawar → Worldwide</span>
          </Link>

          <h1 data-reveal style={delay(80)} className="mt-8 text-[2.9rem] font-semibold leading-[0.98] text-white sm:text-7xl lg:text-[5.2rem]">
            We build digital products that <span className="text-gradient">grow your business.</span>
          </h1>

          <p data-reveal style={delay(160)} className="mt-7 max-w-xl text-lg leading-relaxed text-ink-300 sm:text-xl">
            Websites, mobile apps and SaaS platforms, designed with care and engineered to scale.
            Strategy, design, development and growth from one accountable team.
          </p>

          <div data-reveal style={delay(240)} className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link href="/contact/" className="btn btn-primary">
              Start your project <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link href="/services/" className="btn btn-ghost-dark">
              Explore services
            </Link>
          </div>

          <dl data-reveal style={delay(320)} className="mt-14 grid max-w-lg grid-cols-3 gap-6 border-t border-white/10 pt-8">
            {[
              { k: "6", v: "Core services" },
              { k: "1", v: "Accountable team" },
              { k: "100%", v: "Code ownership" },
            ].map((s) => (
              <div key={s.v}>
                <dt className="sr-only">{s.v}</dt>
                <dd className="font-display text-3xl font-semibold text-white sm:text-4xl">{s.k}</dd>
                <dd className="mt-1 text-sm text-ink-400">{s.v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div data-reveal style={delay(200)} className="relative">
          <HeroVisual />
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Stack marquee ───────────────────────── */
function StackMarquee() {
  const items = [...stack, ...stack];
  return (
    <section aria-label="Technologies we work with" className="border-y border-white/5 bg-ink-900 py-7">
      <div className="container-x flex flex-col items-center gap-6 md:flex-row">
        <p className="shrink-0 text-xs font-semibold uppercase tracking-[0.18em] text-ink-400">Built with modern tech</p>
        <div className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_10%,#000_90%,transparent)]">
          <ul className="flex w-max animate-marquee gap-10 hover:[animation-play-state:paused]">
            {items.map((t, i) => (
              <li key={i} aria-hidden={i >= stack.length} className="flex items-center gap-10 font-display text-lg font-medium text-ink-300 whitespace-nowrap">
                {t}
                <span className="h-1.5 w-1.5 rounded-full bg-ember-500/60" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Services bento ───────────────────────── */
function Services() {
  const [a, b, ...rest] = services;
  return (
    <section className="relative bg-paper py-16 sm:py-24 lg:py-32">
      <div className="bg-dots-light absolute inset-x-0 top-0 h-80 [mask-image:linear-gradient(to_bottom,#000,transparent)]" />
      <div className="container-x relative">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="What we do"
            title={<>Everything you need to launch and <span className="text-ember-500">grow</span>.</>}
            intro="From the first sketch to the thousandth customer: one team for design, engineering and growth."
          />
          <div data-reveal className="shrink-0">
            <ArrowLink href="/services/">All services</ArrowLink>
          </div>
        </div>

        <div className="mt-10 grid gap-5 sm:mt-14 lg:grid-cols-2">
          {[a, b].map((s, i) => {
            const Icon = serviceIcons[s.slug];
            return (
              <Link
                key={s.slug}
                href={`/services/${s.slug}/`}
                data-reveal
                style={delay(i * 100)}
                className="card-light group flex flex-col overflow-hidden p-3 transition duration-500 hover:-translate-y-1 hover:shadow-[0_40px_60px_-30px_rgba(20,14,6,0.35)]"
              >
                <ServiceVisual slug={s.slug} className="aspect-[16/9]" />
                <div className="flex flex-1 items-start justify-between gap-6 p-5 sm:p-6">
                  <div>
                    <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-ember-600">
                      <Icon className="h-4 w-4" /> {s.kicker}
                    </p>
                    <h3 className="mt-3 text-2xl font-semibold sm:text-3xl">{s.name}</h3>
                    <p className="mt-2 max-w-md text-ink-600">{s.short}</p>
                  </div>
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-line transition group-hover:rotate-45 group-hover:border-ember-500 group-hover:bg-ember-500 group-hover:text-white">
                    <ArrowUpRight className="h-5 w-5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="rail mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {rest.map((s, i) => {
            const Icon = serviceIcons[s.slug];
            return (
              <Link
                key={s.slug}
                href={`/services/${s.slug}/`}
                data-reveal
                style={delay(i * 80)}
                className="card-light group relative flex flex-col overflow-hidden p-7 transition duration-500 hover:-translate-y-1 hover:border-ember-200"
              >
                <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-ember-100 opacity-0 blur-2xl transition duration-500 group-hover:opacity-100" />
                <span className="relative grid h-12 w-12 place-items-center rounded-2xl bg-ink-900 text-ember-400 transition group-hover:bg-ember-500 group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="relative mt-6 text-xl font-semibold">{s.name}</h3>
                <p className="relative mt-2 flex-1 text-sm leading-relaxed text-ink-600">{s.short}</p>
                <span className="relative mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-900">
                  Learn more <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Why us ───────────────────────── */
function WhyUs() {
  const icons = [Users, CalendarCheck, Eye, KeyRound];
  return (
    <section className="dark-section noise relative overflow-hidden bg-ink-950 py-16 sm:py-24 lg:py-32">
      <div className="glow-ember pointer-events-none absolute left-1/2 top-0 h-[500px] w-[900px] -translate-x-1/2 -translate-y-1/2 opacity-60" />
      <div className="container-x relative grid gap-16 lg:grid-cols-[1fr_1.15fr]">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading
            dark
            eyebrow="Why Emerging Edge"
            title={<>A partner, <span className="text-gradient">not a vendor.</span></>}
            intro="We measure success by what our work does for your business, not by the hours we bill. Here's what working with us looks like."
          />
          <div data-reveal className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:flex sm:flex-wrap">
            <Link href="/about/" className="btn btn-ghost-dark">Meet the team</Link>
            <Link href="/process/" className="btn btn-ghost-dark">See our process</Link>
          </div>
        </div>

        <div className="rail grid gap-5 sm:grid-cols-2">
          {values.map((v, i) => {
            const Icon = icons[i];
            return (
              <div key={v.title} data-reveal style={delay(i * 90)} className={`card-dark gradient-border p-7 ${i % 2 === 1 ? "sm:translate-y-10" : ""}`}>
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-ember-500/15 text-ember-400">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-6 text-xl font-semibold text-white">{v.title}</h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-300">{v.body}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Process ───────────────────────── */
function Process() {
  return (
    <section className="bg-paper py-16 sm:py-24 lg:py-32">
      <div className="container-x">
        <SectionHeading
          align="center"
          eyebrow="How we work"
          title="A clear process. No surprises."
          intro="Six steps from first call to launch and beyond, with a demo every week so you always see real progress."
        />
        <ol className="rail relative mt-10 grid gap-5 sm:mt-16 md:grid-cols-2 lg:grid-cols-3">
          {steps.map((p, i) => (
            <li key={p.step} data-reveal style={delay((i % 3) * 90)} className="card-light group relative overflow-hidden p-8">
              <span className="pointer-events-none absolute -right-2 -top-6 font-display text-[7rem] font-bold leading-none text-paper-2 transition group-hover:text-ember-100">
                {p.step}
              </span>
              <div className="relative">
                <span className="inline-flex h-9 items-center rounded-full bg-ink-900 px-3.5 text-xs font-semibold tracking-wider text-white">
                  STEP {p.step}
                </span>
                <h3 className="mt-6 text-2xl font-semibold">{p.title}</h3>
                <p className="mt-3 leading-relaxed text-ink-600">{p.body}</p>
                <p className="mt-6 border-t border-line pt-4 text-xs font-medium uppercase tracking-wider text-ink-400">{p.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ───────────────────────── Engagement models ───────────────────────── */
function Engagement() {
  return (
    <section className="bg-paper-2 py-16 sm:py-24 lg:py-32">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading
            eyebrow="Ways to work together"
            title="Flexible models that fit your stage."
            intro="Whether you need a single project delivered or a long-term product team, we'll shape the engagement around your goals and budget."
          />
          <div className="rail grid gap-5 md:grid-cols-3">
            {engagement.map((e, i) => (
              <div
                key={e.title}
                data-reveal
                style={delay(i * 90)}
                className={`flex flex-col rounded-3xl p-7 ${i === 1 ? "bg-ink-900 text-white shadow-[0_30px_60px_-25px_rgba(12,12,19,0.6)]" : "card-light"}`}
              >
                {i === 1 && <span className="mb-4 self-start rounded-full bg-ember-500 px-3 py-1 text-xs font-semibold">Most flexible</span>}
                <h3 className="text-xl font-semibold">{e.title}</h3>
                <p className={`mt-3 flex-1 text-sm leading-relaxed ${i === 1 ? "text-ink-300" : "text-ink-600"}`}>{e.body}</p>
                <ul className="mt-6 space-y-2.5 text-sm">
                  {e.points.map((p) => (
                    <li key={p} className="flex items-center gap-2.5">
                      <span className={`h-1.5 w-1.5 rounded-full ${i === 1 ? "bg-ember-400" : "bg-ember-500"}`} /> {p}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Team ───────────────────────── */
function Team() {
  return (
    <section className="bg-paper py-16 sm:py-24 lg:py-32">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="The team"
            title="Real people. Senior focus."
            intro="You work directly with the people building your product: no account-manager layers, no outsourcing."
          />
          <div data-reveal className="shrink-0">
            <ArrowLink href="/about/">About us</ArrowLink>
          </div>
        </div>
        <ul className="rail rail-sm mt-10 grid grid-cols-2 gap-4 sm:mt-14 sm:gap-5 md:grid-cols-3 lg:grid-cols-5">
          {team.map((m, i) => (
            <li key={m.name} data-reveal style={delay(i * 70)} className="group">
              <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-ink-800">
                <Image
                  src={asset(m.photo)}
                  alt={`${m.name}, ${m.role} at Emerging Edge`}
                  fill
                  sizes="(min-width:1024px) 20vw, (min-width:768px) 33vw, 50vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 via-transparent to-transparent" />
                {m.linkedin && (
                  <a
                    href={m.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${m.name} on LinkedIn`}
                    className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-ink-900 transition md:opacity-0 md:group-hover:opacity-100 md:focus:opacity-100"
                  >
                    <LinkedInIcon />
                  </a>
                )}
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <p className="font-display text-base font-semibold leading-tight text-white sm:text-lg">{m.name}</p>
                  <p className="mt-1 text-xs text-ember-300">{m.role}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ───────────────────────── Testimonials (renders only with real quotes) ───────────────────────── */
function Testimonials() {
  return (
    <section className="bg-paper-2 py-16 sm:py-24 lg:py-32">
      <div className="container-x">
        <SectionHeading align="center" eyebrow="Client words" title="What our clients say." />
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <figure key={t.name} data-reveal style={delay(i * 90)} className="card-light flex flex-col p-8">
              <blockquote className="flex-1 text-lg leading-relaxed text-ink-800">&ldquo;{t.quote}&rdquo;</blockquote>
              <figcaption className="mt-6 border-t border-line pt-5">
                <p className="font-semibold">{t.name}</p>
                <p className="text-sm text-ink-600">{t.role}, {t.company}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── FAQ ───────────────────────── */
function Faq() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <section className="border-t border-line bg-paper py-16 sm:py-24 lg:py-32">
      <JsonLd data={schema} />
      <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <SectionHeading eyebrow="FAQ" title="Questions, answered." intro="Can't find what you're looking for? We're one message away." />
          <div data-reveal className="mt-8 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
            <Link href="/contact/" className="btn btn-primary !px-4">Ask us anything</Link>
            <a href={site.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-ghost-light !px-4">
              <WhatsAppIcon className="h-4 w-4 text-[#25D366]" /> WhatsApp us
            </a>
          </div>
        </div>
        <div className="divide-y divide-line border-y border-line">
          {faqs.map((f, i) => (
            <details key={f.q} data-reveal style={delay(i * 60)} className="group py-6" open={i === 0}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-xl font-medium [&::-webkit-details-marker]:hidden">
                {f.q}
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line text-xl leading-none transition group-open:rotate-45 group-open:border-ember-500 group-open:bg-ember-500 group-open:text-white">
                  +
                </span>
              </summary>
              <p className="mt-4 max-w-2xl leading-relaxed text-ink-600">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
