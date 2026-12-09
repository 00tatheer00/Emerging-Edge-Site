import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check } from "lucide-react";
import { JsonLd, PageHero, SectionHeading, delay } from "@/components/ui";
import { ServiceVisual, serviceIcons } from "@/components/visuals";
import { getService, steps, services, site } from "@/lib/site";

export const dynamicParams = false;
export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const s = getService((await params).slug);
  if (!s) return {};
  return {
    title: s.name,
    description: `${s.headline} ${s.short}`,
    alternates: { canonical: `/services/${s.slug}/` },
    openGraph: { title: `${s.name} | ${site.name}`, description: s.short, url: `${site.url}/services/${s.slug}/`, images: [{ url: "/og.jpg", width: 1200, height: 630 }] },
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const s = getService((await params).slug);
  if (!s) notFound();
  const Icon = serviceIcons[s.slug];
  const others = services.filter((o) => o.slug !== s.slug);

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: s.name,
        description: s.intro,
        serviceType: s.name,
        provider: { "@id": `${site.url}/#organization` },
        areaServed: "Worldwide",
        url: `${site.url}/services/${s.slug}/`,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
          { "@type": "ListItem", position: 2, name: "Services", item: `${site.url}/services/` },
          { "@type": "ListItem", position: 3, name: s.name, item: `${site.url}/services/${s.slug}/` },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: s.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };

  return (
    <>
      <JsonLd data={schema} />
      <PageHero
        eyebrow={s.kicker}
        title={s.headline}
        intro={s.intro}
        aside={
          <div className="gradient-border rounded-3xl bg-white/[0.03] p-2.5 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)]">
            <ServiceVisual slug={s.slug} className="aspect-[4/3]" />
          </div>
        }
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services/" },
          { label: s.name, href: `/services/${s.slug}/` },
        ]}
      >
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Link href={`/contact/?service=${encodeURIComponent(s.name)}`} className="btn btn-primary">
            Discuss your project <ArrowUpRight className="h-4 w-4" />
          </Link>
          <a href="#what-you-get" className="btn btn-ghost-dark">What you get</a>
        </div>
      </PageHero>

      {/* Outcomes + visual */}
      <section className="bg-paper py-16 sm:py-28">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div data-reveal className="card-light hidden p-3 lg:block">
            <ServiceVisual slug={s.slug} className="aspect-[4/3]" />
          </div>
          <div>
            <SectionHeading eyebrow="Outcomes" title="What this means for your business." />
            <ul className="mt-8 space-y-4">
              {s.outcomes.map((o, i) => (
                <li key={o} data-reveal style={delay(i * 70)} className="flex items-start gap-4 rounded-2xl border border-line bg-white p-5">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-ember-500 text-white">
                    <Check className="h-4 w-4" />
                  </span>
                  <span className="pt-1 font-medium text-ink-800">{o}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Deliverables */}
      <section id="what-you-get" className="dark-section noise relative scroll-mt-24 overflow-hidden bg-ink-950 py-16 sm:py-28">
        <div className="glow-ember pointer-events-none absolute -right-40 top-0 h-[500px] w-[600px] opacity-50" />
        <div className="container-x relative">
          <SectionHeading dark eyebrow="What you get" title={<>Everything included in <span className="text-gradient">{s.name.toLowerCase()}</span>.</>} />
          <div className="rail mt-10 grid gap-5 sm:mt-14 sm:grid-cols-2">
            {s.deliverables.map((d, i) => (
              <div key={d.title} data-reveal style={delay(i * 80)} className="card-dark gradient-border p-8">
                <span className="font-display text-sm font-semibold text-ember-400">0{i + 1}</span>
                <h3 className="mt-3 text-2xl font-semibold text-white">{d.title}</h3>
                <p className="mt-3 leading-relaxed text-ink-300">{d.body}</p>
              </div>
            ))}
          </div>
          <div data-reveal className="mt-14 flex flex-col gap-6 rounded-3xl border border-white/10 bg-white/[0.03] p-8 lg:flex-row lg:items-center">
            <p className="shrink-0 text-xs font-semibold uppercase tracking-[0.18em] text-ink-400">Tools & technologies</p>
            <ul className="flex flex-wrap gap-2">
              {s.stack.map((t) => (
                <li key={t} className="rounded-full border border-white/10 px-4 py-1.5 text-sm text-ink-300">{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Ideal for + process */}
      <section className="bg-paper py-16 sm:py-28">
        <div className="container-x grid gap-16 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="A great fit for" title="Who this is for." />
            <ul className="mt-8 space-y-3">
              {s.idealFor.map((t, i) => (
                <li key={t} data-reveal style={delay(i * 70)} className="flex items-center gap-4 border-b border-line pb-4 text-lg font-medium">
                  <Icon className="h-5 w-5 shrink-0 text-ember-500" /> {t}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeading eyebrow="How we deliver" title="Our process." />
            <ol className="mt-8 space-y-3">
              {steps.map((p, i) => (
                <li key={p.step} data-reveal style={delay(i * 50)} className="flex items-start gap-4">
                  <span className="font-display text-sm font-semibold text-ember-600">{p.step}</span>
                  <div>
                    <p className="font-semibold">{p.title}</p>
                    <p className="text-sm text-ink-600">{p.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-line bg-paper-2 py-14 sm:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading eyebrow="FAQ" title="Common questions." />
          <div className="divide-y divide-line border-y border-line">
            {s.faqs.map((f, i) => (
              <details key={f.q} className="group py-6" open={i === 0}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-xl font-medium [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line text-xl transition group-open:rotate-45 group-open:border-ember-500 group-open:bg-ember-500 group-open:text-white">+</span>
                </summary>
                <p className="mt-4 max-w-2xl leading-relaxed text-ink-600">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Other services */}
      <section className="bg-paper py-14 sm:py-24">
        <div className="container-x">
          <h2 className="text-3xl font-semibold sm:text-4xl" data-reveal>Explore other services</h2>
          <div className="mt-8 grid grid-cols-1 gap-3 sm:mt-10 sm:grid-cols-2 sm:gap-4 lg:grid-cols-5">
            {others.map((o, i) => {
              const OIcon = serviceIcons[o.slug];
              return (
                <Link key={o.slug} href={`/services/${o.slug}/`} data-reveal style={delay(i * 60)} className="card-light group flex items-center gap-3 p-5 transition hover:border-ember-300">
                  <OIcon className="h-5 w-5 text-ember-500" />
                  <span className="flex-1 text-sm font-semibold">{o.name}</span>
                  <ArrowUpRight className="h-4 w-4 transition group-hover:rotate-45" />
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
